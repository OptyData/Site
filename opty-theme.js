/* Opty Data theme: one light and one dark theme for every page (the visitor's choice, remembered),
   tinted by a seasonal palette that drifts slowly with the calendar. Text colors never change with the
   season; only backgrounds, card shading, accents and the occasional falling emoji do.
   Preview any date or mode: add ?season=2026-10-31 and/or ?mode=dark to a page's address.
   API: window.OptyTheme = {mode, season, toggle(), setMode(m), on(fn)}; fires "opty-theme" on window. */
(function () {
  if (window.OptyTheme) return;
  var Q = new URLSearchParams(location.search), KEY = "opty-mode", root = document.documentElement;
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(m) { try { localStorage.setItem(KEY, m); } catch (e) {} }
  function pickMode() {
    var q = Q.get("mode"); if (q === "dark" || q === "light") return q;
    var s = stored(); if (s === "dark" || s === "light") return s;
    var host = root.getAttribute("data-theme"); if (host === "dark" || host === "light") return host;   // claude.ai viewer's theme
    return mq && mq.matches ? "dark" : "light";
  }

  /* ---- seasons: three colors each (main, second, third), the emojis that drift down, and the small
     badge mood emojis wear. Base seasons blend into each other day by day; holiday weeks fade in and out. */
  var P = {
    winter:    {n: "Winter",         c: ["#4C82F5", "#8A63EE", "#9CC3FF"], fx: ["❄️", "❄️", "🌨️"], b: "❄️"},
    spring:    {n: "Spring",         c: ["#26A862", "#EE6FA2", "#A283DA"], fx: ["🌸", "🌱", "🌷"], b: "🌸"},
    summer:    {n: "Summer",         c: ["#0AA2B6", "#F2B100", "#FF7552"], fx: ["☀️", "🌊", "🐚"], b: "☀️"},
    autumn:    {n: "Autumn",         c: ["#D45A14", "#8C4A1C", "#B8302A"], fx: ["🍂", "🍁", "🍂"], b: "🍁"},
    christmas: {n: "Christmas",      c: ["#C8102E", "#1C7A3A", "#2A58C4"], fx: ["❄️", "🎄", "🎁", "⭐"], b: "🎅"},
    valentine: {n: "Valentine's",    c: ["#DE3F78", "#F28AB0", "#AE1240"], fx: ["💗", "💕"], b: "💗"},
    july4:     {n: "Fourth of July", c: ["#D62839", "#1D4ED8", "#B9C3D6"], fx: ["🎆", "⭐", "🎇"], b: "🎆"},
    halloween: {n: "Halloween",      c: ["#F57212", "#3A2950", "#7B3AED"], fx: ["🎃", "🦇", "🍂"], b: "🎃"},
    thanks:    {n: "Thanksgiving",   c: ["#C88A1A", "#8C4A1C", "#B4502A"], fx: ["🍂", "🦃", "🌽"], b: "🦃"},
    newyear:   {n: "New Year",       c: ["#C9971C", "#3B3F9E", "#B8C0D0"], fx: ["🎆", "🎉", "✨", "🥂", "🎊"], b: "🎉"}
  };
  // base seasons peak on these dates and blend in between (Sept is already mostly autumn, Dec mostly Christmas)
  var BASE = [[1, 20, "winter"], [4, 20, "spring"], [7, 20, "summer"], [10, 5, "autumn"], [12, 15, "christmas"]];
  function day(y, m, d) { return Date.UTC(y, m - 1, d) / 864e5; }
  function thanksgiving(y) { var d1 = new Date(Date.UTC(y, 10, 1)).getUTCDay(); return day(y, 11, 1 + ((4 - d1 + 7) % 7) + 21); }
  function season(dateStr) {
    var t = dateStr ? new Date(dateStr + "T12:00:00Z") : new Date();
    var y = t.getUTCFullYear(), now = day(y, t.getUTCMonth() + 1, t.getUTCDate());
    var pts = [];
    [y - 1, y, y + 1].forEach(function (yy) { BASE.forEach(function (b) { pts.push([day(yy, b[0], b[1]), b[2]]); }); });
    pts.sort(function (a, b) { return a[0] - b[0]; });
    var i = 0; while (pts[i + 1][0] <= now) i++;
    var a = pts[i], b = pts[i + 1], u = (now - a[0]) / (b[0] - a[0]);
    u = u * u * (3 - 2 * u);                                   // smoothstep: slow at the peaks, faster in between
    var mix = [[a[1], 1 - u], [b[1], u]];
    var hol = [["valentine", day(y, 2, 14), 7, .7], ["july4", day(y, 7, 4), 6, .75], ["halloween", day(y, 10, 31), 8, .8],
               ["thanks", thanksgiving(y), 5, .6]], hw = 0, hk = null;
    hol.forEach(function (h) { var dd = Math.abs(now - h[1]), w = dd < h[2] ? h[3] * (1 - dd / h[2]) : 0; if (w > hw) { hw = w; hk = h[0]; } });
    // Christmas ends on Dec 25: from Dec 26 its share turns into winter, and New Year leads from Dec 26 (peak Jan 1, gone by Jan 8)
    var md = t.getUTCMonth() + 1, dm = t.getUTCDate();
    if ((md === 12 && dm >= 26) || (md === 1 && dm <= 20)) {
      var wsum = 0; mix = mix.filter(function (m) { if (m[0] === "christmas" || m[0] === "winter") { wsum += m[1]; return false; } return true; });
      mix.push(["winter", wsum]);
    }
    var ny = md === 12 && dm >= 26 ? .7 + .2 * (dm - 26) / 6 : md === 1 && dm <= 7 ? .9 * (1 - (dm - 1) / 7) : 0;
    if (ny > hw) { hw = ny; hk = "newyear"; }
    if (hk) { mix = mix.map(function (m) { return [m[0], m[1] * (1 - hw)]; }); mix.push([hk, hw]); }
    mix.sort(function (p, q) { return q[1] - p[1]; });
    // colors crossfade (each season keeps its own pure colors and fades in or out) instead of averaging,
    // which would turn orange + teal into olive
    var lead = P[mix[0][0]].c, sec = P[(mix[1] || mix[0])[0]].c, ws = mix[1] ? mix[1][1] / (mix[0][1] + mix[1][1]) : 0;
    var cols = lead.slice();   // accents use the leading season's own colors; the background glows do the slow crossfade
    return {key: mix[0][0], name: P[mix[0][0]].n, mix: mix, colors: cols, lead: lead, second: sec, w2: ws, badge: P[mix[0][0]].b,
            pick: function () { var r = Math.random(), s = 0; for (var j = 0; j < mix.length; j++) { s += mix[j][1]; if (r <= s) { var f = P[mix[j][0]].fx; return f[Math.floor(Math.random() * f.length)]; } } return P[mix[0][0]].fx[0]; }};
  }

  /* ---- color helpers */
  function rgb(h) { h = h.replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function hex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2); }).join(""); }
  function blend(list) { var t = [0, 0, 0], w = 0; list.forEach(function (p) { var c = rgb(p[0]); w += p[1]; for (var k = 0; k < 3; k++) t[k] += c[k] * p[1]; }); return hex(t.map(function (v) { return v / (w || 1); })); }
  function mixc(a, b, f) { return blend([[a, 1 - f], [b, f]]); }
  function rgba(h, a) { var c = rgb(h); return "rgba(" + c.join(",") + "," + a + ")"; }

  /* ---- tokens: fixed text and up/down colors per mode (high contrast), seasonal everything else */
  var BASECOL = {
    light: {bg: "#E3E8EF", panel: "#FFFFFF", soft: "#E2E8F0", line: "#C6D0DD", ink: "#0B1626", mute: "#44526A",
            up: "#04784A", down: "#C0222B", upSoft: "#DCF4E8", downSoft: "#FCE3E3"},
    dark:  {bg: "#090F1A", panel: "#111B2B", soft: "#192538", line: "#2B3A52", ink: "#F3F6FC", mute: "#AEBACC",
            up: "#3DDC97", down: "#FF7B7B", upSoft: "rgba(61,220,151,.16)", downSoft: "rgba(255,123,123,.16)"}
  };
  var S = season(Q.get("season")), mode = pickMode(), fns = [];
  function tokens(m) {
    var b = BASECOL[m], c = S.colors, d = m === "dark";
    return {
      "--o-bg": mixc(b.bg, c[0], d ? .12 : .04), "--o-bg1": rgba(S.lead[0], (d ? .34 : .17) * (1 - S.w2)), "--o-bg2": rgba(S.lead[1], (d ? .3 : .17) * (1 - S.w2)),
      "--o-bg3": rgba(S.second[0], (d ? .34 : .17) * S.w2), "--o-bg4": rgba(S.second[1], (d ? .3 : .17) * S.w2),
      "--o-panel": mixc(b.panel, c[0], d ? .07 : .025), "--o-panel2": mixc(b.panel, c[1], d ? .12 : .06),
      "--o-soft": mixc(b.soft, c[1], d ? .12 : .08), "--o-line": mixc(b.line, c[0], d ? .32 : .22),
      "--o-ink": b.ink, "--o-mute": b.mute, "--o-up": b.up, "--o-down": b.down, "--o-up-soft": b.upSoft, "--o-down-soft": b.downSoft,
      "--o-accent": d ? mixc(c[0], "#FFFFFF", .22) : mixc(c[0], "#000000", .12), "--o-accent2": d ? mixc(c[1], "#FFFFFF", .2) : c[1],
      "--o-accent3": c[2], "--o-glow": rgba(c[0], d ? .38 : .22), "--o-shadow": d ? "0 1px 0 rgba(255,255,255,.04) inset, 0 10px 30px rgba(0,0,0,.45)" : "0 1px 2px rgba(11,22,38,.06), 0 8px 24px rgba(11,22,38,.08)",
      // the other pages' palettes (Index Insurance, KPI Tracker, Calendar, Home, Data Sources)
      "--o-blue": d ? "#7EA2FF" : "#2456E0", "--o-blue-soft": d ? "rgba(126,162,255,.16)" : "#E6EDFF",
      "--o-purple": d ? "#A993FF" : "#5B3BE0", "--o-purple-soft": d ? "rgba(169,147,255,.16)" : "#EEE9FF",
      "--o-y": d ? "#F5C451" : "#A87600", "--o-y-soft": d ? "rgba(245,196,81,.15)" : "#FFF3D1",
      "--o-orange": d ? "#FF9F4D" : "#B35300", "--o-orange-soft": d ? "rgba(255,159,77,.15)" : "#FFEBD8",
      "--o-g-ink": d ? b.up : "#0E6B3A", "--o-y-ink": d ? "#F5C451" : "#7A5600", "--o-r-ink": d ? b.down : "#9B2419",
      "--o-on-accent": d ? "#0B1626" : "#FFFFFF", "--o-wk": d ? "#0E1724" : mixc(b.soft, c[1], .05), "--o-shell": "transparent",
      // the "spotlight / next up" boxes follow the mode too (they were always navy, which flipped the page from light to dark)
      "--o-hero-a": d ? mixc("#0E1B2C", c[0], .28) : mixc("#FFFFFF", c[0], .16), "--o-hero-b": d ? mixc("#1A2D5C", c[1], .24) : mixc("#FFFFFF", c[1], .22),
      "--o-hero-ink": d ? "#FFFFFF" : b.ink, "--o-hero-mute": d ? "#C9D4EA" : b.mute,
      "--o-hero-chip": d ? "rgba(255,255,255,.14)" : "rgba(11,22,38,.07)", "--o-hero-line": d ? "rgba(255,255,255,.25)" : "rgba(11,22,38,.18)",
      "--o-hero-btn": d ? "#FFFFFF" : b.ink, "--o-hero-btn-ink": d ? "#0E1B2C" : "#FFFFFF",
      "--o-head": "\"Bricolage Grotesque\",\"DM Sans\",system-ui,sans-serif", "--o-body": "\"DM Sans\",system-ui,-apple-system,\"Segoe UI\",sans-serif"
    };
  }
  function apply() {
    var t = tokens(mode);
    for (var k in t) root.style.setProperty(k, t[k]);
    root.setAttribute("data-opty-mode", mode); root.setAttribute("data-opty-season", S.key);
    root.style.colorScheme = mode;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.appendChild(meta); }
    meta.content = t["--o-bg"];
  }
  apply();

  if (!document.getElementById("opty-fonts")) {
    var l = document.createElement("link"); l.id = "opty-fonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=DM+Sans:opsz,wght@9..40,400..800&display=swap";
    document.head.appendChild(l);
  }
  var st = document.createElement("style"); st.id = "opty-theme-css";
  st.textContent =
    "html{background:var(--o-bg)}body{margin:0}" +
    "body{background:radial-gradient(1100px 620px at 8% -8%,var(--o-bg1),transparent 62%),radial-gradient(900px 560px at 102% 4%,var(--o-bg2),transparent 58%),radial-gradient(1000px 600px at 92% 100%,var(--o-bg3),transparent 60%),radial-gradient(900px 520px at 0% 96%,var(--o-bg4),transparent 58%),var(--o-bg);background-attachment:fixed;color:var(--o-ink);transition:background-color .4s}" +
    ":where(body>*:not(.opty-fall)){position:relative;z-index:1}" +
    ".opty-fall{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}" +
    ".opty-fall span{position:absolute;top:-48px;line-height:1;opacity:.85;animation:optyfall linear forwards;will-change:transform}" +
    "@keyframes optyfall{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(calc(var(--dx)*-.6),55vh) rotate(calc(var(--rot)*.5))}100%{transform:translate(var(--dx),112vh) rotate(var(--rot))}}" +
    "@media (prefers-reduced-motion:reduce){.opty-fall{display:none}}";
  document.head.appendChild(st);

  /* ---- falling seasonal emojis: a few every so often, behind the page content */
  var layer = null;
  function drop(n) {
    if (still || document.hidden || !document.body) return;
    if (!layer) { layer = document.createElement("div"); layer.className = "opty-fall"; layer.setAttribute("aria-hidden", "true"); document.body.insertBefore(layer, document.body.firstChild); }
    for (var i = 0; i < n && layer.childNodes.length < 9; i++) {
      var e = document.createElement("span"), dur = 10 + Math.random() * 7;
      e.textContent = S.pick();
      e.style.left = (2 + Math.random() * 96) + "vw";
      e.style.fontSize = (16 + Math.random() * 16) + "px";
      e.style.animationDuration = dur + "s";
      e.style.animationDelay = (Math.random() * 2.5) + "s";
      e.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      e.style.setProperty("--rot", (Math.random() * 360 - 180) + "deg");
      e.addEventListener("animationend", function () { this.remove(); });
      layer.appendChild(e);
    }
  }
  function loop() { drop(1 + Math.floor(Math.random() * 3)); setTimeout(loop, 16000 + Math.random() * 22000); }
  setTimeout(loop, 1800);

  function fire() { fns.forEach(function (f) { try { f(api); } catch (e) {} }); try { window.dispatchEvent(new CustomEvent("opty-theme", {detail: api})); } catch (e) {} }
  var api = {
    get mode() { return mode; }, season: S, seasons: P,
    setMode: function (m) { mode = m === "dark" ? "dark" : "light"; save(mode); apply(); fire(); },
    toggle: function () { api.setMode(mode === "dark" ? "light" : "dark"); },
    on: function (f) { fns.push(f); },
    /* a ready-made button for headers: <button class="opty-toggle"> */
    button: function () { return '<button type="button" class="opty-toggle" aria-label="Switch to ' + (mode === "dark" ? "light" : "dark") + ' mode" title="Light / dark">' + (mode === "dark" ? "☀️" : "🌙") + "</button>"; }
  };
  if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (!stored() && !Q.get("mode")) { mode = mq.matches ? "dark" : "light"; apply(); fire(); } });
  // light-DOM toggles (the site header); components inside a shadow root call OptyTheme.toggle() themselves
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".opty-toggle"); if (b) api.toggle(); });
  window.OptyTheme = api;
  try { window.dispatchEvent(new CustomEvent("opty-theme-ready", {detail: api})); } catch (e) {}
})();
