/* Shared helpers: icons, snow, string lights, contacts */
(function () {
  const NY = window.THEME && THEME.newyear;
  const R = "#8e1f24", G = NY ? "#7a5222" : "#1d3b2a", Y = "#c9a24a", C = "#f4e7c9", K = "#2b1d14";

  // small retro "plate" icons for each dish
  const plate = (inner) =>
    `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="27" fill="${C}" stroke="${K}" stroke-width="2"/>` +
    `<circle cx="32" cy="34" r="20" fill="none" stroke="${Y}" stroke-width="1.5" stroke-dasharray="3 3"/>${inner}</svg>`;

  const ICONS = {
    stick: plate(`<circle cx="32" cy="21" r="5" fill="none" stroke="${K}" stroke-width="2.5"/><path d="M32 26v13M32 30l-8 5M32 30l8-6M32 39l-6 10M32 39l6 10" stroke="${K}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`),
    anime: plate(`<path d="M20 30c0-8 6-13 12-13s12 5 12 13c0 9-5 15-12 15s-12-6-12-15z" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M19 28c3-9 9-12 13-12s11 3 13 12l-5-4-3 5-5-6-4 6-3-5z" fill="${R}" stroke="${K}" stroke-width="1.5"/><ellipse cx="27" cy="34" rx="2.4" ry="3.4" fill="${K}"/><ellipse cx="37" cy="34" rx="2.4" ry="3.4" fill="${K}"/><path d="M29 41q3 2 6 0" stroke="${K}" stroke-width="1.6" fill="none"/>`),
    game: plate(`<rect x="16" y="26" width="32" height="18" rx="9" fill="${R}" stroke="${K}" stroke-width="2"/><path d="M24 31v8M20 35h8" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/><circle cx="38" cy="33" r="2" fill="${Y}"/><circle cx="42" cy="37" r="2" fill="${Y}"/>`),
    motion: plate(`<path d="M18 40c6-14 12 4 16-8s8-6 12-10" stroke="${R}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="46" cy="22" r="4" fill="${G}"/><rect x="16" y="37" width="7" height="7" fill="${Y}" stroke="${K}" stroke-width="1.5" transform="rotate(-12 19 40)"/>`),
    phone: plate(`<rect x="24" y="16" width="16" height="30" rx="3" fill="${G}" stroke="${K}" stroke-width="2"/><rect x="27" y="20" width="10" height="20" fill="${C}"/><path d="M30 26l5 4-5 4z" fill="${R}"/>`),
    short: plate(`<rect x="24" y="15" width="16" height="32" rx="4" fill="${R}" stroke="${K}" stroke-width="2"/><path d="M29 26l7 5-7 5z" fill="${C}"/><path d="M44 22l4-3M44 30h5M44 38l4 3" stroke="${Y}" stroke-width="2" stroke-linecap="round"/>`),
    sticker: plate(`<path d="M20 22h20l6 6v16H20z" fill="${Y}" stroke="${K}" stroke-width="2"/><path d="M40 22v6h6" fill="${C}" stroke="${K}" stroke-width="2"/><circle cx="28" cy="32" r="1.8" fill="${K}"/><circle cx="36" cy="32" r="1.8" fill="${K}"/><path d="M27 37q5 4 10 0" stroke="${K}" stroke-width="1.8" fill="none"/>`),
    vfx: plate(`<path d="M32 16l3.5 10.5L46 30l-10.5 3.5L32 44l-3.5-10.5L18 30l10.5-3.5z" fill="${Y}" stroke="${K}" stroke-width="1.5"/><circle cx="45" cy="44" r="3" fill="${R}"/><circle cx="19" cy="45" r="2" fill="${G}"/>`)
  };
  ICONS.talk = plate(`<circle cx="30" cy="27" r="8" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M16 48c2-9 8-13 14-13s12 4 14 13z" fill="${G}" stroke="${K}" stroke-width="2"/><rect x="40" y="18" width="12" height="9" rx="4" fill="${R}" stroke="${K}" stroke-width="1.5"/><path d="M43 27l-2 4 5-4" fill="${R}"/>`);
  ICONS.cube = plate(`<path d="M32 16l14 8v16l-14 8-14-8V24z" fill="${Y}" stroke="${K}" stroke-width="2"/><path d="M18 24l14 8 14-8M32 32v16" stroke="${K}" stroke-width="2" fill="none"/><path d="M32 32l14-8v16l-14 8z" fill="${R}" opacity=".85"/>`);
  ICONS.default = ICONS.motion;

  const WREATH = (NY && THEME.emblem) ||
    `<svg class="wreath" viewBox="0 0 120 120" aria-hidden="true">` +
    Array.from({ length: 22 }, (_, i) => {
      const a = (i / 22) * Math.PI * 2, x = 60 + Math.cos(a) * 38, y = 60 + Math.sin(a) * 38, r = (a * 180) / Math.PI + 90;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="5.5" fill="${i % 2 ? "#2f5a40" : "#1d3b2a"}" transform="rotate(${r.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }).join("") +
    [20, 75, 130, 200, 260, 320].map((d) => {
      const a = (d * Math.PI) / 180;
      return `<circle cx="${(60 + Math.cos(a) * 38).toFixed(1)}" cy="${(60 + Math.sin(a) * 38).toFixed(1)}" r="4.2" fill="#c0302b" stroke="#5c1216"/>`;
    }).join("") +
    `<path d="M48 96l12-8 12 8-4 12-8-6-8 6z" fill="${Y}" stroke="#8a6a25"/><circle cx="60" cy="90" r="4" fill="${Y}" stroke="#8a6a25"/></svg>`;

  const CONTACT_ICON = { zalo: "Zalo", facebook: "f", upwork: "Up", email: "@", whatsapp: "W", github: "GH", discord: "DC" };

  function contactsHTML(list) {
    return list.map((c) => {
      const inner = `<span class="ic ${c.id}">${CONTACT_ICON[c.id] || "•"}</span><span><b>${c.label}</b><span>${c.value}</span></span>`;
      return c.copy
        ? `<button class="contact" type="button" data-copy="${c.copy}" title="Copy">${inner}</button>`
        : `<a class="contact" href="${c.href}" target="_blank" rel="noopener">${inner}</a>`;
    }).join("");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const v = b.dataset.copy, sp = b.querySelector("span span");
    const done = () => { const o = sp.textContent; sp.textContent = (window.I18N ? I18N.u("copied") : "Copied!") + " " + v; setTimeout(() => (sp.textContent = o), 1600); };
    try { navigator.clipboard.writeText(v).then(done, done); } catch (err) { done(); }
  });

  function lights() {
    if (window.DECOR) return window.DECOR.init();
    const el = document.createElement("div");
    el.className = "lights";
    const cols = ["#ff5a4f", "#ffd36a", "#5fd38a", "#6ab8ff", "#ff8ad1"];
    const n = Math.max(8, Math.round(window.innerWidth / 70));
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i");
      b.style.setProperty("--c", cols[i % cols.length]);
      b.style.setProperty("--d", (i * 0.37) % 2.4 + "s");
      el.appendChild(b);
    }
    document.body.appendChild(el);
  }

  function snow() {
    if (NY && THEME.snow) return THEME.snow();
    const cv = document.createElement("canvas");
    cv.id = "snow";
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let W, H, flakes;
    const init = () => {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      flakes = Array.from({ length: Math.round(W / 14) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.4 + 0.6,
        s: Math.random() * 0.6 + 0.3, w: Math.random() * Math.PI * 2
      }));
    };
    init(); addEventListener("resize", init);
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        f.y += f.s; f.w += 0.01; f.x += Math.sin(f.w) * 0.4;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
      }
      requestAnimationFrame(tick);
    })();
  }

  function ytThumb(v) {
    if (!v) return "";
    if (v.thumb || v.poster) return v.thumb || v.poster;
    if (v.gd) return `https://drive.google.com/thumbnail?id=${v.gd}&sz=w800`;
    return v.yt ? `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg` : "";
  }
  const playable = (v) => !!(v && (v.mp4 || v.yt || v.gd || v.drive));
  const ratio = (v) => (v && (v.vertical ? "9/16" : v.ar)) || "16/9";

  // shared modal player — self-hosted mp4, YouTube or Google Drive; opens with a zoom from `fromEl` if given
  function player() {
    let modal = document.getElementById("modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "modal"; modal.id = "modal"; modal.setAttribute("role", "dialog");
      modal.innerHTML = `<div class="box" id="box"><button class="close" aria-label="Close">✕</button><div class="label"></div></div>`;
      document.body.appendChild(modal);
    }
    const box = modal.querySelector(".box"), lbl = modal.querySelector(".label");
    const clear = () => box.querySelectorAll("iframe,video").forEach((el) => { if (el.pause) { el.pause(); el.removeAttribute("src"); el.load(); } el.remove(); });
    const close = () => { modal.classList.remove("on"); clear(); };
    modal.querySelector(".close").onclick = close;
    modal.onclick = (e) => { if (e.target === modal) close(); };
    addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    // open(videoObject, fromEl)  or legacy open(ytId, vertical, label)
    return (v, a, b) => {
      let vid, fromEl = null, label;
      if (typeof v === "string") { vid = { yt: v, vertical: a }; label = b; }
      else { vid = v; fromEl = a && a.getBoundingClientRect ? a : null; label = (window.I18N ? I18N.t(v.title) : v.title); }
      if (!vid.mp4 && !vid.yt && !vid.gd) { if (vid.drive) window.open(vid.drive, "_blank", "noopener"); return; }
      clear();
      const r = ratio(vid), [rw, rh] = r.split("/").map(Number);
      box.classList.toggle("v", rw < rh);
      box.style.setProperty("--ar", r);
      const f = document.createElement(vid.mp4 ? "video" : "iframe");
      if (vid.mp4) {
        f.controls = true; f.autoplay = true; f.playsInline = true; f.preload = "auto"; f.volume = 0.4;
        if (vid.poster) f.poster = vid.poster;
        f.src = vid.mp4;
      } else {
        f.src = vid.yt ? `https://www.youtube.com/embed/${vid.yt}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` : `https://drive.google.com/file/d/${vid.gd}/preview`;
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
      }
      if (vid.yt && !vid.mp4) {   // start YouTube at a gentle volume (25%) instead of 100%
        const send = (func, args) => f.contentWindow && f.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: args || [] }), "*");
        f.addEventListener("load", () => { send("addEventListener", ["onReady"]); [300, 900, 1800, 3000].forEach((ms) => setTimeout(() => send("setVolume", [25]), ms)); });
      }
      box.prepend(f); lbl.textContent = label || ""; modal.classList.add("on");
      if (fromEl) {
        const s = fromEl.getBoundingClientRect(), e = box.getBoundingClientRect();
        box.style.transition = "none"; modal.style.transition = "none"; modal.style.backgroundColor = "rgba(10,5,3,0)";
        box.style.transformOrigin = "0 0";
        box.style.transform = `translate(${s.left - e.left}px,${s.top - e.top}px) scale(${s.width / e.width},${s.height / e.height})`;
        box.offsetWidth;
        box.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
        modal.style.transition = "background-color .45s";
        box.style.transform = ""; modal.style.backgroundColor = "";
      }
    };
  }

  window.KIT = { ICONS, WREATH, contactsHTML, lights, snow, ytThumb, playable, player };
})();
