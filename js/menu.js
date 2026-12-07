/* Builds the 3D menu book from SITE data */
(function () {
  const S = window.SITE, K = window.KIT;
  K.lights(); K.snow();
  document.getElementById("avail").textContent = S.availability;

  const dishRow = (d) =>
    `<a class="dish" href="dish.html?d=${d.id}">${K.ICONS[d.icon] || K.ICONS.default}` +
    `<span><span class="row"><span class="nm">${d.name}</span><span class="dots"></span><span class="pr">${d.price}</span></span>` +
    `<span class="ds">${d.desc}</span><span class="un">/ ${d.unit}</span></span></a>`;

  const half = Math.ceil(S.dishes.length / 2);
  const head = (k, t) => `<div class="kicker">${k}</div><h2 class="ptitle">${t}</h2><span class="flourish"></span>`;

  // each entry = one face (page); order = reading order
  const P = {
    cover:
      `<div class="face front cover" data-open><i class="leather-stitch"></i><i class="leather-panel"></i><i class="corner tr"></i><i class="corner br"></i>` +
      `${K.WREATH}<div class="est">${S.established}</div>` +
      `<h1>${S.kitchen.replace("'s ", "'s<br>")}</h1><div class="rule"></div>` +
      `<div class="sub">${S.tagline}</div><div class="plate">HOLIDAY MENU</div><div class="tap">TAP TO OPEN</div></div>`,

    chef:
      `<div class="face back page">${head("A note from the chef", "Welcome in")}` +
      `<div class="chef"><img src="assets/chef.jpg" alt="Bao Phan"><div class="ptext">${S.chefNote}<div class="sign">— Bao</div></div></div>` +
      `<div class="stats">${S.stats.map((s) => `<div class="stat"><b>${s.value}</b><span>${s.label}</span></div>`).join("")}</div>` +
      `<div class="small" style="text-align:center">${S.location} · ${S.languages}</div>` +
      `<div class="tools">${S.tools.map((t) => `<span>${t}</span>`).join("")}</div><div class="page-num">— i —</div></div>`,

    mains1:
      `<div class="face front page">${head("Main courses", "Signature Dishes")}` +
      `<div class="dishes">${S.dishes.slice(0, half).map(dishRow).join("")}</div>` +
      `<div class="order-hint">Tap a dish to taste the samples</div><div class="page-num">— 1 —</div></div>`,

    mains2:
      `<div class="face back page">${head("Main courses", "From the Kitchen")}` +
      `<div class="dishes">${S.dishes.slice(half).map(dishRow).join("")}</div>` +
      `<div class="order-hint">Prices are starting points — every order gets a custom quote</div><div class="page-num">— 2 —</div></div>`,

    sides:
      `<div class="face front page">${head("On the side", "Sides & Add-ons")}` +
      `<ul class="sides">${S.sides.map((s) => `<li>${s.name}<span class="dots"></span><b>${s.price}</b></li>`).join("")}</ul>` +
      `<div class="stamp">2 REVISIONS<br>INCLUDED<br>IN EVERY DISH</div><div class="page-num">— 3 —</div></div>`,

    special:
      `<div class="face back page">${head("Chef's special", "The Showreel")}` +
      `<div class="reel">${S.showreel.yt
        ? `<iframe src="https://www.youtube.com/embed/${S.showreel.yt}" title="Showreel" allowfullscreen loading="lazy"></iframe>`
        : `<div style="text-align:center"><div class="play" style="margin:0 auto 10px"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#f4e7c9"/></svg></div>${S.showreel.note}</div>`}</div>` +
      `<div class="ribbon">TODAY'S SERVICE</div><ul class="facts"><li>${S.turnaround}</li><li>Every ad size: 16:9 · 9:16 · 1:1 · 4:5</li>` +
      `<li>Project breakdowns for every signature dish</li><li>${S.location}</li></ul><div class="page-num">— 4 —</div></div>`,

    reviews:
      `<div class="face front page">${head("Guest book", "What Diners Say")}` +
      S.reviews.map((r) => `<div class="review"><div class="stars">★★★★★</div><q>${r.quote}</q><cite>— ${r.who}</cite></div>`).join("") +
      `<div class="small" style="text-align:center;margin-top:auto;padding-bottom:18px">More reviews on my <a href="${S.contacts.find((c) => c.id === "upwork").href}" target="_blank" rel="noopener">Upwork profile</a></div>` +
      `<div class="page-num">— 5 —</div></div>`,

    order:
      `<div class="face back page">${head("How to order", "From Order to Table")}` +
      `<ol class="steps">${S.steps.map((s) => `<li><span><b>${s.title}.</b> ${s.text}</span></li>`).join("")}</ol>` +
      `<div class="faq">${S.faq.map((f) => `<details><summary>${f.q}</summary>${f.a}</details>`).join("")}</div><div class="page-num">— 6 —</div></div>`,

    contact:
      `<div class="face front page">${head("Reservations", "Book a Table")}` +
      `<div class="ptext" style="text-align:center">Tell me what you're craving — I usually reply within a few hours.</div>` +
      `<div class="contacts">${K.contactsHTML(S.contacts)}</div>` +
      `<a class="reserve" href="${S.contacts.find((c) => c.id === "upwork").href}" target="_blank" rel="noopener">ORDER ON UPWORK</a>` +
      `<div class="meta">${S.availability}<br>${S.location}</div><div class="page-num">— 7 —</div></div>`,

    backcover:
      `<div class="face back back-cover"><i class="leather-stitch"></i><i class="leather-panel"></i><i class="corner tl"></i><i class="corner bl"></i>${K.WREATH}<h2 style="font-family:var(--title);font-size:30px;color:var(--gold-l)">Thank you<br>for dining with us</h2>` +
      `<p>MERRY CHRISTMAS &amp; HAPPY NEW YEAR</p><p style="font-size:11px">© ${new Date().getFullYear()} ${S.name}</p></div>`
  };

  // leaves: [front, back]
  const LEAVES = [["cover", "chef"], ["mains1", "mains2"], ["sides", "special"], ["reviews", "order"], ["contact", "backcover"]];
  const TABS = [["Menu", 1, "#8e1f24"], ["Sides", 2, "#1d3b2a"], ["Reviews", 3, "#8a6a25"], ["Contact", 4, "#0068ff"]];

  const book = document.getElementById("book");
  book.innerHTML = LEAVES.map((l, i) => `<div class="leaf" data-i="${i}">${P[l[0]]}${P[l[1]]}</div>`).join("") +
    `<div class="book-edge"></div><div class="ribbon-mark"></div><div class="book-shadow"></div>`;
  const leaves = [...book.querySelectorAll(".leaf")];

  const tabs = document.getElementById("tabs");
  tabs.innerHTML = TABS.map((t) => `<button data-go="${t[1]}" style="--c:${t[2]}">${t[0]}</button>`).join("");

  // mobile: plain stack of pages
  document.getElementById("mobile").innerHTML = LEAVES.flat().map((k) => P[k]).join("");

  let cur = 0; // number of flipped leaves
  const prev = document.getElementById("prev"), next = document.getElementById("next"), label = document.getElementById("pg");
  const names = ["Cover", "Welcome · Mains", "Mains · Sides", "Special · Reviews", "Order · Contact", "Back cover"];

  function render() {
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
    label.textContent = names[cur];
    tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.go === cur));
  }
  function go(n) { cur = Math.max(0, Math.min(leaves.length, n)); render(); }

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

  // gentle 3D tilt following the mouse
  const wrap = document.getElementById("wrap");
  addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    const base = cur === 0 ? 14 : 4;
    wrap.style.transform = `rotateX(${(base - y * 6).toFixed(2)}deg) rotateY(${(x * (cur === 0 ? 18 : 6)).toFixed(2)}deg)`;
  });

  // deep link: index.html#contact
  const HASH = { "#menu": 1, "#sides": 2, "#reviews": 3, "#contact": 4 };
  render();
  window.DECOR && DECOR.shade();
  if (HASH[location.hash]) setTimeout(() => go(HASH[location.hash]), 400);
  addEventListener("hashchange", () => { if (HASH[location.hash]) go(HASH[location.hash]); });
})();
