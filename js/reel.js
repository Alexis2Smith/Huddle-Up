/* Huddle Up N Travel: scrolling reel of upcoming trips and travel brands.
   To update the reel, edit the TRIPS and BRANDS lists below. */
(function () {
  var TRIPS = [
    { when: "Feb 27 – Mar 6, 2027", what: "Caribbean Birthday Cruise on Radiance of the Seas" },
    { when: "Apr 11–15, 2027", what: "London at Riu Palace Westminster" },
    { when: "Apr 15–20, 2027", what: "Five nights in Paris" },
    { when: "Apr 20–23, 2027", what: "Amsterdam extension" },
    { when: "Jul 1–5, 2027", what: "Sandals Ochi, Jamaica" },
    { when: "Jul 1–5, 2027", what: "Virgin Voyages July 4th sailing" },
    { when: "Jul 5–9, 2027", what: "Riu Palace Tropical Bay, Negril" },
    { when: "Jul 31 – Aug 7, 2027", what: "Southern Caribbean on Grandeur of the Seas" },
    { when: "Aug 20–30, 2027", what: "Japan, waitlist only" },
    { when: "Feb 21–25, 2028", what: "Turks & Caicos cruise" },
    { when: "May 20–27, 2028", what: "Hawaii on Pride of America" },
    { when: "Aug 2028", what: "Greece cruise, coming soon" }
  ];
  var BRANDS = ["Sandals Resorts", "RIU Hotels & Resorts", "Marriott Hotels", "Royal Caribbean", "Virgin Voyages", "Norwegian Cruise Line"];
  var LINK = "trips.html";

  var css =
    ".hu-reel{position:relative;flex:1;min-width:0;overflow:hidden;height:34px;display:flex;align-items:center;" +
    "-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}" +
    ".hu-reel-track{display:flex;width:max-content;animation:huReel 70s linear infinite}" +
    ".hu-reel:hover .hu-reel-track,.hu-reel:focus-within .hu-reel-track{animation-play-state:paused}" +
    ".hu-reel-set{display:flex;align-items:center;gap:30px;padding-right:30px}" +
    ".hu-reel a{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;color:#fff;text-decoration:none;font-size:.88rem;font-weight:500}" +
    ".hu-reel a:hover .hu-reel-what{text-decoration:underline}" +
    ".hu-reel-when{color:#ffc24b;font-weight:700}" +
    ".hu-reel-lead{color:#ffc24b;font-weight:700;white-space:nowrap;font-size:.88rem}" +
    ".hu-reel-brand{white-space:nowrap;font-size:.88rem;font-weight:600;color:#fff;padding:3px 10px;border:1px solid rgba(255,255,255,.35);border-radius:999px}" +
    ".hu-reel-star{color:#5cc8cc;font-size:.7rem}" +
    "@keyframes huReel{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
    ".topbar{background:linear-gradient(90deg,#0b3d55,#06263a)}" +
    ".topbar .container,.trip-top .container{gap:18px}" +
    "@media (max-width:820px){.topbar .container,.trip-top .container{justify-content:space-between}.topbar-links{flex-wrap:nowrap;font-size:.8rem}}" +
    "@media (prefers-reduced-motion:reduce){.hu-reel{overflow-x:auto}.hu-reel-track{animation:none}.hu-reel-set+.hu-reel-set{display:none}}";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function buildSet(hidden) {
    var set = el("div", "hu-reel-set");
    if (hidden) set.setAttribute("aria-hidden", "true");
    TRIPS.forEach(function (t) {
      var a = el("a");
      a.href = LINK;
      if (hidden) a.tabIndex = -1;
      a.appendChild(el("span", "hu-reel-when", t.when));
      a.appendChild(el("span", "hu-reel-what", t.what));
      set.appendChild(a);
      set.appendChild(el("span", "hu-reel-star", "✦"));
    });
    set.appendChild(el("span", "hu-reel-lead", "Book with Nick:"));
    BRANDS.forEach(function (b) { set.appendChild(el("span", "hu-reel-brand", b)); });
    set.appendChild(el("span", "hu-reel-star", "✦"));
    return set;
  }

  function mount() {
    var target = document.querySelector(".topbar .tagline") || document.querySelector(".trip-top .container > span:first-child");
    if (!target || document.querySelector(".hu-reel")) return;
    var style = el("style");
    style.textContent = css;
    document.head.appendChild(style);
    var reel = el("div", "hu-reel");
    reel.setAttribute("role", "region");
    reel.setAttribute("aria-label", "Upcoming trips and travel brands");
    var track = el("div", "hu-reel-track");
    track.appendChild(buildSet(false));
    track.appendChild(buildSet(true));
    reel.appendChild(track);
    target.replaceWith(reel);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
