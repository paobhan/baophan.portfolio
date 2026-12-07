/* Scene decoration: light string with glass bulbs, pine garland, bokeh, table props */
(function () {
  const svgURI = (s) => `url("data:image/svg+xml;utf8,${encodeURIComponent(s)}")`;

  /* ---------- procedural textures (SVG noise rendered as images) ---------- */
  const TEX = {
    leather: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.42' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 .12  0 0 0 0 .01  0 0 0 0 .01  0 0 0 -2.6 1.55'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`),
    mottle: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.012' numOctaves='4' seed='9'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 -.55'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`),
    scratches: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.004 .35' numOctaves='2' seed='2'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 .85  0 0 0 0 .7  0 0 0 4 -3.1'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`),
    paper: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 .45  0 0 0 0 .3  0 0 0 0 .12  0 0 0 -.9 .52'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`),
    paperStain: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='500' height='700'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.008' numOctaves='3' seed='3'/><feColorMatrix values='0 0 0 0 .55  0 0 0 0 .38  0 0 0 0 .15  0 0 0 1.3 -.62'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`),
    wood: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='800' height='240'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.003 .09' numOctaves='4' seed='12'/><feColorMatrix values='0 0 0 0 .05  0 0 0 0 .02  0 0 0 0 .01  0 0 0 2.4 -1.05'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`),
    knots: svgURI(`<svg xmlns='http://www.w3.org/2000/svg' width='900' height='500'><filter id='f'><feTurbulence type='turbulence' baseFrequency='.006 .03' numOctaves='2' seed='21'/><feColorMatrix values='0 0 0 0 .9  0 0 0 0 .55  0 0 0 0 .3  0 0 0 2 -1.35'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`)
  };
  const root = document.documentElement.style;
  for (const k in TEX) root.setProperty(`--tex-${k}`, TEX[k]);

  /* ---------- light string ---------- */
  function lightString() {
    const W = innerWidth, n = Math.max(7, Math.round(W / 115)), seg = W / n;
    const cols = ["#ff4b3e", "#ffcc4d", "#48d17a", "#4aa8ff", "#ff7ccd", "#ff9a3c"];
    let wire = "", wire2 = "", needles = "";
    const pts = [];
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, x1 = (i + 1) * seg, sag = 34 + (i % 3) * 6;
      wire += `M${x0},10 Q${(x0 + x1) / 2},${10 + sag * 2} ${x1},10 `;
      wire2 += `M${x0},12 Q${(x0 + x1) / 2},${12 + sag * 2} ${x1},12 `;
      // bulbs at 1/2 of each droop
      const t = 0.5, x = x0 + (x1 - x0) * t, y = 10 + sag; // quadratic midpoint
      pts.push({ x, y, c: cols[i % cols.length], r: (i % 2 ? 1 : -1) * (4 + (i % 4) * 2) });
    }
    // garland along the top edge
    for (let x = -10; x < W + 20; x += 9) {
      for (let k = 0; k < 3; k++) {
        const y = 6 + Math.sin(x / 50 + k) * 3 + (k - 1) * 5, a = (Math.sin(x * 7.3 + k * 11) * 60) | 0;
        const c = ["#1f4a31", "#2d6243", "#173a27", "#3a7552"][(x / 9 + k) & 3];
        needles += `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="9" ry="2.4" fill="${c}" transform="rotate(${a} ${x} ${y.toFixed(1)})"/>`;
      }
    }
    // pine cones & berries on the garland
    for (let x = 60; x < W; x += 190) {
      needles += `<g transform="translate(${x},14)"><ellipse rx="6" ry="9" fill="#6b3f1f"/><path d="M-5 -4h10M-6 0h12M-5 4h10" stroke="#3d2210" stroke-width="1.4"/></g>`;
      needles += `<circle cx="${x + 14}" cy="10" r="3.4" fill="#c4182b"/><circle cx="${x + 20}" cy="14" r="3" fill="#a3101f"/><circle cx="${x + 13}" cy="9" r="1" fill="#fff" opacity=".7"/>`;
    }
    const wrap = document.createElement("div");
    wrap.className = "lightstring";
    wrap.innerHTML =
      `<svg class="wire" width="${W}" height="120" viewBox="0 0 ${W} 120">` +
      `<path d="${wire}" stroke="#16130d" stroke-width="2.6" fill="none"/>` +
      `<path d="${wire2}" stroke="#2c271c" stroke-width="1.4" fill="none" stroke-dasharray="4 3"/>${needles}</svg>` +
      pts.map((p, i) =>
        `<span class="bulb" style="left:${p.x}px;top:${p.y - 2}px;--c:${p.c};--r:${p.r}deg;--d:${((i * 0.53) % 2.6).toFixed(2)}s">` +
        `<i class="cap"></i><i class="glass"></i><i class="halo"></i></span>`).join("");
    document.querySelector(".lightstring")?.remove();
    document.body.appendChild(wrap);
  }

  /* ---------- bokeh lights in the background ---------- */
  function bokeh() {
    const b = document.createElement("div");
    b.className = "bokeh";
    const cols = ["255,190,90", "255,90,70", "120,220,140", "120,180,255", "255,150,210"];
    let h = "";
    for (let i = 0; i < 26; i++) {
      const s = 30 + ((i * 37) % 90), x = (i * 61) % 100, y = (i * 29) % 45, c = cols[i % cols.length];
      h += `<i style="width:${s}px;height:${s}px;left:${x}%;top:${y}%;background:radial-gradient(circle, rgba(${c},.55), rgba(${c},.12) 60%, transparent 70%);animation-delay:${(i % 7) * 0.6}s"></i>`;
    }
    b.innerHTML = h;
    document.body.prepend(b);
  }

  /* ---------- table props ---------- */
  const PROPS = {
    candle: `<svg viewBox="0 0 120 260"><defs><radialGradient id="fl" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff7c4"/><stop offset=".45" stop-color="#ffc847"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
      <linearGradient id="wax" x1="0" x2="1"><stop offset="0" stop-color="#d9cdb0"/><stop offset=".35" stop-color="#fff6e0"/><stop offset="1" stop-color="#b8a888"/></linearGradient>
      <linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1e"/><stop offset=".3" stop-color="#f1d27a"/><stop offset=".6" stop-color="#b48a32"/><stop offset="1" stop-color="#5e4315"/></linearGradient></defs>
      <ellipse cx="60" cy="246" rx="52" ry="10" fill="url(#brass)"/><ellipse cx="60" cy="242" rx="44" ry="7" fill="#e8c46a"/>
      <rect x="48" y="214" width="24" height="28" fill="url(#brass)"/><ellipse cx="60" cy="214" rx="26" ry="6" fill="url(#brass)"/>
      <rect x="38" y="110" width="44" height="104" rx="4" fill="url(#wax)"/>
      <path d="M38 118c6 4 6 18 2 26M70 112c-2 10 4 16 4 30" stroke="#efe2c2" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="112" rx="22" ry="5" fill="#f3e8cc"/><path d="M60 108v-10" stroke="#222" stroke-width="2"/>
      <g class="flame"><ellipse cx="60" cy="70" rx="26" ry="40" fill="url(#fl)" opacity=".55"/><path d="M60 46c10 16 12 30 0 52-12-22-10-36 0-52z" fill="#ffd25a"/><path d="M60 64c5 9 6 18 0 30-6-12-5-21 0-30z" fill="#fff6c8"/></g></svg>`,
    bauble: (c1, c2) => `<svg viewBox="0 0 100 120"><defs><radialGradient id="b${c1.slice(1)}" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".12" stop-color="${c1}"/><stop offset=".8" stop-color="${c2}"/><stop offset="1" stop-color="#1a0606"/></radialGradient>
      <linearGradient id="cap${c1.slice(1)}" x1="0" x2="1"><stop offset="0" stop-color="#6e541b"/><stop offset=".4" stop-color="#f6dc86"/><stop offset="1" stop-color="#5a4214"/></linearGradient></defs>
      <path d="M50 4c-8 0-8 10 0 10s8-10 0-10z" fill="none" stroke="#c9a24a" stroke-width="2"/>
      <rect x="40" y="13" width="20" height="12" rx="2" fill="url(#cap${c1.slice(1)})"/><path d="M42 16h16M42 20h16" stroke="#6e541b" stroke-width="1"/>
      <circle cx="50" cy="68" r="44" fill="url(#b${c1.slice(1)})"/>
      <path d="M10 62q40 14 80 0M8 76q42 14 84 0" stroke="#f1d27a" stroke-width="3" fill="none" opacity=".85"/>
      <path d="M14 69q36 12 72 0" stroke="#fff3c0" stroke-width="1.5" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
      <ellipse cx="34" cy="46" rx="10" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 34 46)"/></svg>`,
    cane: `<svg viewBox="0 0 80 240"><defs><clipPath id="cc"><path d="M30 236V60a22 22 0 0 1 44 0v14h-16V60a6 6 0 0 0-12 0v176z"/></clipPath></defs>
      <path d="M30 236V60a22 22 0 0 1 44 0v14h-16V60a6 6 0 0 0-12 0v176z" fill="#fff6ef"/>
      <g clip-path="url(#cc)">${Array.from({ length: 20 }, (_, i) => `<path d="M0 ${i * 16 + 20}l90 -40v10l-90 40z" fill="#d3172b"/>`).join("")}<path d="M28 0h8v240h-8z" fill="#fff" opacity=".35"/></g>
      <path d="M30 236V60a22 22 0 0 1 44 0v14h-16V60a6 6 0 0 0-12 0v176z" fill="none" stroke="#8c1020" stroke-width="1.2"/></svg>`,
    sprig: `<svg viewBox="0 0 320 200"><path d="M10 180C90 140 180 90 310 20" stroke="#4b2d16" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${Array.from({ length: 46 }, (_, i) => { const t = i / 46, x = 10 + t * 300, y = 180 - t * 160 - Math.sin(t * 3) * 14, s = i % 2 ? 1 : -1;
        return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(s * 14).toFixed(0)} ${-30 + s * 4}" stroke="${["#1d4a30", "#2c6545", "#173b27"][i % 3]}" stroke-width="4" stroke-linecap="round"/>`; }).join("")}
      ${Array.from({ length: 22 }, (_, i) => { const t = i / 22, x = 14 + t * 290, y = 176 - t * 158; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${i % 2 ? 26 : -12} ${i % 2 ? 6 : 26}" stroke="#2f6b48" stroke-width="3.5" stroke-linecap="round"/>`; }).join("")}
      <circle cx="210" cy="70" r="9" fill="#c4182b"/><circle cx="224" cy="80" r="8" fill="#a3101f"/><circle cx="206" cy="66" r="2.5" fill="#fff" opacity=".7"/></svg>`,
    mug: `<svg viewBox="0 0 200 220"><defs><linearGradient id="mg" x1="0" x2="1"><stop offset="0" stop-color="#5c1216"/><stop offset=".35" stop-color="#b83a33"/><stop offset="1" stop-color="#4a0d10"/></linearGradient></defs>
      <g class="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"><path d="M70 60c-14-16 14-24 0-44"/><path d="M100 56c-14-16 14-24 0-44"/><path d="M130 60c-14-16 14-24 0-44"/></g>
      <ellipse cx="100" cy="206" rx="80" ry="12" fill="#000" opacity=".35"/>
      <path d="M150 110c40 0 40 60 0 60" stroke="url(#mg)" stroke-width="16" fill="none"/>
      <path d="M40 80h120v110c0 14-12 22-26 22H66c-14 0-26-8-26-22z" fill="url(#mg)"/>
      <ellipse cx="100" cy="80" rx="60" ry="12" fill="#3a1d10"/><ellipse cx="100" cy="82" rx="52" ry="8" fill="#6b3a1c"/>
      <path d="M56 120h88M56 160h88" stroke="#f4e7c9" stroke-width="5" stroke-dasharray="10 8"/>
      <path d="M100 128l6 12h13l-10 8 4 13-13-8-13 8 4-13-10-8h13z" fill="#e8c977"/></svg>`,
    gift: `<svg viewBox="0 0 200 190"><defs><linearGradient id="gb" x1="0" x2="1"><stop offset="0" stop-color="#173a27"/><stop offset=".5" stop-color="#2f5a40"/><stop offset="1" stop-color="#10241a"/></linearGradient></defs>
      <rect x="20" y="70" width="160" height="110" fill="url(#gb)"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${40 + i * 18}" cy="${95 + (i % 3) * 28}" r="3" fill="#e8c977"/>`).join("")}
      <rect x="10" y="50" width="180" height="30" fill="#2f5a40"/><rect x="88" y="50" width="24" height="130" fill="#c4182b"/><rect x="10" y="58" width="180" height="14" fill="#c4182b" opacity=".85"/>
      <path d="M100 52c-40-40-70-10-40 0zM100 52c40-40 70-10 40 0z" fill="#d3172b" stroke="#7a0f18" stroke-width="2"/><circle cx="100" cy="50" r="9" fill="#a3101f"/>
      <rect x="130" y="100" width="40" height="26" rx="3" fill="#f4e7c9" transform="rotate(-8 150 113)"/><text x="134" y="118" font-family="serif" font-size="11" fill="#8e1f24" transform="rotate(-8 150 113)">for you</text></svg>`,
    cookie: `<svg viewBox="0 0 140 150"><path d="M70 10c16 0 24 12 22 26 20-6 34 4 30 16-4 10-18 12-26 10 4 18 10 40 6 60-4 16-18 16-24 6l-8-16-8 16c-6 10-20 10-24-6-4-20 2-42 6-60-8 2-22 0-26-10-4-12 10-22 30-16-2-14 6-26 22-26z" fill="#b5652b" stroke="#7a3f16" stroke-width="2"/>
      <path d="M40 56q10-4 14 2M86 58q10-6 14 0M58 104q12 4 24 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="62" cy="30" r="3" fill="#2b1d14"/><circle cx="78" cy="30" r="3" fill="#2b1d14"/>
      <path d="M62 40q8 6 16 0" stroke="#fff" stroke-width="2.5" fill="none"/><circle cx="70" cy="70" r="4" fill="#c4182b"/><circle cx="70" cy="86" r="4" fill="#2f8a4a"/></svg>`
  };

  function props() {
    const box = document.createElement("div");
    box.className = "props";
    box.innerHTML =
      `<div class="runner"></div>` +
      `<div class="prop sprig-l">${PROPS.sprig}</div><div class="prop sprig-r">${PROPS.sprig}</div>` +
      `<div class="prop candle">${PROPS.candle}</div><div class="candle-glow"></div>` +
      `<div class="prop mug">${PROPS.mug}</div>` +
      `<div class="prop gift">${PROPS.gift}</div>` +
      `<div class="prop cane">${PROPS.cane}</div>` +
      `<div class="prop cookie">${PROPS.cookie}</div>` +
      `<div class="prop b1">${PROPS.bauble("#ff5a4a", "#9b1420")}</div>` +
      `<div class="prop b2">${PROPS.bauble("#ffd76a", "#a7741a")}</div>` +
      `<div class="prop b3">${PROPS.bauble("#5fd38a", "#155b31")}</div>` +
      Array.from({ length: 18 }, (_, i) => `<i class="confetti" style="left:${(i * 53) % 100}%;top:${55 + ((i * 31) % 40)}%;transform:rotate(${i * 47}deg);background:${["#e8c977", "#c4182b", "#f4e7c9", "#2f8a4a"][i % 4]}"></i>`).join("");
    const stage = document.querySelector(".stage") || document.body;
    stage.prepend(box);
  }


  /* ---------- pseudo-3D bevel for flat SVG shapes ---------- */
  function filters() {
    if (document.getElementById("bv")) return;
    const f = (id, sd, sc) => `<filter id="${id}" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">` +
      `<feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="b"/>` +
      `<feDiffuseLighting in="b" surfaceScale="${sc}" diffuseConstant="1.15" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="38"/></feDiffuseLighting>` +
      `<feComposite in="d" in2="SourceAlpha" operator="in" result="d2"/>` +
      `<feComposite in="SourceGraphic" in2="d2" operator="arithmetic" k1="1.45" k2="0" k3="0" k4="0" result="lit"/>` +
      `<feSpecularLighting in="b" surfaceScale="${sc}" specularConstant=".75" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting>` +
      `<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>` +
      `<feComposite in="lit" in2="s2" operator="arithmetic" k2="1" k3=".55"/></filter>`;
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("width", "0"); s.setAttribute("height", "0"); s.style.position = "absolute";
    s.innerHTML = `<defs>${f("bv", 3.2, 5)}${f("bvs", 1.6, 3)}</defs>`;
    document.body.prepend(s);
  }
  function shade(root) {
    filters();
    const sets = [
      [".prop:not(.sprig-l):not(.sprig-r) svg", "bv"],
      [".dish svg, .dish-head svg", "bvs"],
      [".wreath", "bvs"]
    ];
    for (const [sel, id] of sets) {
      (root || document).querySelectorAll(sel).forEach((svg) => {
        svg.querySelectorAll("path,circle,ellipse,rect").forEach((el) => {
          if (el.closest(".flame,.steam,clipPath,defs")) return;
          if ((el.getAttribute("fill") || "") === "none") return;
          el.setAttribute("filter", `url(#${id})`);
        });
      });
    }
  }

  window.DECOR = { shade, init() { bokeh(); lightString(); if (document.querySelector('.stage')) props(); shade(); let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(lightString, 200); }); } };
})();
