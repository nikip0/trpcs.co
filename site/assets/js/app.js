/* TROPICS — site behaviour: bag, product pages, film playback, forms. */
(function () {
  const T = window.TROPICS, C = T.config;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const money = n => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
  const byId = id => T.products.find(p => p.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const page = document.body.dataset.page;
  const typeName = p => T.collections[p.col].types[p.type];

  /* ---------------- film playback ---------------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let filmOn = localStorage.getItem("tropics-film") ? localStorage.getItem("tropics-film") === "on" : !reduce;
  const io = new IntersectionObserver(es => es.forEach(e => {
    e.target.dataset.vis = e.isIntersecting ? "1" : "";
    syncVideo(e.target);
  }), { threshold: 0.15 });
  function syncVideo(v) {
    if (filmOn && v.dataset.vis) { const p = v.play(); if (p) p.catch(() => {}); }
    else v.pause();
  }
  function watchVideos(root) { $$(".film video", root).forEach(v => { v.muted = true; io.observe(v); }); }
  function applyFilm() {
    document.body.classList.toggle("film-off", !filmOn);
    $$("[data-film-toggle]").forEach(b => { b.textContent = "Film: " + (filmOn ? "On" : "Off"); b.setAttribute("aria-pressed", filmOn); });
    $$(".film video").forEach(syncVideo);
  }
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-film-toggle]")) return;
    filmOn = !filmOn; localStorage.setItem("tropics-film", filmOn ? "on" : "off"); applyFilm();
  });
  const filmHTML = (id, extra) => `<div class="film ${extra || ""}"><img class="still" src="assets/img/${id}.jpg" alt="" loading="lazy"><video muted loop playsinline preload="none" poster="assets/img/${id}.jpg" src="assets/video/${id}.mp4"></video><span class="scratch"></span></div>`;

  /* ---------------- bag ---------------- */
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem("tropics-bag")) || []; } catch (e) { bag = []; }
  bag = bag.filter(l => byId(l.id));
  const saveBag = () => localStorage.setItem("tropics-bag", JSON.stringify(bag));
  const bagCount = () => bag.reduce((n, l) => n + l.qty, 0);
  const bagTotal = () => bag.reduce((n, l) => n + l.qty * byId(l.id).price, 0);
  const shipping = () => (bagTotal() >= C.freeShippingOver || !bag.length ? 0 : C.flatShipping);

  function addToBag(id, color, size) {
    const l = bag.find(x => x.id === id && x.color === color && x.size === size);
    if (l) l.qty = Math.min(l.qty + 1, 10); else bag.push({ id, color, size, qty: 1 });
    saveBag(); renderBag();
  }
  function renderBag() {
    $$("[data-bag-count]").forEach(e => e.textContent = bagCount());
    const box = $("#bag-items");
    if (box) {
      box.innerHTML = bag.length ? bag.map((l, i) => {
        const p = byId(l.id);
        return `<div class="line"><a class="line-img" href="product.html?id=${p.id}">${garmentSVG(p, l.color)}</a>
          <div><b><a href="product.html?id=${p.id}">${esc(p.name)}</a></b><small>${esc(p.colors[l.color][0])} · Size ${esc(l.size)}</small>
          <div class="qty"><button data-q="${i}:-1" aria-label="Remove one">–</button><span>${l.qty}</span><button data-q="${i}:1" aria-label="Add one">+</button></div></div>
          <div class="line-end"><b>${money(p.price * l.qty)}</b><button data-rm="${i}">Remove</button></div></div>`;
      }).join("") : `<div class="bag-empty">Your bag is empty.<br><a href="shop.html">Shop everything</a></div>`;
      const left = C.freeShippingOver - bagTotal();
      $("#bag-ship-txt").textContent = !bag.length ? `Free US shipping over ${money(C.freeShippingOver)}` : left > 0 ? `${money(left)} away from free US shipping` : "You have free US shipping";
      $("#bag-ship-bar").style.width = Math.min(100, bagTotal() / C.freeShippingOver * 100) + "%";
      $("#bag-total").textContent = money(bagTotal());
      $("#bag-checkout").style.display = bag.length ? "" : "none";
    }
    if (page === "checkout") renderCheckout();
  }
  function openBag(o) {
    $("#bag").classList.toggle("open", o); $("#scrim").classList.toggle("open", o);
    $("#bag").setAttribute("aria-hidden", !o);
    if (o) $("#bag-close").focus();
  }
  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("[data-open-bag]")) { e.preventDefault(); openBag(true); }
    if (t.closest("#bag-close") || t.id === "scrim") openBag(false);
    const q = t.closest("[data-q]"), rm = t.closest("[data-rm]");
    if (q) { const [i, d] = q.dataset.q.split(":").map(Number); bag[i].qty += d; if (bag[i].qty < 1) bag.splice(i, 1); else bag[i].qty = Math.min(bag[i].qty, 10); saveBag(); renderBag(); }
    if (rm) { bag.splice(+rm.dataset.rm, 1); saveBag(); renderBag(); }
    if (t.closest("[data-menu]")) $("#sheet").classList.add("open");
    if (t.closest("[data-menu-close]") || t.closest("#sheet a")) $("#sheet").classList.remove("open");
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    openBag(false); $("#sheet").classList.remove("open"); closeLB();
  });
  addEventListener("storage", e => { if (e.key === "tropics-bag") { try { bag = JSON.parse(e.newValue) || []; } catch (x) { bag = []; } renderBag(); } });

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------------- cards & grids ---------------- */
  function card(p) {
    const alt = p.colors.length > 1;
    return `<a class="card rv ${alt ? "has-alt" : ""}" href="product.html?id=${p.id}">
      ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
      <div class="card-img">${garmentSVG(p, 0, "main")}${alt ? garmentSVG(p, 1, "alt") : ""}</div>
      <div class="card-meta"><b>${esc(p.name)}</b><span>${money(p.price)} · ${p.colors.length} colour${p.colors.length > 1 ? "s" : ""}</span></div></a>`;
  }
  const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  const reveal = root => $$(".rv:not(.in)", root).forEach(e => rvIO.observe(e));

  /* ---------------- home ---------------- */
  function initHome() {
    if (!$("#home-beach")) return;
    const pick = ids => ids.map(byId).map(card).join("");
    $("#home-beach").innerHTML = pick(["hibiscus-triangle-top", "dawn-patrol-boardshort", "paradiso-print-trunk", "shorebreak-bandeau-top", "stripe-scallop-boardshort", "volley-swim-trunk"]);
    $("#home-post").innerHTML = pick(["boxy-sunfade-hoodie", "sunset-league-short", "boxy-sunrise-tee", "jetty-long-short", "tropics-arch-hoodie", "court-mesh-short"]);
  }

  /* ---------------- collection ---------------- */
  function initCollection() {
    const key = document.body.dataset.collection, col = T.collections[key];
    const filters = col ? { all: "All", ...col.types } : { all: "All", beachwear: "Beachwear", "post-beach": "Post Beach" };
    const pool = col ? T.products.filter(p => p.col === key) : T.products;
    const breakFilm = key === "beachwear" ? "lineup" : key === "post-beach" ? "silhouette" : "barrel";
    const breakLine = key === "beachwear" ? ["salt first.", "Board shorts · Swim trunks · Bikinis"] : key === "post-beach" ? ["then the rest of the day.", "Hoodies · Tees · Long shorts · Basketball shorts"] : ["before & after the water.", "Tropics · Est. 2024"];
    let cur = new URLSearchParams(location.search).get("type");
    if (!filters[cur]) cur = "all";
    const bar = $("#filters"), grid = $("#grid");
    function draw() {
      const list = cur === "all" ? pool : pool.filter(p => (col ? p.type : p.col) === cur);
      bar.innerHTML = Object.entries(filters).map(([k, v]) => `<button data-f="${k}" aria-pressed="${k === cur}">${v}</button>`).join("") + `<span class="count">${list.length} piece${list.length === 1 ? "" : "s"}</span>`;
      let html = "";
      list.forEach((p, i) => {
        html += card(p);
        if (i === 5 && list.length > 6) html += `<div class="grid-break">${filmHTML(breakFilm).replace("</div>", `<div class="break-txt"><p>${breakLine[0]}<small>${breakLine[1]}</small></p></div></div>`)}</div>`;
      });
      grid.innerHTML = html;
      const fb = $(".grid-break .film", grid); if (fb) fb.style.height = "100%";
      watchVideos(grid); applyFilm(); reveal(grid);
    }
    bar.addEventListener("click", e => {
      const b = e.target.closest("[data-f]"); if (!b) return;
      cur = b.dataset.f;
      history.replaceState(null, "", cur === "all" ? location.pathname : "?type=" + cur);
      draw();
    });
    draw();
  }

  /* ---------------- product ---------------- */
  function initProduct() {
    const p = byId(new URLSearchParams(location.search).get("id"));
    const root = $("#pdp");
    if (!p) {
      root.outerHTML = `<section class="page"><h1 class="page-title">washed out.</h1><p class="prose">We could not find that piece. It may have sold through or the link is off.</p><p style="margin-top:24px"><a class="btn" href="shop.html">Shop everything</a></p></section>`;
      return;
    }
    const col = T.collections[p.col], sizes = p.sizes.split(" ");
    let color = 0, size = null;
    document.title = `${p.name} · Tropics`;
    const m = $('meta[name="description"]'); if (m) m.content = p.desc;
    const fitRow = p.col === "post-beach" && (p.type === "hoodies" || p.type === "tees") ? "Cut boxy and oversized on purpose. Take your usual size for the intended fit, or size down for a regular fit." : p.type === "bikinis" ? "True to size. Between sizes, take the larger for tops and the smaller for bottoms." : "True to size with room in the leg. Between sizes, size down.";
    root.innerHTML = `
      <div class="pdp-stage" id="stage"></div>
      <div class="pdp-info">
        <p class="crumbs"><a href="${p.col}.html">${col.name}</a> / <a href="${p.col}.html?type=${p.type}">${typeName(p)}</a></p>
        <h1>${esc(p.name)}</h1>
        <p class="pdp-price">${money(p.price)} ${C.currency}</p>
        <p class="pdp-desc">${esc(p.desc)}</p>
        <div class="opt"><div class="opt-label"><span>Colour: <b id="color-name"></b></span></div><div class="colors" id="colors"></div></div>
        <div class="opt"><div class="opt-label"><span>Select size</span><a href="size-guide.html">Size guide</a></div><div class="sizes" id="sizes"></div></div>
        <button class="btn wide pdp-add" id="add">Add to bag</button>
        <p class="pdp-note" id="note" role="status"></p>
        <div class="acc">
          <details open><summary>Details</summary><div class="acc-body"><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div></details>
          <details><summary>Sizing</summary><div class="acc-body">${fitRow} Full measurements are in the <a href="size-guide.html" style="border-bottom:1px solid">size guide</a>.</div></details>
          <details><summary>Care instructions</summary><div class="acc-body"><ul>${T.care[p.care].map(d => `<li>${d}</li>`).join("")}</ul></div></details>
          <details><summary>Shipping &amp; returns</summary><div class="acc-body">Ships in 2 to 4 business days. Free US shipping over ${money(C.freeShippingOver)}, flat ${money(C.flatShipping)} under. Returns accepted within 30 days, unworn with tags. Swimwear must have the hygiene liner intact. See <a href="shipping.html" style="border-bottom:1px solid">shipping &amp; returns</a>.</div></details>
        </div>
      </div>`;
    function draw() {
      $("#stage").innerHTML = garmentSVG(p, color);
      $("#color-name").textContent = p.colors[color][0];
      $("#colors").innerHTML = p.colors.map((c, i) => `<button data-c="${i}" aria-pressed="${i === color}"><i style="background:${c[1]}"></i>${esc(c[0])}</button>`).join("");
      $("#sizes").innerHTML = sizes.map(s => `<button data-s="${s}" aria-pressed="${s === size}">${s}</button>`).join("");
    }
    root.addEventListener("click", e => {
      const c = e.target.closest("[data-c]"), s = e.target.closest("[data-s]");
      if (c) { color = +c.dataset.c; draw(); }
      if (s) { size = s.dataset.s; $("#note").textContent = ""; draw(); }
      if (e.target.closest("#add")) {
        if (!size) { $("#note").textContent = "Pick a size first."; return; }
        addToBag(p.id, color, size); toast(`${p.name} added to bag`); openBag(true);
      }
    });
    draw();
    $("#pairs").innerHTML = p.pair.map(byId).filter(Boolean).map(card).join("");
    $("#pairs-wrap").hidden = false;
  }

  /* ---------------- checkout ---------------- */
  function orderText() {
    return bag.map(l => { const p = byId(l.id); return `${l.qty} x ${p.name} / ${p.colors[l.color][0]} / Size ${l.size} / ${money(p.price * l.qty)}`; }).join("\n") +
      `\n\nSubtotal: ${money(bagTotal())}\nShipping: ${shipping() ? money(shipping()) : "Free"}\nTotal: ${money(bagTotal() + shipping())} ${C.currency}`;
  }
  function renderCheckout() {
    const sum = $("#co-sum"); if (!sum) return;
    $("#co-empty").hidden = !!bag.length; $("#co-body").hidden = !bag.length;
    sum.innerHTML = bag.map(l => { const p = byId(l.id); return `<div class="line"><div class="line-img">${garmentSVG(p, l.color)}</div><div><b>${esc(p.name)}</b><small>${esc(p.colors[l.color][0])} · Size ${esc(l.size)} · Qty ${l.qty}</small></div><div class="line-end"><b>${money(p.price * l.qty)}</b></div></div>`; }).join("") +
      `<div class="co-row" style="margin-top:12px"><span>Subtotal</span><span>${money(bagTotal())}</span></div><div class="co-row"><span>US shipping</span><span>${shipping() ? money(shipping()) : "Free"}</span></div><div class="co-row total"><span>Total</span><span>${money(bagTotal() + shipping())} ${C.currency}</span></div>`;
  }
  function initCheckout() {
    const pay = $("#co-pay"), res = $("#co-reserve");
    if (C.checkoutUrl) { pay.hidden = false; res.hidden = true; $("#co-pay-link").href = C.checkoutUrl; }
    renderCheckout();
    $("#co-form").addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const body = `Order reservation\n\n${orderText()}\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nShip to: ${f.get("address")}\nNotes: ${f.get("notes") || "-"}`;
      location.href = `mailto:${C.contactEmail}?subject=${encodeURIComponent("Order reservation · Tropics")}&body=${encodeURIComponent(body)}`;
      $("#co-msg").textContent = "Your email app should now be open with the order written out. Press send and we will reply with a secure payment link.";
    });
  }

  /* ---------------- forms ---------------- */
  document.addEventListener("submit", async e => {
    const f = e.target;
    if (f.matches("[data-signup]")) {
      e.preventDefault();
      const email = f.email.value.trim(), msg = f.parentElement.querySelector(".form-msg");
      if (C.newsletterEndpoint) {
        try {
          const r = await fetch(C.newsletterEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email }) });
          if (!r.ok) throw 0;
          msg.textContent = "You're on the list. See you out there."; f.reset();
        } catch (x) { msg.textContent = `That did not go through. Email ${C.contactEmail} and we will add you.`; }
      } else {
        location.href = `mailto:${C.contactEmail}?subject=${encodeURIComponent("Add me to the Tropics list")}&body=${encodeURIComponent("Please add " + email + " to the Tropics mailing list.")}`;
        msg.textContent = "Your email app should now be open. Press send to join the list.";
      }
    }
    if (f.matches("[data-contact]")) {
      e.preventDefault();
      const d = new FormData(f);
      location.href = `mailto:${C.contactEmail}?subject=${encodeURIComponent(d.get("topic") + " · " + d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\n" + d.get("name") + "\n" + d.get("email") + (d.get("order") ? "\nOrder: " + d.get("order") : ""))}`;
      $("#contact-msg").textContent = "Your email app should now be open with your message. Press send and we will reply within two business days.";
    }
  });

  /* ---------------- film lightbox ---------------- */
  let lbIndex = 0;
  function openLB(i) {
    lbIndex = (i + T.films.length) % T.films.length;
    const f = T.films[lbIndex], lb = $("#lb");
    $("#lb-stage").innerHTML = `<div class="film"><video src="assets/video/${f.id}.mp4" poster="assets/img/${f.id}.jpg" muted loop playsinline autoplay></video><span class="scratch"></span><div class="film-tc"><i></i>${f.note}</div></div>`;
    $("#lb-title").textContent = f.title;
    lb.classList.add("open"); $("#lb-close").focus();
  }
  function closeLB() { const lb = $("#lb"); if (!lb || !lb.classList.contains("open")) return; lb.classList.remove("open"); $("#lb-stage").innerHTML = ""; }
  document.addEventListener("click", e => {
    const r = e.target.closest("[data-reel]");
    if (r) openLB(T.films.findIndex(f => f.id === r.dataset.reel));
    if (e.target.closest("#lb-close") || e.target.id === "lb") closeLB();
    if (e.target.closest("#lb-prev")) openLB(lbIndex - 1);
    if (e.target.closest("#lb-next")) openLB(lbIndex + 1);
  });
  document.addEventListener("keydown", e => {
    if (!$("#lb").classList.contains("open")) return;
    if (e.key === "ArrowLeft") openLB(lbIndex - 1);
    if (e.key === "ArrowRight") openLB(lbIndex + 1);
  });
  function initReels() {
    $$("[data-reels]").forEach(box => {
      box.innerHTML = T.films.map(f => `<button class="reel" data-reel="${f.id}" aria-label="Play ${f.title}">${filmHTML(f.id)}<span class="reel-cap"><span>${f.title}</span><span>${f.note}</span></span></button>`).join("");
    });
  }

  /* ---------------- chrome ---------------- */
  function onScroll() { document.body.classList.toggle("at-top", scrollY < 60); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const foot = $(".foot");
  if (foot) new IntersectionObserver(es => document.body.classList.toggle("at-foot", es[0].isIntersecting), { threshold: 0.02 }).observe(foot);
  $$("[data-year]").forEach(e => e.textContent = new Date().getFullYear());

  initReels();
  if (page === "home") initHome();
  if (page === "collection") initCollection();
  if (page === "product") initProduct();
  if (page === "checkout") initCheckout();
  renderBag(); watchVideos(); applyFilm(); reveal();
})();
