/* =========================================================
   BAO PHAN'S MOTION KITCHEN — all site content lives here.
   Edit this file to change prices, dishes, videos and contacts.

   Text can be a plain string (same in both languages)
   or { en: "...", vi: "..." } for English / Vietnamese.

   Video fields:
     yt        : YouTube video id (the part after watch?v= or /shorts/)
     gd        : Google Drive file id (plays in the site player; thumbnail auto)
    drive     : Google Drive link (opens in a new tab, used if no yt / gd)
    ar        : aspect ratio when not 16:9 or 9:16, e.g. "4/5", "1/1"
    best      : (on a dish) index of the video shown on the hover note; default 0
     vertical  : true for 9:16 videos (Shorts / Reels / TikTok)
     breakdown : YouTube id of the breakdown video, or null
     thumb     : optional custom thumbnail path (otherwise YouTube's)
   Anything marked PLACEHOLDER still needs your real link.
   ========================================================= */

window.SITE = {
  name: "Bao Phan",
  kitchen: "Bao Phan's Motion Kitchen",
  tagline: { en: "Video editing & 2D animation", vi: "Dựng video & hoạt hình 2D" },
  established: "Est. 2019",
  location: { en: "Ho Chi Minh City, Vietnam (GMT+7)", vi: "TP. Hồ Chí Minh, Việt Nam (GMT+7)" },
  languages: { en: "English · Vietnamese", vi: "Tiếng Anh · Tiếng Việt" },
  availability: { en: "Now taking orders", vi: "Đang nhận đơn" },
  turnaround: { en: "Most orders served in 24–72 hours", vi: "Phần lớn đơn giao trong 24–72 giờ" },

  /* First tile = experience. The others = tools.
     logo: put the official logo file (from the brand's press kit) in assets/logos/
     and write its path here, e.g. "assets/logos/after-effects.svg".
     Without a logo file the tile shows the tool name. */
  stats: [
    { value: "7+", label: { en: "years in the kitchen", vi: "năm kinh nghiệm" } },
    { tool: "After Effects", logo: "assets/logos/after-effects.png", color: "#2b1b4a" },
    { tool: "Photoshop", logo: "assets/logos/photoshop.png", color: "#0f2b4a" },
    { tool: "Blender", logo: "assets/logos/blender.png", color: "#4a2a10" }
  ],

  tools: ["Premiere Pro", "Illustrator", "Spine 2D", "Unity Engine"],

  chefNote: {
    en: "Hi, I'm Bao Phan — a motion designer and animator who has spent the last 7 years cooking videos for " +
        "YouTube channels, mobile game studios and brands around the world. I rig and animate characters " +
        "with Spine 2D and Duik Angela (After Effects), build punchy motion graphics, and cut fast-paced edits " +
        "made to keep viewers watching.",
    vi: "Chào bạn, mình là Bao Phan — motion designer và animator với 7 năm \"nấu\" video cho các kênh YouTube, " +
        "studio game mobile và thương hiệu khắp thế giới. Mình rig và animate nhân vật bằng Spine 2D và " +
        "Duik Angela (After Effects), làm motion graphic bắt mắt và dựng video nhịp nhanh giữ chân người xem."
  },

  contacts: [
    { id: "zalo",     label: "Zalo",     value: "+84 923 375 933",           href: "https://zalo.me/0923375933" },
    { id: "whatsapp", label: "WhatsApp", value: "+84 923 375 933",           href: "https://wa.me/84923375933" },
    { id: "email",    label: "Email",    value: "phanthaibao5933@gmail.com", href: "mailto:phanthaibao5933@gmail.com" },
    { id: "discord",  label: "Discord",  value: "Paul (Bao Phan) · .baophan", copy: ".baophan" },
    { id: "facebook", label: "Facebook", value: "baophan.2411",              href: "https://www.facebook.com/baophan.2411/" },
    { id: "upwork",   label: "Upwork",   value: "Top Rated · Thai Bao P.",   href: "https://www.upwork.com/freelancers/~01620cf0ac615ef7c3" }
  ],

  showreel: { yt: null },  /* PLACEHOLDER: put your showreel YouTube id */

  /* ---------- MAIN COURSES (starting prices) ---------- */
  dishes: [
    {
      id: "stickman", icon: "stick",
      name: { en: "Stick Simple Explainer", vi: "Explainer người que" },
      desc: { en: "Clean stickman / doodle animation for 'Why It Sucks to Be…' and history explainers.",
              vi: "Hoạt hình người que / doodle cho kênh 'Why It Sucks to Be…' và video lịch sử." },
      price: "from $5", unit: { en: "per minute", vi: "mỗi phút" },
      tags: ["YouTube", "2D", "Duik"],
      videos: [
        { title: "What If… you had 24 hours left (stickman sample)", client: "Sample", year: 2026, yt: "MMqfkRD7n9s", breakdown: null },
        { title: "Why It Sucks to Be… Carthage", client: "YouTube history channel", year: 2026, gd: "1JtfFfa3kl3tD-pRVBEQQVwtBYCTxltEF", breakdown: null },
        { title: "How to Pitch Your Business Idea", client: "Business explainer channel", year: 2025, gd: "1v3RgaSwEbd_65AEtnt2OFln1ei0NcA3q", breakdown: null },
        { title: "ETFs vs Index Funds — beginner's guide", client: "Finance explainer channel", year: 2025, gd: "10DqJ4j6xsd4qkRTKBfkTREW8mMf8LXSr", breakdown: null },
        { title: "Accounting explained", client: "Finance explainer channel", year: 2025, gd: "12mUewrYyx5o-auYiProfG3Y1Is5KNluz", breakdown: null },
        { title: "10 sections — stickman explainer", client: "YouTube channel", year: 2025, gd: "16cASrXSUFKAgnDsP-0cuBoIsOGMrMrD4", breakdown: null },
        { title: "60-second stickman sample", client: "Upwork client", year: 2025, gd: "1tSDUjDP59MDcPluiGR9a51IwFDk3kc6t", breakdown: null },
        { title: "Stickman animation sample", client: "Upwork client", year: 2025, gd: "1nUiXyIAKl83rrOO1bXVG0kuX2NJ_WCzJ", breakdown: null }
      ]
    },
    {
      id: "gameads", icon: "game",
      name: { en: "Ad Creatives", vi: "Ad Creatives" },
      desc: { en: "Monthly UA package for mobile games: hooks, gameplay mockups, character animation and FX.",
              vi: "Gói UA hằng tháng cho game mobile: hook, gameplay giả lập, animate nhân vật và hiệu ứng." },
      price: "$500", unit: { en: "30 creatives per month", vi: "30 creative mỗi tháng" },
      tags: ["UA", "CPI", "Spine 2D"],
      videos: [
        { title: "Match Star 3D — Lost Island", client: "7Swords Studio", year: 2025, yt: "MsH_LPfFQII", breakdown: null },
        { title: "Goods Mansion — Ad #8", client: "7Swords Studio", year: 2025, yt: "1p-kqajYlFI", vertical: true, breakdown: null },
        { title: "Goods Mansion — Promo", client: "7Swords Studio", year: 2025, yt: "alt_LdofKxU", vertical: true, breakdown: null },
        { title: "Match Star 3D — Werewolf", client: "7Swords Studio", year: 2025, gd: "1XOTp9-FJiTSms-CqCciUVtaKTN6V8ZUA", thumb: "assets/thumbs/ms3d-werewolf.jpg", vertical: true, breakdown: null },
        { title: "Match Star 3D — Detective", client: "7Swords Studio", year: 2025, yt: "MW4y34fnB1Y", breakdown: null },
        { title: "Match Star 3D — Crime Scene", client: "7Swords Studio", year: 2025, yt: "gGGIISiy4ts", breakdown: null },
        { title: "Match Star 3D — Wake Up", client: "7Swords Studio", year: 2025, yt: "n275eeQJPBo", breakdown: null },
        { title: "Match Star 3D — Sad Birthday", client: "7Swords Studio", year: 2025, yt: "u6uotyVR8KA", vertical: true, breakdown: null },
        { title: "Train Blast — CPI win (9:16)", client: "7Swords Studio", year: 2024, gd: "1NsHog8fAv9EoGRAfxF6DXKxoihIQIisL", vertical: true, breakdown: null },
        { title: "Train Blast — CPI win (4:5)", client: "7Swords Studio", year: 2024, gd: "1EM5_pc2hvhE40dBjDW-xEzRgDqBYH2-6", ar: "4/5", breakdown: null },
        { title: "Train Blast — CPI win (1:1)", client: "7Swords Studio", year: 2024, gd: "1mvfdmNejjt6KD_H2iecA0ggQVxpsaXyW", ar: "1/1", breakdown: null },
        { title: "Match Star 3D — Video 2", client: "7Swords Studio", year: 2025, yt: null, breakdown: null }, /* PLACEHOLDER + breakdown */
        { title: "Match Star 3D — Video 8", client: "7Swords Studio", year: 2025, yt: null, breakdown: null } /* PLACEHOLDER + breakdown */
      ]
    },
    {
      id: "motion3d", icon: "cube",
      name: { en: "3D Animation", vi: "Hoạt hình 3D" },
      desc: { en: "Blender explainers: step-by-step builds, cutaways and product shots.",
              vi: "Video giải thích dựng bằng Blender: từng bước chế tạo, mặt cắt, sản phẩm." },
      price: "$50", unit: { en: "per video, under 3 min", vi: "mỗi video dưới 3 phút" },
      tags: ["Blender", "Explainer", "Product"],
      videos: [
        { title: "How Do You Build a Wall in the Middle of the Sea?", client: "Breakdown-3D", year: 2026, yt: "yQCCwREgf74", vertical: true, breakdown: null },
        { title: "How Power Banks Work: 5 Upgrades From a Lemon", client: "Upgrade Paws", year: 2026, yt: "sHz2Lo_SPTY", vertical: true, breakdown: null },
        { title: "How Earbuds Work: 5 Upgrades From Two Paper Cups", client: "Upgrade Paws", year: 2026, yt: "5GKp59p9T9c", vertical: true, breakdown: null },
        { title: "How a Pile of Dirt Holds Back an Entire River", client: "Breakdown-3D", year: 2026, yt: "L62q5cTSwEo", vertical: true, breakdown: null },
        { title: "Why Is It Called a Flashlight? A Cat Explains", client: "Upgrade Paws", year: 2026, yt: "h3GVpg0aiOY", vertical: true, breakdown: null },
        { title: "Why Does Your Tea Go Cold? A Cat Fixes It", client: "Upgrade Paws", year: 2026, yt: "ovnvBMNzOsE", vertical: true, breakdown: null },
        { title: "Christmas Trees Used to Burn Houses Down", client: "Upgrade Paws", year: 2026, yt: "OiB8uGZA84Q", vertical: true, breakdown: null },
        { title: "Beach island loop", client: "Personal · Blender", year: 2025, gd: "10JHIAd5zNSaQ2FL-KyUrrJnclR20CKJa", ar: "4/3", breakdown: null },
        { title: "Donut product shot", client: "Personal · Blender", year: 2025, gd: "1qBXtVKq24bIK0vAQT7yYFUJwDytlWVH1", breakdown: null }
      ]
    },
    {
      id: "motion", icon: "motion",
      name: { en: "Motion Graphics", vi: "Motion Graphic" },
      desc: { en: "Flat 2D vector animation, kinetic type and brand explainers that move with purpose.",
              vi: "Hoạt hình vector 2D, chữ chuyển động và video giải thích cho thương hiệu." },
      price: "from $25", unit: { en: "per 30 sec", vi: "mỗi 30 giây" },
      tags: ["Vector", "Brand", "Explainer"],
      videos: [
        { title: "SaaS product explainer", client: "Upwork client", year: 2025, yt: "DNeePwasN8g", breakdown: null },
        { title: "EOP explainer video", client: "Upwork client", year: 2025, gd: "15cAm8oq6Tv9tUt4j7aBQqpFkMKK7RM4A", breakdown: null },
        { title: "International Women's Day animation", client: "The Story Communication", year: 2020, yt: "ygnVhhF7jbU", breakdown: null },
        { title: "Wolf Co. promotion", client: "Brand promo", year: 2025, gd: "1dOwp1_KgrRazAu8zL54VCkDkkN1BXtZk", vertical: true, breakdown: null },
        { title: "City promotion", client: "Brand promo", year: 2025, gd: "1w6dxgmAJqshlp-Ww9dvhQBCUQENoCS0Z", vertical: true, breakdown: null },
        { title: "Map & location animation", client: "Motion graphic test", year: 2025, gd: "1Kj2wQgYt3DmXb-dvpwSi9HHiNbvr_xhp", breakdown: null },
        { title: "Pickdi motion graphic", client: "Motion graphic test", year: 2025, gd: "1CLEOKbF6zGj4HwMEP2mULldd2WwRts8P", vertical: true, breakdown: null },
        { title: "Short intro", client: "Brand promo", year: 2025, gd: "10upA8ifopeWNwrsjEdyd2JySrxjP7rPm", breakdown: null },
        { title: "Character animation workflow", client: "Process reel", year: 2025, gd: "1qsbA2CzN4U7CnaAwZu_qfKyuxbCdHdKP", breakdown: null }
      ]
    },
    {
      id: "anime", icon: "anime", best: 5,  /* preview = One Piece Theories (Conspiracy) */
      name: { en: "Anime Explainer", vi: "Video Anime Explainer" },
      desc: { en: "Faceless anime YouTube edits: scene sourcing, avatar host, callouts, SFX & pacing for retention.",
              vi: "Dựng video anime YouTube: tìm cảnh, avatar dẫn chuyện, chữ callout, SFX và nhịp giữ chân người xem." },
      price: "from $5", unit: { en: "per minute", vi: "mỗi phút" },
      tags: ["YouTube", "Long-form", "SFX"],
      videos: [
        { title: "One Piece Nicknames Ranked and Explained", client: "TheDonPiece", year: 2026, yt: "RBrCZNjT-ac", breakdown: null },
        { title: "One Piece Arcs Carried by One Character", client: "TheDonPiece", year: 2026, yt: "G_UpJPBmpC0", breakdown: null },
        { title: "The Character Combinations That Would Break One Piece", client: "TheDonPiece", year: 2026, yt: "h3PDs2kJgV8", breakdown: null },
        { title: "A Case File: Donquixote Doflamingo", client: "TheDonPiece", year: 2026, yt: "JqyG_D2J500", breakdown: null },
        { title: "Bounties That Make No Sense in One Piece", client: "TheDonPiece", year: 2026, yt: "iarnsLnVd_s", breakdown: null },
        { title: "One Piece Theories Worth Thinking About", client: "TheDonPiece", year: 2026, yt: "7c9tVvY4JwY", breakdown: null },
        { title: "The Strongest Pirate From Each Sea Explained", client: "TheDonPiece", year: 2026, yt: "V8M_X-MY7yQ", breakdown: null },
        { title: "The Worst Devil Fruits (demo)", client: "TheDonPiece", year: 2026, gd: "1bdJRAhvS50nkV17YP91oO_uAUcO44J_y", breakdown: null },
        { title: "What if Yoriichi fights Kokushibo", client: "Anime YouTube channel", year: 2024, gd: "1uIKVVPxbD9NCzcHvDY_xVrqvbWEGEHO_", breakdown: null },
        { title: "What if Tanjiro was the demon instead of Nezuko", client: "Anime YouTube channel", year: 2024, gd: "18JbhAOrxvUh3taxuiXgY1Qgr7JJXvm9N", breakdown: null },
        { title: "What if demons couldn't regenerate", client: "Anime YouTube channel", year: 2024, gd: "1jAHw1fm6FrgCpibSkNk6UJ50UM0kBE8E", breakdown: null },
        { title: "What if Yoriichi fought Tanjiro", client: "Anime YouTube channel", year: 2024, gd: "1L0O9o5aw8zNeFHUV6IKqxWBSyAOq-y8K", breakdown: null }
      ]
    },
    {
      id: "talking", icon: "talk",
      name: { en: "Talking Head Video", vi: "Video Talking Head" },
      desc: { en: "Punchy cuts, captions, zooms, B-roll and sound for podcasts, coaches and founders.",
              vi: "Cắt nhịp nhanh, phụ đề, zoom, chèn B-roll và âm thanh cho podcast, coach, founder." },
      price: "from $30", unit: { en: "per video", vi: "mỗi video" },
      tags: ["Captions", "B-roll", "Podcast"],
      videos: [
        { title: "Talking head reel #1", client: "Coach / creator", year: 2025, gd: "17nFIw419KHNA-1MzLXR_IzwIXZEUYU8v", vertical: true, breakdown: null },
        { title: "Talking head reel #2", client: "Coach / creator", year: 2025, gd: "1MxowqdtZrhhiTFrs5XyLo74AKozElgL3", vertical: true, breakdown: null },
        { title: "Talking head reel #3", client: "Coach / creator", year: 2025, gd: "1yQzLuQV9NsKMi_KRRAcxw_Olm0HaA04E", ar: "4/5", breakdown: null },
        { title: "Talking head reel #4", client: "Coach / creator", year: 2025, gd: "1sviJ6GO1fMRlldZEeawzcIzM6EMIV9fy", vertical: true, breakdown: null }
      ]
    },
    {
      id: "apppromo", icon: "phone",
      name: { en: "App Promo & Templates", vi: "Video giới thiệu app" },
      desc: { en: "App promo videos, AE template customising and landscape → portrait conversions.",
              vi: "Video quảng bá app, chỉnh template AE và chuyển khung ngang sang dọc." },
      price: "from $80", unit: { en: "per video", vi: "mỗi video" },
      tags: ["App", "Template", "Resize"],
      videos: [
        { title: "Website promo", client: "Upwork client", year: 2025, gd: "1kN-9vBhwo99xHS5LVXQE7iLfSmyfjXRw", breakdown: null },
        { title: "App promotion", client: "Upwork client", year: 2025, gd: "1FIDH5evlSTDT9im_VJsWGdDPn7Hu4q8U", vertical: true, breakdown: null },
        { title: "App promo — portrait conversion", client: "Upwork client", year: 2024, yt: "75vYshG4dUg", vertical: true, breakdown: null },
        { title: "Website background loop", client: "Upwork client", year: 2025, gd: "1BEDTu08zWzLKQMKt4_1S5pFE5XuaFm8k", breakdown: null }
      ]
    },
    {
      id: "shorts", icon: "short",
      name: { en: "Shorts & Reels", vi: "Shorts & Reels" },
      desc: { en: "Vertical short-form edits with captions, character overlays and hooks in the first second.",
              vi: "Video dọc ngắn có phụ đề, nhân vật overlay và hook ngay giây đầu." },
      price: "from $25", unit: { en: "per short", vi: "mỗi video" },
      tags: ["9:16", "Captions", "Hooks"],
      videos: [
        { title: "Shorts sample", client: "Coming soon", year: 2026, yt: null, vertical: true, breakdown: null } /* PLACEHOLDER */
      ]
    },
    {
      id: "sticker", icon: "sticker",
      name: { en: "Stickers & Lottie", vi: "Sticker & Lottie" },
      desc: { en: "Animated stickers, GIFs and Lottie loops for apps, chats and websites.",
              vi: "Sticker động, GIF và Lottie cho app, chat và website." },
      price: "from $20", unit: { en: "per sticker", vi: "mỗi sticker" },
      tags: ["GIF", "Lottie", "Loop"],
      videos: [
        { title: "Nuania sticker animation", client: "Facebook sticker", year: 2021, yt: null, breakdown: null } /* PLACEHOLDER */
      ]
    },
    {
      id: "vfx", icon: "vfx",
      name: { en: "VFX & Clean-up", vi: "VFX & Xử lý hậu kỳ" },
      desc: { en: "Logo / text removal, tracking, compositing and screen replacements.",
              vi: "Xoá logo / chữ, tracking, ghép cảnh và thay màn hình." },
      price: "from $25", unit: { en: "per shot", vi: "mỗi cảnh" },
      tags: ["Tracking", "Compositing"],
      videos: [
        { title: "Remove logo / text in product video", client: "Upwork client", year: 2025, yt: null, breakdown: null } /* PLACEHOLDER */
      ]
    }
  ],

  /* ---------- SIDES & ADD-ONS ---------- */
  sides: [
    { name: { en: "Extra ad size (9:16 / 1:1 / 4:5)", vi: "Thêm kích thước (9:16 / 1:1 / 4:5)" }, price: "+$20" },
    { name: { en: "Burned-in captions", vi: "Phụ đề gắn sẵn" }, price: { en: "+$5 / min", vi: "+$5 / phút" } },
    { name: { en: "Character rig (Spine 2D or Duik Angela – After Effects)", vi: "Rig nhân vật (Spine 2D hoặc Duik Angela – After Effects)" }, price: "from $80" },
    { name: { en: "Rush delivery (24h)", vi: "Giao gấp (24h)" }, price: "+30%" },
    { name: { en: "Extra revision round", vi: "Thêm 1 lượt chỉnh sửa" }, price: "+$15" },
    { name: { en: "Project files (.aep / .spine)", vi: "File project (.aep / .spine)" }, price: "+$30" },
    { name: { en: "AI voice-over (ElevenLabs)", vi: "Lồng tiếng AI (ElevenLabs)" }, price: "from $10" }
  ],

  /* ---------- REVIEWS — real 5★ feedback from Upwork (keep them real) ---------- */
  reviews: [
    { quote: "Its been great working with Thai Bao. He's easy to reach when I need to. Responds promptly and clearly. He's also pro active in giving me updates. Highly recommended. Will rehire him again.",
      vi: "Làm việc với Thai Bao rất tuyệt. Liên lạc dễ, trả lời nhanh và rõ ràng, lại chủ động cập nhật tiến độ. Rất đáng thuê, tôi sẽ thuê lại.",
      who: "Upwork client · Social media video · 2025" },
    { quote: "Thai is an editing wizard. He's fast, prompt, and does great work. I've already hired him again for more motion animation.",
      vi: "Thai là phù thuỷ dựng phim. Nhanh, đúng hẹn và làm rất tốt. Tôi đã thuê lại anh ấy cho thêm nhiều motion animation.",
      who: "Upwork client · Motion animation · 2023" },
    { quote: "Thai Bao has done an incredible job. Will rehire again.",
      vi: "Thai Bao đã làm một công việc tuyệt vời. Sẽ thuê lại.",
      who: "Upwork client · Meta video ads · 2026" },
    { quote: "Great at taking direction and delivering final product.",
      vi: "Nắm ý rất tốt và giao sản phẩm hoàn chỉnh.",
      who: "Upwork client · After Effects editing & animation · 2026" },
    { quote: "Great work from Thai Bao. Will hire him again.",
      vi: "Thai Bao làm rất tốt. Sẽ thuê lại.",
      who: "Upwork client · Muscat videos · 2025" },
    { quote: "Another job smoothly completed. Thanks Thai Bao!",
      vi: "Thêm một dự án hoàn thành trơn tru. Cảm ơn Thai Bao!",
      who: "Upwork client · School stats videos · 2025" }
  ],

  /* ---------- HOW TO ORDER ---------- */
  steps: [
    { title: { en: "Pick a dish", vi: "Chọn món" }, text: { en: "Tell me the video type, length and a reference you love.", vi: "Cho mình biết loại video, độ dài và một video mẫu bạn thích." } },
    { title: { en: "Get a quote", vi: "Nhận báo giá" }, text: { en: "I reply within 24h with price, timeline and questions.", vi: "Mình phản hồi trong 24h với giá, thời gian và vài câu hỏi." } },
    { title: { en: "First taste", vi: "Nếm thử" }, text: { en: "A storyboard or first cut so we lock the flavour early.", vi: "Storyboard hoặc bản dựng đầu để chốt hướng sớm." } },
    { title: { en: "Served", vi: "Lên món" }, text: { en: "Final video in every size you need, plus revisions.", vi: "Video hoàn chỉnh đủ kích thước bạn cần, kèm chỉnh sửa." } }
  ],

  faq: [
    { q: { en: "Do you take small test orders?", vi: "Có nhận đơn test nhỏ không?" }, a: { en: "Yes — paid tests are welcome so you can taste the work first.", vi: "Có — mình nhận test có trả phí để bạn thử trước." } },
    { q: { en: "Which time zone are you in?", vi: "Bạn ở múi giờ nào?" }, a: { en: "GMT+7. I work while you sleep, so drafts land in your inbox by morning.", vi: "GMT+7. Mình làm trong lúc bạn ngủ, sáng ra là có bản nháp." } },
    { q: { en: "How do I pay?", vi: "Thanh toán thế nào?" }, a: { en: "Through Upwork for full payment protection, or bank transfer for local clients.", vi: "Qua Upwork để được bảo vệ thanh toán, hoặc chuyển khoản với khách trong nước." } },
    { q: { en: "How many revisions?", vi: "Được sửa mấy lần?" }, a: { en: "Two rounds are included in every dish. More are available as a side.", vi: "Mỗi món có sẵn 2 lượt sửa. Muốn thêm thì gọi món phụ." } }
  ],

  /* ---------- LIBRARY: your favourite pieces, hung on the line ---------- */
  library: [
    { title: "Match Star 3D — Lost Island", note: { en: "Mobile game ad · 7Swords", vi: "Quảng cáo game · 7Swords" }, yt: "MsH_LPfFQII" },
    { title: "SaaS product explainer", note: { en: "Motion graphics", vi: "Motion graphic" }, yt: "DNeePwasN8g" },
    { title: "Match Star 3D — Detective", note: { en: "Mobile game ad · 7Swords", vi: "Quảng cáo game · 7Swords" }, yt: "MW4y34fnB1Y" },
    { title: "Match Star 3D — Crime Scene", note: { en: "Mobile game ad · 7Swords", vi: "Quảng cáo game · 7Swords" }, yt: "gGGIISiy4ts" },
    { title: "Match Star 3D — Wake Up", note: { en: "Mobile game ad · 7Swords", vi: "Quảng cáo game · 7Swords" }, yt: "n275eeQJPBo" },
    { title: "Match Star 3D — Sad Birthday", note: { en: "Mobile game ad · 7Swords", vi: "Quảng cáo game · 7Swords" }, yt: "u6uotyVR8KA", vertical: true },
    { title: "Goods Mansion — Promo", note: { en: "Game promo · 7Swords", vi: "Video quảng bá game · 7Swords" }, yt: "alt_LdofKxU", vertical: true },
    { title: "One Piece Theories Worth Thinking About", note: { en: "Anime explainer · TheDonPiece", vi: "Anime explainer · TheDonPiece" }, yt: "7c9tVvY4JwY" },
    { title: "Match Star 3D — Werewolf", note: { en: "Mobile game ad · 7Swords", vi: "Quảng cáo game · 7Swords" }, gd: "1XOTp9-FJiTSms-CqCciUVtaKTN6V8ZUA", thumb: "assets/thumbs/ms3d-werewolf.jpg", vertical: true }
  ]
};
