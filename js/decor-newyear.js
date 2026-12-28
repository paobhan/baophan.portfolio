/* New Year scene: the same warm, blurred wooden table as the Christmas theme, dressed with
   party lights, champagne, a party hat and a little gold confetti. Kept quiet so the menu stays the focus.
   Replaces the Christmas scene in decor.js when THEME is "newyear". */
(function () {
  if (!window.THEME || !THEME.newyear) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const div = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html || ""; return d; };

  /* ---------- warm party lights with a few hanging gold stars ---------- */
  function lightString() {
    const W = innerWidth, n = Math.max(6, Math.round(W / 125)), seg = W / n, warm = ["#ffc56a", "#ffdf9e", "#ffb14d"];
    let wire = "", art = ""; const pts = [];
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, sag = 30 + (i % 3) * 6;
      wire += `M${x0},10 Q${x0 + seg / 2},${10 + sag * 2} ${x0 + seg},10 `;
      pts.push({ x: x0 + seg / 2, y: 10 + sag, c: warm[i % 3], r: (i % 2 ? 1 : -1) * (3 + (i % 3) * 2) });
      if (i % 2 && W > 820 && x0 > W * .15 && x0 < W * .7) art += `<path d="M${x0} 10v${40 + (i % 3) * 12}" stroke="#c9a24a" stroke-width="1.2" opacity=".7"/><path transform="translate(${x0} ${58 + (i % 3) * 12})" d="M0-10l3 7 7 .6-5.400 4.700 1.700 7.200L0 5.700l-6.300 3.800 1.700-7.200L-10-2.400l7-.6z" fill="#d9ab4e"/>`;
    }
    const el = div("lightstring", `<svg class="wire" width="${W}" height="120" viewBox="0 0 ${W} 120"><path d="${wire}" stroke="#16130d" stroke-width="2.6" fill="none"/>${art}</svg>` +
      pts.map((p, i) => `<span class="bulb" style="left:${p.x}px;top:${p.y - 2}px;--c:${p.c};--r:${p.r}deg;--d:${((i * .53) % 2.6).toFixed(2)}s"><i class="cap"></i><i class="glass"></i><i class="halo"></i></span>`).join(""));
    document.querySelector(".lightstring")?.remove();
    document.body.appendChild(el);
  }

  /* ---------- soft amber bokeh ---------- */
  function bokeh() {
    const cols = ["255,190,90", "255,150,80", "255,215,140"];
    document.body.prepend(div("bokeh", Array.from({ length: 18 }, (_, i) => {
      const s = 34 + ((i * 37) % 90), c = cols[i % 3];
      return `<i style="width:${s}px;height:${s}px;left:${(i * 61) % 100}%;top:${(i * 29) % 45}%;background:radial-gradient(circle,rgba(${c},.45),rgba(${c},.1) 60%,transparent 70%);animation-delay:${(i % 7) * .6}s"></i>`;
    }).join("")));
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
      <text x="65" y="268" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="30" fill="#5c1216">${THEME.year}</text><text x="65" y="290" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="10" letter-spacing="2" fill="#a37a26">MOTION BRUT</text>
      <path d="M28 214C28 178 50 168 54 140" stroke="#c9ffe8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".4"/></svg>`,
    hat: `<svg viewBox="0 0 160 200"><defs><clipPath id="hc"><path d="M80 24L142 178C120 194 40 194 18 178z"/></clipPath><linearGradient id="hs" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>
      <g clip-path="url(#hc)"><path d="M0 0H160V200H0z" fill="#b3262c"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M-10 ${60 + i * 40}L170 ${10 + i * 40}V${28 + i * 40}L-10 ${78 + i * 40}z" fill="#ffe08a"/>`).join("")}<path d="M0 0H160V200H0z" fill="url(#hs)"/></g>
      ${Array.from({ length: 13 }, (_, i) => `<circle cx="${18 + i * 10.4}" cy="${179 + Math.sin(i / 12 * 3.14) * 11}" r="9" fill="${i % 2 ? "#fff4da" : "#ffe08a"}"/>`).join("")}
      ${Array.from({ length: 12 }, (_, i) => `<path d="M80 24l${(Math.cos(i * .524) * 24).toFixed(1)} ${(Math.sin(i * .524) * 24).toFixed(1)}" stroke="${i % 2 ? "#ffe08a" : "#fff"}" stroke-width="4" stroke-linecap="round"/>`).join("")}</svg>`,
    popper: `<svg viewBox="0 0 220 220"><path d="M20 206L70 96L128 152z" fill="#7c191c"/><path d="M44 153l38 34M57 124l54 48" stroke="#ffe08a" stroke-width="9"/><ellipse cx="99" cy="124" rx="41" ry="15" transform="rotate(44 99 124)" fill="#3e0a0d"/>
      <g fill="none" stroke-linecap="round" stroke-width="6"><path d="M104 112C120 80 96 70 112 44S108 14 122 6" stroke="#e0705a"/><path d="M114 122C146 104 150 128 176 106S200 104 212 88" stroke="#ffe08a"/><path d="M110 116C140 90 134 74 162 58" stroke="#fff1cf"/></g>
      ${[[140, 30, "#ffe08a"], [168, 34, "#e0705a"], [190, 60, "#fff4da"], [150, 82, "#c9973a"], [92, 60, "#ffe08a"], [84, 26, "#fff1cf"], [186, 130, "#e0705a"], [128, 62, "#fff4da"]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="11" height="7" rx="1.500" fill="${c}" transform="rotate(${i * 41} ${x} ${y})"/>`).join("")}</svg>`
  };

  function props() {
    const y = String(THEME.year), box = div("props fixed",
      `<div class="runner"></div><div class="num left">${balloon(y[0], 0)}${balloon(y[1], 1)}</div><div class="num right">${balloon(y[2], 2)}${balloon(y[3], 3)}</div>` +
      `<div class="candle-glow"></div><div class="prop bottle">${PROPS.bottle}</div><div class="prop fl1">${flute(1)}</div><div class="prop fl2">${flute(2)}</div>` +
      `<div class="prop hat">${PROPS.hat}</div><div class="prop popper">${PROPS.popper}</div>` +
      Array.from({ length: 16 }, (_, i) => `<i class="confetti" style="left:${(i * 53) % 100}%;top:${55 + ((i * 31) % 40)}%;transform:rotate(${i * 47}deg);background:${["#e8c977", "#c4182b", "#f4e7c9", "#b9843a"][i % 4]}"></i>`).join(""));
    document.body.prepend(box);
  }

  /* ---------- light confetti in front of the page (instead of snow) ---------- */
  function confetti() {
    if (still) return;
    const cv = document.createElement("canvas"); cv.id = "snow"; document.body.appendChild(cv);
    const ctx = cv.getContext("2d"), COL = ["#e8c977", "#fff1cf", "#c9973a"]; let W, H, f, last = 0;
    const init = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; f = Array.from({ length: Math.round(W / 80) }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, s: .35 + Math.random() * .45, a: Math.random() * 6, w: .02 + Math.random() * .05, z: 3 + Math.random() * 3, c: COL[i % 4] })); };
    init(); addEventListener("resize", init);
    (function tick(t) {
      requestAnimationFrame(tick);
      if (document.hidden || t - last < 30) return; last = t;
      ctx.clearRect(0, 0, W, H);
      for (const p of f) {
        p.y += p.s * 1.6; p.a += p.w * 1.6; p.x += Math.sin(p.a * .6) * .9; if (p.y > H + 8) { p.y = -8; p.x = Math.random() * W; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.cos(p.a * 1.7)); ctx.globalAlpha = .7; ctx.fillStyle = p.c; ctx.fillRect(-p.z / 2, -p.z / 3, p.z, p.z * .66); ctx.restore();
      }
    })(0);
  }

  /* ---------- cover emblem: a clock at two minutes to midnight, second hand running ---------- */
  const CLOCK = `<svg class="wreath clock" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="cr" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="110" y2="110"><stop offset="0" stop-color="#fff3c0"/><stop offset=".4" stop-color="#d9a640"/><stop offset=".6" stop-color="#fbe19a"/><stop offset="1" stop-color="#8a5f18"/></linearGradient></defs>
    ${Array.from({ length: 24 }, (_, i) => `<line x1="60" x2="60" y1="${i % 2 ? 9 : 2}" y2="16" transform="rotate(${i * 15} 60 60)" stroke="#f0c866" stroke-width="${i % 2 ? 2 : 3}" stroke-linecap="round"/>`).join("")}
    <circle cx="60" cy="60" r="41" fill="url(#cr)"/><circle cx="60" cy="60" r="35" fill="#fff8e6"/>
    ${Array.from({ length: 12 }, (_, i) => `<line x1="60" y1="${i % 3 ? 30 : 28}" x2="60" y2="${i % 3 ? 33 : 36}" transform="rotate(${i * 30} 60 60)" stroke="#5c1216" stroke-width="${i % 3 ? 1.4 : 3}" stroke-linecap="round"/>`).join("")}
    <line x1="60" y1="63" x2="60" y2="41" transform="rotate(-1 60 60)" stroke="#5c1216" stroke-width="4.500" stroke-linecap="round"/><line x1="60" y1="65" x2="60" y2="32" transform="rotate(-12 60 60)" stroke="#5c1216" stroke-width="2.800" stroke-linecap="round"/>
    <g class="sec"><line x1="60" y1="70" x2="60" y2="30" stroke="#b3262c" stroke-width="1.500" stroke-linecap="round"/></g><circle cx="60" cy="60" r="3.400" fill="#b3262c"/></svg>`;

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
    bokeh(); lightString();
    if (document.querySelector(".stage")) { props(); countdown(); }
    base.shade();
    let t, w = innerWidth; addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(lightString, 200); });
  } };
})();
