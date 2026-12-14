/* TROPICS — stand-in product artwork.
   Draws each garment as a flat SVG from its shape, pattern and colours.
   When real product photos exist, replace garmentSVG() calls with <img> tags. */

(function () {
  let uid = 0;

  function mix(hex, to, t) {
    const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    const ch = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
    return "#" + [16, 8, 0].map(s => ch(s).toString(16).padStart(2, "0")).join("");
  }
  const dark = (c, t) => mix(c, "#1c1813", t);
  const light = (c, t) => mix(c, "#fff6e2", t);

  function shorts(L, f) {
    const h = 70 + L;
    return `M96 70 L304 70 L${304 + f} ${h} L${214} ${h} L200 196 L${186} ${h} L${96 - f} ${h} Z`;
  }

  const SHAPES = {
    tee: {
      d: "M132 62 Q200 94 268 62 L352 104 L380 198 L318 216 L308 178 L308 394 L92 394 L92 178 L82 216 L20 198 L48 104 Z",
      chest: [200, 200], lines: () => `<path d="M132 62 Q200 116 268 62"/><path d="M139 66 Q200 108 261 66" opacity=".5"/><path d="M92 384 H308" opacity=".5"/><path d="M308 178 L300 120 M92 178 L100 120" opacity=".45"/>`
    },
    hoodie: {
      d: "M140 84 L58 122 L16 338 L70 352 L100 214 L100 392 L300 392 L300 214 L330 352 L384 338 L342 122 L260 84 Q250 26 200 24 Q150 26 140 84 Z",
      chest: [200, 226],
      lines: c => `<path d="M140 84 Q150 26 200 24 Q250 26 260 84 Q200 142 140 84 Z" fill="${dark(c, .14)}"/><path d="M160 84 Q200 124 240 84 Q226 52 200 52 Q174 52 160 84Z" fill="${dark(c, .34)}" stroke="none"/><path d="M146 306 H254 L268 366 H132 Z" opacity=".7"/><path d="M100 376 H300" opacity=".6"/><path d="M22 318 L76 332 M378 318 L324 332" opacity=".5"/>`
    },
    ziphoodie: {
      d: "M140 84 L58 122 L16 338 L70 352 L100 214 L100 392 L300 392 L300 214 L330 352 L384 338 L342 122 L260 84 Q250 26 200 24 Q150 26 140 84 Z",
      chest: [152, 196],
      lines: (c, a) => `<path d="M140 84 Q150 26 200 24 Q250 26 260 84 Q200 142 140 84 Z" fill="${dark(c, .14)}"/><path d="M160 84 Q200 124 240 84 Q226 52 200 52 Q174 52 160 84Z" fill="${dark(c, .34)}" stroke="none"/><path d="M200 112 V392" stroke="${a}" stroke-width="3" stroke-dasharray="3 3"/><path d="M118 300 L160 300 L166 362 L112 362 Z M282 300 L240 300 L234 362 L288 362 Z" opacity=".6"/><path d="M100 376 H300" opacity=".6"/><path d="M22 318 L76 332 M378 318 L324 332" opacity=".5"/><text x="150" y="200" font-family="Anton, sans-serif" font-size="17" fill="${a}" stroke="none" text-anchor="middle">TROPICS</text>`
    },
    boardshort: { d: shorts(250, 16), L: 250, f: 16, lace: true },
    "boardshort-long": { d: shorts(290, 18), L: 290, f: 18, lace: true },
    trunk: { d: shorts(170, 24), L: 170, f: 24 },
    longshort: { d: shorts(300, 26), L: 300, f: 26, fly: true },
    bball: { d: shorts(256, 38), L: 256, f: 38, band: true },
    triangle: {
      d: "M70 268 L168 132 L196 272 Z M330 268 L232 132 L204 272 Z",
      lines: (c, a) => `<path d="M168 132 Q200 30 232 132" stroke="${dark(c, .1)}" stroke-width="3"/><path d="M28 274 H372" stroke="${dark(c, .1)}" stroke-width="3"/><path d="M28 274 q-10 14 -4 30 M372 274 q10 14 4 30" stroke="${dark(c, .1)}" stroke-width="3"/>`
    },
    bandeau: {
      d: "M52 176 Q126 160 186 196 Q200 204 214 196 Q274 160 348 176 L348 262 Q274 280 214 240 Q200 232 186 240 Q126 280 52 262 Z",
      lines: c => `<path d="M186 196 Q200 218 186 240 M214 196 Q200 218 214 240" /><rect x="188" y="198" width="24" height="40" rx="9" fill="${dark(c, .12)}"/>`
    },
    scoop: {
      d: "M108 128 L144 128 Q200 250 256 128 L292 128 L308 268 Q200 294 92 268 Z",
      lines: (c, a) => `<path d="M144 128 Q200 250 256 128" stroke="${a}" stroke-width="5"/><path d="M92 268 Q200 294 308 268" stroke="${a}" stroke-width="5"/><path d="M108 128 L92 268 M292 128 L308 268" stroke="${a}" stroke-width="4"/><path d="M108 128 Q112 60 126 40 M144 128 Q140 70 126 40 M292 128 Q288 60 274 40 M256 128 Q260 70 274 40" stroke="${a}" stroke-width="4"/>`
    },
    bottom: {
      d: "M74 150 L326 150 L318 204 Q246 226 226 318 L174 318 Q154 226 82 204 Z",
      lines: (c, a) => `<path d="M74 150 H326" stroke="${a}" stroke-width="5"/><path d="M82 204 Q154 226 174 318 M318 204 Q246 226 226 318" stroke="${a}" stroke-width="4"/>`
    },
    "bottom-high": {
      d: "M70 132 L330 132 L326 166 Q240 214 228 324 L172 324 Q160 214 74 166 Z",
      lines: c => `<path d="M70 144 H330" opacity=".5"/>`
    },
    "bottom-tie": {
      d: "M92 160 L308 160 L304 206 Q242 226 224 318 L176 318 Q158 226 96 206 Z",
      lines: c => `<g stroke="${dark(c, .1)}" stroke-width="3"><path d="M92 164 q-30 -34 -52 -10 q20 10 52 10 M92 164 q-40 6 -46 40 M92 164 q-22 24 -18 52"/><path d="M308 164 q30 -34 52 -10 q-20 10 -52 10 M308 164 q40 6 46 40 M308 164 q22 24 18 52"/></g>`
    }
  };

  function flower(x, y, r, col, rot) {
    let p = "";
    for (let i = 0; i < 5; i++) p += `<ellipse cx="${x}" cy="${y - r * .62}" rx="${r * .42}" ry="${r * .66}" transform="rotate(${rot + i * 72} ${x} ${y})"/>`;
    return `<g fill="${col}">${p}</g><circle cx="${x}" cy="${y}" r="${r * .2}" fill="${dark(col, .35)}"/>`;
  }

  function patternMarkup(p, s, base, acc) {
    const pat = p.pattern, cx = s.chest ? s.chest[0] : 200, cy = s.chest ? s.chest[1] : 200;
    if (pat === "stripe") {
      let o = "";
      for (let y = 40; y < 440; y += 44) o += `<rect x="0" y="${y}" width="400" height="18" fill="${acc}"/><rect x="0" y="${y + 24}" width="400" height="5" fill="${dark(base, .25)}"/>`;
      return o;
    }
    if (pat === "pinstripe") {
      let o = "";
      for (let x = 20; x < 400; x += 16) o += `<rect x="${x}" y="0" width="2" height="440" fill="${acc}" opacity=".6"/>`;
      return o;
    }
    if (pat === "hibiscus") {
      const pts = [[60, 90], [150, 60], [250, 100], [340, 70], [100, 170], [200, 150], [300, 180], [50, 250], [150, 240], [250, 260], [350, 250], [100, 330], [200, 320], [300, 340], [60, 400], [160, 400], [260, 410], [350, 400], [200, 240], [20, 160], [380, 150]];
      return pts.map((q, i) => flower(q[0], q[1], i % 3 === 0 ? 30 : 22, i % 4 === 1 ? light(base, .35) : acc, i * 37)).join("");
    }
    if (pat === "panel") {
      const h = 70 + s.L;
      return `<path d="M96 70 L132 70 L${118 - s.f} ${h} L${96 - s.f} ${h} Z M304 70 L268 70 L${282 + s.f} ${h} L${304 + s.f} ${h} Z" fill="${acc}"/><rect x="0" y="${h - 26}" width="400" height="8" fill="${acc}"/>`;
    }
    if (pat === "side") {
      const h = 70 + s.L, f = s.f;
      return `<path d="M96 70 L116 70 L${116 - f} ${h} L${96 - f} ${h} Z M304 70 L284 70 L${284 + f} ${h} L${304 + f} ${h} Z" fill="${acc}"/><path d="M122 70 L128 70 L${128 - f} ${h} L${122 - f} ${h} Z M278 70 L272 70 L${272 + f} ${h} L${278 + f} ${h} Z" fill="${acc}"/>` +
        (s.band ? `<text x="${250}" y="${h - 16}" font-family="Anton, sans-serif" font-size="20" fill="${acc}" text-anchor="middle">TROPICS</text>` : "");
    }
    if (pat === "sunset") {
      if (s.L) {
        const h = 70 + s.L, x = 132, y = h - 62;
        return `<rect x="0" y="${h - 22}" width="400" height="22" fill="${acc}"/><g><path d="M${x - 34} ${y} A34 34 0 0 1 ${x + 34} ${y} Z" fill="${acc}"/><rect x="${x - 40}" y="${y - 12}" width="80" height="4" fill="${base}"/><rect x="${x - 40}" y="${y - 22}" width="80" height="3" fill="${base}"/></g>`;
      }
      const c2 = mix(acc, "#e8c06a", .55), c3 = dark(acc, .25);
      return `<g transform="translate(${cx} ${cy + 26})"><path d="M-70 0 A70 70 0 0 1 70 0 Z" fill="${c2}"/><path d="M-52 0 A52 52 0 0 1 52 0 Z" fill="${acc}"/><path d="M-32 0 A32 32 0 0 1 32 0 Z" fill="${c3}"/><rect x="-80" y="-13" width="160" height="5" fill="${base}"/><rect x="-80" y="-27" width="160" height="4" fill="${base}"/><rect x="-80" y="-40" width="160" height="3" fill="${base}"/><text y="22" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="12" letter-spacing="3" fill="${acc}" text-anchor="middle">TROPICS · EST. 2024</text></g>`;
    }
    if (pat === "word") {
      return `<text x="${cx}" y="${cy + 8}" font-family="Anton, sans-serif" font-size="54" fill="${acc}" text-anchor="middle" letter-spacing="1">TROPICS</text>`;
    }
    if (pat === "arch") {
      const id = "arc" + (++uid);
      return `<defs><path id="${id}" d="M${cx - 86} ${cy + 16} Q${cx} ${cy - 46} ${cx + 86} ${cy + 16}"/></defs><text font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="3" fill="${acc}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">TROPICS</textPath></text><text x="${cx}" y="${cy + 38}" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="13" letter-spacing="4" fill="${acc}" text-anchor="middle">EST. 2024</text>`;
    }
    if (pat === "club") {
      return `<g font-family="Archivo, Arial, sans-serif" font-weight="900" fill="${acc}" text-anchor="middle"><text x="${cx}" y="${cy - 22}" font-size="30" letter-spacing="2">TROPICS</text><text x="${cx}" y="${cy + 6}" font-size="30" letter-spacing="2">SURF</text><text x="${cx}" y="${cy + 34}" font-size="30" letter-spacing="2">CLUB</text><text x="${cx}" y="${cy + 54}" font-size="10" letter-spacing="3">MEMBERS ONLY · EST. 2024</text></g>`;
    }
    if (pat === "pocket") {
      return `<path d="M228 168 H282 V214 L255 228 L228 214 Z" fill="${dark(base, .06)}" stroke="${dark(base, .3)}" stroke-width="1.5"/><rect x="238" y="178" width="34" height="12" fill="${acc}"/><text x="255" y="187" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="7" fill="${base}" text-anchor="middle">EST. 2024</text>`;
    }
    return "";
  }

  function shortsLines(s, base, acc) {
    const h = 70 + s.L, ln = dark(base, .32);
    let o = `<path d="M96 70 H304 V94 H96 Z" fill="${dark(base, .1)}" stroke="none"/><path d="M96 94 H304" stroke="${ln}"/><path d="M200 94 V196" stroke="${ln}" opacity=".7"/>`;
    if (s.lace) o += `<path d="M188 74 L212 90 M212 74 L188 90" stroke="${acc}" stroke-width="2.5"/><path d="M194 92 q-8 22 -2 40 M206 92 q8 22 2 40" stroke="${acc}" stroke-width="2.5"/>`;
    else if (s.fly) o += `<circle cx="200" cy="82" r="5" fill="${acc}" stroke="none"/><path d="M200 94 q16 40 -2 70" stroke="${ln}" opacity=".6"/><path d="M110 100 q26 6 30 40 M290 100 q-26 6 -30 40" stroke="${ln}" opacity=".6"/>`;
    else o += `<path d="M192 86 q-10 26 -4 44 M208 86 q10 26 4 44" stroke="${acc}" stroke-width="2.5"/><path d="M110 78 H290" stroke="${ln}" opacity=".35" stroke-dasharray="2 5"/>`;
    o += `<path d="M${96 - s.f + 2} ${h - 8} H184 M216 ${h - 8} H${304 + s.f - 2}" stroke="${ln}" opacity=".45"/>`;
    return o;
  }

  window.garmentSVG = function (p, colorIndex, cls) {
    const s = SHAPES[p.shape], c = p.colors[colorIndex || 0], base = c[1], acc = c[2];
    const id = "g" + (++uid), ln = dark(base, .34);
    const VB = { tee: "0 8 400 440", hoodie: "0 -12 400 440", ziphoodie: "0 -12 400 440", triangle: "40 2 320 352", bandeau: "30 33 340 374", scoop: "40 -8 320 352", bottom: "40 58 320 352", "bottom-high": "40 52 320 352", "bottom-tie": "20 41 360 396" };
    const vb = s.L ? `0 ${70 + s.L / 2 - 220} 400 440` : VB[p.shape];
    const full = `x="-100" y="-200" width="600" height="900"`;
    const mesh = p.shape === "bball" ? `<pattern id="${id}m" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.3" fill="${dark(base, .22)}"/></pattern>` : "";
    return `<svg class="${cls || ""}" viewBox="${vb}" role="img" aria-label="${p.name} in ${c[0]}" xmlns="http://www.w3.org/2000/svg">
<defs><clipPath id="${id}"><path d="${s.d}"/></clipPath>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6e2" stop-opacity=".2"/><stop offset=".5" stop-color="#fff6e2" stop-opacity="0"/><stop offset="1" stop-color="#2a1a08" stop-opacity=".2"/></linearGradient>${mesh}</defs>
<path d="${s.d}" fill="${base}"/>
<g clip-path="url(#${id})">${mesh ? `<rect ${full} fill="url(#${id}m)"/>` : ""}${patternMarkup(p, s, base, acc)}<rect ${full} fill="url(#${id}s)"/></g>
<g fill="none" stroke="${ln}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.L ? shortsLines(s, base, acc) : (s.lines ? s.lines(base, acc) : "")}</g>
<path d="${s.d}" fill="none" stroke="${ln}" stroke-width="1.6" stroke-linejoin="round"/>
</svg>`;
  };
})();
