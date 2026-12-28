/* Dish page: all samples of one video type + breakdown buttons (EN / VI) */
(function () {
  const S = window.SITE, K = window.KIT, I = window.I18N, t = I.t, u = I.u;
  K.lights(); K.snow(); I.renderToggle();
  const open = K.player();
  const id = new URLSearchParams(location.search).get("d");
  const d = S.dishes.find((x) => x.id === id) || S.dishes[0];
  const play = `<div class="play"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#f4e7c9"/></svg></div>`;
  const grid = document.getElementById("grid");

  function build() {
    document.title = `${t(d.name)} — ${S.kitchen}`;
    document.getElementById("avail").textContent = t(S.availability);
    document.getElementById("yr").textContent = new Date().getFullYear();
    document.getElementById("backlink").textContent = u("back");
    document.getElementById("alsoT").textContent = u("alsoMenu");
    document.getElementById("hungryT").textContent = u("hungry");
    document.getElementById("hungryP").textContent = u("hungryLead");
    document.getElementById("head").innerHTML =
      `${K.ICONS[d.icon] || K.ICONS.default}<div><div class="kicker" style="text-align:left">${u("mainCourse")}</div><h1>${t(d.name)}</h1><p>${t(d.desc)}</p>` +
      `<div class="tags">${d.tags.map((x) => `<span>${x}</span>`).join("")}</div></div>` +
      `<a class="price-tag" href="#cta"><b>${u("talk")}</b><span>${u("talkSub")}</span></a>`;
    grid.innerHTML = d.videos.map((v, i) => {
      const th = K.ytThumb(v), has = K.playable(v), r = ((i * 37) % 5) - 2;
      return `<article class="card" style="--r:${r}deg">` +
        `<div class="thumb ${v.vertical || /^(4\/5|1\/1|3\/4)$/.test(v.ar || "") ? "v" : ""}" data-i="${i}" style="${th ? `background-image:url('${th}')` : ""}">` +
        (has ? play : `<div class="soon">${window.THEME ? THEME.emoji : "🎄"}<br>${u("soon")}</div>`) + `</div>` +
        `<h3>${t(v.title)}</h3><div class="who">${v.client} · ${v.year}</div>` +
        `<div class="acts"><button class="btn red" data-i="${i}" ${has ? "" : "disabled"}>${u("watch")}</button>` +
        `<button class="btn green" data-b="${i}" ${v.breakdown ? "" : "disabled"} title="${v.breakdown ? u("seeHow") : u("bdSoon")}">${u("breakdown")}</button></div></article>`;
    }).join("");
    document.getElementById("other").innerHTML = S.dishes.filter((x) => x.id !== d.id)
      .map((x) => `<a href="dish.html?d=${x.id}">${t(x.name)}</a>`).join("");
    document.getElementById("cta").innerHTML = K.contactsHTML(S.contacts);
    window.DECOR && DECOR.shade();
  }

  grid.addEventListener("click", (e) => {
    const w = e.target.closest("[data-i]"), b = e.target.closest("[data-b]");
    if (b && !b.disabled) { const v = d.videos[+b.dataset.b]; const ttl = `Breakdown · ${t(v.title)}`; typeof v.breakdown === "string" ? open(v.breakdown, false, ttl) : open({ ...v.breakdown, title: ttl }, b.closest(".card")?.querySelector(".thumb")); return; }
    if (w && !w.disabled) {
      const v = d.videos[+w.dataset.i];
      open(v, w.closest(".card")?.querySelector(".thumb"));
    }
  });
  I.onChange(build);
  build();
})();
