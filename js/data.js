/* =========================================================
   BAO'S MOTION KITCHEN — all site content lives here.
   Edit this file to change prices, dishes, videos and contacts.

   Video fields:
     yt        : YouTube video id (the part after watch?v= or /shorts/)
     drive     : Google Drive link (used if there is no yt id)
     vertical  : true for 9:16 videos (Shorts / Reels / TikTok)
     breakdown : YouTube id of the breakdown video, or null
     thumb     : optional custom thumbnail path (otherwise YouTube's)
   Anything marked PLACEHOLDER still needs your real link.
   ========================================================= */

window.SITE = {
  name: "Bao Phan",
  kitchen: "Bao's Motion Kitchen",
  tagline: "Video editing & 2D animation, served fresh",
  established: "Est. 2019",
  location: "Ho Chi Minh City, Vietnam (GMT+7)",
  languages: "English · Vietnamese",
  availability: "Now taking orders for January 2027",
  turnaround: "Most orders served in 24–72 hours",

  stats: [
    { value: "7+", label: "years in the kitchen" },
    { value: "49", label: "jobs done on Upwork" },
    { value: "90%", label: "Job Success Score" },
    { value: "1000+", label: "videos edited" }
  ],

  tools: ["After Effects", "Duik Angela", "Premiere Pro", "Photoshop", "Illustrator", "Blender (basic)"],

  chefNote:
    "Hi, I'm Bao — a motion designer and animator who has spent the last 7 years cooking videos for " +
    "YouTube channels, mobile game studios and brands around the world. I rig and animate characters " +
    "with Duik in After Effects, build punchy motion graphics, and cut fast-paced edits made to keep " +
    "viewers watching. Pick a dish below, and I'll serve it the way you like it.",

  contacts: [
    { id: "zalo",     label: "Zalo",     value: "+84 xxx xxx xxx",            href: "https://zalo.me/0000000000" },          /* PLACEHOLDER */
    { id: "facebook", label: "Facebook", value: "baophan.2411",               href: "https://www.facebook.com/baophan.2411/" },
    { id: "upwork",   label: "Upwork",   value: "Top Rated · Thai Bao P.",    href: "https://www.upwork.com/freelancers/~01620cf0ac615ef7c3" },
    { id: "email",    label: "Email",    value: "your-email@example.com",     href: "mailto:your-email@example.com" },       /* PLACEHOLDER */
    { id: "whatsapp", label: "WhatsApp", value: "+84 xxx xxx xxx",            href: "https://wa.me/84000000000" },           /* PLACEHOLDER */
    { id: "github",   label: "GitHub",   value: "paobhan",                    href: "https://github.com/paobhan" }
  ],

  showreel: { yt: null, note: "Showreel coming soon" },  /* PLACEHOLDER: put your showreel YouTube id */

  /* ---------- MAIN COURSES ---------- */
  dishes: [
    {
      id: "stickman",
      name: "Stick Simple Explainer",
      icon: "stick",
      desc: "Clean stickman / doodle animation for 'Why It Sucks to Be…' and history explainers.",
      price: "from $60", unit: "per minute",
      tags: ["YouTube", "2D", "Duik"],
      videos: [
        { title: "Stickman explainer sample", client: "YouTube channel", year: 2026, yt: null, breakdown: null } /* PLACEHOLDER */
      ]
    },
    {
      id: "anime",
      name: "Anime Explainer",
      icon: "anime",
      desc: "Faceless anime YouTube edits: scene sourcing, avatar host, callouts, SFX & pacing for retention.",
      price: "from $35", unit: "per minute",
      tags: ["YouTube", "Long-form", "SFX"],
      videos: [
        { title: "The Strongest Pirate From Each of the Four Blues", client: "TheDonPiece", year: 2026, yt: null, breakdown: null } /* PLACEHOLDER */
      ]
    },
    {
      id: "gameads",
      name: "Mobile Game Ads",
      icon: "game",
      desc: "Playable-style CPI ads: character animation, gameplay mockups, FX and every ad size.",
      price: "from $120", unit: "per ad",
      tags: ["CPI", "Character", "4 sizes"],
      videos: [
        { title: "Goods Mansion — Ad #8", client: "7Swords Studio", year: 2025, yt: "1p-kqajYlFI", vertical: true, breakdown: null },
        { title: "Train Blast — CPI videos", client: "7Swords Studio", year: 2024, drive: "https://drive.google.com/drive/folders/1c9qLR6ncicTX5e1cYzvZ7DObsu9EHftq?usp=sharing", thumb: "assets/trainblast.jpg", breakdown: null },
        { title: "Match Star 3D — Video 2", client: "7Swords Studio", year: 2025, yt: null, breakdown: null }, /* PLACEHOLDER + breakdown */
        { title: "Match Star 3D — Video 8", client: "7Swords Studio", year: 2025, yt: null, breakdown: null }  /* PLACEHOLDER + breakdown */
      ]
    },
    {
      id: "motion",
      name: "Motion Graphics",
      icon: "motion",
      desc: "Flat 2D vector animation, kinetic type and brand explainers that move with purpose.",
      price: "from $80", unit: "per 15 sec",
      tags: ["Vector", "Brand", "Explainer"],
      videos: [
        { title: "International Women's Day animation", client: "The Story Communication", year: 2020, yt: "ygnVhhF7jbU", breakdown: null }
      ]
    },
    {
      id: "apppromo",
      name: "App Promo & Templates",
      icon: "phone",
      desc: "App promo videos, AE template customising and landscape → portrait conversions.",
      price: "from $50", unit: "per video",
      tags: ["App", "Template", "Resize"],
      videos: [
        { title: "App promo — portrait conversion", client: "Upwork client", year: 2024, yt: "75vYshG4dUg", vertical: true, breakdown: null }
      ]
    },
    {
      id: "shorts",
      name: "Shorts & Reels",
      icon: "short",
      desc: "Vertical short-form edits with captions, character overlays and hooks in the first second.",
      price: "from $40", unit: "per short",
      tags: ["9:16", "Captions", "Hooks"],
      videos: [
        { title: "Shorts sample", client: "Coming soon", year: 2026, yt: null, vertical: true, breakdown: null } /* PLACEHOLDER */
      ]
    },
    {
      id: "sticker",
      name: "Stickers & Lottie",
      icon: "sticker",
      desc: "Animated stickers, GIFs and Lottie loops for apps, chats and websites.",
      price: "from $25", unit: "per sticker",
      tags: ["GIF", "Lottie", "Loop"],
      videos: [
        { title: "Sticker animation set", client: "Coming soon", year: 2026, yt: null, breakdown: null } /* PLACEHOLDER */
      ]
    },
    {
      id: "vfx",
      name: "VFX & Clean-up",
      icon: "vfx",
      desc: "Logo / text removal, tracking, compositing and screen replacements.",
      price: "from $30", unit: "per shot",
      tags: ["Tracking", "Compositing"],
      videos: [
        { title: "Remove logo / text in product video", client: "Coming soon", year: 2026, yt: null, breakdown: null } /* PLACEHOLDER */
      ]
    }
  ],

  /* ---------- SIDES & ADD-ONS ---------- */
  sides: [
    { name: "Extra ad size (9:16 / 1:1 / 4:5)", price: "+$25" },
    { name: "Burned-in captions", price: "+$10 / min" },
    { name: "Custom character rig (Duik)", price: "from $80" },
    { name: "Rush delivery (24h)", price: "+30%" },
    { name: "Extra revision round", price: "+$15" },
    { name: "Project files (.aep)", price: "+$30" },
    { name: "Voice-over (AI, ElevenLabs)", price: "from $10" }
  ],

  /* ---------- REVIEWS (use real client words only) ---------- */
  reviews: [
    { quote: "Will rehire again.", who: "Upwork client" },
    { quote: "Another job well done from Thai Bao.", who: "Upwork client · repeat hire" },
    { quote: "Incredible job, will rehire again.", who: "Upwork client · Meta video ads" }
  ],

  /* ---------- HOW TO ORDER ---------- */
  steps: [
    { title: "Pick a dish", text: "Tell me the video type, length and a reference you love." },
    { title: "Get a quote", text: "I reply within 24h with price, timeline and questions." },
    { title: "First taste", text: "A storyboard or first cut so we lock the flavour early." },
    { title: "Served", text: "Final video in every size you need, plus revisions." }
  ],

  faq: [
    { q: "Do you take small test orders?", a: "Yes — paid tests are welcome so you can taste the work first." },
    { q: "Which time zone are you in?", a: "GMT+7. I work while you sleep, so drafts land in your inbox by morning." },
    { q: "How do I pay?", a: "Through Upwork for full payment protection, or bank transfer for local clients." },
    { q: "How many revisions?", a: "Two rounds are included in every dish. More are available as a side." }
  ]
};
