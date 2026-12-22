"""Downloads past daily temperatures for every place in places.json from NASA POWER, for the temperature blanket planner.
Run:  python3 src/weather/fetch.py            (every place)
      python3 src/weather/fetch.py leeds      (just one)
Each place becomes docs/assets/weather/<place>.json: three lists (max, min, avg), one number a day in tenths of a degree C.
A day NASA has no figure for is saved as null. Nothing is ever filled in or guessed.
NASA asks sites not to request the same spot over and over, so visitors read these saved copies instead."""
import json, pathlib, sys, time, urllib.request
from datetime import date

HERE = pathlib.Path(__file__).parent
OUT = HERE.parent.parent / "docs" / "assets" / "weather"
START, END = date(2016, 1, 1), date(2025, 12, 31)     # ten whole years
API = ("https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M_MAX,T2M_MIN,T2M&community=AG"
       "&time-standard=LST&format=JSON&latitude={lat}&longitude={lon}&start={s:%Y%m%d}&end={e:%Y%m%d}")

def fetch(lat, lon):
    for go in range(4):
        try:
            with urllib.request.urlopen(API.format(lat=lat, lon=lon, s=START, e=END), timeout=120) as r:
                return json.load(r)
        except OSError:
            if go == 3:
                raise
            time.sleep(5 * 2 ** go)

def main(only):
    OUT.mkdir(parents=True, exist_ok=True)
    for region in json.loads((HERE / "places.json").read_text()).values():
        for slug, name, lat, lon in region:
            if only and slug not in only:
                continue
            d = fetch(lat, lon)
            fill, p = d["header"]["fill_value"], d["properties"]["parameter"]
            days = [f"{date.fromordinal(n):%Y%m%d}" for n in range(START.toordinal(), END.toordinal() + 1)]
            tenths = lambda key: [None if (v := p[key].get(day, fill)) == fill else round(v * 10) for day in days]
            out = {"place": name, "source": "NASA POWER", "start": START.isoformat(),
                   "max": tenths("T2M_MAX"), "min": tenths("T2M_MIN"), "avg": tenths("T2M")}
            (OUT / f"{slug}.json").write_text(json.dumps(out, separators=(",", ":")))
            print(f"{name}: {len(days)} days, {sum(v is None for v in out['max'])} missing")
            time.sleep(1)

if __name__ == "__main__":
    main(set(sys.argv[1:]))
