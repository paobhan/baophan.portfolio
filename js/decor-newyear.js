/* New Year's Eve scene: city skyline, fireworks, party lights, foil balloons, champagne table, confetti.
   Replaces the Christmas scene in decor.js when THEME is "newyear". */
(function () {
  if (!window.THEME || !THEME.newyear) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const uri = (s) => `url("data:image/svg+xml;utf8,${encodeURIComponent(s)}")`;
  const rnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const div = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html || ""; return d; };

  /* ---------- skyline: two rows of buildings, some windows lit ---------- */
  function skyline(seed, minH, maxH, fill, lit, density) {
    const r = rnd(seed), W = 1600, H = 420; let x = 0, o = "";
    while (x < W) {
      const w = 44 + r() * 74, h = minH + r() * (maxH - minH), y = H - h, k = r();
      o += `<rect x='${x.toFixed(0)}' y='${y.toFixed(0)}' width='${(w + 1).toFixed(0)}' height='${h.toFixed(0)}' fill='${fill}'/>`;
      if (k < .2) o += `<path d='M${(x + w * .2).toFixed(0)} ${y.toFixed(0)}l${(w * .3).toFixed(0)} -34l${(w * .3).toFixed(0)} 34z' fill='${fill}'/>`;
      else if (k < .42) o += `<rect x='${(x + w * .46).toFixed(0)}' y='${(y - 46).toFixed(0)}' width='3' height='48' fill='${fill}'/><circle cx='${(x + w * .46 + 1.5).toFixed(0)}' cy='${(y - 46).toFixed(0)}' r='3' fill='#ff6f8f'/>`;
      else if (k < .6) o += `<rect x='${(x + w * .18).toFixed(0)}' y='${(y - 16).toFixed(0)}' width='${(w * .62).toFixed(0)}' height='18' fill='${fill}'/>`;
      for (let wy = y + 12; wy < H - 6; wy += 15) for (let wx = x + 8; wx < x + w - 9; wx += 13)
        if (r() < density) o += `<rect x='${wx.toFixed(0)}' y='${wy.toFixed(0)}' width='6' height='8' fill='${lit[(r() * lit.length) | 0]}' opacity='${(.45 + r() * .5).toFixed(2)}'/>`;
      x += w;
    }
    return uri(`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}'>${o}</svg>`);
  }

  function sky() {
    const box = div("nysky", `<i class="stars"></i><canvas class="fw"></canvas><i class="city far"></i><i class="city near"></i>`);
    const r = rnd(77);
    box.querySelector(".stars").style.backgroundImage = uri(`<svg xmlns='http://www.w3.org/2000/svg' width='900' height='520'>${Array.from({ length: 110 }, () =>
      `<circle cx='${(r() * 900).toFixed(0)}' cy='${(r() * 520).toFixed(0)}' r='${(.5 + r() * 1.2).toFixed(1)}' fill='#fff' opacity='${(.25 + r() * .6).toFixed(2)}'/>`).join("")}</svg>`);
    box.querySelector(".far").style.backgroundImage = skyline(41, 120, 300, "#2b2a63", ["#ffd98a", "#ffb7a0"], .16);
    box.querySelector(".near").style.backgroundImage = skyline(9, 60, 200, "#14133a", ["#ffd98a", "#ffe9b8", "#ff9fb4", "#9fc4ff"], .3);
    document.body.prepend(box);
    return box.querySelector("canvas");
  }

  /* ---------- fireworks behind the book ---------- */
  function fireworks(cv) {
    const ctx = cv.getContext("2d"), COL = ["#ffd76a", "#ff7a9c", "#8fb8ff", "#fff0c2", "#c79bff", "#7fe3d0"];
    let W, H, parts = [], rockets = [], next = 0, last = 0, n = 0;
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    size(); addEventListener("resize", () => { size(); if (still) stillFrame(); });
    const small = () => W < 820;
    function burst(x, y, c, power) {
      const N = small() ? 38 : 64, c2 = COL[(Math.random() * COL.length) | 0], ring = Math.random() < .35;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * 6.283 + Math.random() * .08, v = power * (ring ? .92 + Math.random() * .1 : .25 + Math.random() * .8);
        parts.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: .010 + Math.random() * .008, c: i % 3 ? c : c2 });
      }
      parts.push({ x, y, flash: small() ? 120 : 220, l: 1, d: .05, c });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (const p of parts) {
        ctx.globalAlpha = Math.max(0, p.l) * (p.flash ? .4 : 1);
        if (p.flash) { const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.flash); g.addColorStop(0, p.c); g.addColorStop(1, "transparent"); ctx.fillStyle = g; ctx.fillRect(p.x - p.flash, p.y - p.flash, p.flash * 2, p.flash * 2); continue; }
        ctx.strokeStyle = p.c; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(p.x - p.vx * 4.5, p.y - p.vy * 4.5); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      ctx.globalAlpha = .9; ctx.strokeStyle = "#ffe9b8"; ctx.lineWidth = 2.4;
      for (const k of rockets) { ctx.beginPath(); ctx.moveTo(k.x, k.y + 22); ctx.lineTo(k.x, k.y); ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    }
    const step = () => {
      for (const p of parts) { p.l -= p.d; if (p.flash) continue; p.x += p.vx; p.y += p.vy; p.vx *= .972; p.vy = p.vy * .972 + .035; }
      parts = parts.filter((p) => p.l > 0);
      for (const k of rockets) { k.y -= k.v; k.v *= .985; if (k.y <= k.t) { k.done = 1; burst(k.x, k.y, k.c, small() ? 3.6 : 5.4 + Math.random() * 1.6); } }
      rockets = rockets.filter((k) => !k.done);
    };
    function stillFrame() {
      parts = []; [[.16, .3], [.84, .24], [.7, .5]].forEach(([x, y], i) => burst(W * x, H * y, COL[i], 5.6));
      for (let i = 0; i < 28; i++) step(); draw();
    }
    if (still) return stillFrame();
    burst(W * .15, H * .34, COL[0], 6); burst(W * .85, H * .28, COL[1], 6);
    (function tick(t) {
      requestAnimationFrame(tick);
      if (document.hidden || t - last < 30) return; // about 30 fps is plenty here
      last = t;
      if (t > next) {
        const left = n++ % 2, x = W * (small() ? .1 + Math.random() * .8 : left ? .04 + Math.random() * .24 : .72 + Math.random() * .24);
        rockets.push({ x, y: H * .82, v: H * .024, t: H * (.14 + Math.random() * .3), c: COL[(Math.random() * COL.length) | 0] });
        next = t + 900 + Math.random() * 1700;
      }
      step(); draw();
    })(0);
  }

  /* ---------- party lights, pennants and hanging stars along the top ---------- */
  function lightString() {
    const W = innerWidth, n = Math.max(6, Math.round(W / 130)), seg = W / n;
    const flag = ["#f6cf6a", "#e0527f", "#5f7fe0", "#fff1cf"], warm = ["#ffd27a", "#ffe6b0"];
    let wire = "", art = ""; const pts = [];
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, x1 = x0 + seg, sag = 30 + (i % 3) * 5, q = (t) => ({ x: x0 + seg * t, y: 8 + 4 * sag * t * (1 - t) });
      wire += `M${x0},8 Q${(x0 + x1) / 2},${8 + sag * 2} ${x1},8 `;
      [.2, .5, .8].forEach((t, k) => {
        const p = q(t);
        if (k === 1) { pts.push({ x: p.x, y: p.y, c: warm[i % 2] }); return; }
        const c = flag[(i * 2 + k) % 4], s = k ? -1 : 1;
        art += `<path d="M${p.x - 13} ${p.y - s * 4}L${p.x + 13} ${p.y + s * 4}L${p.x - s * 3} ${p.y + 30}Z" fill="${c}"/><path d="M${p.x} ${p.y}L${p.x + 13} ${p.y + s * 4}L${p.x - s * 3} ${p.y + 30}Z" fill="#000" opacity=".16"/>`;
      });
      if (i && W > 820 && x0 > W * .17 && x0 < W * .56) art += `<path d="M${x0} 8v${52 + (i % 3) * 16}" stroke="#f6cf6a" stroke-width="1.2" opacity=".8"/><path transform="translate(${x0} ${66 + (i % 3) * 16}) scale(${1 + (i % 2) * .3})" d="M0-10l3 7 7 .6-5.400 4.700 1.700 7.200L0 5.700l-6.300 3.800 1.700-7.200L-10-2.400l7-.6z" fill="#ffe08a"/>`;
    }
    const el = div("lightstring", `<svg class="wire" width="${W}" height="140" viewBox="0 0 ${W} 140"><path d="${wire}" stroke="#0c0b24" stroke-width="2.6" fill="none"/>${art}</svg>` +
      pts.map((p, i) => `<span class="bulb" style="left:${p.x}px;top:${p.y - 2}px;--c:${p.c};--r:0deg;--d:${((i * .53) % 2.6).toFixed(2)}s"><i class="cap"></i><i class="glass"></i><i class="halo"></i></span>`).join(""));
    document.querySelector(".lightstring")?.remove();
    document.body.appendChild(el);
  }

  /* ---------- foil number balloons ---------- */
  const DIGIT = {
    0: "M50 26C16 26 16 122 50 122S84 26 50 26z", 1: "M32 42L54 26V122", 2: "M25 50C25 14 75 14 75 48C75 76 32 94 25 122H78",
    3: "M27 30H73L48 64C86 64 84 122 48 122C36 122 28 116 24 106", 4: "M62 122V26L22 92H82", 5: "M74 28H34L30 68C74 50 88 122 46 122C34 122 28 118 22 108",
    6: "M66 26C32 44 20 82 26 100C34 130 78 126 76 96C74 68 36 68 26 94", 7: "M25 28H77C60 56 48 88 46 122",
    8: "M50 26C24 26 24 68 50 71C82 75 80 122 50 122S18 75 50 71C76 68 76 26 50 26z", 9: "M34 122C70 108 78 70 74 52C68 20 22 24 24 54C26 80 64 82 74 56"
  };
  const balloon = (d, i) => {
    const s = (w, c, x = "") => `<path d="${DIGIT[d]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
    return `<svg class="fb" style="--i:${i}" viewBox="-6 0 112 230"><defs><linearGradient id="fg${i}" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="92" y2="140"><stop offset="0" stop-color="#fff3c0"/><stop offset=".3" stop-color="#f3c65c"/><stop offset=".55" stop-color="#c98f2c"/><stop offset=".75" stop-color="#f7d67c"/><stop offset="1" stop-color="#9c6a1c"/></linearGradient></defs>` +
      `<path d="M50 136C40 165 62 190 48 230" stroke="#ffe9b8" stroke-width="1.4" fill="none" opacity=".7"/>${s(37, "#7a4f14")}${s(33, `url(#fg${i})`)}${s(18, "#ffe9a8", `opacity=".5" transform="translate(-2 -3)"`)}${s(5, "#fffdf0", `opacity=".9" transform="translate(-7 -8)" stroke-dasharray="26 18 60 30"`)}</svg>`;
  };

  /* ---------- table props ---------- */
  const flute = (id) => `<svg viewBox="0 0 90 240"><defs><linearGradient id="w${id}" x1="0" x2="1"><stop offset="0" stop-color="#e8a83a"/><stop offset=".35" stop-color="#ffe9a0"/><stop offset="1" stop-color="#d98f2a"/></linearGradient></defs>
    <path d="M22 14C18 80 22 132 45 140C68 132 72 80 68 14z" fill="#dfe8ff" opacity=".28"/><path d="M20.500 46C20 96 26 130 45 137C64 130 70 96 69.500 46z" fill="url(#w${id})"/>
    <ellipse cx="45" cy="46" rx="24.500" ry="5" fill="#fff6d0"/><ellipse cx="45" cy="14" rx="23" ry="5" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>
    <path d="M28 24C26 70 28 104 36 122" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".65"/>
    <g class="bub" fill="#fffbe6">${[[40, 120], [50, 104], [44, 88], [54, 74], [38, 66]].map(([x, y], i) => `<circle style="--i:${i}" cx="${x}" cy="${y}" r="2.200"/>`).join("")}</g>
    <path d="M42 138h6l1 76h-8z" fill="#e6ecff" opacity=".75"/><ellipse cx="45" cy="222" rx="28" ry="7" fill="#dfe8ff" opacity=".6"/><ellipse cx="45" cy="219" rx="20" ry="4" fill="#fff" opacity=".5"/></svg>`;
  const PROPS = {
    bottle: `<svg viewBox="0 0 130 380"><defs><linearGradient id="bt" x1="0" x2="1"><stop offset="0" stop-color="#0c2a24"/><stop offset=".28" stop-color="#3f8a6c"/><stop offset=".5" stop-color="#17493b"/><stop offset="1" stop-color="#061713"/></linearGradient>
      <linearGradient id="gf" x1="0" x2="1"><stop offset="0" stop-color="#8a5f18"/><stop offset=".3" stop-color="#fff0b4"/><stop offset=".55" stop-color="#d9a640"/><stop offset="1" stop-color="#77500f"/></linearGradient></defs>
      <path d="M48 96C48 150 16 160 16 212V352C16 366 24 372 36 372H94C106 372 114 366 114 352V212C114 160 82 150 82 96z" fill="url(#bt)"/>
      <path d="M46 30H84L86 124C78 134 52 134 44 124z" fill="url(#gf)"/><path d="M44 104l42-12M44 116l42-12" stroke="#8a5f18" stroke-width="2" opacity=".6"/><rect x="42" y="14" width="46" height="24" rx="9" fill="url(#gf)"/>
      <path d="M16 226H114V322H16z" fill="#fff4da"/><path d="M16 232H114M16 316H114" stroke="#c9973a" stroke-width="2.500"/>
      <text x="65" y="268" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="30" fill="#26306e">${THEME.year}</text><text x="65" y="290" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="10" letter-spacing="2" fill="#b4356a">MOTION BRUT</text>
      <path d="M28 214C28 178 50 168 54 140" stroke="#c9ffe8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".4"/></svg>`,
    hat: `<svg viewBox="0 0 160 200"><defs><clipPath id="hc"><path d="M80 24L142 178C120 194 40 194 18 178z"/></clipPath><linearGradient id="hs" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>
      <g clip-path="url(#hc)"><path d="M0 0H160V200H0z" fill="#d8467a"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M-10 ${60 + i * 40}L170 ${10 + i * 40}V${28 + i * 40}L-10 ${78 + i * 40}z" fill="#ffe08a"/>`).join("")}<path d="M0 0H160V200H0z" fill="url(#hs)"/></g>
      ${Array.from({ length: 13 }, (_, i) => `<circle cx="${18 + i * 10.4}" cy="${179 + Math.sin(i / 12 * 3.14) * 11}" r="9" fill="${i % 2 ? "#fff4da" : "#ffe08a"}"/>`).join("")}
      ${Array.from({ length: 12 }, (_, i) => `<path d="M80 24l${(Math.cos(i * .524) * 24).toFixed(1)} ${(Math.sin(i * .524) * 24).toFixed(1)}" stroke="${i % 2 ? "#ffe08a" : "#fff"}" stroke-width="4" stroke-linecap="round"/>`).join("")}</svg>`,
    popper: `<svg viewBox="0 0 220 220"><path d="M20 206L70 96L128 152z" fill="#3b56c8"/><path d="M44 153l38 34M57 124l54 48" stroke="#ffe08a" stroke-width="9"/><ellipse cx="99" cy="124" rx="41" ry="15" transform="rotate(44 99 124)" fill="#1b2660"/>
      <g fill="none" stroke-linecap="round" stroke-width="6"><path d="M104 112C120 80 96 70 112 44S108 14 122 6" stroke="#ff7a9c"/><path d="M114 122C146 104 150 128 176 106S200 104 212 88" stroke="#ffe08a"/><path d="M110 116C140 90 134 74 162 58" stroke="#9fc4ff"/></g>
      ${[[140, 30, "#ffe08a"], [168, 34, "#ff7a9c"], [190, 60, "#fff4da"], [150, 82, "#7fe3d0"], [92, 60, "#ffe08a"], [84, 26, "#9fc4ff"], [186, 130, "#ff7a9c"], [128, 62, "#fff4da"]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="11" height="7" rx="1.500" fill="${c}" transform="rotate(${i * 41} ${x} ${y})"/>`).join("")}</svg>`,
    disco: (() => {
      let o = ""; const R = 66;
      for (let a = -75; a < 80; a += 15) for (let b = -82; b < 82; b += 15) {
        const y0 = R * Math.sin(a * .01745), y1 = R * Math.sin((a + 13) * .01745), c0 = R * Math.cos((a + 6) * .01745), x0 = c0 * Math.sin(b * .01745), x1 = c0 * Math.sin((b + 13) * .01745);
        const k = (Math.abs(a * 7 + b * 13) / 15) % 7 | 0;
        o += `<rect class="tl" style="--i:${k}" x="${(80 + x0).toFixed(1)}" y="${(150 + y0).toFixed(1)}" width="${Math.max(1, x1 - x0).toFixed(1)}" height="${Math.max(1, y1 - y0).toFixed(1)}" fill="${["#fff", "#c9d6ff", "#8fa3e6", "#ffd3e0", "#6c7cc4", "#ffe9b8", "#a9b8f0"][k]}"/>`;
      }
      return `<svg viewBox="0 0 160 230"><defs><radialGradient id="ds" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b0a2a" stop-opacity=".75"/></radialGradient></defs><path d="M80 0V80" stroke="#c9d6ff" stroke-width="2"/><rect x="70" y="74" width="20" height="12" rx="3" fill="#8fa3e6"/><circle cx="80" cy="150" r="67" fill="#4a578f"/>${o}<circle cx="80" cy="150" r="67" fill="url(#ds)"/></svg>`;
    })()
  };

  function props() {
    const y = String(THEME.year), box = div("props fixed",
      `<div class="nytable"></div><div class="num left">${balloon(y[0], 0)}${balloon(y[1], 1)}</div><div class="num right">${balloon(y[2], 2)}${balloon(y[3], 3)}</div>` +
      `<div class="prop disco">${PROPS.disco}</div><div class="prop bottle">${PROPS.bottle}</div><div class="prop fl1">${flute(1)}</div><div class="prop fl2">${flute(2)}</div>` +
      `<div class="prop hat">${PROPS.hat}</div><div class="prop popper">${PROPS.popper}</div>` +
      Array.from({ length: 22 }, (_, i) => `<i class="confetti" style="left:${(i * 53) % 100}%;top:${86 + ((i * 31) % 13)}%;transform:rotate(${i * 47}deg) skewX(20deg);background:${["#ffe08a", "#ff7a9c", "#fff4da", "#7f9bf0"][i % 4]}"></i>`).join(""));
    document.querySelector(".nysky").after(box);
  }

  /* ---------- light confetti in front of the page (instead of snow) ---------- */
  function confetti() {
    if (still) return;
    const cv = document.createElement("canvas"); cv.id = "snow"; document.body.appendChild(cv);
    const ctx = cv.getContext("2d"), COL = ["#ffd76a", "#ff7a9c", "#fff1cf", "#8fb0ff"]; let W, H, f, last = 0;
    const init = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; f = Array.from({ length: Math.round(W / 46) }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, s: .7 + Math.random() * .9, a: Math.random() * 6, w: .02 + Math.random() * .05, z: 4 + Math.random() * 4, c: COL[i % 4] })); };
    init(); addEventListener("resize", init);
    (function tick(t) {
      requestAnimationFrame(tick);
      if (document.hidden || t - last < 30) return; last = t;
      ctx.clearRect(0, 0, W, H);
      for (const p of f) {
        p.y += p.s * 1.6; p.a += p.w * 1.6; p.x += Math.sin(p.a * .6) * .9; if (p.y > H + 8) { p.y = -8; p.x = Math.random() * W; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.cos(p.a * 1.7)); ctx.globalAlpha = .85; ctx.fillStyle = p.c; ctx.fillRect(-p.z / 2, -p.z / 3, p.z, p.z * .66); ctx.restore();
      }
    })(0);
  }

  /* ---------- cover emblem: a clock at two minutes to midnight, second hand running ---------- */
  const CLOCK = `<svg class="wreath clock" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="cr" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="110" y2="110"><stop offset="0" stop-color="#fff3c0"/><stop offset=".4" stop-color="#d9a640"/><stop offset=".6" stop-color="#fbe19a"/><stop offset="1" stop-color="#8a5f18"/></linearGradient></defs>
    ${Array.from({ length: 24 }, (_, i) => `<line x1="60" x2="60" y1="${i % 2 ? 9 : 2}" y2="16" transform="rotate(${i * 15} 60 60)" stroke="#f0c866" stroke-width="${i % 2 ? 2 : 3}" stroke-linecap="round"/>`).join("")}
    <circle cx="60" cy="60" r="41" fill="url(#cr)"/><circle cx="60" cy="60" r="35" fill="#fff8e6"/>
    ${Array.from({ length: 12 }, (_, i) => `<line x1="60" y1="${i % 3 ? 30 : 28}" x2="60" y2="${i % 3 ? 33 : 36}" transform="rotate(${i * 30} 60 60)" stroke="#26306e" stroke-width="${i % 3 ? 1.4 : 3}" stroke-linecap="round"/>`).join("")}
    <line x1="60" y1="63" x2="60" y2="41" transform="rotate(-1 60 60)" stroke="#26306e" stroke-width="4.500" stroke-linecap="round"/><line x1="60" y1="65" x2="60" y2="32" transform="rotate(-12 60 60)" stroke="#26306e" stroke-width="2.800" stroke-linecap="round"/>
    <g class="sec"><line x1="60" y1="70" x2="60" y2="30" stroke="#d8467a" stroke-width="1.500" stroke-linecap="round"/></g><circle cx="60" cy="60" r="3.400" fill="#d8467a"/></svg>`;

  /* ---------- live countdown on the cover (visitor's own time zone) ---------- */
  function countdown() {
    const end = new Date(THEME.year, 0, 1).getTime(), I = window.I18N;
    const run = () => {
      const s = Math.floor((end - Date.now()) / 1000), vi = I && I.lang === "vi", p = (x) => String(x).padStart(2, "0");
      const cell = (n, l) => `<b>${n}</b><i>${l}</i>`;
      const html = s > 0
        ? cell(Math.floor(s / 86400), vi ? "ngày" : "days") + cell(p(Math.floor(s / 3600) % 24), vi ? "giờ" : "hrs") + cell(p(Math.floor(s / 60) % 60), vi ? "phút" : "min") + cell(p(s % 60), vi ? "giây" : "sec")
        : `<strong>${vi ? "Chúc mừng năm mới" : "Happy New Year"} ${THEME.year}</strong>`;
      document.querySelectorAll(".nycount").forEach((e) => { e.innerHTML = html; });
    };
    run(); setInterval(run, 1000);
  }

  window.THEME.emblem = CLOCK;
  window.THEME.snow = confetti;
  const base = window.DECOR;
  window.DECOR = { shade: base.shade, init() {
    // navy leather grain and cleaner paper instead of the brown textures
    const st = document.documentElement.style;
    st.setProperty("--tex-leather", uri(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.42' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 .02  0 0 0 0 .03  0 0 0 0 .14  0 0 0 -2.6 1.5'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`));
    st.setProperty("--tex-paperStain", "linear-gradient(transparent,transparent)");
    fireworks(sky()); lightString();
    if (document.querySelector(".stage")) { props(); countdown(); }
    base.shade();
    let t, w = innerWidth; addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(lightString, 200); });
  } };
})();
