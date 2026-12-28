/* Language: English / Vietnamese */
(function () {
  const UI = {
    en: {
      tapOpen: "TAP TO OPEN", holiday: "HOLIDAY MENU",
      chefKicker: "A note from the chef", chefTitle: "Welcome in",
      mainsKicker: "Main courses", mains1: "Signature Dishes", mains2: "From the Kitchen",
      tapDish: "Tap a dish to taste the samples", quoteNote: "Every order gets a custom quote — just send me a message",
      visitLib: "Visit Library", libHint: "My favourite pieces, hung on the line",
      sidesKicker: "On the side", sidesTitle: "Sides & Add-ons", stamp: "2 REVISIONS<br>INCLUDED<br>IN EVERY DISH",
      specialKicker: "Chef's special", specialTitle: "The Showreel", reelSoon: "Showreel coming soon", service: "TODAY'S SERVICE",
      sizes: "Every ad size: 16:9 · 9:16 · 1:1 · 4:5", breakdowns: "Project breakdowns for signature dishes",
      reviewsKicker: "Guest book", reviewsTitle: "What Diners Say", moreReviews: "More reviews on my", upworkProfile: "Upwork profile",
      orderKicker: "How to order", orderTitle: "From Order to Table",
      contactKicker: "Reservations", contactTitle: "Book a Table", contactLead: "Tell me what you're craving — I usually reply within a few hours.",
      orderUpwork: "ORDER ON UPWORK", thanks: "Thank you<br>for dining with us", xmas: "Merry Christmas<br>&amp; Happy New Year",
      tabs: ["Menu", "Sides", "Reviews", "Contact"],
      pages: ["Cover", "Welcome · Mains", "Mains · Sides", "Special · Reviews", "Order · Contact", "Back cover"],
      foot: "Use ◀ ▶ or tap the pages to turn",
      back: "◀ Back to the menu", mainCourse: "Main course", watch: "▶ Watch", breakdown: "⚙ Breakdown",
      soon: "FRESH SAMPLE<br>COMING SOON", seeHow: "See how it was made", bdSoon: "Breakdown coming soon",
      alsoMenu: "Also on the menu", hungry: "Hungry for this dish?", hungryLead: "Send me your script or reference — I'll reply with a quote within 24 hours.",
      library: "Library", menu: "Menu", libTitle: "The Library", libLead: "My favourite pieces, pegged on the line. Click a photo to play.",
      copied: "Copied!", years: "years",
      chefPick: "Chef's pick", seeAll: "See all samples", playNow: "Play",
      talk: "Let's talk", talkSub: "GET A FREE QUOTE"
    },
    vi: {
      tapOpen: "CHẠM ĐỂ MỞ", holiday: "THỰC ĐƠN MÙA LỄ",
      chefKicker: "Lời chào từ bếp trưởng", chefTitle: "Xin chào",
      mainsKicker: "Món chính", mains1: "Món đặc trưng", mains2: "Từ căn bếp",
      tapDish: "Chạm vào món để xem video mẫu", quoteNote: "Mỗi đơn đều được báo giá riêng — cứ nhắn mình nhé",
      visitLib: "Ghé Thư viện", libHint: "Những video tâm đắc nhất, treo trên dây",
      sidesKicker: "Món phụ", sidesTitle: "Món phụ & Dịch vụ thêm", stamp: "MỖI MÓN<br>CÓ SẴN<br>2 LƯỢT SỬA",
      specialKicker: "Món đặc biệt", specialTitle: "Showreel", reelSoon: "Showreel sắp ra mắt", service: "PHỤC VỤ HÔM NAY",
      sizes: "Đủ kích thước: 16:9 · 9:16 · 1:1 · 4:5", breakdowns: "Có breakdown cho các món đặc trưng",
      reviewsKicker: "Sổ cảm nhận", reviewsTitle: "Thực khách nói gì", moreReviews: "Xem thêm đánh giá trên", upworkProfile: "hồ sơ Upwork",
      orderKicker: "Cách đặt món", orderTitle: "Từ lúc đặt đến khi lên món",
      contactKicker: "Đặt bàn", contactTitle: "Liên hệ đặt món", contactLead: "Bạn đang thèm món gì? Mình thường trả lời trong vài giờ.",
      orderUpwork: "ĐẶT QUA UPWORK", thanks: "Cảm ơn bạn<br>đã ghé quán", xmas: "Giáng sinh an lành<br>&amp; Năm mới hạnh phúc",
      tabs: ["Thực đơn", "Món phụ", "Đánh giá", "Liên hệ"],
      pages: ["Bìa", "Lời chào · Món chính", "Món chính · Món phụ", "Đặc biệt · Đánh giá", "Đặt món · Liên hệ", "Bìa sau"],
      foot: "Dùng ◀ ▶ hoặc chạm vào trang để lật",
      back: "◀ Quay lại thực đơn", mainCourse: "Món chính", watch: "▶ Xem", breakdown: "⚙ Breakdown",
      soon: "VIDEO MẪU<br>SẮP CÓ", seeHow: "Xem cách làm", bdSoon: "Breakdown sắp có",
      alsoMenu: "Các món khác", hungry: "Muốn gọi món này?", hungryLead: "Gửi mình kịch bản hoặc video mẫu — mình báo giá trong 24 giờ.",
      library: "Thư viện", menu: "Thực đơn", libTitle: "Thư viện", libLead: "Những video mình tâm đắc nhất, kẹp trên dây. Bấm vào ảnh để xem.",
      copied: "Đã sao chép!", years: "năm",
      chefPick: "Món tâm đắc", seeAll: "Xem tất cả video mẫu", playNow: "Phát",
      talk: "Nhắn mình", talkSub: "BÁO GIÁ MIỄN PHÍ"
    }
  };

  if (window.THEME && THEME.newyear) {
    Object.assign(UI.en, { holiday: "NEW YEAR MENU", xmas: `Happy New Year<br>${THEME.year}` });
    Object.assign(UI.vi, { holiday: "THỰC ĐƠN NĂM MỚI", xmas: `Chúc mừng năm mới<br>${THEME.year}` });
  }

  let lang = "en";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || (navigator.language || "").startsWith("vi") && "vi" || "en"; } catch (e) {}
  if (lang !== "vi") lang = "en";

  const t = (x) => {
    const v = x && typeof x === "object" && !Array.isArray(x) ? (x[lang] ?? x.en) : x;
    return lang === "vi" && typeof v === "string" && v.startsWith("from ") ? "từ " + v.slice(5) : v;
  };
  const u = (k) => UI[lang][k];
  const subs = [];

  function setLang(l) {
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    document.documentElement.lang = l;
    renderToggle();
    subs.forEach((f) => f());
  }
  function renderToggle() {
    const el = document.getElementById("lang");
    if (!el) return;
    const nav = document.getElementById("libLink");
    if (nav) nav.textContent = nav.getAttribute("href").startsWith("library") ? UI[lang].library : UI[lang].menu;
    el.innerHTML = ["en", "vi"].map((l) => `<button data-l="${l}" class="${l === lang ? "on" : ""}">${l === "en" ? "EN" : "VI"}</button>`).join("");
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("#lang [data-l]"); if (b && b.dataset.l !== lang) setLang(b.dataset.l); });
  document.addEventListener("DOMContentLoaded", () => { document.documentElement.lang = lang; renderToggle(); });

  window.I18N = { t, u, get lang() { return lang; }, onChange: (f) => subs.push(f), renderToggle };
})();
