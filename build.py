#!/usr/bin/env python3
"""Regenerates the HTML pages in site/ so the header, footer and bag stay identical everywhere.
Run:  python3 build.py   (only needed if you edit page layout here; products live in site/assets/js/data.js)"""
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
SITE = "https://trpcs.co"
V = "3"

NAV = [
    ("shop.html", "Shop all", []),
    ("beachwear.html", "Beachwear", [("beachwear.html?type=bikinis", "Bikinis"), ("beachwear.html?type=board-shorts", "Board Shorts"), ("beachwear.html?type=swim-trunks", "Swim Trunks")]),
    ("post-beach.html", "Post Beach", [("post-beach.html?type=long-shorts", "Long Shorts"), ("post-beach.html?type=basketball-shorts", "Basketball Shorts"), ("post-beach.html?type=hoodies", "Hoodies"), ("post-beach.html?type=tees", "Tees")]),
]
NAV2 = [("films.html", "Films"), ("about.html", "About")]


def film(vid, extra="", inner="", eager=False):
    lazy = "" if eager else ' loading="lazy"'
    load = 'autoplay preload="auto"' if eager else 'preload="none"'
    return (f'<div class="film {extra}"><img class="still" src="assets/img/{vid}.jpg" alt=""{lazy}>'
            f'<video muted loop playsinline {load} poster="assets/img/{vid}.jpg" src="assets/video/{vid}.mp4"></video>'
            f'<span class="scratch"></span>{inner}</div>')


def nav_html(cur, sheet=False):
    o = []
    for href, label, subs in NAV:
        a = ' aria-current="page"' if href == cur else ""
        o.append(f'<li><a href="{href}"{a}>{label}</a></li>')
        for h, l in subs:
            o.append(f'<li class="sub"><a href="{h}">{l}</a></li>')
    for i, (href, label) in enumerate(NAV2):
        a = ' aria-current="page"' if href == cur else ""
        o.append(f'<li class="{"gap" if i == 0 else ""}"><a href="{href}"{a}>{label}</a></li>')
    if sheet:
        o.append('<li class="gap sub"><a href="faq.html">FAQ</a></li><li class="sub"><a href="shipping.html">Shipping &amp; Returns</a></li><li class="sub"><a href="size-guide.html">Size Guide</a></li><li class="sub"><a href="contact.html">Contact</a></li>')
    return "\n".join(o)


def shell(fname, title, desc, page, main, body_attrs=""):
    full = f"{title} · Tropics" if title else "Tropics · Surf goods for before and after the water"
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{full}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{SITE}/{"" if fname == "index.html" else fname}">
<meta property="og:site_name" content="Tropics">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="{SITE}/assets/img/barrel.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f2e9d6">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Shrikhand&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v={V}">
</head>
<body data-page="{page}" class="at-top" {body_attrs}>
<a class="skip" href="#main">Skip to content</a>
<div class="grain" aria-hidden="true"></div>

<header class="hud">
  <div class="hud-left">
    <a class="hud-brand" href="index.html">Tropics <span>Surf Goods · Est. 2024</span></a>
    <nav class="hud-nav" aria-label="Main"><ul>
{nav_html(fname)}
    </ul></nav>
  </div>
  <div class="hud-right">
    <button class="hud-film" data-film-toggle aria-pressed="true" title="Turn the moving footage and grain on or off">Film: On</button>
    <button class="hud-bag" data-open-bag aria-label="Open bag"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 5h12v9H2zM5.5 5V3.5a2.5 2.5 0 0 1 5 0V5"/></svg>Bag (<span data-bag-count>0</span>)</button>
    <button class="hud-menu" data-menu aria-label="Open menu">Menu</button>
  </div>
</header>
<a class="mark" href="index.html" aria-label="Tropics home">tropics<small>Surf goods · Est. 2024</small></a>

<div class="sheet" id="sheet">
  <button class="sheet-close" data-menu-close>Close</button>
  <nav aria-label="Menu"><ul>
{nav_html(fname, True)}
  </ul></nav>
  <p style="margin-top:22px"><button data-film-toggle aria-pressed="true" style="font-weight:900">Film: On</button></p>
</div>

<main id="main">
{main}
</main>

<footer class="foot">
  <div class="foot-cols">
    <div>
      <h3>Join the list</h3>
      <p>First word on drops, restocks and new reels. No spam.</p>
      <form class="signup" data-signup><label class="sr" for="f-email">Email address</label><input id="f-email" name="email" type="email" required placeholder="Email address" autocomplete="email"><button>Subscribe</button></form>
      <p class="form-msg" role="status"></p>
    </div>
    <div><h3>Shop</h3><ul><li><a href="shop.html">Everything</a></li><li><a href="beachwear.html">Beachwear</a></li><li><a href="post-beach.html">Post Beach</a></li><li><a href="films.html">Films</a></li></ul></div>
    <div><h3>Help</h3><ul><li><a href="faq.html">FAQ</a></li><li><a href="shipping.html">Shipping &amp; Returns</a></li><li><a href="size-guide.html">Size Guide</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h3>Tropics</h3><ul><li><a href="about.html">About</a></li><li><a href="https://instagram.com/tropics" target="_blank" rel="noopener">Instagram @tropics</a></li><li><a href="legal.html">Privacy &amp; Terms</a></li><li><button data-film-toggle aria-pressed="true">Film: On</button></li></ul></div>
  </div>
  <div class="foot-word" aria-hidden="true">tropics</div>
  <div class="foot-base"><span>© <span data-year>2026</span> Tropics. Established 2024.</span><span>Surf goods for before &amp; after the water.</span><span>Footage via Pexels.</span></div>
</footer>

<div class="scrim" id="scrim"></div>
<aside class="bag" id="bag" aria-label="Shopping bag" aria-hidden="true">
  <div class="bag-head"><h2>bag</h2><button id="bag-close">Close</button></div>
  <div class="bag-ship"><span id="bag-ship-txt"></span><div class="bar"><i id="bag-ship-bar"></i></div></div>
  <div class="bag-items" id="bag-items"></div>
  <div class="bag-foot">
    <div class="bag-total"><span>Subtotal</span><span id="bag-total">$0</span></div>
    <p>Shipping worked out at checkout.</p>
    <a class="btn wide" id="bag-checkout" href="checkout.html">Checkout</a>
  </div>
</aside>

<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Film player">
  <div class="lb-bar"><span id="lb-title"></span><button id="lb-close">Close</button></div>
  <div id="lb-stage" style="width:100%;display:grid;place-items:center"></div>
  <div class="lb-nav"><button id="lb-prev">← Previous reel</button><button id="lb-next">Next reel →</button></div>
</div>
<div class="toast" id="toast" role="status"></div>

<script src="assets/js/data.js?v={V}"></script>
<script src="assets/js/garments.js?v={V}"></script>
<script src="assets/js/app.js?v={V}"></script>
</body>
</html>
'''


TICK = "".join('<span>Before the water</span><em>tropics</em><span>After the water</span><em>est. 2024</em><span>Beachwear</span><em>tropics</em><span>Post beach</span><em>surf goods</em>' for _ in range(4))

PAGES = {}

PAGES["index.html"] = ("", "Tropics is a surf-inspired clothing brand, established 2024. Beachwear for in the water and Post Beach for everything after.", "home", f'''
<section class="hero">
  {film("barrel", "hero", '<div class="hero-line">Surf goods for before<br>&amp; after the water.<br><a href="shop.html">Shop the first drop</a></div><div class="film-tc"><i></i>Reel 01 · Glass · 24 fps</div>', True)}
</section>
<div class="ticker" aria-hidden="true"><div class="ticker-track">{TICK}</div></div>

<section class="split" aria-label="Collections">
  <a href="beachwear.html">{film("ride", "", '<span class="split-no">01</span><div class="split-txt"><h2>beachwear</h2><p>Bikinis<br>Board shorts<br>Swim trunks</p></div>')}</a>
  <a href="post-beach.html">{film("walk", "", '<span class="split-no">02</span><div class="split-txt"><h2>post beach</h2><p>Long shorts<br>Basketball shorts<br>Boxy hoodies · Tees</p></div>')}</a>
</section>
<style>.hero .film,.split .film{{height:100%}}</style>

<div class="sec-head"><h2>in the water</h2><a href="beachwear.html">All beachwear →</a></div>
<section class="grid" id="home-beach" aria-label="Beachwear picks"></section>

<section style="height:min(78vh,720px);min-height:380px;margin-top:2px">
  {film("lineup", "", '<div class="break-txt"><p>made for the hour before, and the whole day after.<small>Tropics · Est. 2024</small></p></div><div class="film-tc"><i></i>Reel 04 · Outside</div>')}
</section>
<style>section>.film{{height:100%}}</style>

<div class="sec-head"><h2>out of the water</h2><a href="post-beach.html">All post beach →</a></div>
<section class="grid" id="home-post" aria-label="Post Beach picks"></section>

<section class="strip" aria-label="Films">
  <div class="strip-head"><h2>the reels</h2><a href="films.html">Watch all films →</a></div>
  <div class="strip-rail" data-reels></div>
</section>

<section class="story">
  {film("silhouette")}
  <div class="story-txt">
    <h2>sun-faded<br>since 2024.</h2>
    <div class="prose"><p>Tropics started with one pair of board shorts and a simple idea: make the things you wear into the water, and the things you pull on when you get out, with the same care.</p><p>Everything is dyed, washed and left to fade so it feels like it already has a few summers in it.</p></div>
    <a class="btn" href="about.html">Our story</a>
  </div>
</section>

<section class="outro film">
  <img class="still" src="assets/img/sunset.jpg" alt="" loading="lazy"><video muted loop playsinline preload="none" poster="assets/img/sunset.jpg" src="assets/video/sunset.mp4"></video><span class="scratch"></span>
  <div class="outro-in"><div>
    <h2>see you<br>out there.</h2>
    <p>Join the list for first word on drops, restocks and new reels.</p>
    <form class="signup" data-signup><label class="sr" for="o-email">Email address</label><input id="o-email" name="email" type="email" required placeholder="Email address" autocomplete="email"><button>Subscribe</button></form>
    <p class="form-msg" role="status"></p>
  </div></div>
</section>
''', "")


def collection(key, name, vid, blurb, reel):
    return (name, blurb, "collection", f'''
<section class="col-hero">
  {film(vid, "", f'<div class="col-title"><h1>{name.lower()}</h1><p>{blurb}</p></div><div class="film-tc"><i></i>{reel}</div>', True)}
</section>
<style>.col-hero .film{{height:100%}}</style>
<div class="filters" id="filters" role="group" aria-label="Filter"></div>
<section class="grid" id="grid" aria-label="{name} products"></section>
<noscript><p class="empty">Please turn on JavaScript to browse the shop.</p></noscript>
''', f'data-collection="{key}"')


PAGES["beachwear.html"] = collection("beachwear", "Beachwear", "ride", "For in the water. Bikinis, board shorts and swim trunks cut to stay put through a duck dive and dry off on the walk home.", "Reel 02 · Shorebreak")
PAGES["post-beach.html"] = collection("post-beach", "Post Beach", "walk", "For after the water. Long shorts, basketball shorts, boxy hoodies and tees made to go over salt and sunburn.", "Reel 03 · Dawn Patrol")
PAGES["shop.html"] = collection("all", "Shop all", "lineup", "Every piece from the first drop. Beachwear for in the water, Post Beach for everything after.", "Reel 04 · Outside")

PAGES["product.html"] = ("Shop", "Tropics surf goods. Beachwear and Post Beach.", "product", f'''
<section class="pdp" id="pdp"><div class="pdp-stage"></div><div class="pdp-info"><p>Loading…</p></div></section>
<div id="pairs-wrap" hidden>
  <div class="sec-head"><h2>pairs with</h2><a href="shop.html">Shop all →</a></div>
  <section class="grid" id="pairs"></section>
</div>
<section class="pdp-band" style="margin-top:2px">{film("barrel", "", '<div class="film-tc"><i></i>Reel 01 · Glass</div>')}</section>
<style>.pdp-band .film{{height:100%}}</style>
<noscript><p class="empty">Please turn on JavaScript to view this product.</p></noscript>
''', "")

PAGES["films.html"] = ("Films", "The Tropics reels. Grainy surf footage, shot on the days the shop was shut.", "films", f'''
<section class="films-hero">
  {film("sunset", "", '<div class="col-title"><h1>films</h1><p>Seven short reels. No sound, no story, just the reason we make any of this. Press a reel to play it big.</p></div><div class="film-tc"><i></i>Reel 06 · Last Light</div>', True)}
</section>
<style>.films-hero .film{{height:100%}}</style>
<section class="films-grid" data-reels aria-label="All reels"></section>
<section class="page" style="min-height:0;padding-top:60px;padding-bottom:70px">
  <div class="prose"><p>Every piece in the shop started as something we wanted to wear in one of these frames. If you shoot surf on film and want to send us a reel, write to <a href="mailto:hello@trpcs.co">hello@trpcs.co</a>.</p></div>
  <p style="margin-top:26px"><a class="btn" href="shop.html">Shop the drop</a></p>
</section>
''', "")

PAGES["about.html"] = ("About", "Tropics is a surf-inspired clothing brand established in 2024, making beachwear and the clothes you pull on after.", "about", f'''
<section class="films-hero">
  {film("reel", "", '<div class="col-title"><h1>about</h1><p>A surf-inspired clothing brand. Established 2024.</p></div><div class="film-tc"><i></i>Reel 07 · Home Movie</div>', True)}
</section>
<style>.films-hero .film,.story .film{{height:100%}}</style>
<section class="story">
  <div class="story-txt">
    <h2>before<br>the water.</h2>
    <div class="prose"><p>Tropics began in 2024 with a pattern for one pair of board shorts and a stack of old surf films. The films looked better than anything being made new: washed-out colour, soft edges, people in simple things that fit the day.</p><p>So that became the brief. <a href="beachwear.html">Beachwear</a> is what goes in the water. Bikinis, board shorts and swim trunks in recycled fabrics that dry fast and hold their shape.</p></div>
    <a class="btn" href="beachwear.html">Shop beachwear</a>
  </div>
  {film("ride")}
</section>
<section class="story">
  {film("walk")}
  <div class="story-txt">
    <h2>after<br>the water.</h2>
    <div class="prose"><p><a href="post-beach.html">Post Beach</a> is everything else. Long shorts, basketball shorts, boxy hoodies and heavy tees, cut wide so they go on easy over salt and sunburn.</p><p>Each piece is garment dyed and washed down so the colour sits like it has already had a few summers. They keep fading as you wear them. That is the point.</p></div>
    <a class="btn" href="post-beach.html">Shop post beach</a>
  </div>
</section>
<section class="page" style="min-height:0;padding-top:70px">
  <div class="page-cols">
    <div class="prose">
      <h2 style="margin-top:0">How we make things</h2>
      <p>Small runs, made to last. Swim pieces use recycled nylon and polyester. Fleece and jersey are heavyweight cotton, dyed in the garment so no two fade quite the same way.</p>
      <h2>Where to find us</h2>
      <p>Online at trpcs.co and on Instagram at <a href="https://instagram.com/tropics" target="_blank" rel="noopener">@tropics</a>. For stockist and press notes, write to <a href="mailto:hello@trpcs.co">hello@trpcs.co</a>.</p>
    </div>
    <div><a class="btn" href="films.html">Watch the reels</a></div>
  </div>
</section>
''', "")


def info(title, heading, desc, body, vid=None):
    side = f'<div class="page-film">{film(vid)}</div><style>.page-film .film{{height:100%}}</style>' if vid else "<div></div>"
    return (title, desc, "info", f'<section class="page"><h1 class="page-title">{heading}</h1><div class="page-cols"><div>{body}</div>{side}</div></section>', "")


def qa(items):
    return '<div class="acc">' + "".join(f'<details{" open" if i == 0 else ""}><summary>{q}</summary><div class="acc-body">{a}</div></details>' for i, (q, a) in enumerate(items)) + "</div>"


PAGES["faq.html"] = info("FAQ", "faq", "Answers about Tropics orders, sizing, shipping, returns and care.", qa([
    ("How does the sizing run?", "Beachwear is true to size. Post Beach hoodies and tees are cut boxy and oversized on purpose: take your usual size for the intended fit or size down for a regular one. Measurements for every piece are in the <a href='size-guide.html'>size guide</a>."),
    ("When will my order ship?", "Orders go out in 2 to 4 business days. You get a tracking email as soon as it leaves. Full timings are on the <a href='shipping.html'>shipping page</a>."),
    ("Do you ship outside the US?", "Yes. International orders ship at a flat rate shown at checkout. Duties and taxes are charged by your local customs office and are not included in our prices."),
    ("Can I return swimwear?", "Yes, within 30 days, as long as it is unworn, unwashed and the hygiene liner and tags are still attached."),
    ("How do I look after my pieces?", "Rinse swimwear in cold fresh water after every swim and dry it flat in the shade. Wash cotton pieces cold, inside out, and hang them to dry. The colour will keep fading slowly. That is how they are meant to wear."),
    ("Will sold-out pieces come back?", "Some will. Join the list at the bottom of any page and we will tell you first."),
    ("Where does the footage on the site come from?", "The reels are graded and grained by us from footage licensed through Pexels."),
    ("How do I get in touch?", "Use the <a href='contact.html'>contact page</a>, email <a href='mailto:hello@trpcs.co'>hello@trpcs.co</a>, or message <a href='https://instagram.com/tropics' target='_blank' rel='noopener'>@tropics</a> on Instagram."),
]), "lineup")

PAGES["shipping.html"] = info("Shipping & Returns", "shipping<br>&amp; returns", "Tropics shipping rates, delivery times, returns and exchanges.", '''<div class="prose">
<h2 style="margin-top:0">Shipping</h2>
<table class="sz"><tr><th>Where</th><th>Cost</th><th>Time after dispatch</th></tr>
<tr><td>United States</td><td>$8, free over $150</td><td>3 to 6 business days</td></tr>
<tr><td>Canada</td><td>$18</td><td>6 to 10 business days</td></tr>
<tr><td>UK, EU, Australia, NZ</td><td>$25</td><td>7 to 14 business days</td></tr>
<tr><td>Rest of world</td><td>$32</td><td>10 to 18 business days</td></tr></table>
<p>Orders are packed and dispatched within 2 to 4 business days. You will get a tracking link by email when yours leaves. International orders may be charged duties and taxes on arrival, which are the customer's responsibility.</p>
<h2>Returns</h2>
<p>If something is not right, send it back within 30 days of delivery for a refund to your original payment method. Pieces must be unworn, unwashed and have their tags attached. Swimwear must have the hygiene liner intact.</p>
<ul><li>Email <a href="mailto:hello@trpcs.co">hello@trpcs.co</a> with your order number to start a return.</li><li>Return postage is paid by the customer unless the piece arrived faulty.</li><li>Refunds are issued within 5 business days of the return reaching us.</li></ul>
<h2>Exchanges</h2>
<p>Need a different size? Tell us in your return email and we will hold the new size for you while the original is on its way back.</p>
<h2>Faulty or wrong item</h2>
<p>Send a photo to <a href="mailto:hello@trpcs.co">hello@trpcs.co</a> within 14 days of delivery and we will replace it or refund you, postage included.</p>
</div>''', "walk")

PAGES["size-guide.html"] = info("Size Guide", "size guide", "Tropics size charts for bikinis, board shorts, swim trunks, shorts, hoodies and tees.", '''<div class="prose">
<p>All measurements are in inches. Body measurements for swim, garment measurements laid flat for Post Beach.</p>
<h2>Bikinis (body)</h2>
<table class="sz"><tr><th>Size</th><th>US</th><th>Bust</th><th>Waist</th><th>Hip</th></tr>
<tr><td>XS</td><td>0 to 2</td><td>31 to 32</td><td>24 to 25</td><td>34 to 35</td></tr><tr><td>S</td><td>4 to 6</td><td>33 to 34</td><td>26 to 27</td><td>36 to 37</td></tr><tr><td>M</td><td>8 to 10</td><td>35 to 36</td><td>28 to 29</td><td>38 to 39</td></tr><tr><td>L</td><td>12 to 14</td><td>37 to 39</td><td>30 to 32</td><td>40 to 42</td></tr><tr><td>XL</td><td>16</td><td>40 to 42</td><td>33 to 35</td><td>43 to 45</td></tr></table>
<h2>Board shorts (waist sizes)</h2>
<table class="sz"><tr><th>Size</th><th>Waist</th><th>Hip</th><th>Outseam</th></tr>
<tr><td>28</td><td>28 to 29</td><td>35</td><td>18.5</td></tr><tr><td>30</td><td>30 to 31</td><td>37</td><td>19</td></tr><tr><td>32</td><td>32 to 33</td><td>39</td><td>19</td></tr><tr><td>34</td><td>34 to 35</td><td>41</td><td>19.5</td></tr><tr><td>36</td><td>36 to 37</td><td>43</td><td>19.5</td></tr><tr><td>38</td><td>38 to 39</td><td>45</td><td>20</td></tr></table>
<p>The Longboard Boardshort runs one inch longer in every size.</p>
<h2>Swim trunks, long shorts, basketball shorts</h2>
<table class="sz"><tr><th>Size</th><th>Fits waist</th><th>Trunk inseam</th><th>Basketball inseam</th><th>Long short inseam</th></tr>
<tr><td>S</td><td>28 to 30</td><td>5</td><td>8</td><td>11</td></tr><tr><td>M</td><td>31 to 33</td><td>5</td><td>8</td><td>11.5</td></tr><tr><td>L</td><td>34 to 36</td><td>5.5</td><td>8.5</td><td>12</td></tr><tr><td>XL</td><td>37 to 39</td><td>5.5</td><td>9</td><td>12</td></tr><tr><td>XXL</td><td>40 to 42</td><td>6</td><td>9</td><td>12.5</td></tr></table>
<h2>Boxy hoodies (garment, flat)</h2>
<table class="sz"><tr><th>Size</th><th>Chest width</th><th>Body length</th><th>Sleeve</th></tr>
<tr><td>S</td><td>24</td><td>24</td><td>23</td></tr><tr><td>M</td><td>25.5</td><td>25</td><td>23.5</td></tr><tr><td>L</td><td>27</td><td>26</td><td>24</td></tr><tr><td>XL</td><td>28.5</td><td>27</td><td>24.5</td></tr><tr><td>XXL</td><td>30</td><td>28</td><td>25</td></tr></table>
<h2>Boxy tees (garment, flat)</h2>
<table class="sz"><tr><th>Size</th><th>Chest width</th><th>Body length</th><th>Sleeve</th></tr>
<tr><td>S</td><td>22</td><td>26</td><td>9</td></tr><tr><td>M</td><td>23.5</td><td>27</td><td>9.5</td></tr><tr><td>L</td><td>25</td><td>28</td><td>10</td></tr><tr><td>XL</td><td>26.5</td><td>29</td><td>10.5</td></tr><tr><td>XXL</td><td>28</td><td>30</td><td>11</td></tr></table>
<h2>How to measure</h2>
<ul><li>Bust or chest: around the fullest part, tape level.</li><li>Waist: around the narrowest part of your natural waist.</li><li>Hip: around the fullest part, feet together.</li><li>Flat garment width: armpit to armpit, laid flat.</li></ul>
<p>Still unsure? <a href="contact.html">Ask us</a> and we will sort you out.</p>
</div>''')

PAGES["contact.html"] = info("Contact", "contact", "Get in touch with Tropics about orders, sizing, stockists or press.", '''<div class="prose" style="margin-bottom:26px"><p>Questions about an order, sizing, stockists or press. We reply within two business days. You can also email <a href="mailto:hello@trpcs.co">hello@trpcs.co</a> or message <a href="https://instagram.com/tropics" target="_blank" rel="noopener">@tropics</a>.</p></div>
<form data-contact>
<label class="field"><span>Name</span><input name="name" required autocomplete="name"></label>
<label class="field"><span>Email</span><input name="email" type="email" required autocomplete="email"></label>
<label class="field"><span>Topic</span><select name="topic"><option>Order question</option><option>Sizing</option><option>Return or exchange</option><option>Stockists and wholesale</option><option>Press</option><option>Something else</option></select></label>
<label class="field"><span>Order number (optional)</span><input name="order"></label>
<label class="field"><span>Message</span><textarea name="message" required></textarea></label>
<button class="btn">Send message</button>
<p class="form-msg" id="contact-msg" role="status"></p>
</form>''', "silhouette")

PAGES["legal.html"] = info("Privacy & Terms", "privacy<br>&amp; terms", "Tropics privacy policy and terms of sale.", '''<div class="prose">
<p>Last updated December 2026.</p>
<h2 id="privacy">Privacy</h2>
<p>Tropics ("we") runs trpcs.co. We collect only what we need to fill your order and answer your messages: your name, email, shipping address and order details. Payment details are handled by our payment provider and never stored by us.</p>
<p>This site stores your bag and your film on/off choice in your browser's local storage. Those stay on your device. Fonts are loaded from Google Fonts, which may log your IP address.</p>
<p>If you join the mailing list we use your email only to send Tropics news, and you can unsubscribe at any time. We do not sell your information. To see, correct or delete what we hold about you, email <a href="mailto:hello@trpcs.co">hello@trpcs.co</a>.</p>
<h2 id="terms">Terms of sale</h2>
<p>By ordering you confirm that the details you give are accurate and that you are authorised to use the payment method. Prices are in US dollars and exclude any import duties or taxes charged in your country.</p>
<p>We may cancel and refund an order if a piece is out of stock, mispriced or if we suspect fraud. Colours on screen can differ slightly from the garment, and garment-dyed pieces vary from one to the next.</p>
<p>Returns and refunds follow our <a href="shipping.html">shipping &amp; returns</a> policy. Nothing in these terms limits rights you have under consumer law where you live.</p>
<h2>Site content</h2>
<p>The Tropics name, logo, designs and site content belong to Tropics and may not be reused without permission. Film footage is licensed through Pexels.</p>
<h2>Contact</h2>
<p><a href="mailto:hello@trpcs.co">hello@trpcs.co</a></p>
</div>''')

PAGES["checkout.html"] = ("Checkout", "Review your Tropics bag and place your order.", "checkout", '''<section class="page"><h1 class="page-title">checkout</h1>
<div id="co-empty" hidden><p class="prose">Your bag is empty.</p><p style="margin-top:24px"><a class="btn" href="shop.html">Shop everything</a></p></div>
<div class="co" id="co-body">
  <div>
    <div id="co-pay" hidden>
      <p class="prose" style="margin-bottom:22px">Review your bag, then continue to our secure payment page.</p>
      <a class="btn" id="co-pay-link" href="#">Continue to payment</a>
    </div>
    <div id="co-reserve">
      <div class="notice"><b>Card checkout opens soon.</b> Until then, reserve your order here: fill this in, press the button and your email app opens with the order written out. Send it and we will reply with a secure payment link and hold your sizes for 48 hours.</div>
      <form id="co-form">
        <label class="field"><span>Full name</span><input name="name" required autocomplete="name"></label>
        <label class="field"><span>Email</span><input name="email" type="email" required autocomplete="email"></label>
        <label class="field"><span>Shipping address</span><textarea name="address" required autocomplete="street-address" style="min-height:90px"></textarea></label>
        <label class="field"><span>Order notes (optional)</span><input name="notes"></label>
        <button class="btn">Reserve my order by email</button>
        <p class="form-msg" id="co-msg" role="status"></p>
      </form>
    </div>
  </div>
  <div class="co-sum" id="co-sum"></div>
</div></section>''', "")

PAGES["404.html"] = ("Page not found", "That page has drifted off.", "info", f'''<section class="films-hero">{film("lineup", "", '<div class="col-title"><h1>wiped out.</h1><p>That page has drifted off. Paddle back in.</p><p style="margin-top:20px"><a class="btn" style="background:#f2e9d6;color:#1c1813" href="index.html">Back to shore</a></p></div>', True)}</section><style>.films-hero .film{{height:100%}}</style>''', "")

for fname, (title, desc, page, main, attrs) in PAGES.items():
    with open(os.path.join(OUT, fname), "w") as f:
        f.write(shell(fname, title, desc, page, main, attrs))

with open(os.path.join(OUT, "favicon.svg"), "w") as f:
    f.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#d8672f"/><path d="M8 44 A24 24 0 0 1 56 44 Z" fill="#f2e9d6"/><rect x="6" y="33" width="52" height="3" fill="#d8672f"/><rect x="6" y="26" width="52" height="2.4" fill="#d8672f"/><rect x="8" y="47" width="48" height="4" fill="#f2e9d6"/></svg>')
with open(os.path.join(OUT, "robots.txt"), "w") as f:
    f.write(f"User-agent: *\nAllow: /\nDisallow: /checkout.html\nSitemap: {SITE}/sitemap.xml\n")
with open(os.path.join(OUT, "sitemap.xml"), "w") as f:
    urls = [p for p in PAGES if p not in ("404.html", "checkout.html", "product.html")]
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{SITE}/{'' if u == 'index.html' else u}</loc></url>\n" for u in urls) + "</urlset>\n")
print("built", len(PAGES), "pages")
