/* Dish page: all samples of one video type + breakdown buttons */
(function () {
  const S = window.SITE, K = window.KIT;
  K.lights(); K.snow();
  document.getElementById("avail").textContent = S.availability;
  document.getElementById("yr").textContent = new Date().getFullYear();

  const id = new URLSearchParams(location.search).get("d");
  const d = S.dishes.find((x) => x.id === id) || S.dishes[0];
  document.title = `${d.name} — Bao's Motion Kitchen`;

  document.getElementById("head").innerHTML =
    `${K.ICONS[d.icon] || K.ICONS.default}<div><div class="kicker" style="text-align:left">Main course</div><h1>${d.name}</h1><p>${d.desc}</p>` +
    `<div class="tags">${d.tags.map((t) => `<span>${t}</span>`).join("")}</div></div>` +
    `<div class="price-tag"><b>${d.price}</b><span>${d.unit.toUpperCase()}</span></div>`;

  const play = `<div class="play"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#f4e7c9"/></svg></div>`;
  const grid = document.getElementById("grid");
  grid.innerHTML = d.videos.map((v, i) => {
    const th = K.ytThumb(v);
    const has = v.yt || v.drive;
    const r = ((i * 37) % 5) - 2;
    return `<article class="card" style="--r:${r}deg">` +
      `<div class="thumb ${v.vertical ? "v" : ""}" data-i="${i}" style="${th ? `background-image:url('${th}')` : ""}">` +
      (has ? play : `<div class="soon">🎄<br>FRESH SAMPLE<br>COMING SOON</div>`) + `</div>` +
      `<h3>${v.title}</h3><div class="who">${v.client} · ${v.year}</div>` +
      `<div class="acts"><button class="btn red" data-i="${i}" ${has ? "" : "disabled"}>▶ Watch</button>` +
      `<button class="btn green" data-b="${i}" ${v.breakdown ? "" : "disabled"} title="${v.breakdown ? "See how it was made" : "Breakdown coming soon"}">⚙ Breakdown</button></div></article>`;
  }).join("");

  // modal player
  const modal = document.getElementById("modal"), box = document.getElementById("box"), lbl = document.getElementById("mlabel");
  function open(ytId, vertical, label) {
    box.querySelector("iframe")?.remove();
    box.classList.toggle("v", !!vertical);
    const f = document.createElement("iframe");
    f.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    box.prepend(f);
    lbl.textContent = label;
    modal.classList.add("on");
  }
  function close() { modal.classList.remove("on"); box.querySelector("iframe")?.remove(); }
  document.getElementById("close").onclick = close;
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  grid.addEventListener("click", (e) => {
    const w = e.target.closest("[data-i]"), b = e.target.closest("[data-b]");
    if (b && !b.disabled) { const v = d.videos[+b.dataset.b]; open(v.breakdown, false, `Breakdown · ${v.title}`); return; }
    if (w && !w.disabled) {
      const v = d.videos[+w.dataset.i];
      if (v.yt) open(v.yt, v.vertical, v.title);
      else if (v.drive) window.open(v.drive, "_blank", "noopener");
    }
  });

  document.getElementById("other").innerHTML = S.dishes.filter((x) => x.id !== d.id)
    .map((x) => `<a href="dish.html?d=${x.id}">${x.name} · ${x.price}</a>`).join("");
  document.getElementById("cta").innerHTML = K.contactsHTML(S.contacts.filter((c) => c.id !== "github"));
  window.DECOR && DECOR.shade();
})();
