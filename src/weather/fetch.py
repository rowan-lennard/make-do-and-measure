"""Downloads past daily temperatures for every place in places.json from the Met Office's HadUK-Grid (5 km squares),
for the temperature blanket planner. Free under the Open Government Licence v3, with a credit on the page.
Needs:  pip install h5py numpy, and a free CEDA account's access token, either added to requests to dap.ceda.ac.uk
        for you or in the CEDA_TOKEN environment variable (https://services.ceda.ac.uk/account/token/).
Run:    python3 src/weather/fetch.py /tmp/haduk     (the folder keeps the downloads, about 0.8 GB, so a re-run carries on)
Each place becomes docs/assets/weather/<place>.json: three lists (max, min, avg), one number a day in tenths of a degree C.
The average is halfway between the high and the low, as the Met Office works it out.
A day with no figure is saved as null. Nothing is ever filled in or guessed."""
import calendar, json, os, pathlib, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
import h5py
import numpy as np

HERE = pathlib.Path(__file__).parent
OUT = HERE.parent.parent / "docs" / "assets" / "weather"
YEARS = range(2016, 2026)
VERSION, ISSUED = "v1.3.2.ceda", "v20260512"
URL = ("https://dap.ceda.ac.uk/badc/ukmo-hadobs/data/insitu/MOHC/HadOBS/HadUK-Grid/" + VERSION + "/5km/{var}/day/" + ISSUED + "/{name}")
MONTHS = [(y, m) for y in YEARS for m in range(1, 13)]

def name(var, y, m):
    return f"{var}_hadukgrid_uk_5km_day_{y}{m:02}01-{y}{m:02}{calendar.monthrange(y, m)[1]}.nc"

def download(job):
    var, y, m, folder = job
    f = folder / name(var, y, m)
    if f.exists():
        return f
    token = os.environ.get("CEDA_TOKEN")
    req = urllib.request.Request(URL.format(var=var, name=f.name), headers={"Authorization": f"Bearer {token}"} if token else {})
    for go in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            break
        except OSError:
            if go == 3:
                raise
            time.sleep(5 * 2 ** go)
    if data[:4] != b"\x89HDF":
        sys.exit("CEDA sent a sign-in page instead of data: the access token is missing or has run out (they last 3 days).")
    part = f.with_suffix(".part")
    part.write_bytes(data)
    part.rename(f)
    return f

def read(f, var):
    """One month: days x rows x columns, with nan where there is no figure (the sea, or a missing day)."""
    with h5py.File(f) as h:
        a = h[var][:].astype(float)
        a[(a > 1e10) | (a < -90)] = np.nan
        return a, h["latitude"][:], h["longitude"][:]

def main(folder):
    folder.mkdir(parents=True, exist_ok=True)
    jobs = [(v, y, m, folder) for v in ("tasmax", "tasmin") for y, m in MONTHS]
    with ThreadPoolExecutor(3) as pool:
        for i, _ in enumerate(pool.map(download, jobs), 1):
            if i % 40 == 0:
                print(f"{i} of {len(jobs)} files")
    places = [p for region in json.loads((HERE / "places.json").read_text()).values() for p in region]
    first, lat, lon = read(folder / name("tasmax", *MONTHS[0]), "tasmax")
    land = ~np.isnan(first).all(axis=0)
    at = {}
    for slug, _, la, lo in places:                        # each place uses the nearest square that has land in it
        km = np.hypot((lat - la) * 111.2, (lon - lo) * 111.2 * np.cos(np.radians(la)))
        km[~land] = np.inf
        at[slug] = np.unravel_index(np.argmin(km), km.shape)
        if km[at[slug]] > 5:
            print(f"{slug}: nearest square is {km[at[slug]]:.0f} km away")
    days = {slug: ([], []) for slug in at}
    for y, m in MONTHS:
        for k, var in enumerate(("tasmax", "tasmin")):
            a = read(folder / name(var, y, m), var)[0]
            assert len(a) == calendar.monthrange(y, m)[1], (var, y, m)
            for slug, (r, c) in at.items():
                days[slug][k].extend(a[:, r, c])
    OUT.mkdir(parents=True, exist_ok=True)
    tenths = lambda v: [None if np.isnan(t) else round(float(t) * 10) for t in v]
    for slug, label, *_ in places:
        hi, lo = map(np.array, days[slug])
        out = {"place": label, "source": "Met Office HadUK-Grid", "start": f"{YEARS[0]}-01-01",
               "max": tenths(hi), "min": tenths(lo), "avg": tenths((hi + lo) / 2)}
        (OUT / f"{slug}.json").write_text(json.dumps(out, separators=(",", ":")))
        print(f"{label}: {len(hi)} days, {sum(v is None for v in out['avg'])} missing")

if __name__ == "__main__":
    main(pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/haduk"))
