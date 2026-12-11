/* Builds the 3D menu book from SITE data (EN / VI) */
(function () {
  const S = window.SITE, K = window.KIT, I = window.I18N, t = I.t, u = I.u;
  K.lights(); K.snow();
  I.renderToggle();

  const upwork = S.contacts.find((c) => c.id === "upwork").href;
  const LEAVES = [["cover", "chef"], ["mains1", "mains2"], ["sides", "special"], ["reviews", "order"], ["contact", "backcover"]];
  const TAB_GO = [[1, "#8e1f24"], [2, "#1d3b2a"], [3, "#8a6a25"], [4, "#0068ff"]];
  const book = document.getElementById("book"), tabs = document.getElementById("tabs");
  let leaves = [], cur = 0;

  const dishRow = (d) =>
    `<a class="dish" href="dish.html?d=${d.id}">${K.ICONS[d.icon] || K.ICONS.default}` +
    `<span class="txt"><span class="row"><span class="nm">${t(d.name)}</span><span class="dots"></span><span class="pr">${t(d.price)}</span></span>` +
    `<span class="ds">${t(d.desc)}</span><span class="un">/ ${t(d.unit)}</span></span></a>`;
  const head = (k, ti) => `<div class="kicker">${k}</div><h2 class="ptitle">${ti}</h2><span class="flourish"></span>`;
  const statTile = (s) => s.tool
    ? `<div class="stat tool" style="--tc:${s.color || "#2b1d14"}">${s.logo ? `<img src="${s.logo}" alt="${s.tool}">` : `<i>${s.tool.split(" ").map((w) => w[0]).join("")}</i>`}<span>${s.tool}</span></div>`
    : `<div class="stat"><b>${s.value}</b><span>${t(s.label)}</span></div>`;

  function pages() {
    const half = Math.ceil(S.dishes.length / 2);
    return {
      cover:
        `<div class="face front cover" data-open><i class="leather-stitch"></i><i class="leather-panel"></i><i class="corner tr"></i><i class="corner br"></i>` +
        `${K.WREATH}<div class="est">${S.established}</div>` +
        `<h1>${S.kitchen.replace("'s ", "'s<br>")}</h1><div class="rule"></div>` +
        `<div class="sub">${t(S.tagline)}</div><div class="plate">${u("holiday")}</div><div class="tap">${u("tapOpen")}</div></div>`,

      chef:
        `<div class="face back page">${head(u("chefKicker"), u("chefTitle"))}` +
        `<div class="chef"><img src="assets/chef.jpg" alt="Bao Phan"><div class="ptext">${t(S.chefNote)}<div class="sign">— Bao Phan</div></div></div>` +
        `<div class="stats">${S.stats.map(statTile).join("")}</div>` +
        `<div class="small" style="text-align:center">${t(S.location)} · ${t(S.languages)}</div>` +
        `<div class="tools">${S.tools.map((x) => `<span>${x}</span>`).join("")}</div><div class="page-num">— i —</div></div>`,

      mains1:
        `<div class="face front page">${head(u("mainsKicker"), u("mains1"))}` +
        `<div class="dishes">${S.dishes.slice(0, half).map(dishRow).join("")}</div>` +
        `<a class="libbtn" href="library.html"><span class="pins"></span>${u("visitLib")} →</a>` +
        `<div class="order-hint">${u("tapDish")}</div><div class="page-num">— 1 —</div></div>`,

      mains2:
        `<div class="face back page">${head(u("mainsKicker"), u("mains2"))}` +
        `<div class="dishes">${S.dishes.slice(half).map(dishRow).join("")}</div>` +
        `<div class="order-hint">${u("quoteNote")}</div><div class="page-num">— 2 —</div></div>`,

      sides:
        `<div class="face front page">${head(u("sidesKicker"), u("sidesTitle"))}` +
        `<ul class="sides">${S.sides.map((s) => `<li><span>${t(s.name)}</span><span class="dots"></span><b>${t(s.price)}</b></li>`).join("")}</ul>` +
        `<div class="stamp">${u("stamp")}</div><div class="page-num">— 3 —</div></div>`,

      special:
        `<div class="face back page">${head(u("specialKicker"), u("specialTitle"))}` +
        `<div class="reel">${S.showreel.yt
          ? `<iframe src="https://www.youtube.com/embed/${S.showreel.yt}" title="Showreel" allowfullscreen loading="lazy"></iframe>`
          : `<div style="text-align:center"><div class="play" style="margin:0 auto 10px"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#f4e7c9"/></svg></div>${u("reelSoon")}</div>`}</div>` +
        `<div class="ribbon">${u("service")}</div><ul class="facts"><li>${t(S.turnaround)}</li><li>${u("sizes")}</li>` +
        `<li>${u("breakdowns")}</li><li>${t(S.location)}</li></ul><div class="page-num">— 4 —</div></div>`,

      reviews:
        `<div class="face front page">${head(u("reviewsKicker"), u("reviewsTitle"))}<div class="reviews">` +
        S.reviews.map((r) => `<div class="review"><div class="stars">★★★★★</div><q>${I.lang === "vi" && r.vi ? r.vi : r.quote}</q><cite>— ${r.who}</cite></div>`).join("") +
        `</div><div class="small" style="text-align:center;padding:6px 0 18px">${u("moreReviews")} <a href="${upwork}" target="_blank" rel="noopener">${u("upworkProfile")}</a></div>` +
        `<div class="page-num">— 5 —</div></div>`,

      order:
        `<div class="face back page">${head(u("orderKicker"), u("orderTitle"))}` +
        `<ol class="steps">${S.steps.map((s) => `<li><span><b>${t(s.title)}.</b> ${t(s.text)}</span></li>`).join("")}</ol>` +
        `<div class="faq">${S.faq.map((f) => `<details><summary>${t(f.q)}</summary>${t(f.a)}</details>`).join("")}</div><div class="page-num">— 6 —</div></div>`,

      contact:
        `<div class="face front page">${head(u("contactKicker"), u("contactTitle"))}` +
        `<div class="ptext" style="text-align:center">${u("contactLead")}</div>` +
        `<div class="contacts">${K.contactsHTML(S.contacts)}</div>` +
        `<a class="reserve" href="${upwork}" target="_blank" rel="noopener">${u("orderUpwork")}</a>` +
        `<div class="meta">${t(S.availability)} · ${t(S.location)}</div><div class="page-num">— 7 —</div></div>`,

      backcover:
        `<div class="face back back-cover"><i class="leather-stitch"></i><i class="leather-panel"></i><i class="corner tl"></i><i class="corner bl"></i>` +
        `<div class="bc-inner">${K.WREATH}<h2>${u("thanks")}</h2><p class="xmas">${u("xmas")}</p><p class="copy">© ${new Date().getFullYear()} ${S.name}</p></div></div>`
    };
  }

  function build() {
    const P = pages();
    document.getElementById("avail").textContent = t(S.availability);
    document.getElementById("foot").textContent = u("foot");
    book.innerHTML = LEAVES.map((l, i) => `<div class="leaf" data-i="${i}">${P[l[0]]}${P[l[1]]}</div>`).join("") +
      `<div class="book-edge"></div><div class="ribbon-mark"></div><div class="book-shadow"></div>`;
    leaves = [...book.querySelectorAll(".leaf")];
    tabs.innerHTML = TAB_GO.map((g, i) => `<button data-go="${g[0]}" style="--c:${g[1]}">${u("tabs")[i]}</button>`).join("");
    document.getElementById("mobile").innerHTML = LEAVES.flat().map((k) => P[k]).join("");
    render();
    window.DECOR && DECOR.shade();
  }

  const prev = document.getElementById("prev"), next = document.getElementById("next"), label = document.getElementById("pg");
  /* big side arrows beside the open book, so visitors know how to turn pages */
  const arrow = (dir) => {
    const b = document.createElement("button");
    b.className = "side-nav " + dir; b.type = "button";
    b.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26"><path d="${dir === "prev" ? "M15 4 7 12l8 8" : "M9 4l8 8-8 8"}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>`;
    document.querySelector(".stage").appendChild(b);
    return b;
  };
  const sPrev = arrow("prev"), sNext = arrow("next");
  let placeT = 0;
  function placeSideNav() {
    const visible = [];
    if (cur > 0 && leaves[cur - 1]) visible.push(leaves[cur - 1].querySelector(".face.back"));
    if (cur < leaves.length && leaves[cur]) visible.push(leaves[cur].querySelector(".face.front"));
    const rs = visible.filter(Boolean).map((f) => f.getBoundingClientRect()).filter((r) => r.width > 0);
    if (!rs.length) return;
    const st = document.querySelector(".stage").getBoundingClientRect();
    const L = Math.min(...rs.map((r) => r.left)), R = Math.max(...rs.map((r) => r.right));
    const T = Math.min(...rs.map((r) => r.top)), B = Math.max(...rs.map((r) => r.bottom));
    const y = B - st.top - 70;   // lower corner of the page, where you'd grab it to turn
    sPrev.style.top = sNext.style.top = y + "px";
    sPrev.style.left = Math.max(8, L - st.left - 74) + "px";
    sNext.style.left = Math.min(st.width - 70, R - st.left + 18) + "px";
  }
  function updateSideNav() {
    const vi = I.lang === "vi";
    sPrev.querySelector("span").textContent = vi ? "Trước" : "Back";
    sNext.querySelector("span").textContent = cur === 0 ? (vi ? "Mở menu" : "Open") : (vi ? "Tiếp" : "Next");
    sPrev.classList.toggle("off", cur === 0);
    sNext.classList.toggle("off", cur === leaves.length);
    sNext.classList.toggle("hint", cur === 0);
    placeSideNav();
    clearTimeout(placeT); placeT = setTimeout(placeSideNav, 950);
  }
  sPrev.onclick = () => go(cur - 1);
  sNext.onclick = () => go(cur + 1);
  addEventListener("resize", () => { clearTimeout(placeT); placeT = setTimeout(placeSideNav, 120); });
  function render() {
    // no transition while rebuilding: leaves already in place
    leaves.forEach((lf, i) => {
      const flipped = i < cur;
      lf.classList.toggle("flipped", flipped);
      lf.style.zIndex = flipped ? i + 1 : leaves.length - i;
    });
    book.classList.toggle("open", cur > 0 && cur < leaves.length);
    book.classList.toggle("ended", cur === leaves.length);
    book.style.transform = cur === leaves.length ? "translateX(calc(var(--pw) * 1))" : "";
    document.querySelector(".controls").classList.toggle("show", cur > 0);
    prev.disabled = cur === 0; next.disabled = cur === leaves.length;
    label.textContent = u("pages")[cur];
    tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.go === cur));
    if (cur > 0) wrap.style.transform = "rotateX(3deg)";
    updateSideNav();
  }
  function go(n) {
    cur = Math.max(0, Math.min(leaves.length, n)); hideNote(true);
    flipping = true; clearTimeout(flipT); flipT = setTimeout(() => { flipping = false; }, 900);
    render();
  }

  book.addEventListener("click", (e) => {
    if (e.target.closest("a,button,summary,details,iframe")) return;
    const face = e.target.closest(".face");
    if (!face) return;
    const idx = +face.parentElement.dataset.i;
    if (face.classList.contains("front")) go(idx + 1); else go(idx);
  });
  prev.onclick = () => go(cur - 1);
  next.onclick = () => go(cur + 1);
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) go(+b.dataset.go); });
  addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });

  // gentle 3D tilt — only while the menu is closed (an open, moving page makes hover jitter)
  const wrap = document.getElementById("wrap");
  addEventListener("mousemove", (e) => {
    if (cur !== 0) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    wrap.style.transform = `rotateX(${(14 - y * 6).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg)`;
  });

  /* ---------- hover note: chef's pick video slides out beside the page ---------- */
  const openVideo = K.player();
  const note = document.createElement("aside");
  note.className = "chefnote"; note.setAttribute("aria-hidden", "true");
  document.body.appendChild(note);
  const canHover = matchMedia("(hover: hover) and (pointer: fine)");
  let noteDish = null, hideT = 0;
  const playSvg = `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#f4e7c9"/></svg>`;

  function fillNote(d) {
    const v = d.videos[d.best || 0] || d.videos[0], th = K.ytThumb(v), ok = K.playable(v);
    const r = (v.vertical ? "9/16" : v.ar) || "16/9", [rw, rh] = r.split("/").map(Number);
    note.innerHTML =
      `<i class="tape"></i><div class="nk">★ ${u("chefPick")}</div>` +
      `<button class="nshot ${rw < rh ? "tall" : ""}" ${ok ? "" : "disabled"} style="${th ? `background-image:url('${th}')` : ""}" aria-label="${u("playNow")}">` +
      (ok ? `<span class="nplay">${playSvg}</span>` : `<span class="nsoon">🎄<br>${u("soon")}</span>`) + `</button>` +
      `<div class="nt">${t(v.title)}</div><div class="nw">${v.client} · ${v.year}</div>` +
      `<a class="nmore" href="dish.html?d=${d.id}">${u("seeAll")} (${d.videos.length}) →</a>`;
    note._v = v;
  }
  function placeNote(row) {
    const face = row.closest(".face"), fr = face.getBoundingClientRect(), rr = row.getBoundingClientRect();
    const W = note.offsetWidth, H = note.offsetHeight;
    const right = (rr.left + rr.width / 2) > (wrap.getBoundingClientRect().left + wrap.getBoundingClientRect().width / 2) || cur === 1;
    let x = right ? fr.right + 16 : fr.left - W - 16;
    if (x < 8 || x + W > innerWidth - 8) return false;
    // keep clear of the page-turn arrow on that side so it never gets covered
    const arr = right ? sNext : sPrev, ar = arr.getBoundingClientRect();
    const maxY = arr.classList.contains("off") ? innerHeight - H - 12 : Math.min(innerHeight - H - 12, ar.top - H - 14);
    const y = Math.max(70, Math.min(maxY, rr.top + rr.height / 2 - H / 2));
    note.style.left = x + "px"; note.style.top = y + "px";
    note.classList.toggle("left", !right);
    return true;
  }
  function showNote(row) {
    clearTimeout(hideT);
    const d = S.dishes.find((x) => row.getAttribute("href") === `dish.html?d=${x.id}`);
    if (!d) return;
    if (noteDish === d && note.classList.contains("on")) return;
    const swap = note.classList.contains("on");
    noteDish = d; fillNote(d);
    if (!placeNote(row)) { hideNote(true); return; }
    window.DECOR && DECOR.shade && DECOR.shade();
    if (swap) { note.classList.remove("pop"); note.offsetWidth; note.classList.add("pop"); }
    note.classList.add("on");
  }
  function hideNote(now) {
    clearTimeout(hideT);
    const h = () => { note.classList.remove("on", "pop"); noteDish = null; };
    if (now === true) h(); else hideT = setTimeout(h, 260);
  }
  // a page is "facing" the reader only if it is the back of the last flipped leaf or the front of the next one;
  // hidden pages underneath still get mouse events in some browsers, which made the wrong dish's note pop up
  function facing(row) {
    const face = row.closest(".face"), lf = face && face.parentElement;
    if (!lf || !lf.classList.contains("leaf")) return false;
    const i = +lf.dataset.i;
    return face.classList.contains("back") ? i === cur - 1 : i === cur;
  }
  let flipping = false, flipT = 0;
  book.addEventListener("mouseover", (e) => {
    if (!canHover.matches || flipping) return;
    const row = e.target.closest(".dish");
    if (!row || !book.contains(row)) return;
    if (!facing(row)) { hideNote(); return; }
    const top = document.elementFromPoint(e.clientX, e.clientY);
    if (top && top.closest(".dish") !== row) return;
    showNote(row);
  });
  // safety net: if the pointer is no longer over the dish row or the note, close the note
  addEventListener("mousemove", (e) => {
    if (!note.classList.contains("on")) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || note.contains(el)) return;
    const row = el.closest(".dish");
    if (!row || !facing(row)) hideNote();
  }, { passive: true });
  book.addEventListener("mouseleave", () => hideNote());
  book.addEventListener("mouseout", (e) => {
    const row = e.target.closest(".dish");
    if (row && !row.contains(e.relatedTarget) && !note.contains(e.relatedTarget)) hideNote();
  });
  note.addEventListener("mouseenter", () => clearTimeout(hideT));
  note.addEventListener("mouseleave", () => hideNote());
  note.addEventListener("click", (e) => {
    const b = e.target.closest(".nshot");
    if (!b || b.disabled || !note._v) return;
    openVideo(note._v, b);
    hideNote(true);
  });
  addEventListener("resize", () => hideNote(true));

  I.onChange(() => {
    hideNote(true);
    book.classList.add("no-anim");
    build();
    requestAnimationFrame(() => requestAnimationFrame(() => book.classList.remove("no-anim")));
  });

  const HASH = { "#menu": 1, "#sides": 2, "#reviews": 3, "#contact": 4 };
  build();
  if (HASH[location.hash]) setTimeout(() => go(HASH[location.hash]), 400);
  addEventListener("hashchange", () => { if (HASH[location.hash]) go(HASH[location.hash]); });
})();
