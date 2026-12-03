import pathlib, re, hashlib
root = pathlib.Path(__file__).resolve().parent.parent
src, out = root / "src", root
out.mkdir(exist_ok=True)

NAV = [("index", "index.html", "Home"), ("services", "services.html", "Services"),
       ("process", "process.html", "How we work"), ("about", "about.html", "About")]

SYMBOLS = """<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="vclogo" viewBox="0 0 520 96">
<rect x="130" y="0" width="390" height="96" rx="22" fill="#10416B"/>
<rect x="0" y="0" width="148" height="96" rx="22" fill="#ED1C24" stroke="#fff" stroke-width="3"/>
<text x="74" y="62" text-anchor="middle" font-family="Jost,Futura,sans-serif" font-weight="600" font-size="52" fill="#fff" letter-spacing="-1">VC</text>
<circle cx="84" cy="78" r="5" fill="#fff"/><circle cx="96" cy="79" r="3.8" fill="#fff"/><circle cx="106" cy="79" r="2.8" fill="#fff"/><circle cx="114" cy="78" r="2" fill="#fff"/>
<text x="335" y="63" text-anchor="middle" font-family="Jost,Futura,sans-serif" font-weight="600" font-size="40" fill="#fff" letter-spacing="1">VIRAT CONNECTS</text>
</symbol>
<symbol id="zdmark" viewBox="0 0 80 80">
<circle cx="40" cy="40" r="37" fill="#97282B"/><circle cx="40" cy="40" r="35" fill="none" stroke="#E4BD57" stroke-width="1.6"/>
<g fill="none" stroke="#E4BD57" stroke-width="2.6" stroke-linejoin="round">
<path d="M21 17H39A23 23 0 0 1 39 63H21Z"/><path d="M26.5 22.5H39A17.5 17.5 0 0 1 39 57.5H26.5Z"/><path d="M32 28H39A12 12 0 0 1 39 52H32Z"/></g>
</symbol>
<symbol id="zdlogo" viewBox="0 0 300 80">
<use href="#zdmark" width="80" height="80"/>
<text x="90" y="56" font-family="'Open Sans',sans-serif" font-stretch="87.5%" font-weight="600" font-size="46" fill="currentColor" letter-spacing="-.5">zodeals.in</text>
</symbol>
</defs></svg>"""

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0b1a2b">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Caveat:wght@600&family=Open+Sans:wdth,wght@75..100,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div id="prog"></div>
""" + SYMBOLS + """
<header>
  <div class="nav">
    <a href="index.html" aria-label="Virat Connects home"><svg class="logo" viewBox="0 0 520 96" role="img" aria-label="Virat Connects"><use href="#vclogo"/></svg></a>
    <button class="menu" id="menuBtn" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav id="mainNav">{nav}
      <a class="zo-link" href="https://www.zodeals.in" target="_blank" rel="noopener">ZoDeals ↗</a>
      <a href="contact.html"{cur_contact}>Contact</a>
    </nav>
    <a class="btn red" href="contact.html">Start a project <span class="arr">→</span></a>
  </div>
</header>
<main>
"""

FOOT = """</main>
<footer>
  <div class="wrap">
    <div class="fgrid">
      <div>
        <svg viewBox="0 0 520 96" style="height:44px;width:auto" role="img" aria-label="Virat Connects"><use href="#vclogo"/></svg>
        <p style="margin-top:16px;font-size:15px;max-width:30em">Digital marketing, website development and app development for businesses across India. Makers of ZoDeals.in.</p>
      </div>
      <div><h4>Services</h4><ul><li><a href="services.html#marketing">Digital marketing</a></li><li><a href="services.html#websites">Website development</a></li><li><a href="services.html#apps">App development</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="process.html">How we work</a></li><li><a href="https://www.zodeals.in" target="_blank" rel="noopener">ZoDeals.in ↗</a></li><li><a href="contact.html">Contact</a></li><li><a href="legal.html">Privacy &amp; terms</a></li></ul></div>
      <div><h4>Reach us</h4><ul><li>+91 96429 45108</li><li>info@viratconnects.com</li><li>5th Floor, Melkiors Pride, Khanamet, Hyderabad, Telangana 500081</li></ul></div>
    </div>
    <div class="copy"><span>© <span id="yr">2026</span> Virat Connects. All rights reserved.</span><span class="credit">Built by <b>Vinay Kulkarni</b></span><span><a href="legal.html#privacy">Privacy policy</a> · <a href="legal.html#terms">Terms of service</a></span></div>
  </div>
</footer>
<button id="top-btn" aria-label="Back to top">↑</button>
<script src="site.js"></script>
</body>
</html>
"""

for p in sorted((src / "pages").glob("*.html")):
    raw = p.read_text()
    meta, body = raw.split("\n", 1)
    title, desc, key = [s.strip() for s in meta.strip("<!-- >").split("|")]
    nav = "".join(f'\n      <a href="{h}"{" aria-current=\"page\"" if k == key else ""}>{t}</a>' for k, h, t in NAV)
    html = HEAD.format(title=title, desc=desc, nav=nav, cur_contact=' aria-current="page"' if key == "contact" else "") + body + FOOT
    ver = lambda f: hashlib.md5((src / f).read_bytes()).hexdigest()[:8]
    html = html.replace('href="styles.css"', f'href="styles.css?v={ver("styles.css")}"').replace('src="site.js"', f'src="site.js?v={ver("site.js")}"')
    (out / p.name).write_text(html)
for f in ("styles.css", "site.js"):
    (out / f).write_text((src / f).read_text())
print(sorted(x.name for x in out.iterdir()))
