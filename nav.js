/* Opty Data site header. Include right after <body>: <script src="/nav.js"></script> */
(function () {
  var L = [["/", "Home", "🏠"], ["/vibes/", "Market Vibes", "🎛️"], ["/spread-desk/", "Index Insurance", "🧾"],
           ["/kpi/", "KPI Tracker", "📊"], ["/indexes/", "Indexes", "\ud83d\udcc8"], ["/calendar/", "Calendar", "🗓️"], ["/data/", "Data Sources", "🛰️"], ["/alerts/", "Alerts", "\ud83d\udd14"]];
  var p = location.pathname.replace(/index\.html$/, "");
  var css = ".onav{position:sticky;top:0;z-index:50;background:rgba(14,27,44,.96);backdrop-filter:saturate(1.4) blur(8px);-webkit-backdrop-filter:saturate(1.4) blur(8px);color:#fff;font:500 14.5px/1.2 'DM Sans',system-ui,-apple-system,'Segoe UI',sans-serif}" +
    ".onav-in{max-width:1160px;margin:0 auto;display:flex;align-items:center;gap:14px;padding:0 16px;height:54px}" +
    ".onav-brand{display:flex;align-items:center;gap:8px;font:800 18px/1 'Bricolage Grotesque','DM Sans',system-ui,sans-serif;letter-spacing:-.02em;color:#fff;text-decoration:none;white-space:nowrap}" +
    ".onav-dot{width:22px;height:22px;border-radius:7px;background:conic-gradient(from 210deg,#2f6bff,#16a457,#f2b705,#f2542d,#2f6bff);box-shadow:inset 0 0 0 4px #0e1b2c}" +
    ".onav-links{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin-left:auto;-webkit-overflow-scrolling:touch}.onav-links::-webkit-scrollbar{display:none}" +
    ".onav-links a{color:#c9d3e1;text-decoration:none;padding:8px 11px;border-radius:999px;white-space:nowrap}" +
    ".onav-links a:hover{color:#fff;background:rgba(255,255,255,.08)}.onav-links a[aria-current]{color:#0e1b2c;background:#fff;font-weight:700}" +
    ".onav-links a:focus-visible,.onav-brand:focus-visible{outline:3px solid #7fa6ff;outline-offset:2px}" +
    ".onav-links i{font-style:normal;margin-right:5px}" +
    "html[data-opty-mode] .onav{background:color-mix(in srgb,var(--o-panel) 86%,transparent);color:var(--o-ink);border-bottom:1px solid var(--o-line);box-shadow:0 6px 20px rgba(0,0,0,.06)}" +
    "html[data-opty-mode] .onav-brand{color:var(--o-ink)}html[data-opty-mode] .onav-dot{box-shadow:inset 0 0 0 4px var(--o-panel)}" +
    "html[data-opty-mode] .onav-links a{color:var(--o-mute);font-weight:600}html[data-opty-mode] .onav-links a:hover{color:var(--o-ink);background:var(--o-soft)}" +
    "html[data-opty-mode] .onav-links a[aria-current]{color:var(--o-panel);background:var(--o-ink);font-weight:800}" +
    "html[data-opty-mode] .onav-links a:focus-visible,html[data-opty-mode] .onav-brand:focus-visible{outline-color:var(--o-accent)}" +
    ".onav-tg{flex:none;width:36px;height:36px;border-radius:999px;border:1px solid var(--o-line,#3a4a63);background:var(--o-soft,transparent);color:inherit;font-size:17px;cursor:pointer;display:none}" +
    "html[data-opty-mode] .onav-tg{display:inline-grid;place-items:center}" +
    ".onav-home{position:relative;flex:none}" +
    "button.onav-brand{background:none;border:0;padding:6px 8px;margin-left:-8px;border-radius:12px;cursor:pointer}button.onav-brand:hover{background:rgba(255,255,255,.08)}html[data-opty-mode] button.onav-brand:hover{background:var(--o-soft)}" +
    ".onav-car{font-size:12px;opacity:.7;transition:transform .15s}.onav-brand[aria-expanded=true] .onav-car{transform:rotate(180deg)}" +
    ".onav-menu{position:absolute;left:-8px;top:calc(100% + 6px);min-width:230px;display:grid;gap:2px;padding:6px;border-radius:14px;background:#13233a;border:1px solid #2b3a52;box-shadow:0 14px 34px rgba(0,0,0,.28);z-index:60}.onav-menu[hidden]{display:none}" +
    ".onav-menu a{display:grid;gap:2px;padding:9px 11px;border-radius:10px;color:#fff;text-decoration:none;font-weight:700}.onav-menu a small{font-weight:500;font-size:12.5px;color:#aebacc}" +
    ".onav-menu a:hover,.onav-menu a:focus-visible{background:rgba(255,255,255,.1);outline:none}" +
    "html[data-opty-mode] .onav-menu{background:var(--o-panel);border-color:var(--o-line)}html[data-opty-mode] .onav-menu a{color:var(--o-ink)}html[data-opty-mode] .onav-menu a small{color:var(--o-mute)}" +
    "html[data-opty-mode] .onav-menu a:hover,html[data-opty-mode] .onav-menu a:focus-visible{background:var(--o-soft)}" +
    "@media (max-width:1240px) and (min-width:821px){.onav-links a{padding:8px 8px;font-size:13.5px}.onav-in{gap:8px}}" +
    "@media (max-width:820px){.onav-tg{position:absolute;right:16px;top:9px}.onav-in{position:relative}.onav-in{height:auto;flex-wrap:wrap;padding:10px 16px 6px;gap:6px}.onav-links{margin-left:0;width:100%;padding-bottom:4px;flex-wrap:wrap;overflow:visible}.onav-links a{padding:7px 10px;font-size:13.5px}}";
  var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  var n = document.createElement("nav"); n.className = "onav"; n.setAttribute("aria-label", "Opty Data");
  n.innerHTML = '<div class="onav-in"><div class="onav-home"><button type="button" class="onav-brand" aria-haspopup="true" aria-expanded="false" aria-controls="onav-menu"><span class="onav-dot" aria-hidden="true"></span>Opty Data<span class="onav-car" aria-hidden="true">▾</span></button>' +
    '<div class="onav-menu" id="onav-menu" hidden><a href="/">Opty Data home<small>Back to the Opty Data front page</small></a><a href="https://www.optymystz.com/">OptyMystz.com<small>The main OptyMystz website</small></a>' + (function(){var d=new Date(),m=d.getMonth(),n=d.getDate();return (m===11&&n>=20)||(m===0&&n<=7)?'<a href="/newyear/">\ud83c\udf86 New Year countdown<small>Watch the Opty Ball drop and pop the champagne</small></a>':"";})() + '</div></div><div class="onav-links">' +
    L.slice(1).map(function (x) { return '<a href="' + x[0] + '"' + (p === x[0] ? ' aria-current="page"' : '') + '><i aria-hidden="true">' + x[2] + '</i>' + x[1] + '</a>'; }).join("") +
    '</div><button type="button" class="opty-toggle onav-tg" aria-label="Switch between light and dark mode" title="Light / dark">\ud83c\udf19</button></div>';
  document.body.insertBefore(n, document.body.firstChild);
  var hb = n.querySelector(".onav-brand"), hm = n.querySelector(".onav-menu");
  function home(open) { hm.hidden = !open; hb.setAttribute("aria-expanded", String(open)); }
  hb.addEventListener("click", function (e) { e.stopPropagation(); home(hm.hidden); if (!hm.hidden) hm.querySelector("a").focus(); });
  document.addEventListener("click", function (e) { if (!hm.hidden && !hm.contains(e.target)) home(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !hm.hidden) { home(false); hb.focus(); } });
  var tg = n.querySelector(".onav-tg");
  function sync() { var T = window.OptyTheme; if (!T) return; var d = T.mode === "dark";
    tg.textContent = d ? "\u2600\ufe0f" : "\ud83c\udf19"; tg.setAttribute("aria-label", "Switch to " + (d ? "light" : "dark") + " mode"); }
  window.addEventListener("opty-theme", sync); window.addEventListener("opty-theme-ready", sync); sync();
  var b = getComputedStyle(document.body), px = function (v) { return parseFloat(v) || 0; };
  var t = px(b.marginTop) + px(b.paddingTop), l = px(b.marginLeft) + px(b.paddingLeft), r = px(b.marginRight) + px(b.paddingRight);
  if (t || l || r) { n.style.margin = "-" + t + "px -" + r + "px " + t + "px -" + l + "px"; }
  if (!document.getElementById("opty-sd-fonts") && !document.querySelector('link[href*="Bricolage"]')) {
    var f = document.createElement("link"); f.id = "opty-sd-fonts"; f.rel = "stylesheet";
    f.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap";
    document.head.appendChild(f);
  }
  /* 2026-12-25: the website is the Opty Data app. Every page gets the install files (manifest, icon,
     offline helper), so "Add to Home Screen" installs this same site and the app always matches it. */
  (function () {
    var hd = document.head;
    function tag(t, a) { if (a.rel && hd.querySelector('link[rel="' + a.rel + '"]') && a.rel !== "icon") return;
      if (a.name && hd.querySelector('meta[name="' + a.name + '"]')) return;
      var e = document.createElement(t); for (var k in a) e.setAttribute(k, a[k]); hd.appendChild(e); }
    tag("link", { rel: "manifest", href: "/manifest.webmanifest" });
    tag("link", { rel: "apple-touch-icon", href: "/icons/icon-192.png" });
    tag("meta", { name: "theme-color", content: "#101a2b" });
    tag("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
    tag("meta", { name: "mobile-web-app-capable", content: "yes" });
    tag("meta", { name: "apple-mobile-web-app-title", content: "Opty Data" });
    var A = window.OptyApp = window.OptyApp || {};
    A.installed = !!((window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone);
    A.ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    A.prompt = null;
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); A.prompt = e; window.dispatchEvent(new Event("opty-app")); });
    window.addEventListener("appinstalled", function () { A.installed = true; A.prompt = null; window.dispatchEvent(new Event("opty-app")); });
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
    }
  })();
})();
