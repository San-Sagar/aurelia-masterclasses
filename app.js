/* =========================================================
   AURELIA — app logic
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Icons ---------- */
  const ICONS = {
    design: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    culinary: '<path d="M8 22h8M12 15v7M7 2h10l-1 7a4 4 0 0 1-8 0z"/>',
    photography: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    business: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    wellness: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
    tech: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    ticket: '<path d="M3 9V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a3 3 0 0 0 0 6v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a3 3 0 0 0 0-6z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  };
  const icon = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  /* ---------- Data ---------- */
  const CATS = {
    all: "All", design: "Design", music: "Music", culinary: "Culinary",
    photography: "Film & Photo", business: "Business", wellness: "Wellness", tech: "Technology",
  };

  const MENTORS = {
    em: { name: "Elena Marchetti", role: "Former Creative Director, Milan maison", h: 38, initials: "EM" },
    mh: { name: "Marcus Hale", role: "Grammy-nominated jazz pianist", h: 220, initials: "MH" },
    cd: { name: "Camille Durand", role: "Pastry chef, two Michelin stars", h: 340, initials: "CD" },
    kw: { name: "Kenji Watanabe", role: "Portrait photographer, Vogue Japan", h: 200, initials: "KW" },
    pr: { name: "Priya Raman", role: "Founder & venture partner", h: 160, initials: "PR" },
    sl: { name: "Sofia Lindqvist", role: "Executive coach & meditation teacher", h: 120, initials: "SL" },
    do: { name: "Daniel Okafor", role: "Head of AI product, ex-big tech", h: 260, initials: "DO" },
    ab: { name: "Antoine Beaumont", role: "Master Sommelier", h: 350, initials: "AB" },
    ac: { name: "Aria Chen", role: "Feature film colorist", h: 290, initials: "AC" },
    lw: { name: "Lukas Weber", role: "Film & concert composer", h: 20, initials: "LW" },
    vh: { name: "Victoria Hayes", role: "M&A negotiator, 30 years", h: 0, initials: "VH" },
    mr: { name: "Mateo Ruiz", role: "Performance breath coach", h: 180, initials: "MR" },
  };

  const COURSES = [
    { id: "c1", title: "The Art of Luxury Brand Identity", cat: "design", mentor: "em", level: "Advanced", price: 1490, weeks: 6, sessions: 12, rating: 4.98, reviews: 312, seats: 12, left: 3, featured: true, h1: 38, h2: 265, start: 5, every: 7, format: "In-studio · Milan & Live",
      lead: "Build identities that whisper rather than shout. Elena walks you through the codes of heritage houses — typography, restraint, materiality — and how to translate them into a modern brand system.",
      modules: [["Codes of luxury", "Scarcity, heritage and the grammar of restraint"], ["Typography as voice", "Custom letterforms and editorial hierarchy"], ["Material & packaging", "Tactility, finishes, unboxing rituals"], ["The brand system", "Guidelines that scale without dilution"], ["Final critique", "Present to Elena and a guest creative director"]] },
    { id: "c2", title: "Modern Jazz Piano Masterclass", cat: "music", mentor: "mh", level: "Intermediate", price: 890, weeks: 4, sessions: 8, rating: 4.95, reviews: 204, seats: 10, left: 6, featured: true, h1: 220, h2: 280, start: 3, every: 4, format: "In-studio · Steinway hall",
      lead: "Voicings, reharmonisation and the art of the solo. Marcus shares the language he uses on stage, with live feedback on your playing in every session.",
      modules: [["Rootless voicings", "Bill Evans to modern colours"], ["Reharmonisation", "Turning standards into your own"], ["Rhythm & comping", "Time feel, displacement, space"], ["Improvisation lab", "Motif development and storytelling"]] },
    { id: "c3", title: "French Pâtisserie Atelier", cat: "culinary", mentor: "cd", level: "Beginner", price: 650, weeks: 3, sessions: 6, rating: 4.97, reviews: 428, seats: 12, left: 8, featured: false, h1: 340, h2: 30, start: 2, every: 3, format: "Hands-on kitchen",
      lead: "Laminated doughs, glossy entremets and the patience behind them. A hands-on atelier where every student works at their own marble station.",
      modules: [["Pâte feuilletée", "Lamination, folds and temperature"], ["Choux & crèmes", "Éclairs, Paris-Brest, crème mousseline"], ["Entremets", "Mousses, inserts and mirror glaze"], ["Plated dessert", "Composition worthy of a starred menu"]] },
    { id: "c4", title: "Fine Art Portrait Photography", cat: "photography", mentor: "kw", level: "Intermediate", price: 980, weeks: 4, sessions: 8, rating: 4.93, reviews: 187, seats: 10, left: 4, featured: false, h1: 200, h2: 30, start: 6, every: 7, format: "Studio & location",
      lead: "Light like a painter. Kenji teaches window light, single-source strobe and the direction of a sitter — culminating in an editorial shoot with a professional model.",
      modules: [["Seeing light", "Rembrandt, loop and split light"], ["Directing people", "Trust, posture and expression"], ["Editorial shoot", "Full production with stylist & model"], ["Retouch & print", "A restrained, archival finish"]] },
    { id: "c5", title: "Venture Strategy for Founders", cat: "business", mentor: "pr", level: "Advanced", price: 1890, weeks: 5, sessions: 10, rating: 4.96, reviews: 156, seats: 14, left: 2, featured: true, h1: 160, h2: 230, start: 9, every: 7, format: "Boardroom · Live online",
      lead: "From narrative to term sheet. Priya runs this like a board meeting: you bring your company, she pressure-tests your strategy, metrics and fundraising plan.",
      modules: [["The narrative", "Why now, why you, why this"], ["Metrics that matter", "Unit economics investors trust"], ["The raise", "Process, leverage, term sheets"], ["Board simulation", "Pitch to a panel of partners"]] },
    { id: "c6", title: "Mindful Leadership Retreat", cat: "wellness", mentor: "sl", level: "Beginner", price: 720, weeks: 2, sessions: 4, rating: 4.94, reviews: 241, seats: 16, left: 11, featured: false, h1: 120, h2: 190, start: 4, every: 5, format: "Retreat · Countryside estate",
      lead: "Lead from a calmer centre. A restorative programme blending executive coaching, contemplative practice and honest conversation.",
      modules: [["Attention", "Training focus under pressure"], ["Presence", "Listening and difficult conversations"], ["Resilience", "Recovery rituals for high performers"]] },
    { id: "c7", title: "Applied AI Product Design", cat: "tech", mentor: "do", level: "Advanced", price: 1590, weeks: 6, sessions: 12, rating: 4.92, reviews: 133, seats: 14, left: 5, featured: false, h1: 260, h2: 190, start: 7, every: 7, format: "Live online · Cohort",
      lead: "Design products people actually trust. Daniel covers model capabilities, evaluation, interaction patterns and shipping AI features responsibly.",
      modules: [["Capabilities & limits", "What models do well — and don't"], ["Interaction patterns", "Agents, copilots and ambient AI"], ["Evaluation", "Measuring quality before launch"], ["Capstone", "Ship a prototype to real users"]] },
    { id: "c8", title: "Sommelier Foundations", cat: "culinary", mentor: "ab", level: "Beginner", price: 540, weeks: 3, sessions: 6, rating: 4.91, reviews: 298, seats: 16, left: 9, featured: false, h1: 350, h2: 300, start: 1, every: 4, format: "Private cellar",
      lead: "Taste with intention. Antoine guides you through blind tasting, the great regions and the art of pairing — 36 wines across six evenings.",
      modules: [["The tasting grid", "Sight, nose, palate, conclusion"], ["Old World", "Burgundy, Bordeaux, Piedmont"], ["New World", "Napa, Barossa, Mendoza"], ["Pairing dinner", "A five-course chef's table"]] },
    { id: "c9", title: "Cinematic Colour Grading", cat: "photography", mentor: "ac", level: "Intermediate", price: 760, weeks: 3, sessions: 6, rating: 4.9, reviews: 119, seats: 12, left: 7, featured: false, h1: 290, h2: 20, start: 8, every: 6, format: "Grading suite · Live online",
      lead: "Give footage a soul. Aria shares how she builds looks for feature films — from scene matching to emotional colour scripts.",
      modules: [["Colour science", "Log, gamuts and node trees"], ["Matching scenes", "Continuity across a sequence"], ["Building a look", "From reference to LUT"], ["Colour script", "Emotion across a whole film"]] },
    { id: "c10", title: "Orchestral Composition Intensive", cat: "music", mentor: "lw", level: "Advanced", price: 1290, weeks: 5, sessions: 10, rating: 4.97, reviews: 98, seats: 10, left: 1, featured: true, h1: 20, h2: 250, start: 10, every: 7, format: "Scoring stage",
      lead: "Write for strings, brass and silence. The programme ends with your piece recorded by a live chamber orchestra.",
      modules: [["Orchestration", "Colour, register and balance"], ["Thematic writing", "Motifs that carry a story"], ["Scoring to picture", "Timing, hits and restraint"], ["Recording session", "Your score, performed live"]] },
    { id: "c11", title: "Negotiation at the Highest Level", cat: "business", mentor: "vh", level: "Intermediate", price: 1150, weeks: 3, sessions: 6, rating: 4.95, reviews: 176, seats: 14, left: 6, featured: false, h1: 0, h2: 220, start: 5, every: 5, format: "Boardroom · In person",
      lead: "Thirty years of deal-making distilled. Role-play high-stakes scenarios with live coaching from Victoria and her team.",
      modules: [["Preparation", "BATNA, anchors and leverage maps"], ["The room", "Reading people, managing tempo"], ["Hard moments", "Deadlocks, ultimatums, walk-aways"], ["Live simulation", "A full multi-party negotiation"]] },
    { id: "c12", title: "Breathwork & Performance", cat: "wellness", mentor: "mr", level: "Beginner", price: 420, weeks: 2, sessions: 4, rating: 4.89, reviews: 212, seats: 18, left: 13, featured: false, h1: 180, h2: 260, start: 2, every: 3, format: "Studio · Small group",
      lead: "Breathe better, perform better. Practical protocols used by athletes and musicians to manage energy, focus and nerves.",
      modules: [["Physiology", "CO₂ tolerance and the nervous system"], ["Protocols", "Down-regulate, up-regulate, focus"], ["Under pressure", "Breath for stage, sport and boardroom"]] },
  ];

  // Free-licensed Unsplash photos (hotlinked, as Unsplash permits)
  const PHOTOS = {
    c1: "photo-1716540103530-cc33cdd20cde",  // black box with gold emblem
    c2: "photo-1520523839897-bd0b52f945a0",  // piano close-up
    c3: "photo-1623334044303-241021148842",  // croissants
    c4: "photo-1506863530036-1efeddceb993",  // black-and-white portrait
    c5: "photo-1431540015161-0bf868a2d407",  // boardroom table
    c6: "photo-1522075782449-e45a34f1ddfb",  // overlooking mountains
    c7: "photo-1531297484001-80022131f5a1",  // laptop
    c8: "photo-1547595628-c61a29f496f0",     // wine being poured
    c9: "photo-1574717024653-61fd2cf4d44d",  // editing timeline
    c10: "photo-1465847899084-d164df4dedc6", // violinists
    c11: "photo-1521791136064-7986c2920216", // handshake
    c12: "photo-1761034114082-c2d63456a82a", // studio class
  };
  const photoUrl = (id, w) => `https://images.unsplash.com/${PHOTOS[id]}?auto=format&fit=crop&w=${w}&q=70`;

  const TIERS = [
    { id: "standard", name: "Standard", mult: 1, desc: "Reserved seat, course materials, recordings for 1 year" },
    { id: "premium", name: "Premium", mult: 1.35, desc: "Front-row seat, lifetime recordings, curated welcome kit" },
    { id: "vip", name: "Private VIP", mult: 2.2, desc: "Everything in Premium + a 1:1 session with your mentor and signed certificate" },
  ];
  const SLOTS = ["09:30", "14:00", "18:30"];
  const PROMOS = { AURELIA10: 0.1, WINTER15: 0.15 };

  const QUOTES = [
    ["The most generous teaching I've ever experienced. Twelve of us, one master, zero filler.", "Hannah K.", "Luxury Brand Identity", "#e8c98a"],
    ["I've taken expensive courses before. This was the first that was worth more than I paid.", "Rohan M.", "Venture Strategy", "#9fd6c1"],
    ["Hearing my score played by a live orchestra made me cry in the control room.", "Isabelle T.", "Orchestral Composition", "#c9b3e6"],
    ["Camille corrected my lamination with one touch. Six years of bad habits, gone in an afternoon.", "James P.", "French Pâtisserie", "#f0b8a0"],
    ["Booking took a minute. The experience will stay with me for a decade.", "Aiko S.", "Portrait Photography", "#a8c8f0"],
    ["Victoria's simulations were harder than my real negotiations. That's the point.", "Daniel R.", "Negotiation", "#e8c98a"],
  ];

  const PLANS = [
    { name: "Explorer", desc: "For the curious, starting out.", m: 29, feats: ["10% off every masterclass", "Monthly alumni salon", "Members-only newsletter"] },
    { name: "Connoisseur", desc: "Our most loved membership.", m: 79, featured: true, feats: ["20% off every masterclass", "48-hour early access to seats", "One free Premium upgrade per season", "Unlimited recording library"] },
    { name: "Patron", desc: "For devoted lifelong learners.", m: 199, feats: ["30% off + priority VIP seats", "Two private mentor sessions a year", "Invitations to closed-door dinners", "Personal concierge"] },
  ];

  const FAQS = [
    ["How small are the classes?", "Every masterclass is capped between 10 and 18 seats depending on the format. Many sell out within days of opening, so we recommend joining the list for early access."],
    ["Can I cancel or reschedule?", "Yes. Cancel up to 7 days before your first session for a full refund, or move to another date in the same season at no cost. Within 7 days we offer full credit toward a future class."],
    ["What's the difference between tiers?", "Standard reserves your seat with materials and a year of recordings. Premium adds front-row seating, lifetime recordings and a welcome kit. Private VIP includes a one-to-one session with your mentor and a signed certificate."],
    ["Are classes in person or online?", "Both. Each masterclass lists its format — in-studio, retreat, or live online cohort. Online cohorts are equally small and fully interactive."],
    ["Do you offer gift bookings?", "Absolutely. Book as usual and add the recipient's name in the notes — we'll send a beautifully designed digital gift card to share."],
  ];

  /* ---------- Persistent state (safe storage) ---------- */
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };
  const state = {
    cat: "all", q: "", level: "all", sort: "featured",
    seats: store.get("aurelia_seats", {}),
    bookings: store.get("aurelia_bookings", []),
    wish: new Set(store.get("aurelia_wish", [])),
  };
  const seatsLeft = (c) => (state.seats[c.id] ?? c.left);
  const byId = (id) => COURSES.find((c) => c.id === id);
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const today = new Date(); today.setHours(0, 0, 0, 0);
  function datesFor(c) {
    const out = []; const d = new Date(today); d.setDate(d.getDate() + c.start);
    for (let i = 0; i < 6; i++) { out.push(new Date(d)); d.setDate(d.getDate() + c.every); }
    return out;
  }
  const fmtDate = (d, opts = { weekday: "short", month: "short", day: "numeric" }) => new Date(d).toLocaleDateString("en-US", opts);

  /* ---------- Toast ---------- */
  function toast(msg, ic = "check") {
    const t = document.createElement("div");
    t.className = "toast"; t.innerHTML = icon(ic) + `<span>${esc(msg)}</span>`;
    $("#toasts").appendChild(t);
    setTimeout(() => t.remove(), 3400);
  }

  /* ---------- Cover markup ---------- */
  function coverHTML(c, cls = "", extraBadges = true) {
    const left = seatsLeft(c);
    let badges = "";
    if (extraBadges) {
      if (c.featured) badges += `<span class="badge"><span class="foil">Editor's pick</span></span>`;
      if (left === 0) badges += `<span class="badge">Sold out</span>`;
      else if (left <= 3) badges += `<span class="badge badge-hot">${left} seat${left > 1 ? "s" : ""} left</span>`;
    }
    const w = cls.includes("detail") ? 1600 : cls.includes("sum") ? 600 : 800;
    return `<div class="cover ${cls}" style="--tone:var(--tone-${c.cat})">
      <span class="cover-icon">${icon(c.cat)}</span>
      ${PHOTOS[c.id] ? `<img class="cover-img" src="${photoUrl(c.id, w)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="this.remove()">` : ""}
      <div class="badges">${badges}</div>
    </div>`;
  }

  /* ---------- Catalog ---------- */
  function renderChips() {
    $("#chips").innerHTML = Object.entries(CATS).map(([k, v]) =>
      `<button class="chip ${state.cat === k ? "active" : ""}" data-cat="${k}" role="tab" aria-selected="${state.cat === k}">${v}</button>`).join("");
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    let list = COURSES.filter((c) =>
      (state.cat === "all" || c.cat === state.cat) &&
      (state.level === "all" || c.level === state.level) &&
      (!q || (c.title + " " + MENTORS[c.mentor].name + " " + CATS[c.cat]).toLowerCase().includes(q)));
    const s = state.sort;
    list = [...list].sort((a, b) =>
      s === "price-asc" ? a.price - b.price :
      s === "price-desc" ? b.price - a.price :
      s === "rating" ? b.rating - a.rating :
      s === "soon" ? a.start - b.start :
      s === "seats" ? seatsLeft(a) - seatsLeft(b) :
      (b.featured - a.featured) || b.rating - a.rating);
    return list;
  }

  function cardHTML(c, i) {
    const left = seatsLeft(c);
    const pct = Math.round(((c.seats - left) / c.seats) * 100);
    const m = MENTORS[c.mentor];
    return `<article class="card reveal" data-id="${c.id}" tabindex="0" style="transition-delay:${(i % 3) * 0.08}s" aria-label="${esc(c.title)}">
      <div class="card-inner">
        ${coverHTML(c)}
        <button class="wish ${state.wish.has(c.id) ? "on" : ""}" data-wish="${c.id}" aria-label="Save ${esc(c.title)}" aria-pressed="${state.wish.has(c.id)}">${icon("heart")}</button>
        <div class="card-body">
          <div class="meta-top"><span class="cat">${CATS[c.cat]}</span><span class="rating">${icon("star")}${c.rating.toFixed(2)} <small>(${c.reviews})</small></span></div>
          <h3>${esc(c.title)}</h3>
          <p class="by">with ${esc(m.name)}</p>
          <div class="facts"><span>${c.weeks} weeks</span><span>${c.sessions} sessions</span><span>${c.level}</span></div>
          <div class="seats"><div class="bar"><i style="width:${pct}%"></i></div>${left === 0 ? "Fully booked" : `<b class="foil">${left}</b> of ${c.seats} seats left · Next ${fmtDate(datesFor(c)[0], { month: "short", day: "numeric" })}`}</div>
          <div class="card-foot">
            <div class="price"><small>From</small><span class="foil">${money(c.price)}</span></div>
            <button class="btn btn-primary btn-sm" data-book="${c.id}" ${left === 0 ? "disabled" : ""}>${left === 0 ? "Sold out" : "Book seat"}</button>
          </div>
        </div>
      </div>
    </article>`;
  }

  function skeletons(n = 6) {
    $("#grid").innerHTML = Array.from({ length: n }, () => `<div class="skel-card" aria-hidden="true">
      <div class="skel s-cover"></div>
      <div class="s-body"><div class="skel s-line" style="width:40%"></div><div class="skel s-title"></div><div class="skel s-line" style="width:55%"></div>
      <div class="skel s-line" style="width:90%;margin-top:10px"></div><div style="display:flex;justify-content:space-between;margin-top:14px"><div class="skel" style="width:90px;height:32px"></div><div class="skel" style="width:110px;height:40px;border-radius:999px"></div></div></div>
    </div>`).join("");
  }

  let loadTimer;
  function renderGrid(withSkeleton = true) {
    clearTimeout(loadTimer);
    const draw = () => {
      const list = filtered();
      $("#resultCount").textContent = `${list.length} masterclass${list.length === 1 ? "" : "es"}${state.cat !== "all" ? " in " + CATS[state.cat] : ""}`;
      $("#grid").innerHTML = list.length ? list.map(cardHTML).join("") :
        `<div class="empty"><h3>No masterclasses found</h3><p>Try a different search or category.</p><button class="btn btn-ghost btn-sm" id="resetFilters" style="margin-top:12px">Reset filters</button></div>`;
      motionRefresh();
    };
    if (withSkeleton && !reduced) { skeletons(Math.min(6, Math.max(filtered().length, 3))); motionRefresh(); loadTimer = setTimeout(draw, 700); }
    else draw();
  }

  /* ---------- Overlays ---------- */
  let lastFocus = null;
  function openOverlay(el) {
    lastFocus = document.activeElement;
    el.classList.add("open"); el.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    setTimeout(() => { const f = el.querySelector("button, [href], input, select"); f && f.focus({ preventScroll: true }); }, 80);
  }
  function closeOverlay(el) {
    el.classList.remove("open"); el.setAttribute("aria-hidden", "true");
    if (!$$(".overlay.open").length) document.body.classList.remove("locked");
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  $$(".overlay").forEach((o) => {
    o.addEventListener("mousedown", (e) => { if (e.target === o) closeOverlay(o); });
    o.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeOverlay(o); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { const open = $$(".overlay.open").pop(); open && closeOverlay(open); }
  });

  /* ---------- Course detail ---------- */
  function openDetail(id) {
    const c = byId(id); const m = MENTORS[c.mentor]; const left = seatsLeft(c);
    const next = datesFor(c)[0];
    $("#detailModal").innerHTML = `
      <button class="close-btn" data-close aria-label="Close">${icon("close")}</button>
      ${coverHTML(c, "detail-cover")}
      <div class="detail-content">
        <div>
          <span class="cat">${CATS[c.cat]} · ${c.level}</span>
          <h2 id="detailTitle">${esc(c.title)}</h2>
          <div class="rating" style="font-size:14px">${icon("star")}${c.rating.toFixed(2)} <small>· ${c.reviews} reviews</small></div>
          <p class="lead">${esc(c.lead)}</p>
          <div class="instructor-row">
            <div class="avatar" style="background:linear-gradient(135deg,hsl(${m.h},50%,45%),hsl(${m.h},40%,20%))">${m.initials}</div>
            <div><b>${esc(m.name)}</b><small>${esc(m.role)}</small></div>
          </div>
          <span class="label" style="margin-top:32px">Curriculum</span>
          <ol class="curriculum">${c.modules.map(([t, d]) => `<li><div><b>${esc(t)}</b><small>${esc(d)}</small></div></li>`).join("")}</ol>
        </div>
        <aside class="side-box">
          <div class="price" style="font-size:44px"><small>From</small><span class="foil">${money(c.price)}</span></div>
          <div style="margin:20px 0">
            <div class="kv"><span>Duration</span><span>${c.weeks} weeks · ${c.sessions} sessions</span></div>
            <div class="kv"><span>Format</span><span>${esc(c.format)}</span></div>
            <div class="kv"><span>Next start</span><span>${fmtDate(next)}</span></div>
            <div class="kv"><span>Class size</span><span>${c.seats} seats max</span></div>
          </div>
          <div class="seats"><div class="bar"><i style="width:${Math.round(((c.seats - left) / c.seats) * 100)}%"></i></div>${left} seats remaining</div>
          <button class="btn btn-primary" style="width:100%;margin-top:22px" data-book="${c.id}" ${left === 0 ? "disabled" : ""}>${left === 0 ? "Sold out" : "Reserve your seat"} ${icon("arrow")}</button>
          <button class="btn btn-ghost" style="width:100%;margin-top:10px" data-wish="${c.id}">${state.wish.has(c.id) ? "Saved to wishlist" : "Save for later"}</button>
          <div class="secure">${icon("lock")}Free cancellation up to 7 days before</div>
        </aside>
      </div>`;
    openOverlay($("#detailOverlay"));
  }

  /* ---------- Booking flow ---------- */
  const STEPS = ["Schedule", "Experience", "Details", "Review"];
  let bk = null;

  function openBooking(id) {
    const c = byId(id);
    if (seatsLeft(c) === 0) return toast("This class is fully booked", "close");
    const dates = datesFor(c);
    bk = { c, step: 0, dates, date: null, time: null, tier: "standard", qty: 1, promo: "", discount: 0, name: "", email: "", phone: "", notes: "", agree: false };
    if ($("#detailOverlay").classList.contains("open")) closeOverlay($("#detailOverlay"));
    renderBooking();
    openOverlay($("#bookOverlay"));
  }

  function totals() {
    const tier = TIERS.find((t) => t.id === bk.tier);
    const unit = bk.c.price * tier.mult;
    const sub = unit * bk.qty;
    const disc = sub * bk.discount;
    return { tier, unit, sub, disc, total: sub - disc };
  }

  // Deterministic pseudo-availability per slot
  function slotLeft(dateIdx, slotIdx) {
    const base = seatsLeft(bk.c);
    const v = (dateIdx * 7 + slotIdx * 3 + bk.c.id.length) % 5;
    return Math.max(0, Math.min(base, base - v + 2));
  }

  function canNext() {
    if (bk.step === 0) return bk.date !== null && bk.time !== null;
    if (bk.step === 1) return true;
    if (bk.step === 2) return validDetails(false);
    if (bk.step === 3) return bk.agree;
    return false;
  }

  function validDetails(show) {
    const errs = {};
    if (bk.name.trim().length < 2) errs.name = "Please enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(bk.email.trim())) errs.email = "Enter a valid email address";
    if (bk.phone && !/^[+\d][\d\s()-]{6,}$/.test(bk.phone.trim())) errs.phone = "Enter a valid phone number";
    if (show) {
      ["name", "email", "phone"].forEach((k) => {
        const inp = $(`#f-${k}`); const msg = $(`#m-${k}`);
        if (inp) inp.classList.toggle("err", !!errs[k]);
        if (msg) msg.textContent = errs[k] || "";
      });
    }
    return !Object.keys(errs).length;
  }

  function stepBody() {
    const c = bk.c;
    if (bk.step === 0) {
      return `<h3>Choose your date</h3><p class="sub">Every cohort runs ${c.sessions} sessions over ${c.weeks} weeks, starting on the date you choose.</p>
        <span class="label">Start date</span>
        <div class="dates">${bk.dates.map((d, i) => `<button class="date-opt ${bk.date === i ? "sel" : ""}" data-date="${i}" aria-pressed="${bk.date === i}">
          <small>${fmtDate(d, { weekday: "long" })}</small><b>${fmtDate(d, { month: "short", day: "numeric" })}</b></button>`).join("")}</div>
        <span class="label">Session time</span>
        <div class="slots">${SLOTS.map((s, i) => {
          const left = bk.date === null ? seatsLeft(c) : slotLeft(bk.date, i);
          return `<button class="slot-opt ${bk.time === i ? "sel" : ""}" data-slot="${i}" ${left === 0 ? "disabled" : ""} aria-pressed="${bk.time === i}">${s}<small>${left === 0 ? "Full" : left + " left"}</small></button>`;
        }).join("")}</div>`;
    }
    if (bk.step === 1) {
      const maxQ = Math.min(4, bk.time !== null ? slotLeft(bk.date, bk.time) : seatsLeft(c));
      return `<h3>Select your experience</h3><p class="sub">Upgrade any time before your first session.</p>
        <div class="tiers">${TIERS.map((t) => `<button class="tier ${bk.tier === t.id ? "sel" : ""}" data-tier="${t.id}" aria-pressed="${bk.tier === t.id}">
          <span class="radio"></span><span><b>${t.name}</b><small>${t.desc}</small></span><span class="t-price">${money(c.price * t.mult)}</span></button>`).join("")}</div>
        <div class="qty-row">
          <div><span class="label">Seats</span>
            <div class="qty"><button data-qty="-1" ${bk.qty <= 1 ? "disabled" : ""} aria-label="Fewer seats">−</button><output id="qtyOut">${bk.qty}</output><button data-qty="1" ${bk.qty >= maxQ ? "disabled" : ""} aria-label="More seats">+</button></div>
          </div>
          <div style="flex:1;min-width:240px"><span class="label">Promo code</span>
            <div class="promo"><input class="field-input" id="promoInput" placeholder="Try AURELIA10" value="${esc(bk.promo)}" style="height:50px" aria-label="Promo code"><button class="btn btn-ghost" id="applyPromo" style="height:50px">Apply</button></div>
          </div>
        </div>`;
    }
    if (bk.step === 2) {
      return `<h3>Your details</h3><p class="sub">We'll send your ticket and welcome kit here.</p>
        <div class="form-grid">
          <div class="field full"><label for="f-name">Full name</label><input class="field-input" id="f-name" data-field="name" autocomplete="name" value="${esc(bk.name)}"><div class="msg" id="m-name"></div></div>
          <div class="field"><label for="f-email">Email</label><input class="field-input" id="f-email" data-field="email" type="email" autocomplete="email" value="${esc(bk.email)}"><div class="msg" id="m-email"></div></div>
          <div class="field"><label for="f-phone">Phone <span style="color:var(--dim)">(optional)</span></label><input class="field-input" id="f-phone" data-field="phone" type="tel" autocomplete="tel" value="${esc(bk.phone)}"><div class="msg" id="m-phone"></div></div>
          <div class="field full"><label for="f-notes">Notes for your mentor <span style="color:var(--dim)">(optional)</span></label><textarea class="field-input" id="f-notes" data-field="notes" placeholder="Experience level, goals, dietary needs, gift recipient…">${esc(bk.notes)}</textarea></div>
        </div>`;
    }
    if (bk.step === 3) {
      const t = totals();
      return `<h3>Review &amp; confirm</h3><p class="sub">Please check everything looks right.</p>
        <div class="review-card">
          <div class="kv"><span>Masterclass</span><span>${esc(c.title)}</span></div>
          <div class="kv"><span>Starts</span><span>${fmtDate(bk.dates[bk.date], { weekday: "long", month: "long", day: "numeric" })} · ${SLOTS[bk.time]}</span></div>
          <div class="kv"><span>Experience</span><span>${t.tier.name} × ${bk.qty}</span></div>
          <div class="kv"><span>Guest</span><span>${esc(bk.name)}</span></div>
          <div class="kv"><span>Email</span><span>${esc(bk.email)}</span></div>
        </div>
        <label class="check"><input type="checkbox" id="agree" ${bk.agree ? "checked" : ""}> I agree to the cancellation policy (full refund up to 7 days before the first session).</label>
        <p class="demo-note" style="margin-top:20px">This is a demo booking experience — no payment is taken. Confirming saves the booking to "My bookings" in this browser.</p>`;
    }
    return "";
  }

  function summaryHTML() {
    const c = bk.c; const t = totals(); const m = MENTORS[c.mentor];
    return `${coverHTML(c, "sum-cover", false)}
      <h4>${esc(c.title)}</h4><p class="by">with ${esc(m.name)}</p>
      <div class="sum-lines">
        <div class="kv"><span>Date</span><span>${bk.date !== null ? fmtDate(bk.dates[bk.date]) : "—"}</span></div>
        <div class="kv"><span>Time</span><span>${bk.time !== null ? SLOTS[bk.time] : "—"}</span></div>
        <div class="kv"><span>${t.tier.name} × ${bk.qty}</span><span>${money(t.sub)}</span></div>
        ${bk.discount ? `<div class="kv"><span style="color:var(--ok)">Promo ${esc(bk.promo.toUpperCase())}</span><span style="color:var(--ok)">−${money(t.disc)}</span></div>` : ""}
      </div>
      <div class="sum-total"><span class="muted">Total</span><b class="foil">${money(t.total)}</b></div>
      <div class="secure">${icon("lock")}Secure reservation · Free cancellation</div>`;
  }

  function renderBooking() {
    if (bk.step === 4) return renderConfirmation();
    const last = bk.step === 3;
    $("#bookModal").innerHTML = `
      <button class="close-btn" data-close aria-label="Close">${icon("close")}</button>
      <div class="booking">
        <div class="bk-main">
          <div class="stepper" aria-label="Progress">${STEPS.map((s, i) => `<div class="st ${i < bk.step ? "done" : i === bk.step ? "current" : ""}"><i></i><span>${s}</span></div>`).join("")}</div>
          <div class="bk-step">${stepBody()}</div>
          <div class="bk-actions">
            ${bk.step > 0 ? `<button class="btn btn-ghost" id="bkBack">${icon("back")}Back</button>` : `<button class="btn btn-ghost" data-close>Cancel</button>`}
            <button class="btn btn-primary" id="bkNext" ${canNext() ? "" : "disabled"}>${last ? `Confirm booking · ${money(totals().total)}` : "Continue"} ${icon("arrow")}</button>
          </div>
        </div>
        <aside class="bk-side" id="bkSide">${summaryHTML()}</aside>
      </div>`;
  }

  const refreshSide = () => { const s = $("#bkSide"); if (s) s.innerHTML = summaryHTML(); };
  const refreshNext = () => { const n = $("#bkNext"); if (n) n.disabled = !canNext(); };

  function confirmBooking() {
    const t = totals();
    const ref = "AU-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + String(Date.now()).slice(-4);
    const booking = {
      ref, courseId: bk.c.id, title: bk.c.title, date: bk.dates[bk.date].toISOString(), time: SLOTS[bk.time],
      tier: t.tier.name, qty: bk.qty, total: t.total, name: bk.name.trim(), created: Date.now(),
    };
    state.bookings.unshift(booking);
    state.seats[bk.c.id] = Math.max(0, seatsLeft(bk.c) - bk.qty);
    store.set("aurelia_bookings", state.bookings);
    store.set("aurelia_seats", state.seats);
    bk.booking = booking; bk.step = 4;
    updateBag();
    renderBooking();
    renderGrid(false); renderUpNext();
  }

  function qrHTML(seed) {
    let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    let cells = "";
    for (let i = 0; i < 81; i++) {
      const r = Math.floor(i / 9), c = i % 9;
      const finder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      h = (h * 1103515245 + 12345) >>> 0;
      const on = finder ? !(r % 8 === 1 && c % 8 === 1) && !((r === 1 || r === 7) && (c === 1 || c === 7)) : (h >> 16) & 1;
      cells += `<i class="${on ? "" : "o"}"></i>`;
    }
    return `<div class="qr" aria-hidden="true">${cells}</div>`;
  }

  function renderConfirmation() {
    const b = bk.booking;
    $("#bookModal").innerHTML = `
      <button class="close-btn" data-close aria-label="Close">${icon("close")}</button>
      <div class="confirm" id="confirmBox">
        <div class="check-anim">${icon("check")}</div>
        <h3>You're in.</h3>
        <p>Your seat is reserved, ${esc(b.name.split(" ")[0])}. A confirmation and welcome kit are on their way to ${esc(bk.email)}.</p>
        <div class="ticket foil-border sheen">
          <div class="ticket-main">
            <small>Aurelia · ${esc(b.tier)} admission</small>
            <h4>${esc(b.title)}</h4>
            <div class="ticket-grid">
              <div><span>Date</span>${fmtDate(b.date)}</div>
              <div><span>Time</span>${b.time}</div>
              <div><span>Seats</span>${b.qty}</div>
              <div><span>Guest</span>${esc(b.name)}</div>
              <div><span>Mentor</span>${esc(MENTORS[bk.c.mentor].name.split(" ")[0])}</div>
              <div><span>Paid</span>${money(b.total)}</div>
            </div>
          </div>
          <div class="ticket-stub">${qrHTML(b.ref)}<span class="ref foil">${b.ref}</span></div>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" id="viewBookings">${icon("ticket")}View my bookings</button>
          <button class="btn btn-ghost" data-close>Keep exploring</button>
        </div>
      </div>`;
  }

  // booking modal events (delegated)
  const bookModal = $("#bookModal");
  bookModal.addEventListener("click", (e) => {
    const t = e.target;
    const d = t.closest("[data-date]");
    if (d) {
      bk.date = +d.dataset.date;
      if (bk.time !== null && slotLeft(bk.date, bk.time) === 0) bk.time = null;
      $(".bk-step").innerHTML = stepBody(); refreshSide(); refreshNext(); return;
    }
    const s = t.closest("[data-slot]");
    if (s) { bk.time = +s.dataset.slot; bk.qty = Math.min(bk.qty, slotLeft(bk.date ?? 0, bk.time)) || 1; $$(".slot-opt", bookModal).forEach((b) => { b.classList.toggle("sel", b === s); b.setAttribute("aria-pressed", b === s); }); refreshSide(); refreshNext(); return; }
    const tr = t.closest("[data-tier]");
    if (tr) { bk.tier = tr.dataset.tier; $$(".tier", bookModal).forEach((b) => { b.classList.toggle("sel", b === tr); b.setAttribute("aria-pressed", b === tr); }); refreshSide(); return; }
    const q = t.closest("[data-qty]");
    if (q) { bk.qty = Math.max(1, bk.qty + +q.dataset.qty); $(".bk-step").innerHTML = stepBody(); refreshSide(); return; }
    if (t.closest("#applyPromo")) {
      const code = $("#promoInput").value.trim().toUpperCase();
      if (PROMOS[code]) { bk.promo = code; bk.discount = PROMOS[code]; toast(`${code} applied — ${PROMOS[code] * 100}% off`, "spark"); }
      else { bk.promo = ""; bk.discount = 0; toast(code ? "That code isn't valid" : "Enter a promo code", "close"); }
      refreshSide(); return;
    }
    if (t.closest("#bkBack")) { bk.step--; renderBooking(); return; }
    if (t.closest("#bkNext")) {
      if (bk.step === 2 && !validDetails(true)) return;
      if (bk.step === 3) return confirmBooking();
      bk.step++; renderBooking();
      setTimeout(() => { const f = $(".bk-step input, .bk-step button", bookModal); f && f.focus({ preventScroll: true }); }, 50);
      return;
    }
    if (t.closest("#viewBookings")) { closeOverlay($("#bookOverlay")); openDrawer(); }
  });
  bookModal.addEventListener("input", (e) => {
    const f = e.target.dataset.field;
    if (f) { bk[f] = e.target.value; refreshNext(); if (e.target.classList.contains("err")) validDetails(true); }
  });
  bookModal.addEventListener("change", (e) => { if (e.target.id === "agree") { bk.agree = e.target.checked; refreshNext(); } });
  bookModal.addEventListener("focusout", (e) => { if (e.target.dataset && e.target.dataset.field && bk && bk.step === 2) validDetails(true); });
  bookModal.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "promoInput") { e.preventDefault(); $("#applyPromo").click(); } });

  /* ---------- Bookings drawer ---------- */
  function updateBag() {
    const n = state.bookings.length; const el = $("#bagCount");
    el.textContent = n; el.classList.toggle("on", n > 0);
  }
  function renderDrawer() {
    const body = $("#drawerBody");
    if (!state.bookings.length) {
      body.innerHTML = `<div class="drawer-empty">${icon("ticket")}<h4>No bookings yet</h4><p>Your reserved masterclasses will appear here.</p><a href="#courses" class="btn btn-primary btn-sm" data-close style="margin-top:12px">Browse masterclasses</a></div>`;
      return;
    }
    body.innerHTML = state.bookings.map((b, i) => `<div class="bk-item" style="animation-delay:${i * 0.06}s">
      <div class="bk-item-top"><div><span class="cat">${esc(b.tier)}</span><h4>${esc(b.title)}</h4></div><span class="ref">${esc(b.ref)}</span></div>
      <div class="facts"><span>${fmtDate(b.date)}</span><span>${esc(b.time)}</span><span>${b.qty} seat${b.qty > 1 ? "s" : ""}</span></div>
      <div class="bk-item-foot"><b>${money(b.total)}</b><button class="link-btn" data-cancel="${esc(b.ref)}">Cancel booking</button></div>
    </div>`).join("");
  }
  function openDrawer() { renderDrawer(); openOverlay($("#drawerOverlay")); }
  $("#openBookings").addEventListener("click", openDrawer);
  $$("[data-open-bookings]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openDrawer(); }));
  $("#drawerBody").addEventListener("click", (e) => {
    const c = e.target.closest("[data-cancel]");
    if (!c) return;
    const i = state.bookings.findIndex((b) => b.ref === c.dataset.cancel);
    if (i < 0) return;
    if (!confirm("Cancel this booking? Your seats will be released.")) return;
    const b = state.bookings[i]; const course = byId(b.courseId);
    if (course) state.seats[course.id] = Math.min(course.seats, seatsLeft(course) + b.qty);
    state.bookings.splice(i, 1);
    store.set("aurelia_bookings", state.bookings); store.set("aurelia_seats", state.seats);
    updateBag(); renderDrawer(); renderGrid(false); renderUpNext();
    toast("Booking cancelled — seats released");
  });

  /* ---------- Global delegated clicks ---------- */
  document.addEventListener("click", (e) => {
    const book = e.target.closest("[data-book]");
    if (book) { e.stopPropagation(); return openBooking(book.dataset.book); }
    const w = e.target.closest("[data-wish]");
    if (w) {
      const id = w.dataset.wish;
      state.wish.has(id) ? state.wish.delete(id) : state.wish.add(id);
      store.set("aurelia_wish", [...state.wish]);
      const on = state.wish.has(id);
      $$(`[data-wish="${id}"]`).forEach((b) => {
        if (b.classList.contains("wish")) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
        else b.textContent = on ? "Saved to wishlist" : "Save for later";
      });
      toast(on ? "Saved to your wishlist" : "Removed from wishlist", "heart");
      return;
    }
    const det = e.target.closest("[data-detail]");
    if (det) return openDetail(det.dataset.detail);
    const chip = e.target.closest("[data-cat]");
    if (chip) { state.cat = chip.dataset.cat; renderChips(); renderGrid(); return; }
    if (e.target.closest("#resetFilters")) {
      state.cat = "all"; state.q = ""; state.level = "all"; state.sort = "featured";
      $("#searchInput").value = ""; $("#levelSel").value = "all"; $("#sortSel").value = "featured";
      renderChips(); renderGrid(); return;
    }
    const card = e.target.closest(".card[data-id]");
    if (card) openDetail(card.dataset.id);
  });
  $("#grid").addEventListener("keydown", (e) => {
    const card = e.target.closest(".card[data-id]");
    if (card && e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openDetail(card.dataset.id); }
  });

  let searchT;
  $("#searchInput").addEventListener("input", (e) => { state.q = e.target.value; clearTimeout(searchT); searchT = setTimeout(() => renderGrid(), 250); });
  $("#levelSel").addEventListener("change", (e) => { state.level = e.target.value; renderGrid(); });
  $("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });

  /* ---------- Static sections ---------- */
  function renderMentors() {
    const featured = ["em", "mh", "cd", "pr"];
    $("#mentors").innerHTML = featured.map((k, i) => {
      const m = MENTORS[k]; const c = COURSES.find((x) => x.mentor === k);
      return `<article class="mentor reveal" style="transition-delay:${i * 0.08}s">
        <div class="mentor-portrait" style="--h:${m.h}"><span class="initials">${m.initials}</span><span class="mentor-tag">${CATS[c.cat]}</span></div>
        <div class="mentor-body"><h4>${esc(m.name)}</h4><p>${esc(m.role)}</p></div>
      </article>`;
    }).join("");
  }
  function renderQuotes() {
    $("#quotes").innerHTML = QUOTES.slice(0, 3).map(([q, n, c]) => `<blockquote class="quote"><p>“${esc(q)}”</p>
      <footer>${esc(n)}<small>${esc(c)}</small></footer></blockquote>`).join("");
  }
  function renderUpNext() {
    const list = [...COURSES].sort((a, b) => a.start - b.start).slice(0, 4);
    $("#upNext").innerHTML = list.map((c) => {
      const left = seatsLeft(c);
      return `<li><button data-detail="${c.id}">
        <span class="un-date">${fmtDate(datesFor(c)[0], { month: "short", day: "numeric" })}</span>
        <span class="un-title">${esc(c.title)}<small>${esc(MENTORS[c.mentor].name)}</small></span>
        <span class="un-seats"><b class="foil">${left}</b> left</span>
      </button></li>`;
    }).join("");
  }
  let billing = "monthly";
  function renderPlans() {
    $("#plans").innerHTML = PLANS.map((p) => {
      const amt = billing === "monthly" ? p.m : Math.round(p.m * 0.8);
      return `<div class="plan ${p.featured ? "featured foil-border" : ""}">
        <div class="plan-head"><h3>${p.name}</h3>${p.featured ? '<span class="tag">Most chosen</span>' : ""}</div>
        <p class="desc">${p.desc}</p>
        <div class="amount"><span class="${p.featured ? "foil" : ""}">$${amt}</span><small> / month${billing === "yearly" ? ", billed yearly" : ""}</small></div>
        <ul>${p.feats.map((f) => `<li>${icon("check")}${esc(f)}</li>`).join("")}</ul>
        <button class="btn ${p.featured ? "btn-primary" : "btn-ghost"}" data-plan="${p.name}">Join ${p.name}</button>
      </div>`;
    }).join("");
  }
  function moveTogglePill() {
    const active = $("#billToggle button.active"); const pill = $("#togglePill");
    pill.style.width = active.offsetWidth + "px";
    pill.style.transform = `translateX(${active.offsetLeft - 5}px)`;
  }
  $("#billToggle").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bill]"); if (!b) return;
    billing = b.dataset.bill;
    $$("#billToggle button").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
    moveTogglePill(); renderPlans(); motionRefresh();
  });
  $("#plans").addEventListener("click", (e) => { const b = e.target.closest("[data-plan]"); if (b) toast(`${b.dataset.plan} membership selected — our concierge will be in touch`, "spark"); });

  function renderFaq() {
    $("#faqList").innerHTML = FAQS.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}<span class="plus">${icon("plus")}</span></summary><p class="answer">${esc(a)}</p></details>`).join("");
  }

  $("#newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = e.target.querySelector("input");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) { toast("Please enter a valid email", "close"); inp.focus(); return; }
    inp.value = ""; toast("Welcome to the list — early access unlocked", "spark");
  });

  /* ---------- Reveal + counters ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("[data-count]", en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observeReveals(root = document) {
    $$(".reveal:not(.in)", root).forEach((el) => io ? io.observe(el) : el.classList.add("in"));
  }
  function countUp(el) {
    const end = +el.dataset.count; const suf = el.dataset.suffix || "";
    if (reduced) { el.textContent = end.toLocaleString() + suf; return; }
    const t0 = performance.now(), dur = 1800;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(end * e).toLocaleString() + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Nav, hero spotlight, hero icons ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#menuBtn").addEventListener("click", () => {
    const open = $("#navLinks").classList.toggle("open");
    $("#menuBtn").setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => { $("#navLinks").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }));

  const hero = $("#hero");
  if (!reduced) hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--x", `${e.clientX - r.left}px`);
    hero.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
  $$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });

  /* ---------- Scroll motion ----------
     Content is only hidden once this code is running (html.motion),
     and is revealed by a direct position check on every scroll frame,
     so nothing can stay invisible. */
  const RV_SELECTOR = ".hero-copy > *, .up-next-title, .up-next li, .section-head, .card, .skel-card, .step, .mentor, .quote, .plan, .faq-wrap > div:first-child, .faq details, .cta, .footer-grid > div";
  let motionOn = false;
  function markReveals() {
    $$(RV_SELECTOR).forEach((el) => {
      if (el.dataset.rv) return;
      el.dataset.rv = "1";
      el.classList.add("rv");
      const idx = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty("--d", `${Math.min(idx % 6, 5) * 80}ms`);
    });
  }
  function checkReveals() {
    const h = window.innerHeight;
    $$(".rv:not(.in)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < h * 0.9 && r.bottom > -50) {
        el.classList.add("in");
        setTimeout(() => el.style.setProperty("--d", "0ms"), 1400); // so hover isn't delayed later
      }
    });
  }
  function motionRefresh() { if (!motionOn) return; markReveals(); checkReveals(); }

  function setupScrollMotion() {
    if (reduced) return;
    motionOn = true;
    document.documentElement.classList.add("motion");
    const bar = document.createElement("div");
    bar.className = "scroll-progress"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    const heroCopy = $(".hero-copy"), upNext = $(".up-next");
    let lastY = window.scrollY, ticking = false;

    const frame = () => {
      ticking = false;
      const y = window.scrollY, h = window.innerHeight;
      const max = document.documentElement.scrollHeight - h;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;

      // hero parallax: copy drifts up and fades, list lags behind
      if (y < h * 1.2) {
        heroCopy.style.transform = `translate3d(0, ${y * -0.12}px, 0)`;
        heroCopy.style.opacity = String(Math.max(0.15, 1 - y / (h * 0.9)));
        upNext.style.transform = `translate3d(0, ${y * -0.05}px, 0)`;
      }

      // cover photos drift inside their frame (parallax)
      $$(".card .cover-img").forEach((im) => {
        const r = im.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        const off = (r.top + r.height / 2 - h / 2) / h; // about -0.5..0.5
        im.style.transform = `translate3d(0, ${off * -24}px, 0)`;
      });

      // nav: tuck away while scrolling down, return when scrolling up
      const menuOpen = $("#navLinks").classList.contains("open");
      nav.classList.toggle("tucked", !menuOpen && y > 500 && y > lastY + 2);
      if (y < lastY - 2 || y < 500) nav.classList.remove("tucked");
      lastY = y;

      checkReveals();
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    markReveals();
    requestAnimationFrame(() => requestAnimationFrame(frame));
    // last-resort safety: anything already scrolled past is shown
    setTimeout(() => $$(".rv:not(.in)").forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in"); }), 2500);
  }

  /* ---------- Init ---------- */
  renderChips();
  renderGrid(true);
  renderMentors();
  renderQuotes();
  renderPlans();
  renderFaq();
  renderUpNext();
  updateBag();
  setupScrollMotion();
  observeReveals();
  requestAnimationFrame(moveTogglePill);
  window.addEventListener("resize", moveTogglePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveTogglePill);
})();
