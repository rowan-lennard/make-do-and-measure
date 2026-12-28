"""Builds the static site into ../docs from tools.html and the lists below.
Run:  python3 src/build.py
Every page shares the same header, footer and feedback form; each tool gets its own page."""
import html, json, pathlib, re
from urllib.parse import quote
from guides import GUIDES

HERE = pathlib.Path(__file__).parent
OUT = HERE.parent / "docs"
SITE = "Make Do & Measure"
BASE = "https://makedoandmeasure.co.uk/"   # the live address, for the links Google and Pinterest read
# Pinterest "claim your website" code: paste the content="..." value Pinterest gives you here, then rebuild.
PINTEREST_VERIFY = "a1ca922e815964bb3248039beacd6de8"
# Cloudflare Web Analytics (cookieless visitor counts): paste the token from the snippet Cloudflare gives you, then rebuild.
# Shows Awin (affiliate network) that this site is Rowan's. Hidden; safe to remove once approved.
AWIN_VERIFY = "Awin"
# Yarn shop links ("Need yarn for this?") under the yarn tools. Links go through Awin, the affiliate network,
# so the shop knows the visitor came from us. AWIN_ID is Rowan's Awin publisher ID. To add a shop once Awin approves it,
# add it to SHOPS: its Awin advertiser number, its address, and its page for each yarn weight (missing weights use "all").
# Only the first shop is shown for now. Set AWIN_ID to "" to take all the shop links off the site.
AWIN_ID = "3182176"
SHOPS = [
 {"name": "The Great British Yarn Company", "awin": 114768, "url": "https://www.thegreatbritishyarncompany.com/collections/",
  "all": "shop-all-yarn-wool", "colours": "yarn-colour-pack-collection",
  "weights": {"4ply": "4-ply-yarn-wool-collection", "dk": "double-knit-dk-yarn-wool-collection", "aran": "aran-yarn-wool-collection",
              "chunky": "chunky-yarn-wool-collection", "superchunky": "super-chunky-yarn-wool-collection"}},
]
SHOP_ON = {"enough-yarn", "yarn-swap", "stripes", "weights"}   # tool sections that get a "Need yarn for this?" strip
CF_ANALYTICS_TOKEN = "6ba941dad64244bcb9a4bd2995ecaea8"
# Tips: the address of the Ko-fi page, e.g. "https://ko-fi.com/makedoandmeasure". Left empty, no tip buttons show anywhere.
KOFI = "https://ko-fi.com/makedoandmeasure"
# The Pinterest profile, e.g. "https://www.pinterest.co.uk/yourname/". Linked from the footer and About page once filled in.
PINTEREST_PROFILE = "https://www.pinterest.co.uk/makedoandmeasure/"

def icons(root):
    """Tab icon, the phone home-screen icon and the app manifest (so 'Add to Home Screen' gets a proper icon)."""
    return (f'<link rel="icon" href="{root}assets/favicon.svg" type="image/svg+xml">\n'
            f'<link rel="apple-touch-icon" href="{root}assets/apple-touch-icon.png">\n'
            f'<link rel="manifest" href="{root}manifest.webmanifest">\n'
            f'<meta name="theme-color" content="#F7F5F0" media="(prefers-color-scheme: light)">\n'
            f'<meta name="theme-color" content="#221f28" media="(prefers-color-scheme: dark)">')

def fonts(root):
    """The two fonts are served from this site, so no visitor details go to Google."""
    return (f'<link rel="preload" href="{root}assets/fonts/nunito-sans.woff2" as="font" type="font/woff2" crossorigin>\n'
            f'<link rel="preload" href="{root}assets/fonts/young-serif.woff2" as="font" type="font/woff2" crossorigin>\n'
            f'<link rel="stylesheet" href="{root}assets/fonts.css">')

# (craft, url slug, section id in tools.html, tab label, page heading, <title>, meta description, card blurb)
TOOLS = {
 "knit": [
  ("enough-yarn", "enough-yarn", "Enough yarn?", None,
   "Have I got enough yarn? Yarn calculator for knitters",
   "Check whether the yarn in your stash is enough for a hat, socks, jumper or blanket, and how many more balls to buy. Free, in metres or yards.",
   "Check your stash against a project."),
  ("yarn-swap", "yarn-swap", "Yarn swap", None,
   "Yarn substitution calculator: how many balls to buy",
   "Using a different yarn from the pattern? Work out how many balls to buy and whether it's the same thickness.",
   "Swapping yarn? How many balls to buy."),
  ("cast-on-tail", "cast-on", "Cast-on tail", None,
   "Long-tail cast-on calculator: how long a tail to leave",
   "Work out how long a tail to leave for a long-tail cast-on, from your stitch count and yarn weight, so you never run short.",
   "How long a tail to leave."),
  ("tension-converter", "tension", "Tension converter", None,
   "Knitting tension (gauge) converter",
   "Knit to a different tension from the pattern and still get the right size. New cast-on and row counts in seconds.",
   "New counts when your tension doesn't match."),
  ("increase-decrease-evenly", "evenly", "Increase or decrease evenly", None,
   "Increase or decrease evenly across a row calculator",
   "Written instructions for 'increase 8 sts evenly across the row' and similar, for flat or in-the-round knitting.",
   "Space shaping evenly across a row."),
  ("row-counter", "counter", "Row counter", None,
   "Row counter for knitting: a big tap button that remembers your place",
   "A free online row counter for knitting. Tap a big button at the end of each row, track a pattern repeat, and pick up where you left off.",
   "Tap at the end of every row."),
  ("stripes", "stripes", "Stripes", None,
   "Stripe generator for knitting, with a preview",
   "Pick colours and a style (even, Fibonacci or random) and get a stripe sequence with a preview and how much of each colour you need.",
   "Plan stripes, with a preview."),
  ("name-chart", "name-chart", "Name chart", None,
   "Name chart maker for colourwork knitting",
   "Type a name and get a two-colour chart for fair isle or intarsia, with the size at your tension and row-by-row instructions.",
   "A name as a colourwork chart."),
  ("needle-sizes", "needles", "Needle sizes", None,
   "Knitting needle size chart: metric, US and old UK",
   "Convert knitting needle sizes between metric, US and old UK numbers, for vintage patterns and unlabelled needles.",
   "Metric, US and old UK sizes."),
  ("uk-us-terms", "terms", "UK ⇄ US terms", "UK ⇄ US knitting terms",
   "UK to US knitting terms converter",
   "Paste a knitting pattern and swap UK and US terms in one go: stocking stitch, cast off, moss stitch, tension and more.",
   "Swap terms in a whole pattern."),
  ("yarn-weights", "weights", "Yarn weights", "Yarn weight chart",
   "Yarn weight chart: UK, US and Australian names",
   "4 ply, DK, Aran, chunky: what each yarn weight is called in the UK, US and Australia, with needle and hook sizes, tension and metres per 100 g.",
   "UK, US and Australian names."),
 ],
 "crochet": [
  ("enough-yarn", "enough-yarn", "Enough yarn?", None,
   "Have I got enough yarn? Yarn calculator for crochet",
   "Check whether your stash is enough for a crochet hat, blanket, shawl or jumper, and how many more balls to buy. Free, in metres or yards.",
   "Check your stash against a project."),
  ("yarn-swap", "yarn-swap", "Yarn swap", None,
   "Yarn substitution calculator for crochet",
   "Using a different yarn from the crochet pattern? Work out how many balls to buy and whether it's the same thickness.",
   "Swapping yarn? How many balls to buy."),
  ("tension-converter", "tension", "Tension converter", None,
   "Crochet tension (gauge) converter",
   "Crochet to a different tension from the pattern and still get the right size. New stitch and row counts in seconds.",
   "New counts when your tension doesn't match."),
  ("increase-decrease-evenly", "evenly", "Increase or decrease evenly", None,
   "Increase or decrease evenly in crochet: calculator",
   "Written instructions for 'increase 6 sts evenly across the row' in crochet, in UK terms, for rows or rounds.",
   "Space shaping evenly across a row."),
  ("row-counter", "counter", "Row counter", None,
   "Row counter for crochet: a big tap button that remembers your place",
   "A free online row counter for crochet. Tap a big button at the end of each row, track a pattern repeat, and pick up where you left off.",
   "Tap at the end of every row."),
  ("stripes", "stripes", "Stripes", None,
   "Stripe generator for crochet, with a preview",
   "Pick colours and a style (even, Fibonacci or random) and get a stripe sequence with a preview and how much of each colour you need.",
   "Plan stripes, with a preview."),
  ("name-chart", "name-chart", "Name chart", None,
   "Name chart maker for tapestry crochet",
   "Type a name and get a two-colour chart for tapestry crochet or cross-stitch, with row-by-row instructions.",
   "A name as a two-colour chart."),
  ("uk-us-converter", "terms", "UK ⇄ US converter", None,
   "UK to US crochet terms converter",
   "Paste a crochet pattern and swap UK and US stitch names in one go, so double crochet never gets converted twice.",
   "Swap stitch names in a whole pattern."),
  ("hook-sizes", "hooks", "Hook sizes", None,
   "Crochet hook size chart: metric, US and old UK",
   "Convert crochet hook sizes between metric, US letters and old UK numbers, for vintage patterns and unlabelled hooks.",
   "Metric, US letters and old UK sizes."),
  ("yarn-weights", "weights", "Yarn weights", "Yarn weight chart",
   "Yarn weight chart: UK, US and Australian names",
   "4 ply, DK, Aran, chunky: what each yarn weight is called in the UK, US and Australia, with hook and needle sizes, tension and metres per 100 g.",
   "UK, US and Australian names."),
 ],
}
# Tools are grouped on the home and craft pages, in this order. A group shows only if the craft has tools in it.
GROUPS = [("Yarn", {"enough-yarn", "yarn-swap", "cast-on-tail"}),
          ("Pattern maths", {"tension-converter", "increase-decrease-evenly", "row-counter"}),
          ("Colour & charts", {"stripes", "name-chart"}),
          ("Sizes & terms", {"needle-sizes", "uk-us-terms", "hook-sizes", "uk-us-converter", "yarn-weights"})]
CRAFT = {"knit": ("knitting", "Knitting", "Knitting tools", "Quick sums for knitters."),
         "crochet": ("crochet", "Crochet", "Crochet tools", "Stitch names, hooks and sums for crocheters.")}

SECTIONS = {m.group(1): m.group(0) for m in re.finditer(r'  <section class="tool[^"]*" id="([^"]+)">.*?</section>', (HERE / "tools.html").read_text(), re.S)}

e = lambda s: html.escape(s, quote=True)
# A short fingerprint of the style sheet and script goes on their links, so browsers fetch the new copy after every change
# instead of pairing new pages with an old, cached style sheet.
import hashlib
ver = lambda name: hashlib.md5((OUT / "assets" / name).read_bytes()).hexdigest()[:8]
CSS_V, JS_V = ver("site.css"), ver("tools.js")

PAGES = []   # every page's address, for sitemap.xml

def page(path, title, desc, body, craft=None, tool=None, tabs="", intro=("Free little tools", "Quick sums for knitters and crocheters."), share="home", schema=None, index=True):
    depth = path.count("/") + 1 if path else 0
    url = BASE + (path + "/" if path else "")
    if index:
        PAGES.append(url)
        head = (f'<link rel="canonical" href="{url}">\n'
                f'<meta property="og:type" content="website">\n<meta property="og:site_name" content="{e(SITE)}">\n'
                f'<meta property="og:title" content="{e(title.split(" | ")[0])}">\n<meta property="og:description" content="{e(desc)}">\n'
                f'<meta property="og:url" content="{url}">\n<meta property="og:image" content="{BASE}assets/share/{share}.png">\n'
                f'<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
                f'<meta name="twitter:card" content="summary_large_image">\n')
    else:
        head = '<meta name="robots" content="noindex">\n'
    if PINTEREST_VERIFY:
        head += f'<meta name="p:domain_verify" content="{e(PINTEREST_VERIFY)}">\n'
    if AWIN_VERIFY:
        head += f'<meta name="verification" content="{e(AWIN_VERIFY)}">\n'
    if schema:
        head += '<script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False).replace("</", "<\\/") + '</script>\n'
    root = "../" * depth
    cur = lambda c: ' aria-current="page"' if c == craft else ""
    tag = "h1" if path == "" else "p"
    data = (f' data-craft="{craft}"' if craft else "") + (f' data-tool="{tool}"' if tool else "")
    beacon = (f"<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{\"token\": \"{e(CF_ANALYTICS_TOKEN)}\"}}'></script>\n"
              if CF_ANALYTICS_TOKEN and index else "")
    tipfoot = f' &middot; <a class="tiplink" href="{e(KOFI)}" target="_blank" rel="noopener">Leave a tip</a>' if KOFI else ""
    pinfoot = f' &middot; <a class="tiplink" href="{e(PINTEREST_PROFILE)}" target="_blank" rel="noopener">Pinterest</a>' if PINTEREST_PROFILE else ""
    # "Coming soon" only on the home page, so it doesn't repeat under every tool
    soon = ("""<section class="soon" id="soon">
  <div class="wrap">
    <div>
      <span class="pill">Coming soon</span>
      <h2>Charts made just for you</h2>
      <p>Custom patterns to download, drawn from the things you love. Cross-stitch, sewing and paper tools are on their way too.</p>
    </div>
  </div>
</section>

""" if path == "" else "")
    doc = f"""<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{head}{icons(root)}
{fonts(root)}
<link rel="stylesheet" href="{root}assets/site.css?v={CSS_V}">
</head>
<body{data}>
<header>
  <div class="wrap top">
    <a class="logo" href="{root}">Make Do &amp; Measure</a>
    <nav class="crafts" aria-label="Crafts">
      <a href="{root}knitting/"{cur('knit')}>Knitting</a>
      <a href="{root}crochet/"{cur('crochet')}>Crochet</a>
      <a href="{root}games/"{cur('games')}>Puzzles <small class="wide">daily</small></a>
      <a href="{root}#soon">More crafts <small>soon</small></a>
    </nav>
  </div>
  <svg class="tape" id="tape" aria-hidden="true"></svg>
  <div class="wrap intro">
    <{tag} class="pill">{e(intro[0])}</{tag}>
    <p>{e(intro[1])}</p>
  </div>
{tabs}</header>

<main class="wrap">
{body}
</main>

{soon}<section class="ideas" id="ideas">
  <div class="wrap">
    <div>
      <span class="pill">Your ideas</span>
      <h2>What should we make next?</h2>
      <p>Missing a tool you'd reach for? Spotted a sum that looks off, or something that's just confusing? Tell us. Every message gets read.</p>
    </div>
    <button class="btn" type="button" data-fb="idea">Suggest a tool or send feedback</button>
  </div>
</section>

<dialog class="fb" id="fb" aria-labelledby="fb-h">
  <div class="fb-in">
    <button class="fb-x" type="button" id="fb-x" aria-label="Close">×</button>
    <form id="fb-form" novalidate>
      <h2 id="fb-h">Tell us what you think</h2>
      <p>Ideas for new tools, feedback on the ones here, or anything that went wrong.</p>
      <div class="field"><label>This is</label><div class="seg" id="fb-type"><button type="button" data-v="idea" aria-pressed="true">a tool idea</button><button type="button" data-v="feedback" aria-pressed="false">feedback</button><button type="button" data-v="bug" aria-pressed="false">a problem</button></div></div>
      <div class="field"><label for="fb-craft">For which craft?</label><select id="fb-craft"><option>Knitting</option><option>Crochet</option><option>Cross-stitch</option><option>Sewing</option><option>Paper</option><option>Something else</option></select></div>
      <div class="field"><label for="fb-msg" id="fb-msg-l">What would the tool do?</label><textarea id="fb-msg" rows="5" maxlength="2000" required></textarea></div>
      <p class="fb-err" id="fb-err" role="alert" hidden>Write a few words first, then send.</p>
      <div class="field"><label for="fb-email">Your email <span class="hint">optional, only if you'd like a reply</span></label><input id="fb-email" type="email" autocomplete="email" inputmode="email"></div>
      <input type="checkbox" id="fb-bot" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
      <div class="fb-acts"><button class="btn" type="submit" id="fb-send">Send</button><button class="btn ghost" type="button" id="fb-cancel">Cancel</button></div>
      <p class="fb-small">We only use your email to reply to this message. <a href="{root}privacy/">Privacy</a></p>
    </form>
    <div class="fb-done" id="fb-done" tabindex="-1" hidden>
      <span class="pill">Thank you</span>
      <div class="big">Got it, thanks!</div>
      <p class="sub" id="fb-done-s">Your idea is on the list. The most asked-for tools get made first.</p>
      <button class="btn" type="button" id="fb-close">Back to the tools</button>
    </div>
  </div>
</dialog>

<footer>
  <div class="wrap"><b>Make Do &amp; Measure</b><span>Little tools for knitters and makers. <span class="flinks"><button class="linkbtn" type="button" data-fb="feedback">Send feedback</button> &middot; <a class="tiplink" href="{root}about/">About &amp; contact</a>{tipfoot}{pinfoot} &middot; <a class="tiplink" href="{root}privacy/">Privacy</a></span></span></div>
</footer>
<script src="{root}assets/tools.js?v={JS_V}"></script>
{beacon}</body>
</html>
"""
    doc = doc.replace("{{root}}", root)
    f = OUT / path / "index.html" if path else OUT / "index.html"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(doc)

def tabs_for(craft, here):
    folder, _, label, _ = CRAFT[craft]
    links = "\n".join(
        f'    <a href="../{slug}/"{" aria-current=\"page\"" if slug == here else ""}>{e(tab)}</a>'
        for slug, _, tab, *_ in TOOLS[craft])
    return f'  <nav class="wrap tabs" aria-label="{label}">\n{links}\n  </nav>\n'

def groups(craft):
    for name, slugs in GROUPS:
        tools = [t for t in TOOLS[craft] if t[0] in slugs]
        if tools:
            yield name, tools

CHEVRON = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>'

def grouped_list(craft):
    """Craft page: each group is a pink label over slim rows with a one-line description."""
    out = []
    for name, tools in groups(craft):
        rows = "\n".join(
            f'    <li><a href="{slug}/"><span><b>{e(heading or tab)}</b><small>{e(blurb)}</small></span>{CHEVRON}</a></li>'
            for slug, _, tab, heading, _, _, blurb in tools)
        out.append(f'  <div class="group"><h2 class="pill">{e(name)}</h2>\n  <ul class="rows">\n{rows}\n  </ul></div>')
    return '<div class="groups">\n' + "\n".join(out) + "\n</div>"

def contents(craft):
    """Home page: one box per craft, its groups side by side, each tool's name in serif over a short plain description."""
    folder, _, label, _ = CRAFT[craft]
    out = []
    for name, tools in groups(craft):
        links = "".join(f'<li><a href="{folder}/{slug}/"><b><span>{e(heading or tab)}</span></b><small>{e(blurb)}</small></a></li>'
                        for slug, _, tab, heading, _, _, blurb in tools)
        out.append(f'    <div><h3 class="pill">{e(name)}</h3><ul>{links}</ul></div>')
    return (f'  <section class="craftbox">\n    <div class="craftbox-head"><h2><a href="{folder}/">{label}</a></h2><a class="all" href="{folder}/">See all</a></div>\n'
            f'    <div class="craftbox-groups">\n' + "\n".join(out) + "\n    </div>\n  </section>")

BALL = ('<svg class="tip-ball" aria-hidden="true" viewBox="0 0 52 48" width="52" height="48">'
        '<path class="tail" d="M37 37c4 4 10 4 13 0" fill="none" stroke-width="2.2" stroke-linecap="round"/>'
        '<clipPath id="tip-ball-c"><circle cx="23" cy="24" r="19.2"/></clipPath>'
        '<circle cx="23" cy="24" r="20" fill="var(--pink)"/>'
        '<g fill="none" stroke="var(--dark)" stroke-width="1.8" stroke-linecap="round" clip-path="url(#tip-ball-c)">'
        '<path d="M8 12c12 2 26 14 30 26M14 6c10 6 21 19 25 31M4 22c11-1 25 5 35 16"/>'
        '<path d="M31 6c-9 6-15 20-14 37M39 13c-9 5-14 17-13 29"/></g>'
        '<path class="base" d="M38 38c-5 4-13 6-19 5" fill="none" stroke-width="1.8" stroke-linecap="round"/></svg>')

def tip(helped="If this one helped"):
    """A small thank-you strip linking to the Ko-fi page: under a tool's result, and under the tool lists on the home and craft pages.
    Nothing until KOFI is filled in."""
    if not KOFI:
        return ""
    return (f'  <aside class="tip">{BALL}<p><b>Saved you some sums?</b> These tools are free, made by one person who loves yarn. '
            f'{helped}, you can say thanks with a small tip.</p>\n'
            f'    <a class="btn" href="{e(KOFI)}" target="_blank" rel="noopener">Buy me a ball of yarn</a></aside>')

def awin(shop, dest, ref):
    """A link to a page of the shop that goes through Awin, so the sale counts as ours. ref says which tool page sent it."""
    return (f"https://www.awin1.com/cread.php?awinmid={shop['awin']}&awinaffid={AWIN_ID}&clickref={quote(ref, safe='')}"
            f"&ued={quote(dest, safe='')}")

def shop_strip(sec, ref):
    """'Need yarn for this?' under a yarn tool's result, with the affiliate note right beside the link.
    On pages with a yarn weight picker, tools.js swaps the link to the chosen weight (data-w holds one link per weight)."""
    if not (AWIN_ID and SHOPS and sec in SHOP_ON):
        return ""
    s = SHOPS[0]
    if sec == "stripes":
        what, dest = "yarn colour packs", s["url"] + s["colours"]
    else:
        what, dest = "yarn", s["url"] + s["all"]
    data = ""
    if sec in ("enough-yarn", "weights"):
        links = {w: awin(s, s["url"] + c, ref) for w, c in s["weights"].items()}
        links["all"] = awin(s, dest, ref)
        data = f' data-w="{e(json.dumps(links))}"'
    return (f'  <aside class="shop"{data}><p><b>Need yarn for this?</b> <span class="shop-what">Browse {what}</span> at {e(s["name"])}, '
            f'a family-run UK yarn shop.</p>\n'
            f'    <a class="btn" href="{e(awin(s, dest, ref))}" target="_blank" rel="sponsored noopener"><span class="shop-w">Shop {what}</span></a>\n'
            f'    <p class="shop-note">Affiliate link: if you buy, we may earn a small commission at no extra cost to you. <a href="{{{{root}}}}about/#shop-links">How this works</a></p></aside>')

PIN_W, PIN_H = 1000, 1500

def guide(path, g, name):
    """The helpful guide under a tool, with its Pinterest pin beside it and a Save button."""
    url = BASE + path + "/"
    img = BASE + "pins/" + path.replace("/", "-") + ".png"
    save = ("https://www.pinterest.com/pin/create/button/?url=" + html.escape(quote(url, safe=""))
            + "&amp;media=" + quote(img, safe="") + "&amp;description=" + quote(g["save"], safe=""))
    return (f'  <article class="guide">\n    <div class="guide-text">{g["body"].strip()}\n    </div>\n'
            f'    <aside class="pin"><img src="../../pins/{path.replace("/", "-")}.png" width="{PIN_W}" height="{PIN_H}" loading="lazy" decoding="async"'
            f' alt="{e(g["pin"][0])}: {e(g["pin"][1])}. {e(name)}, a free tool from {e(SITE)}." data-pin-description="{e(g["save"])}">\n'
            f'      <a class="btn" href="{save}" target="_blank" rel="noopener">Save to Pinterest</a></aside>\n  </article>')

# Knitting words in the shared tool sections, and what crochet pages say instead.
CROCHET_WORDS = {
 "tension": [("Knit to a different tension", "Crochet to a different tension"),
             ('Pattern says cast on</label>', 'Pattern says work <span class="hint">stitches across</span></label>')],
 "weights": [("Tension is stitches per 10 cm in stocking stitch.", "Tension is UK double crochet (US single crochet) per 10 cm, or trebles for lace.")],
 "evenly": [("<label>Knitting</label>", "<label>Working</label>"), ('data-v="round" aria-pressed="false">in the round', 'data-v="round" aria-pressed="false">in rounds'),
            ("M1 = make one, K2tog = knit two together. On a purl row, read P for K.",
             "UK terms: dc = double crochet (US single crochet), dc2tog = two stitches together. If your pattern uses another stitch, swap it in for dc.")],
}

for craft, tools in TOOLS.items():
    folder, name, label, sub = CRAFT[craft]
    for slug, sec, tab, heading, title, desc, blurb in tools:
        sample = "" if sec in ("counter", "weights") else '  <p class="sample">Example numbers are filled in so you can see each tool working. Change them to yours.</p>\n\n'
        body = sample + SECTIONS[sec]
        if craft == "crochet":
            for old, new in CROCHET_WORDS.get(sec, []):
                assert old in body, old
                body = body.replace(old, new)
        # the tool's own heading becomes the page's main heading
        body = re.sub(r"<h2( id=\"c-title\")?>(.*?)</h2>", lambda m: f"<h1{m.group(1) or ''}>{e(heading) if heading else m.group(2)}</h1>", body, count=1)
        path = f"{folder}/{slug}"
        body += "\n" + shop_strip(sec, path) + "\n" + tip()
        g = GUIDES.get(path)
        if g:
            body += "\n" + guide(path, g, heading or tab)
        schema = [{"@context": "https://schema.org", "@type": "WebApplication", "name": heading or tab,
                   "description": desc, "url": BASE + path + "/", "applicationCategory": "UtilitiesApplication",
                   "operatingSystem": "Any", "inLanguage": "en-GB", "isAccessibleForFree": True,
                   "offers": {"@type": "Offer", "price": "0", "priceCurrency": "GBP"}},
                  {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
                   {"@type": "ListItem", "position": 1, "name": SITE, "item": BASE},
                   {"@type": "ListItem", "position": 2, "name": name, "item": BASE + folder + "/"},
                   {"@type": "ListItem", "position": 3, "name": heading or tab, "item": BASE + path + "/"}]}]
        page(path, f"{title} | {SITE}", desc, body, craft, sec, tabs_for(craft, slug), (label, sub),
             share=f"{folder}-{slug}" if g else "home", schema=schema)
    page(folder, f"{label}: free calculators and charts | {SITE}",
         f"Free {name.lower()} calculators: " + ", ".join(t[2].lower() for t in tools) + ".",
         f'  <section class="hub"><h1>{label}</h1>\n{grouped_list(craft)}\n{tip("If they\'ve helped")}\n  </section>',
         craft, None, "", (label, sub), share=folder)

# SewDoku, the daily puzzle. src/games/sewdoku.html is a whole page of its own (its own look and layout, made to fit a phone screen);
# the build only adds the address, share tags, icon and visitor counts.
def game_page(path, src, title, desc, share):
    url = BASE + path + "/"
    PAGES.append(url)
    head = (f'<meta name="description" content="{e(desc)}">\n<link rel="canonical" href="{url}">\n'
            f'<meta property="og:type" content="website">\n<meta property="og:site_name" content="{e(SITE)}">\n'
            f'<meta property="og:title" content="{e(title)}">\n<meta property="og:description" content="{e(desc)}">\n'
            f'<meta property="og:url" content="{url}">\n<meta property="og:image" content="{BASE}assets/share/{share}.png">\n'
            f'<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
            f'<meta name="twitter:card" content="summary_large_image">\n' + icons("../../"))
    if PINTEREST_VERIFY:
        head += f'\n<meta name="p:domain_verify" content="{e(PINTEREST_VERIFY)}">'
    beacon = (f"<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{\"token\": \"{e(CF_ANALYTICS_TOKEN)}\"}}'></script>\n"
              if CF_ANALYTICS_TOKEN else "")
    doc = (HERE / src).read_text().replace("<!--HEAD-->", head, 1).replace("<!--BEACON-->", beacon, 1)
    f = OUT / path / "index.html"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(doc)

game_page("games/sewdoku", "games/sewdoku.html", "SewDoku: a daily sewing puzzle",
          "A new number puzzle every day, cross-stitched onto aida cloth. Notches between squares mean next-door numbers. Free, with hints that explain each move.",
          "sewdoku")
# Ladder Up, the daily knitting puzzle: same set-up as SewDoku, source in src/games/ladder-up.html.
game_page("games/ladder-up", "games/ladder-up.html", "Ladder Up: a daily knitting puzzle",
          "A knitting logic puzzle every day. Latch dropped stitches back up as knits and purls so every row and column balances. Free, with hints that explain each move.",
          "ladder-up")

DAILY = """  <section class="puzzles" id="puzzles">
    {heading}
    <div class="daily">
      <div class="daily-text">
        <p class="daily-name">SewDoku</p>
        <p>A new number puzzle every day, cross-stitched onto aida cloth. A notch between two squares means next-door numbers. Gentle on Mondays, fiendish by Saturday.</p>
        <a class="btn" href="{{root}}games/sewdoku/">Play today's SewDoku</a>
      </div>
      <svg class="daily-pic" viewBox="0 0 3 3" width="220" height="220" aria-hidden="true">{cells}</svg>
    </div>
    <div class="daily">
      <div class="daily-text">
        <p class="daily-name">Ladder Up</p>
        <p>A knitting logic puzzle every day. Latch the dropped stitches back up as knits and purls so every row and column balances. Small on Mondays, big by Sunday.</p>
        <a class="btn" href="{{root}}games/ladder-up/">Play today's Ladder Up</a>
      </div>
      <svg class="daily-pic" viewBox="0 0 96 96" width="220" height="220" aria-hidden="true">{ladder}</svg>
    </div>
  </section>"""

# A 4 x 4 corner of a Ladder Up swatch (drawn with the game's own code): one ladder half latched, with its loose loop.
LADDER_PIC = (HERE / "games/ladder-up-pic.svg").read_text().strip()

def daily_pic():
    """A 3 x 3 corner of a SewDoku board: stamped numbers in ink, the rest cross-stitched in the game's threads."""
    font = {4: '...#. ..##. .#.#. #..#. ##### ...#. ...#.', 6: '..##. .#... #.... ####. #...# #...# .###.', 7: '##### ....# ...#. ..#.. .#... .#... .#...'}
    col = {4: '#8CC63F', 6: '#27B5C0', 7: '#4F8BFF'}
    board = [[5, 0, -7], [-6, 9, 0], [0, -4, 1]]
    out = ['<rect width="3" height="3" class="cloth" fill="#fffdf9"/>', '<path class="grid" d="M1 0V3M2 0V3M0 1H3M0 2H3" fill="none" stroke="#E2DEDA" stroke-width=".02"/>']
    for r, row in enumerate(board):
        for c, v in enumerate(row):
            if v > 0:
                out.append(f'<text x="{c + .5}" y="{r + .72}" font-size=".56" text-anchor="middle" fill="#22202A">{v}</text>')
            elif v < 0:
                f = font[-v].replace(' ', ''); p = ''; s = 1 / 9
                for k, ch in enumerate(f):
                    if ch == '#':
                        x = c + (2 + k % 5) / 9; y = r + (1 + k // 5) / 9
                        p += f'M{x+s*.14:.3f} {y+s*.14:.3f}L{x+s*.86:.3f} {y+s*.86:.3f}M{x+s*.86:.3f} {y+s*.14:.3f}L{x+s*.14:.3f} {y+s*.86:.3f}'
                out.append(f'<path class="st t{-v}" d="{p}" fill="none" stroke="{col[-v]}" stroke-width=".035" stroke-linecap="round"/>')
    # a notch: the 5 and the 6 under it are next-door numbers
    out.append('<path class="notch" d="M.5 .93L.57 1L.5 1.07L.43 1Z" fill="#8a8790"/>')
    return "".join(out)

# A slim "Today's puzzles" strip near the top of the home page, so daily players are one tap from their game.
TODAY_STRIP = ('<nav class="today" aria-label="Today\'s puzzles"><span class="today-l">Today\'s puzzles</span>'
    '<a href="games/sewdoku/"><svg class="mini" viewBox="0 0 3 3" width="34" height="34" aria-hidden="true">{cells}</svg>SewDoku</a>'
    '<a href="games/ladder-up/"><svg class="mini" viewBox="0 0 96 96" width="34" height="34" aria-hidden="true">{ladder}</svg>Ladder Up</a></nav>')
daily = lambda heading: DAILY.replace("{heading}", heading).replace("{cells}", daily_pic()).replace("{ladder}", LADDER_PIC)

page("", f"{SITE}: free tools for knitters and crocheters",
     "Free calculators for UK knitters and crocheters: enough yarn, yarn swaps, cast-on tails, tension, increasing evenly, stripes, needle and hook sizes, UK and US terms and name charts.",
     TODAY_STRIP.replace("{cells}", daily_pic()).replace("{ladder}", LADDER_PIC.replace('"lu"', '"lu-mini"').replace("#lu)", "#lu-mini)")) + "\n"
     + '<div class="contents">\n' + "\n".join(contents(c) for c in TOOLS) + "\n</div>\n" + tip("If they've helped") + "\n" + daily('<h2 class="pill">Daily puzzles</h2>'),
     schema={"@context": "https://schema.org", "@type": "WebSite", "name": SITE, "url": BASE, "inLanguage": "en-GB"})

# About & contact: who runs the site, how to get in touch, and the tips and refunds policy (Stripe asks for these on the site).
EMAIL = "hello@makedoandmeasure.co.uk"
PIN_ABOUT = (f'\n    <h2>Follow along</h2>\n    <p>New tools and pattern ideas go up on <a href="{e(PINTEREST_PROFILE)}" target="_blank" rel="noopener">our Pinterest</a>.</p>' if PINTEREST_PROFILE else "")
ABOUT = f"""  <article class="hub about">
    <h1>About &amp; contact</h1>
    <h2>What this is</h2>
    <p>{e(SITE)} is a small website of free tools for knitters and crocheters: yarn calculators, tension and needle size converters, stripe and name chart makers, UK and US terms, and two daily puzzles: SewDoku, with sewing-themed numbers, and Ladder Up, where you mend dropped stitches. Everything on the site is free to use, with no account needed.</p>
    <h2>Get in touch</h2>
    <p>Email <a href="mailto:{EMAIL}">{EMAIL}</a>, or use the <button class="linkbtn inline" type="button" data-fb="feedback">feedback form</button>. We aim to reply within a few days.</p>
    <h2 id="tips">Tips</h2>
    <p>If a tool has helped you, you can leave a tip through our Ko-fi page. Tips are entirely optional and don't buy anything: every tool stays free whether you tip or not. Ko-fi takes the payment through Stripe or PayPal, so we never see your card details.</p>
    <h2 id="refunds">Refunds and disputes</h2>
    <p>Tipped by mistake, or tipped the wrong amount? Email <a href="mailto:{EMAIL}">{EMAIL}</a> within 14 days with the date, the amount and the name or email you used on Ko-fi, and we'll refund it in full to the way you paid. Refunds usually show up within 5 to 10 working days, depending on your bank.</p>
    <p>If something about a payment doesn't look right, please email us first and we'll sort it out with you. You can still raise a dispute with your bank or card provider at any time.</p>
    <p>We don't sell goods, so there are no deliveries, returns or cancellations to manage.</p>
    <h2 id="shop-links">Shop links</h2>
    <p>Some tools have a "Need yarn for this?" link to a UK yarn shop. These are affiliate links: if you buy something after tapping one, the shop pays us a small commission. It doesn't change the price you pay, and it helps keep the tools free. We only link to shops we'd happily buy from ourselves, and no shop gets a say in what the tools tell you.</p>
    <h2 id="privacy">Privacy</h2>
    <p>No accounts, no tracking cookies. Read the short <a href="../privacy/">privacy notice</a> for the details.</p>{PIN_ABOUT}
  </article>"""
page("about", f"About & contact | {SITE}", f"Who runs {SITE}, how to get in touch, and how tips and refunds work.", ABOUT,
     intro=("About", "Free little tools for knitters and crocheters."))

# Privacy notice: what the site keeps, what goes to other services, and people's rights under UK data protection law.
PRIVACY = f"""  <article class="hub about">
    <h1>Privacy</h1>
    <p>{e(SITE)} is a small free website. It has no accounts, no display adverts and no tracking cookies. This page says what little information it handles and why. Questions go to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
    <h2>Kept on your own phone or computer</h2>
    <p>The tools remember the numbers you last typed, and the puzzles remember your progress, times and streaks. This is saved in your browser's own storage on your device. It is never sent to us, and clearing your browser's site data removes it.</p>
    <h2>Counting visits</h2>
    <p>We use Cloudflare Web Analytics to see how many people visit each page. It sets no cookies and doesn't follow you around the web or build a profile of you. We only see totals, such as page views and which country visits came from.</p>
    <h2>Feedback and email</h2>
    <p>If you use the feedback form, your message goes to our inbox through a form service called Web3Forms. Your email address is optional. If you give it, or email us directly, we use it only to reply to you. We never add you to a mailing list or pass your address on, and we delete messages when you ask us to.</p>
    <h2>Tips</h2>
    <p>Tips go through Ko-fi, which handles the payment with Stripe or PayPal. We see your name, the amount and any message you leave, but never your card details. Ko-fi's own privacy policy covers what it keeps.</p>
    <h2>Hosting and links</h2>
    <p>The site is hosted on GitHub Pages. Like any web host, GitHub may log visitors' IP addresses for security. The fonts are served from this site, so no details go to Google. The "Save to Pinterest" buttons are plain links: nothing is sent to Pinterest unless you tap one.</p>
    <h2>Shop links</h2>
    <p>The "Need yarn for this?" links go through Awin, an affiliate network, so the yarn shop knows you came from us. When you tap one, Awin and the shop may set cookies on their own sites to record the visit and any order, as described in <a href="https://www.awin.com/gb/privacy" target="_blank" rel="noopener">Awin's privacy notice</a>. We only see totals of clicks and sales, never who bought what. Nothing is set until you tap a shop link.</p>
    <h2>Your rights</h2>
    <p>Under UK data protection law you can ask what we hold about you, and ask us to correct or delete it. Email <a href="mailto:{EMAIL}">{EMAIL}</a>. If you're unhappy with how we've handled your information, you can complain to the <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">Information Commissioner's Office</a>.</p>
    <p class="updated">Last updated 28 December 2026.</p>
  </article>"""
page("privacy", f"Privacy | {SITE}", f"What {SITE} keeps, what it shares, and your rights. No accounts and no tracking cookies.", PRIVACY,
     intro=("Privacy", "No accounts, no tracking cookies."))

# Puzzles page at /games/: both daily puzzles, so the header's "Puzzles" link and a trimmed address both land somewhere useful.
page("games", f"Daily puzzles for knitters and stitchers | {SITE}",
     "Two free daily puzzles: SewDoku, a sewing-themed number puzzle, and Ladder Up, a knitting logic puzzle. A new one every day, no sign-up.",
     '  <div class="hub"><h1>Today\'s puzzles</h1></div>\n' + daily(""), craft="games",
     intro=("Daily puzzles", "A new sewing puzzle and a new knitting puzzle every day. Free, no sign-up."))

# 404 page: GitHub Pages serves it at any missing address, so links must be absolute from the site root.
page("404-tmp", f"Page not found | {SITE}", "That page isn't here.",
     '  <section class="hub"><h1>Dropped a stitch</h1><p>That page isn\'t here. <a href="/">Back to all the tools</a>.</p></section>', index=False)
t = (OUT / "404-tmp/index.html").read_text().replace('="../', '="/')
(OUT / "404.html").write_text(t)
(OUT / "404-tmp/index.html").unlink(); (OUT / "404-tmp").rmdir()
# Pinterest feeds: one RSS feed per board. Pinterest checks each feed about once a day and turns new items into pins.
# A pin joins its feed on its date in src/pins/schedule.json (UK time); the first pin of each feed is there from the start,
# so the feed can be connected straight away. A daily GitHub Action rebuilds the site so each pin appears on its day.
import datetime, email.utils, zoneinfo
TODAY = datetime.datetime.now(zoneinfo.ZoneInfo("Europe/London")).date()
SCHED = json.loads((HERE / "pins" / "schedule.json").read_text())
BOARDS = {"knitting": "Knitting calculators", "crochet": "Crochet tools and charts", "stripes": "Stripe ideas"}
(OUT / "feeds").mkdir(exist_ok=True)
x = lambda v: html.escape(str(v), quote=True)
for feed, board in BOARDS.items():
    auto = [p for p in SCHED if p["auto"] and p["feed"] == feed]
    live = [p for i, p in enumerate(auto) if i == 0 or datetime.date.fromisoformat(p["date"]) <= TODAY]
    items = ""
    for p in live:
        img = BASE + "pins/" + p["image"]
        size = (OUT / "pins" / p["image"]).stat().st_size
        link = p["link"] + f"?utm_source=pinterest&utm_content=pin{p['n']}"
        when = email.utils.format_datetime(datetime.datetime.fromisoformat(min(p["date"], TODAY.isoformat()) + "T09:00:00+00:00"))
        items += (f"  <item>\n    <title>{x(p['title'])}</title>\n    <link>{x(link)}</link>\n    <guid isPermaLink=\"false\">mdm-pin-{p['n']}</guid>\n"
                  f"    <pubDate>{when}</pubDate>\n    <description>{x(p['description'])}</description>\n"
                  f"    <enclosure url=\"{img}\" length=\"{size}\" type=\"image/png\"/>\n    <media:content url=\"{img}\" medium=\"image\" type=\"image/png\" width=\"1000\" height=\"1500\"/>\n  </item>\n")
    (OUT / "feeds" / f"{feed}.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">\n<channel>\n'
        f"  <title>{x(SITE)}: {x(board)}</title>\n  <link>{BASE}</link>\n  <description>Pins for the {x(board)} board.</description>\n  <language>en-gb</language>\n"
        + items + "</channel>\n</rss>\n")

# sitemap.xml and robots.txt tell Google which pages exist
(OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{u}</loc></url>\n" for u in PAGES) + "</urlset>\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {BASE}sitemap.xml\n")
print("built", sum(1 for _ in OUT.rglob("index.html")), "pages")
