/* Library: favourite pieces pegged on strings (EN / VI) */
(function () {
  const S = window.SITE, K = window.KIT, I = window.I18N, t = I.t, u = I.u;
  K.lights(); K.snow(); I.renderToggle();
  const open = K.player();
  const lines = document.getElementById("lines");

  const PEG = `<svg class="peg" viewBox="0 0 20 52"><rect x="2" y="0" width="7" height="52" rx="2.5" fill="#c99a62"/><rect x="11" y="0" width="7" height="52" rx="2.5" fill="#b78650"/><rect x="0" y="20" width="20" height="7" rx="2" fill="#8a8f96"/></svg>`;

  function build() {
    document.title = `${u("libTitle")} — ${S.kitchen}`;
    document.getElementById("avail").textContent = t(S.availability);
    document.getElementById("backlink").textContent = u("back");
    document.getElementById("libT").textContent = u("libTitle");
    document.getElementById("libP").textContent = u("libLead");
    document.getElementById("yr").textContent = new Date().getFullYear();
    const perRow = innerWidth < 700 ? 2 : innerWidth < 1100 ? 3 : 4;
    const rows = [];
    S.library.forEach((it, i) => { (rows[Math.floor(i / perRow)] ||= []).push([it, i]); });
    lines.innerHTML = rows.map((row, r) =>
      `<div class="line" style="--n:${row.length}"><svg class="twine" viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 10 Q500 ${90 + (r % 2) * 20} 1000 10" stroke="#8a6a3c" stroke-width="4" fill="none"/><path d="M0 10 Q500 ${90 + (r % 2) * 20} 1000 10" stroke="#d6b27a" stroke-width="1.5" stroke-dasharray="6 5" fill="none"/></svg>` +
      row.map(([it, i], k) => {
        const n = row.length, x = (k + 0.5) / n, sag = 90 + (r % 2) * 20;
        const y = 10 + (1 - Math.pow(2 * x - 1, 2)) * (sag - 10) / 1.25;   // follow the curve
        const th = K.ytThumb(it);
        return `<figure class="photo" data-i="${i}" style="left:${x * 100}%;top:${y.toFixed(0)}px;--rot:${((i * 53) % 9) - 4}deg;--d:${(i % 5) * 0.4}s">${PEG}` +
          `<div class="pic" style="${th ? `background-image:url('${th}')` : ""}">${K.playable(it) ? `<span class="play"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#f4e7c9"/></svg></span>` : `<span class="ph">🎞</span>`}</div>` +
          `<figcaption><b>${t(it.title)}</b><span>${t(it.note)}</span></figcaption></figure>`;
      }).join("") + `</div>`).join("");
    window.DECOR && DECOR.shade();
  }
  lines.addEventListener("click", (e) => {
    const f = e.target.closest(".photo"); if (!f) return;
    const it = S.library[+f.dataset.i]; if (K.playable(it)) open(it, f.querySelector(".pic"));
  });
  I.onChange(build);
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 200); });
  build();
})();
