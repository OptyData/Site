/* Opty Index Insurance custom element. Tag: opty-spread-desk. Reads data.json (the morning plays), hourly.json (hourly prices and odds for the same plays) and ../insurance/data.json (insurance prices). */
(function(){
if(customElements.get("opty-spread-desk"))return;
var SRC=(document.currentScript&&document.currentScript.src)||"https://optydata.com/spread-desk/opty-spread-desk.js";
if(!window.OptyTheme&&!document.getElementById("opty-theme-js")){var ts=document.createElement("script");ts.id="opty-theme-js";ts.src=new URL("/opty-theme.js",SRC).href;document.head.appendChild(ts);}
var DATA_URL=new URL("data.json",SRC).href, HOURLY_URL=new URL("hourly.json",SRC).href, STAGE_URL=new URL("stage.json",SRC).href, TODAY_URL=new URL("intraday.json",SRC).href, QUOTE_URL=new URL("quote.json",SRC).href, INS_URL=new URL("../insurance/data.json",SRC).href;
var CSS="\n/* Layout: one bright column \u2014 header + prices, today's pick, Friday play + mood, 3x3 board, tap any card for a win-zone sheet */\n:host{display:block;\n  --bg:var(--o-bg,#f4f7fb); --card:var(--o-panel,#ffffff); --ink:var(--o-ink,#0e1b2c); --soft:var(--o-mute,#5d6b7d); --line:var(--o-line,#e3e9f1);\n  --blue:var(--o-blue,#2f6bff); --blue-soft:var(--o-blue-soft,#e8efff); --g:var(--o-up,#16a457); --g-soft:var(--o-up-soft,#e3f6ec); --y:var(--o-y,#e0a400); --y-soft:var(--o-y-soft,#fff5d6); --r:var(--o-down,#ec4335); --r-soft:var(--o-down-soft,#fde7e5);\n  --purple:var(--o-purple,#6a4cf0); --purple-soft:var(--o-purple-soft,#efebff);\n  --head:\"Bricolage Grotesque\",\"DM Sans\",system-ui,sans-serif; --body:\"DM Sans\",system-ui,-apple-system,\"Segoe UI\",sans-serif;\n  \n}\n*{box-sizing:border-box}\n.shell{background:var(--o-shell,var(--bg));color:var(--ink);font-family:var(--body);font-size:15px;line-height:1.45}\n.wrap{max-width:980px;margin:0 auto;padding-block:22px 40px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:grid;gap:18px}\nh1,h2,h3{font-family:var(--head);margin:0;letter-spacing:-.02em}\nh1{font-size:clamp(28px,6vw,40px);font-weight:800;line-height:1.05}\nh2{font-size:21px;font-weight:800}\np{margin:0}\n.num{font-variant-numeric:tabular-nums}\n.head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px 18px}\n.date{justify-self:start;display:inline-flex;gap:8px;align-items:center;font-weight:700;background:var(--ink);color:var(--card);border-radius:999px;padding:5px 12px;font-size:13.5px}\n.upd{color:var(--soft);font-size:13px}\n.prices{display:flex;gap:8px;flex-wrap:wrap}\n.px{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-weight:700;font-size:14px}\n.px span{color:var(--soft);font-weight:500;margin-left:6px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px;display:grid;gap:10px;min-width:0}\nbutton.card{font:inherit;color:inherit;text-align:left;cursor:pointer;transition:transform .15s,box-shadow .15s,border-color .15s}\nbutton.card:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(14,27,44,.08);border-color:color-mix(in srgb,var(--ink) 22%,var(--line))}\nbutton.card:focus-visible,.chip:focus-visible,.x:focus-visible{outline:3px solid var(--blue);outline-offset:2px}\nbutton.card.hero{color:var(--o-hero-ink,#fff)}\n.hero{background:linear-gradient(135deg,var(--o-hero-a,#0e1b2c),var(--o-hero-b,#1f3a7a));border:0;padding:20px 22px;gap:12px}\n.hero .k{color:var(--o-hero-mute,#b9c8ea)}\n.hero h2{font-size:clamp(22px,4.5vw,30px)}\n.tag{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;border-radius:999px;padding:3px 10px;width:fit-content}\n.stats{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:15px}\n.stats b{font-family:var(--head);font-size:22px}\n.hero .stats b{font-size:26px}\n.k{font-size:12.5px;color:var(--soft);display:block}\n.duo{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;align-items:stretch}\n@media (max-width:760px){.duo{grid-template-columns:minmax(0,1fr)}}\n.friday{border-color:color-mix(in srgb,var(--purple) 35%,transparent);background:linear-gradient(180deg,var(--purple-soft),var(--card) 60%)}\n.mood{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.stage{display:grid;gap:8px;margin-bottom:10px;padding:12px;border-radius:12px;background:var(--bg);border:2px solid var(--stc,var(--line));width:100%;font:inherit;color:inherit;text-align:left;cursor:pointer}\n.stage:hover{box-shadow:0 0 0 3px color-mix(in srgb,var(--stc,var(--line)) 25%,transparent)}\n.stage:focus-visible{outline:2px solid var(--stc,var(--ink));outline-offset:2px}\n.stage .st-go{justify-self:start;font-size:12.5px;font-weight:700;padding:4px 11px;border-radius:999px;background:var(--stc,var(--ink));color:#fff}\n.istg{display:grid;gap:12px;margin-top:12px}\n.istg .ic{border:1px solid var(--line);border-top:4px solid var(--sc);border-radius:12px;padding:12px;display:grid;gap:8px;background:var(--bg)}\n.istg .ic .row{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}\n.istg .ic b.ixn{font-family:var(--head);font-size:19px}\n.istg .ic .nm{font-weight:800;color:var(--sc)}\n.thermos{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;align-items:start}\n.th{display:grid;justify-items:center;gap:3px;font-size:11.5px;text-align:center;padding:6px 1px;border-radius:10px;border:1px solid transparent;min-width:0}\n.th.on{border-color:var(--sc);background:var(--card);box-shadow:0 0 0 1px var(--sc)}\n.th .sn{font-size:11px;color:var(--soft);font-weight:700}\n.th.on .sn,.th.on .lab{color:var(--sc)}\n.tube{position:relative;width:18px;height:90px;border-radius:9px 9px 0 0;background:color-mix(in srgb,var(--line) 70%,var(--bg));border:1px solid var(--line);border-bottom:0;overflow:hidden}\n.tube i{position:absolute;left:0;right:0;bottom:0;height:calc(var(--v) * 10%);background:var(--sc)}\n.bulb{width:36px;height:36px;border-radius:50%;background:var(--sc);color:#fff;font-weight:800;font-size:12.5px;display:grid;place-items:center;margin-top:-6px;text-shadow:0 1px 2px rgba(0,0,0,.45);font-variant-numeric:tabular-nums}\n.th .lab{font-weight:700;line-height:1.15}\n.ar{font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums}\n.ar.up{color:var(--sc);font-weight:800} .ar.down,.ar.flat{color:var(--soft)}\n.th .now{font-size:10px;font-weight:800;color:#fff;background:var(--sc);border-radius:999px;padding:0 6px}\n.istg-key{font-size:12.5px;color:var(--soft)}\n.stg2{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-bottom:10px}\n.stg2 .stage{margin-bottom:0;align-content:start}\n.stg2 .stage[hidden]{display:none}\n.stage .st-k{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--soft)}\n.istg .ic .half{display:grid;gap:6px;padding-top:8px;border-top:1px dashed var(--line)}\n.istg .ic .half:first-of-type{border-top:0;padding-top:0}\n.istg .ic .half .nm{color:var(--hc)}\n.stage .st-top{display:flex;align-items:center;gap:10px}\n.stage .st-e{font-size:26px;line-height:1}\n.stage b{display:block;font-size:12px;color:var(--soft);font-weight:600;text-transform:uppercase;letter-spacing:.05em}\n.stage .st-n{font-family:var(--head);font-size:19px;font-weight:800;color:var(--stc,var(--ink))}\n.stage .st-idx{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--soft)}\n.stage .st-idx span{display:inline-flex;align-items:center;gap:5px}\n.stage .st-idx strong{color:var(--ink)}\n.sigs{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:10px}\n.sg{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:var(--soft)}\n.sg i{width:15px;height:15px;border-radius:50%;border:2px solid var(--line);box-sizing:border-box}\n.sg.on{color:var(--ink);font-weight:600}\n.sg.on i{background:var(--hc,var(--sc));border-color:var(--hc,var(--sc));box-shadow:0 0 0 3px color-mix(in srgb,var(--hc,var(--sc)) 25%,transparent)}\n.stx{height:196px;overflow:hidden;align-content:start;grid-template-rows:auto 1fr auto}\n.stx .sx-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;min-width:0}\n.stx .sx-col{display:grid;grid-template-rows:16px 34px repeat(3,22px);gap:2px;min-width:0}\n.stx .sx-col + .sx-col{border-left:1px solid var(--line);padding-left:12px}\n.stx .st-k{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:15px}\n.stx .sx-h{display:flex;align-items:center;gap:7px;font-family:var(--head);font-size:21px;font-weight:800;white-space:nowrap;overflow:hidden;line-height:30px}\n.stx .sx-r{display:grid;grid-template-columns:34px 14px minmax(0,1fr) auto;align-items:center;gap:4px;font-size:12.5px;white-space:nowrap;min-width:0}\n.stx .sx-r strong{color:var(--ink)}\n.stx .sx-r .nmx{font-weight:700;overflow:hidden;text-overflow:ellipsis}\n.stx .st-at{font-size:11px}\n.lt{display:inline-block;width:12px;height:12px;border-radius:50%;flex:none;box-shadow:0 0 0 2px color-mix(in srgb,currentColor 18%,transparent)}\n.lt.High{background:var(--g);color:var(--g)} .lt.Medium{background:var(--y);color:var(--y)} .lt.Low{background:var(--r);color:var(--r)}\n.sx-h .lt{width:15px;height:15px}\n@media (max-width:480px){.stx{padding:10px}.stx .sx-cols{gap:8px}.stx .sx-col + .sx-col{padding-left:8px}.stx .sx-h{font-size:18px}.stx .sx-r{grid-template-columns:28px 12px minmax(0,1fr) auto;font-size:11.5px;gap:3px}.stx .st-at{font-size:10px}.stx .st-k{font-size:10px}}\n.stage .st-at{color:var(--soft);font-size:11.5px;white-space:nowrap}\n.mood div{display:flex;align-items:center;gap:10px;background:var(--bg);border-radius:12px;padding:10px 12px}\n.mood .e{font-size:22px}\n.mood b{display:block;font-size:13px;color:var(--soft);font-weight:500}\n.mood i{font-style:normal;font-weight:700;display:flex;align-items:center;gap:6px}\n.dot{width:11px;height:11px;border-radius:50%;display:inline-block;flex:none}\n.filters{display:flex;gap:8px;flex-wrap:wrap}\n.chip{font:inherit;font-weight:700;font-size:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 14px;cursor:pointer}\n.chip[aria-pressed=\"true\"]{background:var(--ink);color:var(--card);border-color:var(--ink)}\n.board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n@media (max-width:760px){.board{grid-template-columns:minmax(0,1fr)}}\n.col{display:grid;gap:10px;align-content:start}\n.colh{display:flex;align-items:baseline;gap:8px;font-family:var(--head);font-weight:800;font-size:22px}\n.colh span{font-family:var(--body);font-weight:500;font-size:13px;color:var(--soft)}\n.play{position:relative;border-left:6px solid var(--c)}\n.play .top{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.play .lvl{font-weight:700;font-size:14px}\n.play .win{font-weight:700;font-size:15.5px}\n.play .mini{display:flex;gap:14px;font-size:14px;color:var(--soft)}\n/* 2026-12: the 10 plays flip (front = light, money, risk, chance of profit, summary; back = the contracts) */\n.flip{perspective:1100px;cursor:pointer;border-radius:18px;outline:none;-webkit-tap-highlight-color:transparent}\n.flip:focus-visible{box-shadow:0 0 0 3px var(--blue)}\n.flip .inner{display:grid;height:100%;transition:transform .6s cubic-bezier(.2,.75,.2,1);transform-style:preserve-3d}\n.flip[aria-pressed=true] .inner{transform:rotateY(180deg)}\n.flip .face{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--card);border:1px solid var(--line);border-left:6px solid var(--c);border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;min-width:0;box-shadow:0 8px 20px rgba(14,27,44,.06)}\n.flip .back{transform:rotateY(180deg)}\n.flip:hover .face{border-color:var(--c)}\n.flip .top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}\n.flip .lvl{font-weight:800;font-size:15px}\n.fstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.fstats span{display:grid;gap:2px;background:var(--bg);border-radius:12px;padding:8px 10px;min-width:0}\n.fstats em{font-style:normal;font-size:11.5px;color:var(--soft);font-weight:700;line-height:1.25}\n.fstats b{font-size:19px;font-weight:800;font-family:var(--head);font-variant-numeric:tabular-nums}\n.sum{font-size:13.5px;font-weight:600;line-height:1.4;color:var(--soft)}\n.plain{font-size:18px;font-weight:600;line-height:1.35;margin:2px 0 0}.plain b{font-weight:800}.plain .pc{font-family:var(--head);font-size:28px;color:var(--c);line-height:1}\n.one{font-size:12px;font-weight:700;color:var(--soft);text-transform:uppercase;letter-spacing:.06em;margin-top:4px}\n.fstats.two{grid-template-columns:repeat(2,minmax(0,1fr))}\n.hint{font-size:11.5px;color:var(--soft);font-weight:600;text-align:right;margin-top:auto}\n.btop{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.btop b{font-family:var(--head);font-size:17px;font-weight:800}\n.ib{flex:none;width:36px;height:36px;border-radius:50%;border:2px solid var(--ink);background:var(--card);color:var(--ink);font-family:var(--head);font-size:18px;font-weight:800;cursor:pointer}\n.ib:focus-visible{outline:3px solid var(--blue);outline-offset:2px}\n.flip .mini{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;font-size:13px}.flip .mini span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.flip .legs{font-size:13px}.flip .back{gap:8px}\n.flip.fri .face{background:linear-gradient(180deg,var(--purple-soft),var(--card) 60%)}\n.friwrap{display:grid}.stks .stk{background:linear-gradient(160deg,color-mix(in srgb,var(--c) 18%,var(--card)) 0%,color-mix(in srgb,var(--c) 7%,var(--card)) 55%,color-mix(in srgb,var(--c) 3%,var(--card)) 100%);border-color:color-mix(in srgb,var(--c) 28%,var(--line))}.flip:not(.fri) .face{background:linear-gradient(160deg,color-mix(in srgb,var(--c) 14%,var(--card)) 0%,color-mix(in srgb,var(--c) 5%,var(--card)) 55%,color-mix(in srgb,var(--c) 2%,var(--card)) 100%);border-color:color-mix(in srgb,var(--c) 28%,var(--line))}.fstats span,.stks .stk .stk-bar{background:color-mix(in srgb,var(--c) 8%,var(--bg))}\n.fpl{font-weight:800;font-size:14.5px}\n/* 2026-12 index spotlights + index cards + flip stock cards */\n.spots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}\n@media (max-width:860px){.spots{grid-template-columns:minmax(0,1fr)}}\n.spot{display:grid;gap:8px;min-width:0;align-content:start}\n.spot-h{display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--soft);font-size:13.5px}.spot-h b{font-family:var(--head);font-size:21px;color:var(--ink);margin-right:4px}\n.spot-t{background:var(--ink);color:var(--card)}\n.spot-track{display:grid;grid-auto-flow:column;grid-auto-columns:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:18px;outline:none;overscroll-behavior-x:contain}\n.spot-track::-webkit-scrollbar{display:none}\n.spot-track:focus-visible{box-shadow:0 0 0 3px var(--blue)}\n.slide{scroll-snap-align:start;display:flex;flex-direction:column;gap:10px;padding:14px 16px;border:1px solid color-mix(in srgb,var(--c) 30%,var(--line));border-left:6px solid var(--c);border-radius:18px;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 16%,var(--card)) 0%,color-mix(in srgb,var(--c) 5%,var(--card)) 60%,var(--card) 100%);min-width:0}\n.slide .top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.slide .lvl{font-weight:800;font-size:15px}\n.slide .fstats span{background:color-mix(in srgb,var(--c) 8%,var(--bg))}\n.slink{font:inherit;font-weight:800;font-size:14px;border:0;background:none;color:var(--blue);cursor:pointer;align-self:flex-start;padding:2px 0;margin-top:auto}\n.spot-nav{display:flex;justify-content:center;align-items:center;gap:10px}\n.snb{font:inherit;font-size:20px;font-weight:800;width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;line-height:1;padding:0}\n.sdot{width:13px;height:13px;border-radius:50%;border:2px solid var(--c);background:transparent;padding:0;cursor:pointer}\n.sdot[aria-current=true]{background:var(--c)}\n.snb:focus-visible,.sdot:focus-visible,.slink:focus-visible,.vplays:focus-visible,.iph .x:focus-visible{outline:3px solid var(--blue);outline-offset:2px}\n.icards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n@media (max-width:760px){.icards{grid-template-columns:minmax(0,1fr)}}\n.isym{font-family:var(--head);font-size:23px;font-weight:800;flex:1}\n.parr{font-weight:800;font-size:14.5px;white-space:nowrap;font-variant-numeric:tabular-nums}.parr.up{color:var(--g)}.parr.dn{color:var(--r)}.parr.fl{color:var(--soft)}.parr small{font-size:11px;font-weight:700;color:var(--soft)}\n.psc.big{padding:5px 12px}.psc.big b{font-size:28px}.psc.big i{font-size:13px}\n.pmini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.pmini span{display:grid;gap:2px;background:color-mix(in srgb,var(--c) 8%,var(--bg));border-radius:10px;padding:6px 8px;min-width:0}.pmini em{font-style:normal;font-size:11px;font-weight:700;color:var(--soft)}.pmini b{font-family:var(--head);font-size:17px}.pmini .pdl{text-align:left;font-size:15px}\n.icard .psp,.stkf .psp{width:100%;max-width:none}\n.vplays{font:inherit;font-weight:800;font-size:14.5px;border:0;border-radius:12px;padding:10px 14px;background:var(--ink);color:var(--card);cursor:pointer;margin-top:auto}\n.iplays{display:grid;gap:10px;border:1px solid var(--line);border-radius:18px;padding:14px;background:color-mix(in srgb,var(--ink) 3%,var(--bg))}\n.iph{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap}.iph h3{font-size:20px}.ilg{font-size:14px;font-weight:700;flex:1}\n.iph .x{font:inherit;border:1px solid var(--line);background:var(--card);border-radius:999px;width:34px;height:34px;cursor:pointer;font-size:15px;color:var(--ink)}\n.ipgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n@media (max-width:760px){.ipgrid{grid-template-columns:minmax(0,1fr)}}\n.stkf .face{padding:12px 13px;gap:7px;border-left-width:5px}.stkf .top{display:flex;align-items:center;gap:6px}.stkf .isym{font-size:19px}.stkf .stk-e{font-size:19px}\n.sins{font-size:12px;font-weight:700;color:var(--c)}\n.stkf .back .k{font-size:12px}\n.spots{align-items:stretch}.spot{grid-template-rows:auto 1fr auto}\n.icard .psp{display:block!important;width:100%;height:34px}\n.stkf .face{gap:6px}.stkf .back .stk-foot{margin-top:auto}\n.stkf .front{justify-items:center;text-align:center;align-content:start}\n.stkf .front .isym{flex:none;font-size:21px}\n.stkf .front .stk-name{max-width:100%;font-size:11.5px}\n.sbig{font-family:var(--head);font-size:38px;font-weight:800;line-height:1;color:var(--c);margin-top:4px}.sbig small{font-size:18px;margin-left:1px}\n.stkf .front .sins{font-size:13px}\n.tophead{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px 20px}\n.secnav{position:sticky;top:env(safe-area-inset-top,0px);z-index:8;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 2px;margin:-6px 0;width:100%;box-sizing:border-box;background:color-mix(in srgb,var(--o-shell,var(--bg)) 90%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n.secnav::-webkit-scrollbar{display:none}\n.secnav button{font:inherit;font-weight:700;font-size:13.5px;white-space:nowrap;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 13px;cursor:pointer}\n.secnav button[aria-current=\"true\"]{background:var(--ink);color:var(--card);border-color:var(--ink)}\n.secnav button:focus-visible{outline:3px solid var(--blue,#2f6bff);outline-offset:2px}\n.sec{display:grid;gap:12px;scroll-margin-top:58px;min-width:0}\n.sech{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 14px;border-top:3px solid var(--ink);padding-top:14px;margin-top:10px}\n.sech h2{font-size:clamp(22px,4.6vw,27px)}\n.spot-n{font-size:12px;font-weight:700;color:var(--soft)}\n.icards{grid-template-columns:repeat(3,minmax(0,1fr))!important;max-width:780px;width:100%;margin-inline:auto}\n.icard .ispk{color:var(--c)}\n.icard .vplays{margin-top:auto}\n@media (max-width:520px){.icard .pmini{grid-template-columns:1fr}.icard .ispk{display:none}.icard .back .k{display:none}.icard .btop b{font-size:15px}.icard .sbig{font-size:30px}.icard .sbig small{font-size:14px}.icard .face{padding:10px 8px}.icard .vplays{font-size:12px;padding:7px 6px}}\n.stkf .front .hint{justify-self:center;margin-top:auto}.stkf .ib{width:30px;height:30px;font-size:15px}\n/* 2026-12 Premium Tracker */\n.prem{gap:12px}.psum{font-size:15.5px;line-height:1.45}.psum b{font-weight:800}\n.ptab{display:grid;gap:6px}\n.prow,.phd{display:grid;grid-template-columns:minmax(0,1fr) 92px 64px 64px 170px;gap:10px;align-items:center}\n.phd{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--soft);padding:0 12px}\n.phd span:nth-child(n+3){text-align:right}.phd span:last-child{text-align:left}\n.prow{font:inherit;color:var(--ink);text-align:left;width:100%;cursor:pointer;border:1px solid color-mix(in srgb,var(--c) 26%,var(--line));border-radius:14px;padding:9px 12px;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 12%,var(--card)),var(--card) 70%);transition:transform .15s,box-shadow .15s}\n.prow:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(14,27,44,.08)}\n.prow:focus-visible,.pmore:focus-visible{outline:3px solid var(--blue);outline-offset:2px}\n.pnm{min-width:0;display:grid}.pnm b{font-family:var(--head);font-size:17px;line-height:1.1}.pnm small{font-size:12px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.psc{display:inline-flex;align-items:baseline;gap:5px;justify-self:start;border-radius:999px;padding:3px 9px;background:color-mix(in srgb,var(--c) 18%,var(--card));color:var(--ink)}\n.psc b{font-family:var(--head);font-size:19px;font-variant-numeric:tabular-nums}.psc i{font-style:normal;font-size:11.5px;font-weight:700;color:var(--c)}\n.pdl{text-align:right;font-weight:800;font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}.pdl.up{color:var(--g)}.pdl.dn{color:var(--r)}.pdl.fl{color:var(--soft)}\n.psp{width:170px;height:30px;color:var(--c)}\n.pgh{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--soft);margin:6px 0 0}\n.pmore{font:inherit;font-weight:700;font-size:14px;justify-self:start;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 14px;cursor:pointer}\n.pkey{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;color:var(--soft)}.pkey b{font-weight:800}\n.pbig{width:100%;height:auto;display:block}\n.pnote{display:grid;gap:8px;font-size:14.5px;line-height:1.45}\n.flip .mini span.roomln{grid-column:1/-1;white-space:normal}\n@media (max-width:520px){.prow,.phd{grid-template-columns:minmax(0,1fr) 78px 50px 50px;gap:6px}.psp,.phd span:last-child{display:none}.pdl{font-size:13px}}\n.sgroups{display:grid;gap:20px}\n.sgh{font-size:17px;margin:0 0 8px}.sgh span{font-family:var(--body);font-size:13px;font-weight:500;color:var(--soft)}\n@media (prefers-reduced-motion:reduce){.flip .inner{transition:none}}\n@media (max-width:420px){.fstats b{font-size:16px}.fstats span{padding:6px 8px}}\n\n.play .mini b{color:var(--ink);font-size:16px}\n.badge{font-size:12px;font-weight:800;border-radius:999px;padding:3px 9px;background:var(--ink);color:var(--card)}\n.legend{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px;color:var(--soft)}\n.foot{font-size:12.5px;color:var(--soft);text-align:center}\n.legs{display:grid;gap:4px;font-size:13.5px;font-weight:500}\n.legs span{display:flex;gap:6px;align-items:center}\n.legs .lp{color:var(--soft);font-variant-numeric:tabular-nums;margin-left:auto}\n.hero .legs .lp{color:var(--o-hero-mute,#b9c8ea)}\n.legs .net{font-weight:700;border-top:1px dashed var(--line);padding-top:4px;margin-top:2px}\n.hero .legs .net{border-color:var(--o-hero-line,rgba(255,255,255,.25))}\n.ctable{width:100%;border-collapse:collapse;font-size:14px}\n.ctable th{text-align:left;font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--soft);padding:0 6px 6px 0}\n.ctable td{padding:8px 6px 8px 0;border-top:1px solid var(--line);font-variant-numeric:tabular-nums}\n.ctable td:last-child,.ctable th:last-child{text-align:right;padding-right:0}\n.ctable tr.tot td{font-weight:700;border-top:2px solid var(--ink)}\n.hero .legs{font-size:15px}\n.ticket{display:grid;gap:8px}\n.trow{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;border:1px solid var(--line);border-left:6px solid var(--c);border-radius:14px;padding:10px 12px}\n.trow .n{font-size:22px;grid-row:span 2}\n.trow b{font-size:16px}\n.trow small{color:var(--soft);font-size:13px}\n.order{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.order div{background:var(--ink);color:var(--card);border-radius:12px;padding:9px 11px;display:grid}\n.order span{font-size:11.5px;color:color-mix(in srgb,var(--card) 72%,var(--ink));text-transform:uppercase;letter-spacing:.06em;font-weight:700}\n.order b{font-family:var(--head);font-size:18px}\n.copy{font:inherit;font-weight:700;border:0;background:var(--blue);color:var(--o-on-accent,#fff);border-radius:12px;padding:11px 14px;cursor:pointer;font-size:15px}\n.copy:focus-visible{outline:3px solid var(--ink);outline-offset:2px}\n/* sheet */\n.ov{position:fixed;inset:0;background:rgba(14,27,44,.45);display:flex;align-items:flex-end;justify-content:center;z-index:20;padding-left:max(0px,env(safe-area-inset-left,0px));padding-right:max(0px,env(safe-area-inset-right,0px))}\n.ov[hidden]{display:none!important}\n.sheet{background:var(--card);width:100%;max-width:560px;border-radius:22px 22px 0 0;padding:18px 20px calc(22px + env(safe-area-inset-bottom,0px));display:grid;gap:14px;max-height:90vh;overflow:auto}\n@media (min-width:700px){.ov{align-items:center}.sheet{border-radius:22px}}\n.sheet .x{justify-self:end;font:inherit;border:0;background:var(--bg);border-radius:999px;width:36px;height:36px;cursor:pointer;font-size:18px}\n.zone{position:relative;height:84px;margin:10px 4px 10px}\n.zone .rail{position:absolute;left:0;right:0;top:44px;height:14px;border-radius:999px;background:var(--r-soft)}\n.zone .ok{position:absolute;top:44px;height:14px;background:var(--g);border-radius:999px}\n.zone .now{position:absolute;top:0;transform:translateX(-50%);display:grid;justify-items:center;font-size:12.5px;font-weight:700}\n.zone .now i{font-style:normal;font-size:18px;line-height:1}\n.zone .lab{position:absolute;top:64px;transform:translateX(-50%);font-size:12.5px;font-weight:700;color:var(--soft);white-space:nowrap}\n.bigstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.bigstats div{background:var(--bg);border-radius:14px;padding:10px 12px;display:grid}\n.bigstats b{font-family:var(--head);font-size:22px}\n.bigstats span{font-size:12.5px;color:var(--soft)}\n.clock{display:grid;gap:6px}\n.bar{height:10px;border-radius:999px;background:var(--bg);overflow:hidden}\n.bar i{display:block;height:100%;background:var(--blue);border-radius:999px}\n/* insurance price + KPI tracker */\n.vixm{display:grid;gap:8px}\n.vixm-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}\n.vixm-n{font-size:15px;color:var(--soft)}.vixm-n b{font-family:var(--head);font-size:30px;color:var(--ink);margin-left:4px}\n.vixm-bar{position:relative;height:14px;border-radius:999px;background:var(--bg);margin-top:14px}\n.vixm-bar .z{position:absolute;top:0;bottom:0}.vixm-bar .z.r{left:0;background:var(--r-soft);border-radius:999px 0 0 999px}.vixm-bar .z.y{background:var(--y-soft)}.vixm-bar .z.g{background:var(--g-soft);border-radius:0 999px 999px 0}\n.vixm-pin{position:absolute;top:-17px;transform:translateX(-50%);font-size:14px;color:var(--ink)}\n.vixm-lab{display:flex;justify-content:space-between;gap:6px;font-size:12px;color:var(--soft);flex-wrap:wrap}\n.vixm-p{font-size:13.5px;color:var(--soft)}\n.stks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,170px),1fr));gap:10px}\n.stk{font:inherit;color:var(--ink);text-align:left;background:var(--card);border:1px solid var(--line);border-top:5px solid var(--c);border-radius:14px;padding:10px 12px;display:grid;gap:5px;cursor:pointer;transition:transform .15s,box-shadow .15s}\n.stk:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(14,27,44,.08)}\n.stk:focus-visible{outline:3px solid var(--blue,#2f6bff);outline-offset:2px}\n.stk-top{display:flex;align-items:center;gap:6px}.stk-top b{font-family:var(--head);font-size:19px;flex:1}.stk-e{font-size:18px}\n.stk-name{font-size:12.5px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.stk-ivr{display:flex;justify-content:space-between;font-size:12.5px;color:var(--soft)}.stk-ivr b{color:var(--ink);font-size:14px}\n.stk-bar{height:6px;border-radius:999px;background:var(--bg);overflow:hidden}.stk-bar i{display:block;height:100%;background:var(--c);border-radius:999px}\n.stk-foot{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;color:var(--soft);flex-wrap:wrap}.stk-foot .soon{color:var(--y)}\n.ivchip{font-family:var(--body);font-size:12px;font-weight:700;border-radius:999px;padding:2px 8px;margin-left:auto}\n.ins{display:grid;gap:12px}\n.ivr{display:grid;gap:4px;margin-top:8px}\n.ivr-bar{position:relative;height:12px;border-radius:999px;background:linear-gradient(90deg,var(--r-soft),var(--y-soft),var(--g-soft))}\n.ivr-bar i{position:absolute;left:0;top:0;bottom:0;border-right:3px solid var(--ink)}\n.ivr-bar span{position:absolute;top:-20px;transform:translateX(-50%);font-size:12px;font-weight:700}\n.ivr-lab{display:flex;justify-content:space-between;font-size:12px;color:var(--soft)}\n.earn{font-size:14.5px}\n.kpibtn{font:inherit;font-weight:700;font-size:15px;border:0;border-radius:12px;padding:11px 14px;cursor:pointer;background:var(--ink);color:var(--card)}\n.kpibtn:focus-visible{outline:3px solid var(--blue,#2f6bff);outline-offset:2px}\n.kpibox{border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:grid;gap:10px;background:var(--bg)}\n.kpi-head{display:flex;gap:10px;align-items:center}.kpi-head b{display:block;font-size:16px}.kpi-big{font-size:32px}\n.kpi-list{display:grid;gap:8px}\n.kpi-row{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:9px 12px}\n.kpi-row b{display:block;font-size:15px}.kpi-ic{font-size:22px}.kpi-e{font-size:22px}\n.kst{display:block;font-size:12px;margin-top:2px}.kst.named{color:var(--g)}.kst.watch{color:var(--soft)}\n.kpi-sub{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--soft);font-weight:700}\n.eps{display:flex;gap:6px;flex-wrap:wrap}\n.ep{display:grid;justify-items:center;font-size:13px;font-weight:700;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:5px 8px;font-variant-numeric:tabular-nums}\n.ep small{font-weight:500;color:var(--soft);font-size:11px}.ep.hit{color:var(--g)}.ep.miss{color:var(--r)}\n.combo{font-size:14px}\n.kpi-how summary{cursor:pointer;font-weight:700;font-size:13.5px}.kpi-how ul{margin:6px 0 0;padding-left:18px;font-size:13px;display:grid;gap:4px;color:var(--soft)}\n.vixtop{gap:6px}.vixtop-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}\n@media (min-width:760px){.vixtop .vixm{grid-template-columns:auto minmax(0,1fr);column-gap:24px;align-items:center}.vixtop .vixm-top{grid-row:span 2;flex-direction:column;align-items:flex-start}.vixtop .vixm-p{grid-column:1/-1}}\n.livelink{display:inline-flex;align-items:center;gap:6px;font:700 14px var(--body);color:var(--o-on-accent,#fff);background:var(--blue,#2f6bff);border-radius:999px;padding:8px 14px;text-decoration:none;width:fit-content}.livelink:focus-visible{outline:3px solid var(--ink);outline-offset:2px}\n.kpilink{font-weight:700;color:var(--blue);text-decoration:none}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n\n[hidden]{display:none!important}\n:host{-webkit-text-size-adjust:100%}\n";
var HTML="<div class=\"wrap\">\n  <header class=\"head tophead\">\n    <div style=\"display:grid;gap:8px\">\n      <span class=\"date\" id=\"date\"></span>\n      <h1>\ud83e\uddfe Index Insurance</h1>\n      <span class=\"upd\" id=\"upd\"></span>\n      \n    </div>\n    <div class=\"prices\" id=\"prices\"></div>\n  </header>\n\n  <nav class=\"secnav\" id=\"secnav\" aria-label=\"Page sections\"><button type=\"button\" data-sec=\"mktSec\">\ud83e\uddef Market</button><button type=\"button\" data-sec=\"idxSec\">\ud83d\udcca Indexes</button><button type=\"button\" data-sec=\"insSec\">\ud83c\udfe2 Stocks</button></nav>\n\n  <section class=\"sec\" id=\"mktSec\">\n  <div class=\"sech\"><h2>\ud83e\uddef The market today</h2><span class=\"upd\">Market insurance price, weekly forecast and stage</span></div>\n  <section class=\"card vixtop\"><div class=\"vixtop-h\"><h2>\ud83e\uddef Market insurance price</h2><span class=\"upd\">Whole market \u00b7 VIX</span></div><div id=\"vixc\"></div></section>\n\n  <div class=\"duo\">\n    <div class=\"friwrap\" id=\"friday\"></div>\n    <section class=\"card\">\n      <h2>\ud83c\udf21\ufe0f Market mood & stage</h2>\n      <button type=\"button\" class=\"stage stx\" id=\"stage\" hidden aria-haspopup=\"dialog\"></button>\n      <div class=\"mood\" id=\"mood\"></div>\n    </section>\n  </div>\n\n  </section>\n\n\n\n\n  <section class=\"sec\" id=\"idxSec\">\n    <div class=\"sech\"><h2>\ud83d\udcca Indexes</h2><span class=\"upd\">Insurance score 0\u201310 \u00b7 same as the stocks \u00b7 tap an index to flip it</span></div>\n    <p class=\"psum\" id=\"psum\"></p>\n    <div class=\"pkey\"><span><b style=\"color:var(--g)\">\ud83d\udfe2 6\u201310 Rich</b> insurance is pricey, sellers get paid more</span><span><b style=\"color:var(--y)\">\ud83d\udfe1 3\u20135.9 Fair</b> normal price</span><span><b style=\"color:var(--r)\">\ud83d\udd34 0\u20132.9 Cheap</b> sellers get paid less</span><span>0 = lowest option prices of the past year, 10 = highest \u00b7 \u25b2\u25bc change over the week</span><span id=\"expl\"></span></div>\n    <div class=\"icards\" id=\"icards\"></div>\n    <div class=\"iplays\" id=\"iplays\" hidden></div>\n    \n  </section>\n\n  <section class=\"sec\" id=\"insSec\">\n    <div class=\"sech\"><h2>\ud83c\udfe2 Stock insurance</h2><a class=\"kpilink\" href=\"https://www.optymystz.com/kpi-test\" target=\"_top\">\ud83d\udcca Full KPI Tracker \u2192</a></div>\n    <div class=\"head\"><h3 style=\"font-size:17px\">\ud83c\udfe2 Top 10 of each index</h3><span class=\"upd\">\ud83d\udc46 Tap a stock to flip it \u00b7 same 0\u201310 score and colors</span></div>\n    <div class=\"stks\" id=\"stks\"></div>\n    <p class=\"upd\" id=\"insUpd\"></p>\n  </section>\n\n  <div class=\"legend\"><span>\ud83d\udc46 tap any card</span><span>\ud83c\udfa8 card color = insurance price</span><span>\u25b2\u25bc score change, past week</span><span>\ud83c\udf26\ufe0f weekly forecast: tap to flip</span></div>\n  <p class=\"foot\">\ud83c\udfa8 A daily data-analysis art project. Snapshots of option prices, for entertainment and education only. Not investment advice and not a recommendation to buy or sell anything.</p>\n</div>\n\n<div class=\"ov\" id=\"ov\" hidden>\n  <div class=\"sheet\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sTitle\">\n    <button class=\"x\" id=\"sx\" aria-label=\"Close\">\u2715</button>\n    <div id=\"sbody\"></div>\n  </div>\n</div>\n\n";
function j(u){var t=Math.floor(Date.now()/300000);return fetch(u+"?t="+t,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
class OptySpreadDesk extends HTMLElement{
 connectedCallback(){
  if(this._on)return;this._on=true;
  if(!document.getElementById("opty-sd-fonts")){var l=document.createElement("link");l.id="opty-sd-fonts";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap";document.head.appendChild(l);}
  var R=this.attachShadow({mode:"open"}),self=this;
  R.innerHTML="<style>"+CSS+"</style><div class=\"shell\"><div class=\"wrap\" style=\"display:block\"><p class=\"card\">Loading\u2026</p></div></div>";
  Promise.all([j(DATA_URL).catch(function(){return null}),j(INS_URL),j(HOURLY_URL).catch(function(){return null})])
   .then(function(a){R.querySelector(".shell").innerHTML=HTML;run(self,R,a[0],a[1],a[2])})
   .catch(function(){R.querySelector(".wrap").innerHTML="<p class=\"card\">Insurance prices could not load right now. Refresh the page to try again.</p>"});
 }
}
function run(HOST,R,DATA,INS,HR){
(function(){var st=document.createElement("style");st.textContent=".sig{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;border-radius:999px;padding:3px 9px;width:fit-content;line-height:1.3}.hero .sig{background:var(--o-hero-chip,var(--o-hero-chip,rgba(255,255,255,.14)))!important;color:var(--o-hero-ink,#fff)!important}.track{display:grid;gap:4px;font-size:14px;background:var(--card);border:1px solid var(--line);border-left:5px solid var(--tc);border-radius:12px;padding:9px 12px}.track b.pl{color:var(--tc);font-size:16px}.track .k{display:inline}.fresh{display:inline-flex;align-items:center;gap:8px;font-weight:700;color:var(--ink);font-size:13.5px;line-height:1.3}.fresh i{flex:none;width:12px;height:12px;border-radius:50%;background:var(--fc);box-shadow:0 0 0 3px var(--fs)}.oldtag{background:var(--r-soft);color:var(--r)}.oldnote{font-size:13px;color:var(--soft)}";R.appendChild(st);})();

/* ===== Insurance price + KPI tracker (shared by Index Insurance and KPI Tracker) ===== */
const INSL = {g:{e:"\ud83d\udfe2",n:"Rich",d:"Insurance is expensive: options price in bigger moves than usual",c:"var(--g)",s:"var(--g-soft)"},
  y:{e:"\ud83d\udfe1",n:"Fair",d:"Insurance is normally priced",c:"var(--y)",s:"var(--y-soft)"},
  r:{e:"\ud83d\udd34",n:"Cheap",d:"Insurance is cheap: options price in small moves",c:"var(--r)",s:"var(--r-soft)"}};
const ivLight = r => r >= .6 ? "g" : r >= .3 ? "y" : "r";
const vixLight = v => v >= 20 ? "g" : v >= 12 ? "y" : "r";
const BEAT = {rocket:{e:"\ud83d\ude80",n:"Beating the Street",d:"Beat estimates in all 4 of the last 4 quarters"},
  cruise:{e:"\ud83e\udd19",n:"Mostly in line",d:"Beat in 3 of the last 4 quarters"},
  bump:{e:"\u26a0\ufe0f",n:"Miss risk",d:"Missed in 2+ of the last 4 quarters, or missed last quarter"}};
const surp = q => (q.a - q.e) / Math.max(Math.abs(q.e), .01);
function beatOf(s) {
  const L = s.eps.slice(-4), beats = L.filter(q => q.a > q.e).length, avg = L.reduce((t, q) => t + surp(q), 0) / L.length, last = L[L.length - 1];
  const k = beats === 4 ? "rocket" : (beats <= 2 || last.a < last.e) ? "bump" : "cruise";
  const star = beats === 4 && avg >= .05;   /* on fire: beat all 4 by 5%+ on average */
  return star ? {k, ...BEAT[k], beats, avg, star, e: "\ud83d\udd25", n: "On fire", d: "Beat estimates in all 4 of the last 4 quarters, by 5%+ on average"} : {k, ...BEAT[k], beats, avg, star};
}
const dayNum = iso => { const [y, m, d] = iso.split("-").map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const etToday = () => new Date().toLocaleDateString("en-CA", {timeZone: "America/New_York"});
const daysUntil = iso => Math.round(dayNum(iso) - dayNum(etToday()));
const shortDate = iso => new Date(iso + "T12:00:00Z").toLocaleDateString(undefined, {weekday: "short", month: "short", day: "numeric", timeZone: "UTC"});
const pct = v => Math.round(v * 100) + "%";
const sgnPct = v => (v >= 0 ? "+" : "\u2212") + Math.abs(v * 100).toFixed(Math.abs(v) < .1 ? 1 : 0) + "%";
function earnLine(s) {
  const n = daysUntil(s.earn), when = s.timing === "am" ? "before the open" : "after the close";
  if (n < 0) return `\ud83d\udcc5 Last reported ${shortDate(s.earn)}`;
  return `\ud83d\udcc5 Reports ${shortDate(s.earn)} ${when} \u00b7 ${n === 0 ? "today" : n === 1 ? "tomorrow" : "in " + n + " days"}`;
}
const soon = s => { const n = daysUntil(s.earn); return n >= 0 && n <= 14; };

function vixMeter(v) {
  const L = INSL[vixLight(v)], X = x => Math.min(100, x / 40 * 100);
  return `<div class="vixm"><div class="vixm-top"><span class="vixm-n">VIX <b>${v.toFixed(1)}</b></span><span class="tag" style="background:${L.s};color:${L.c}">${L.e} ${L.n}</span></div>
    <div class="vixm-bar"><i class="z r" style="width:${X(12)}%"></i><i class="z y" style="left:${X(12)}%;width:${X(20) - X(12)}%"></i><i class="z g" style="left:${X(20)}%;right:0"></i><span class="vixm-pin" style="left:${X(v)}%">\u25bc</span></div>
    <div class="vixm-lab"><span>\ud83d\udd34 Cheap \u00b7 under 12</span><span>\ud83d\udfe1 Fair \u00b7 12\u201320</span><span>\ud83d\udfe2 Rich \u00b7 20+</span></div>
    <p class="vixm-p">${L.d}${v >= 18 && v < 20 ? ", close to the rich zone" : ""}. For insurance sellers the colors flip: green means fat premiums, red means thin ones.</p></div>`;
}
/* 2026-12-08: cards lift and glow on hover like the KPI cards (no emojis on these cards, user 2026-12-08) */
const LVEMO = {Rich: "\ud83e\udd11", Fair: "\u2696\ufe0f", Cheap: "\ud83e\udee3"};
(function () {
  const st = document.createElement("style");
  st.textContent = "@keyframes lvb{0%,100%{transform:translateY(0)}45%{transform:translateY(-6px)}60%{transform:translateY(0)}72%{transform:translateY(-2px)}}"
    + ".lvemo{display:inline-block;font-size:30px;line-height:1.15;animation:lvb 2.2s ease-in-out infinite}.stkf:nth-child(3n+2) .lvemo{animation-delay:.35s}.stkf:nth-child(3n) .lvemo{animation-delay:.7s}"
    + ".wxe{display:inline-block;animation:lvb 2.6s ease-in-out infinite}"
    + ".stkf,.wxf{transition:transform .2s ease}.stkf .face,.wxf .face{transition:border-color .2s,box-shadow .2s,background .2s}"
    + ".stkf:hover,.wxf:hover{transform:translateY(-3px)}"
    + ".stkf:hover .face,.stkf:focus-visible .face,.wxf:hover .face,.wxf:focus-visible .face{border-color:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 40%,transparent),0 0 24px color-mix(in srgb,var(--c) 38%,transparent)}"
    + ".stkf:hover .lvemo,.wxf:hover .wxe{animation-duration:.9s}"
    + "@media (prefers-reduced-motion:reduce){.lvemo,.wxe{animation:none}.stkf,.wxf,.stkf:hover,.wxf:hover{transform:none}}";
  R.appendChild(st);
})();
function stockTile(s) {
  const L = INSL[ivLight(s.ivr)], p = (INS.premium || {})[s.sym], id = "stk-" + s.sym, on = !!FLIP[id];
  return `<div class="flip stkf" style="--c:${L.c}" data-flip="${id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${s.sym}: insurance score ${(s.ivr * 10).toFixed(1)} out of 10, ${L.n}${p && p.w != null ? `, ${p.w < 0 ? "down" : "up"} ${Math.abs(p.w).toFixed(1)} this week` : ""}. Tap to flip.">
    <div class="inner"><div class="face front" aria-hidden="${on}">
      <b class="isym">${s.sym}</b>
      <span class="stk-name">${s.name}</span>
      ${scoreBig(s.ivr)}
      <span class="sins">${L.n} insurance</span>
      <span class="hint">Tap to flip</span></div>
    <div class="face back" aria-hidden="${!on}">
      <div class="btop"><b>${s.sym}</b><button class="ib" data-sinfo="${s.sym}" tabindex="${on ? 0 : -1}" aria-label="All details for ${s.sym}">i</button></div>
      <span class="stk-ivr"><span>Insurance score</span><b>${(s.ivr * 10).toFixed(1)}/10</b></span>
      <span class="stk-bar"><i style="width:${Math.round(s.ivr * 100)}%"></i></span>
      ${p ? `<span class="k">Week ${pfmt(p.w)} \u00b7 Month ${pfmt(p.m)}</span>` : ""}
      <span class="stk-foot">${soon(s) ? `<b class="soon">\u26a1 Earnings ${daysUntil(s.earn) === 0 ? "today" : "in " + daysUntil(s.earn) + "d"}</b>` : `<span>\ud83d\udcc5 ${shortDate(s.earn)}</span>`}<span class="num">$${s.price.toLocaleString(undefined, {maximumFractionDigits: 2})}</span></span>
    </div></div></div>`;
}
function insPanel(s) {
  const L = INSL[ivLight(s.ivr)], ratio = s.iv / s.hv, pos = Math.round(s.ivr * 100);
  return `<div class="ins">
    <span class="tag" style="background:${L.s};color:${L.c}">${L.e} ${L.n} insurance \u00b7 score ${(s.ivr * 10).toFixed(1)}/10</span>
    <h2 id="sTitle">${s.sym} \u00b7 ${s.name}</h2>
    <p class="k">${s.idx} \u00b7 $${s.price.toLocaleString(undefined, {maximumFractionDigits: 2})}</p>
    <p>${L.d}.</p>
    <div class="ivr"><div class="ivr-bar"><i style="width:${pos}%"></i><span style="left:${pos}%">${pct(s.iv)}</span></div><div class="ivr-lab"><span>52-week low ${pct(s.ivl)}</span><span>high ${pct(s.ivh)}</span></div></div>
    <div class="bigstats num"><div><b>${pct(s.iv)}</b><span>\ud83d\udcc8 implied move per year (30-day options)</span></div><div><b>${pct(s.hv)}</b><span>\ud83d\udccf how much it actually moved (past month)</span></div>
      <div><b>${ratio.toFixed(2)}\u00d7</b><span>${ratio >= 1 ? "options priced above" : "options priced below"} recent moves</span></div></div>
    ${(INS.premium || {})[s.sym] ? `<p>\ud83d\udcc6 Score change: week <b>${pfmt(INS.premium[s.sym].w)}</b> \u00b7 month <b>${pfmt(INS.premium[s.sym].m)}</b></p>` : ""}
    <p class="earn">${earnLine(s)}${soon(s) ? `<br><span class="k">\u26a1 Option prices usually drop right after earnings (the "volatility crush"), so this IV rank includes the earnings bump.</span>` : ""}</p>
    <div class="kpibox">${earnBox(s)}</div>
  </div>`;
}
function kpiPanel(s) {
  const B = beatOf(s), L = INSL[ivLight(s.ivr)];
  const st = {named: `<span class="kst named">\u2705 Named by Cboe for KPI contracts \u00b7 not tradable in Robinhood yet</span>`, watch: `<span class="kst watch">\ud83d\udc40 Metric to watch \u00b7 not a confirmed KPI contract</span>`};
  return `<div class="kpi-head"><span class="kpi-big">${B.e}</span><div><b>${B.n}</b><span class="k">${B.d}</span></div></div>
    <div class="kpi-list">${s.kpis.map(k => `<div class="kpi-row"><span class="kpi-ic">${k.ic}</span><div><b>${k.m}</b>${st[k.st]}</div><span class="kpi-e" title="${B.n}">${B.e}</span></div>`).join("")}</div>
    <div class="kpi-sub">Earnings vs. estimates, last ${s.eps.length} quarters</div>
    <div class="eps">${s.eps.map(q => { const v = surp(q), hit = q.a > q.e, eq = q.a === q.e; return `<span class="ep ${hit ? "hit" : eq ? "eq" : "miss"}" title="${q.d}: estimate ${q.e}, actual ${q.a}">${hit ? "\u2705" : eq ? "\u2796" : "\u274c"} ${eq ? "0%" : sgnPct(v)}<small>${new Date(q.d + "T12:00:00Z").toLocaleDateString(undefined, {month: "short", year: "2-digit", timeZone: "UTC"})}</small></span>`; }).join("")}</div>
    <p class="combo">${L.e} + ${B.e} <b>${L.n} insurance, ${B.n.toLowerCase()}</b></p>
    <details class="kpi-how"><summary>How KPI contracts work</summary><ul>
      <li>A KPI contract asks one yes/no question about a company's reported number, like "Will data center revenue be at or above $X?"</li>
      <li>It pays $1 if the number is at or above the line and $0 if not, based on the company's SEC filing (not the press release).</li>
      <li>The SEC approved Cboe's KPI options in October 2026, for 100+ metrics across 23 companies. Robinhood plans to be the first broker to offer them.</li>
      <li>The ${B.e} emoji comes from the company's earnings track record (EPS vs. estimates), because KPI-level forecasts aren't public yet.</li></ul></details>`;
}
function bindIns(root, openSheet) {
  root.addEventListener("click", e => {
    const t = e.target.closest("[data-sinfo]"); if (t) { e.stopPropagation(); openSheet(t.dataset.sinfo, t); return; }
  });
  R.addEventListener("click", e => {
    const b = e.target.closest("[data-kpi]"); if (!b) return;
    const box = R.getElementById("kpi-" + b.dataset.kpi), open = box.hidden;
    box.hidden = !open; b.setAttribute("aria-expanded", String(open)); b.textContent = (open ? "\ud83d\udd3c Hide KPIs for " : "\ud83d\udcca View KPIs for ") + b.dataset.kpi;
    if (open) box.scrollIntoView({block: "nearest", behavior: "smooth"});
  });
}

const LV = {green: {e: "\ud83d\udfe2", n: "Chill", c: "var(--g)", s: "var(--g-soft)"}, yellow: {e: "\ud83d\udfe1", n: "Balanced", c: "var(--y)", s: "var(--y-soft)"}, red: {e: "\ud83d\udd34", n: "Spicy", c: "var(--r)", s: "var(--r-soft)"}, weekly: {e: "\ud83d\udfe3", n: "Friday Play", c: "var(--purple)", s: "var(--purple-soft)"}};
const NAME = {SPY: "S&P 500", QQQ: "Nasdaq", DIA: "Dow"};
const DOT = {g: "var(--g)", y: "var(--y)", r: "var(--r)"};
const $ = id => R.getElementById(id);
const D = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const nice = iso => D(iso).toLocaleDateString(undefined, {weekday: "short", month: "short", day: "numeric", timeZone: "UTC"});
const todayET = () => new Date().toLocaleDateString("en-CA", {timeZone: "America/New_York"});
const daysTo = iso => Math.max(0, Math.round((D(iso) - D(todayET())) / 864e5));
const usd = v => "$" + Math.round(v).toLocaleString();
const when = iso => { const t = new Date(iso); return t.toLocaleDateString(undefined, {weekday: "short", month: "short", day: "numeric", timeZone: "America/New_York"}) + " at " + t.toLocaleTimeString(undefined, {hour: "numeric", minute: "2-digit", timeZone: "America/New_York"}) + " ET"; };
const winText = t => t.kind === "iron_condor" ? `between $${t.lo}\u2013$${t.hi}` : t.kind === "call_debit" ? `above $${beOf(t).toFixed(2)} (break-even)` : `above $${t.lo}`;
const shape = t => t.kind === "iron_condor" ? "\ud83e\udd85 Range play" : t.kind === "call_debit" ? "\ud83d\ude80 Upside play" : "\ud83d\udc02 Stay-above play";
let filter = "all", all = [];
const NUM = ["1\ufe0f\u20e3", "2\ufe0f\u20e3", "3\ufe0f\u20e3", "4\ufe0f\u20e3"];
const longDate = iso => D(iso).toLocaleDateString(undefined, {month: "short", day: "numeric", year: "numeric", timeZone: "UTC"});
const legLine = l => `${l.side === "sell" ? "\ud83d\udd3b Short" : "\ud83d\udd3a Long"} ${l.strike} ${l.type === "put" ? "Put" : "Call"} <span class="lp">$${l.px.toFixed(2)}</span>`;
const netLine = t => `\ud83e\uddee Net $${t.limit.toFixed(2)} ${t.debit ? "debit" : "credit"} \u00b7 1 contract each`;
const legsHTML = t => `<div class="legs">${t.legs.map(l => `<span>${legLine(l)}</span>`).join("")}<span class="net">${netLine(t)}</span></div>`;
const dW = t => Math.abs((t.sc ?? 0) - (t.lc ?? 0)) || 5;
const beOf = t => t.lc + t.limit;
const maxP = t => Math.max(0, Math.round((dW(t) - t.limit) * 100));
const inZone = t => t.kind === "call_debit" ? t.price > beOf(t) : t.kind === "iron_condor" ? t.price > t.lo && t.price < t.hi : t.price > t.lo;
function trackHTML(t) {
  const k = t.track; if (!k) return "";
  const paid = t.limit, pl = Math.round((t.debit ? k.now - paid : paid - k.now) * 100);
  const mp = t.debit ? maxP(t) : Math.round(paid * 100), share = mp > 0 ? Math.max(0, Math.min(100, Math.round(pl / mp * 100))) : 0;
  const z = inZone(t), left = daysTo(t.expiry);
  return `<div class="track num" style="--tc:${pl >= 0 ? "var(--g)" : "var(--r)"}">
    <span>\ud83d\udce1 <b>Since Friday</b> \u00b7 ${t.debit ? "paid" : "collected"} $${paid.toFixed(2)}, worth $${k.now.toFixed(2)} now</span>
    <span><b class="pl">${pl >= 0 ? "+" : "\u2212"}${usd(Math.abs(pl))}</b> per spread${pl > 0 ? ` \u00b7 ${share}% of the ${usd(mp)} max profit` : ""}</span>
    <span>${z ? "\ud83d\udfe9 Inside" : "\ud83d\udfe5 Outside"} the profit zone: ${t.tk} ${t.price.toFixed(2)}${t.oddsNow != null ? ` \u00b7 \ud83c\udfaf ${t.oddsNow}% odds now` : ""} \u00b7 \u23f3 ${left > 0 ? left + "d left" : t.expiry < todayET() ? "\u231b Expired " + nice(t.expiry) + " (final value)" : "ends today"}</span>
    <span class="k">Tracks the Friday Play as posted, 1 spread \u00b7 updated ${when(k.asof)}</span>
  </div>`;
}
/* Friday play: price it from the freshest reading (hourly :35 job, or the 10:05 job's weekly.track), any day of its week */
function weekSource(w, t0) {
  const hp = HR && Array.isArray(HR.plays) ? HR.plays.find(x => x.id === t0.id && x.spread_now != null) : null;
  const tr = w.track && w.track.spread_now != null ? w.track : null;
  if (hp && (!tr || HR.asof >= tr.asof)) return HR;
  if (tr) return {asof: tr.asof, funds: {[t0.tk]: {price: tr.price}}, plays: [{id: t0.id, spread_now: tr.spread_now, legs_now: tr.legs_now, odds_now: null}]};
  return null;
}
const sinceDays = iso => Math.max(0, Math.round((D(todayET()) - D(iso)) / 864e5));
function oldTag(w) {
  const n = w.friday ? sinceDays(w.friday) : 0;
  return n >= 1 && !w.preview ? `<span class="tag oldtag">\ud83d\udd34 Old play \u00b7 ${n} day${n === 1 ? "" : "s"} since the ${nice(w.friday).replace(/^\w+, /, "")} signal</span>` : "";
}
const OLDNOTE = `<p class="oldnote">\ud83d\udccc This is not a new play each day. We hold the original Friday play and update its price and P&L until the next Friday play posts.</p>`;
/* 2026-12-11: header = the freshest index prices (quote.json at open/close, hourly.json at :35, data.json) */
var QT = null;
function freshPx(d) {
  const c = [{date: d.date, asof: d.asof, funds: Object.fromEntries(Object.entries(d.prices || {}).map(([k, v]) => [k, {price: v}]))}];
  if (HR && HR.funds && HR.asof) c.push({date: HR.date, asof: HR.asof, funds: HR.funds});
  if (QT && QT.funds && QT.asof) c.push(QT);
  return c.reduce((a, b) => (new Date(b.asof) > new Date(a.asof) ? b : a));
}
function freshHTML(px) {
  const today = todayET(), dow = D(today).getUTCDay(), ok = px.date === today, wk = dow === 0 || dow === 6;
  const hm = +new Date().toLocaleTimeString("en-GB", {hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/New_York"}).replace(":", "");
  const t = new Date(px.asof).toLocaleTimeString(undefined, {hour: "numeric", minute: "2-digit", timeZone: "America/New_York"});
  const txt = ok ? `Prices as of ${t} ET`
    : wk ? `Market closed today \u00b7 prices from ${nice(px.date)}`
    : hm < 940 ? `Market opens at 9:30 AM ET \u00b7 prices from ${nice(px.date)}`
    : `Waiting for today's prices \u00b7 showing ${nice(px.date)}`;
  return `<span class="fresh" style="--fc:${ok ? "var(--g)" : "var(--r)"};--fs:${ok ? "var(--g-soft)" : "var(--r-soft)"}"><i></i>${txt}</span>`;
}
const strategyName = t => t.kind === "iron_condor" ? "Iron condor" : t.kind === "call_debit" ? "Call debit spread" : "Put credit spread";
/* hourly: same plays, newest prices and odds (from the server's :35 re-pricing) */
const liveHR = () => HR && DATA && HR.date === DATA.date && Array.isArray(HR.plays) ? HR : null;
const SIG = {better: {e: "\ud83d\udcc8", n: "Odds getting better", c: "var(--g)", s: "var(--g-soft)"}, steady: {e: "\u2796", n: "Odds holding steady", c: "var(--soft)", s: "var(--bg)"}, worse: {e: "\ud83d\udcc9", n: "Odds getting worse", c: "var(--r)", s: "var(--r-soft)"}};
const pts = v => (v >= 0 ? "+" : "\u2212") + Math.abs(v).toFixed(1);
function sigHTML(t) {
  const p = t.sig; if (!p || p.odds_now == null || !SIG[p.signal]) return "";
  const S = SIG[p.signal], ch = p.odds_hour_chg != null ? ` \u00b7 ${pts(p.odds_hour_chg)} pts this hour` : p.odds_day_chg != null ? ` \u00b7 ${pts(p.odds_day_chg)} pts since posted` : "";
  return `<span class="sig" style="background:${S.s};color:${S.c}">${S.e} ${S.n}${ch}</span>`;
}
function live(t, H, keep) {
  const p = H && H.plays.find(x => x.id === t.id);
  if (!p) return t;
  const price = (H.funds[t.tk] || {}).price || t.price, o = {...t, sig: p, posted: t.asof, postedLimit: t.limit, postedOdds: t.odds, price};
  if (t.sp) o.roomDown = Math.round((1 - t.sp / price) * 1000) / 10;
  if (t.sc) o.roomUp = Math.round((t.sc / price - 1) * 1000) / 10;
  if (keep) {
    /* Friday play: it was posted Friday at a fixed price and runs to next Friday, so keep Friday's
       numbers and track it ("since Friday") instead of re-pricing it as a new trade */
    if (p.odds_now != null) o.oddsNow = Math.round(p.odds_now);
    if (p.spread_now != null) o.track = {now: Math.abs(p.spread_now), asof: H.asof};
    return o;
  }
  if (p.odds_now != null) o.odds = Math.round(p.odds_now);
  /* prices only when every contract has a new quote, so the table always adds up */
  if (p.spread_now == null || !Array.isArray(p.legs_now) || p.legs_now.length !== t.legs.length || p.legs_now.some(v => v == null)) return o;
  o.asof = H.asof; o.priced = true;
  o.legs = t.legs.map((l, i) => ({...l, px: p.legs_now[i]}));
  o.limit = Math.abs(p.spread_now);
  if (!t.debit) { const W = t.collect + t.risk; o.collect = Math.round(o.limit * 100); o.risk = Math.max(0, W - o.collect); }
  else { o.risk = Math.round(o.limit * 100); o.collect = -o.risk; }
  return o;
}

function render() {
  const d = DATA, H = liveHR();
  const PX = freshPx(d), P = Object.fromEntries(Object.entries(d.prices).map(([k, v]) => [k, (PX.funds[k] || {}).price || v]));
  $("date").textContent = "\ud83d\udcc5 " + nice(PX.date);
  const priced = H && H.plays.some(x => Array.isArray(x.legs_now));
  $("upd").innerHTML = freshHTML(PX);
  $("prices").innerHTML = Object.entries(P).map(([k, v]) => `<span class="px num">${k}<span>${v.toFixed(2)}</span></span>`).join("");
  all = d.trades.map(t => live({...t, expiry: d.expiry, start: d.date, asof: d.asof}, H));


  const w = d.weekly;
  $("mood").hidden = true;
  if (w) $("friday").innerHTML = wxCard(w);
  else $("friday").hidden = true;
  renderBoard();
}


/* 2026-12-08 Weekly forecast (replaces the Friday play card): the week's read as a weather report.
   Front: emoji + two short lines + "Forecast on track" (only a percent, from hourly.json forecast).
   Back: the four readings, one emoji + one word each. */
const WX = {range: {e: "\u2600\ufe0f", n: "Sunny & calm", c: "var(--g)"}, above: {e: "\ud83c\udf24\ufe0f", n: "Mostly sunny", c: "var(--g)"},
  mixed: {e: "\ud83c\udf26\ufe0f", n: "Mixed skies", c: "var(--y)"}, bounce: {e: "\ud83c\udf08", n: "After the storm", c: "var(--blue)"}};
const wxDay = iso => D(iso).toLocaleDateString(undefined, {weekday: "short", timeZone: "UTC"});
function wxOf(w) {
  const t = !w.sitOut && w.trades && w.trades[0];
  if (!t) return {k: "mixed", a: `${(t && t.tk) || "SPY"} has no clear side \u2194\ufe0f`, b: "Expect ups and downs \ud83c\udfa2"};
  const day = wxDay(w.expiry);
  if (t.kind === "call_debit") return {k: "bounce", a: "Fear is peaking \ud83d\ude31", b: `${t.tk} bounce above $${Math.round(t.lc + t.limit)} by ${day} \ud83d\ude80`};
  if (t.kind === "iron_condor") return {k: "range", a: `${t.tk} drifting sideways \ud83d\ude0c`, b: `Likely $${t.lo}\u2013$${t.hi} by ${day} \ud83c\udfaf`};
  return {k: "above", a: `${t.tk} likely holds up \ud83d\udee1\ufe0f`, b: `Staying above $${t.lo} by ${day} \ud83c\udfaf`};
}
function wxMeter(w) {
  const f = HR && HR.forecast, t = !w.sitOut && w.trades && w.trades[0];
  if (!t) return `<span class="wxv off">No call this week \ud83d\ude34</span>`;
  if (!f || f.friday !== w.friday || f.pct == null) return `<span class="wxv off">First reading after the open \u23f3</span>`;
  const v = Math.max(-100, Math.min(100, f.pct)), c = v >= 0 ? "var(--g)" : "var(--r)", wd = Math.abs(v) / 2;
  return `<span class="wxv num" style="color:${c}">${v > 0 ? "+" : v < 0 ? "\u2212" : ""}${Math.abs(v)}%${f.final ? ` <small>final \u2705</small>` : ""}</span>
    <span class="wxbar" aria-hidden="true"><i style="${v >= 0 ? `left:50%;width:${wd}%` : `right:50%;width:${wd}%`};background:${c}"></i><em></em></span>
    <span class="wxt" aria-hidden="true"><span>\u2212100%</span><span>0</span><span>100%</span></span>`;
}
function wxCard(w) {
  const x = wxOf(w), K = WX[x.k], on = !!FLIP.wx, tag = w.preview ? "Early look" : `Week of ${nice(w.friday).replace(/^\w+, /, "")} \u00b7 thru ${nice(w.expiry)}`;
  return `<div class="flip wxf" style="--c:${K.c}" data-flip="wx" tabindex="0" role="button" aria-pressed="${on}" aria-label="Weekly forecast: ${K.n}. Tap to flip.">
    <div class="inner"><div class="face front" aria-hidden="${on}">
      <span class="wxk">\ud83d\uddd3\ufe0f Weekly forecast \u00b7 ${tag}</span>
      <span class="wxe">${K.e}</span>
      <b class="wxn">${K.n}</b>
      <span class="wxl">${x.a}<br>${x.b}</span>
      <span class="wxm"><span class="wxml">\ud83c\udfaf Forecast on track</span>${wxMeter(w)}</span>
      <span class="hint">Tap to flip</span></div>
    <div class="face back" aria-hidden="${!on}">
      <span class="wxk">What's behind it</span>
      <div class="wxg">${(w.mood || []).map(m => `<span class="wxt1"><span>${m.emo}</span><b>${m.word}</b><small>${m.name}</small></span>`).join("")}</div>
      <span class="hint">Tap to flip back</span></div></div></div>`;
}
(function () {
  const st = document.createElement("style");
  st.textContent = ".wxf .face{align-items:center;text-align:center;justify-content:center}.wxk{font-size:12px;font-weight:700;color:var(--soft);letter-spacing:.02em}.wxe{font-size:58px;line-height:1.05}.wxn{font-family:var(--head);font-size:24px;font-weight:800}.wxl{font-size:15.5px;line-height:1.5}.wxm{width:100%;display:grid;gap:4px;border-top:1px solid var(--line);padding-top:10px;margin-top:4px}.wxml{font-size:12.5px;font-weight:700;color:var(--soft)}.wxv{font-family:var(--head);font-size:30px;font-weight:800}.wxv small{font-size:13px;color:var(--soft)}.wxv.off{font-family:var(--body);font-size:15px;font-weight:600;color:var(--soft)}.wxbar{position:relative;height:10px;border-radius:99px;background:var(--line);overflow:hidden}.wxbar i{position:absolute;top:0;bottom:0;border-radius:99px}.wxbar em{position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--soft)}.wxt{display:flex;justify-content:space-between;font-size:11px;color:var(--soft)}.wxg{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}.wxt1{display:flex;flex-direction:column;align-items:center;background:color-mix(in srgb,var(--c) 8%,var(--card));border:1px solid var(--line);border-radius:12px;padding:10px 6px}.wxt1 span{font-size:30px;line-height:1.2}.wxt1 b{font-size:15px}.wxt1 small{font-size:11.5px;color:var(--soft)}";
  R.appendChild(st);
})();

/* ---- the 10 plays as flip cards (2026-12) ---- */
const FLIP = {};
const ror = t => t.risk > 0 ? (t.debit ? maxP(t) : t.collect) / t.risk : 0;
const pctR = v => Math.round(v * 100) + "%";
function legSummary(t) {
  const st = (side, type) => t.legs.filter(l => l.side === side && l.type === type).map(l => l.strike);
  if (t.kind === "iron_condor") return `Sell the ${st("sell", "put")[0]}/${st("buy", "put")[0]} puts and ${st("sell", "call")[0]}/${st("buy", "call")[0]} calls`;
  if (t.kind === "call_debit") return `Buy the ${st("buy", "call")[0]}/${st("sell", "call")[0]} call spread`;
  return `Sell the ${st("sell", "put")[0]}/${st("buy", "put")[0]} put spread`;
}
function playCard(t, frontX, backX, cls) {
  const on = !!FLIP[t.id];
  const up = t.debit ? `<span><em>\ud83d\udcb8 You pay</em><b>${usd(t.risk)}</b></span>` : `<span><em>\ud83d\udcb5 You collect</em><b>${usd(t.collect)}</b></span>`;
  const rk = t.debit ? `<span><em>\ud83d\udcb0 Most you can make</em><b>${usd(maxP(t))}</b></span>` : `<span><em>\u26a0\ufe0f Most you can lose</em><b>${usd(t.risk)}</b></span>`;
  return `<div class="flip ${cls || ""}" style="--c:${LV[t.lv].c}" data-flip="${t.id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${t.tk} ${LV[t.lv].n}. Tap to flip for the contracts.">
    <div class="inner"><div class="face front" aria-hidden="${on}">
      <div class="top"><span class="lvl">${LV[t.lv].e} ${LV[t.lv].n}</span>${t.rank ? `<span class="badge">\u2b50 #${t.rank}</span>` : ""}</div>
      ${frontX || ""}
      <p class="plain">${plain(t)}</p>
      <span class="one">For one contract:</span>
      <div class="fstats two num">${up}${rk}</div>
      <span class="hint">Tap to see the contracts</span></div>
    <div class="face back" aria-hidden="${!on}">
      <div class="btop"><b>${t.tk} ${strategyName(t)}</b><button class="ib" data-info="${t.id}" tabindex="${on ? 0 : -1}" aria-label="Full details for ${t.tk} ${LV[t.lv].n}">i</button></div>
      <p class="sum">${shape(t)} \u00b7 ${legSummary(t)}</p>
      ${backX || ""}
      ${legsHTML(t)}
      <div class="mini num"><span>\ud83c\udfaf <b>${t.odds ? t.odds + "%" : "\u2014"}</b> chance</span><span>\ud83d\udcc8 <b>${pctR(ror(t))}</b> return on risk</span>${t.debit ? `<span>\ud83d\udcb8 <b>${usd(t.risk)}</b> cost</span><span>\ud83d\udcb0 <b>${usd(maxP(t))}</b> max profit</span>` : `<span>\ud83d\udcb5 <b>${usd(t.collect)}</b> premium</span><span>\u26a0\ufe0f <b>${usd(t.risk)}</b> risk</span>`}${roomLine(t)}</div>
    </div></div></div>`;
}
/* the trade in one plain sentence */
function plain(t) {
  const d = nice(t.expiry), tk = `<b>${t.tk}</b>`, odds = t.odds ? `<b class="pc">${t.odds}%</b> chance ` : "";
  if (t.kind === "iron_condor") return `${odds || "Wins if "}${tk} is between <b>$${t.lo}</b> and <b>$${t.hi}</b> on <b>${d}</b>`;
  if (t.kind === "call_debit") {
    const be = (t.lc + t.limit).toFixed(2);
    return odds ? `${odds}${tk} finishes above <b>$${be}</b> on <b>${d}</b>` : `Makes money if ${tk} finishes above <b>$${be}</b> on <b>${d}</b>`;
  }
  return `${odds || "Wins if "}${tk} is above <b>$${t.lo}</b> on <b>${d}</b>`;
}
function flipCard(c) {
  const on = c.getAttribute("aria-pressed") !== "true";
  c.setAttribute("aria-pressed", String(on)); FLIP[c.dataset.flip] = on;
  c.querySelector(".front").setAttribute("aria-hidden", String(on)); c.querySelector(".back").setAttribute("aria-hidden", String(!on));
  c.querySelectorAll(".back button").forEach(b => { b.tabIndex = on ? 0 : -1; });
}
function bindFlips(root) {
  root.addEventListener("click", e => {
    const ib = e.target.closest(".ib[data-info]"); if (ib) { e.stopPropagation(); open(ib.dataset.info, ib); return; }
    const c = e.target.closest("[data-flip]"); if (c) flipCard(c);
  });
  root.addEventListener("keydown", e => {
    const c = e.target.closest && e.target.closest("[data-flip]");
    if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flipCard(c); }
  });
}
function fridayPL(t) {
  const k = t.track; if (!k) return "";
  const pl = Math.round((t.debit ? k.now - t.limit : t.limit - k.now) * 100);
  return `<span class="fpl" style="color:${pl >= 0 ? "var(--g)" : "var(--r)"}">\ud83d\udce1 Since Friday: ${pl >= 0 ? "+" : "\u2212"}${usd(Math.abs(pl))} \u00b7 worth $${k.now.toFixed(2)} now</span>`;
}
/* stock cards: insurance + earnings only (the KPIs live on the KPI Tracker) */
function earnBox(s) {
  return kpiPanel(s).replace(/<div class="kpi-list">[\s\S]*?(?=<div class="kpi-sub">)/, "").replace(/<p class="combo">[\s\S]*$/, "");
}
function stockGroups() {
  return [["QQQ", "Nasdaq-100"], ["SPY", "S&P 500"], ["DIA", "Dow"]].map(([tag, n]) => {
    const L = INS.stocks.filter(s => (s.idx || "").split(" \u00b7 ").includes(tag));
    return L.length ? `<div class="sgrp"><h3 class="sgh">${n} <span>\u00b7 ${tag}</span></h3><div class="stks">${L.map(stockTile).join("")}</div></div>` : "";
  }).join("");
}

/* 2026-12: Premium Tracker index cards; "View plays" opens that index's 3 plays under them */
let OPENIDX = null; const SPOTI = {};
const sigOf = t => typeof sigHTML === "function" ? sigHTML(t) : "";
const IDXN = {SPY: "S&P 500", QQQ: "Nasdaq-100", DIA: "Dow"};
const parr = (v, lab) => v == null ? "" : `<span class="parr ${pcls(v)}" title="Premium score change over the past week">${v > 0 ? "\u25b2" : v < 0 ? "\u25bc" : "\u2796"} ${Math.abs(v).toFixed(1)}${lab ? ` <small>${lab}</small>` : ""}</span>`;
const LVO = {green: 0, yellow: 1, red: 2};
const idxPlays = tk => all.filter(t => t.tk === tk && t.lv !== "weekly").sort((a, b) => LVO[a.lv] - LVO[b.lv]);
function premSummary() {
  const P = INS.premium || {}, IX = ["SPY", "QQQ", "DIA"].filter(k => INS.etf[k] && INS.etf[k].ivr != null);
  if (!IX.length) return "";
  const av = IX.reduce((a, k) => a + INS.etf[k].ivr * 10, 0) / IX.length, wk = IX.filter(k => P[k] && P[k].w != null), dw = wk.length ? wk.reduce((a, k) => a + P[k].w, 0) / wk.length : 0;
  const L = INSL[ivLight(av / 10)];
  return `\ud83d\udca1 Index insurance is <b style="color:${L.c}">${L.n}</b> right now: SPY, QQQ and DIA average <b>${av.toFixed(1)}/10</b>${Math.abs(dw) >= .3 ? `, ${dw < 0 ? "down" : "up"} <b>${Math.abs(dw).toFixed(1)}</b> from a week ago` : ", about the same as a week ago"}. ${dw <= -.3 ? "Option sellers get paid less than last week." : dw >= .3 ? "Option sellers get paid more than last week." : "Pay for option sellers is steady."}`;
}
function idxCard(tk) {
  const E = INS.etf[tk] || {}, r = E.ivr ?? .5, L = INSL[ivLight(r)], p = (INS.premium || {})[tk], id = "idx-" + tk, on = !!FLIP[id], open = OPENIDX === tk;
  const H = DATA && typeof liveHR === "function" ? liveHR() : null, px = (DATA && typeof freshPx === "function" ? (freshPx(DATA).funds[tk] || {}).price : null) || ((H && H.funds[tk]) || {}).price || (DATA && DATA.prices[tk]) || E.price;
  return `<div class="flip icard stkf" style="--c:${L.c}" data-flip="${id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${tk}: insurance score ${(r * 10).toFixed(1)} out of 10, ${L.n}${p && p.w != null ? `, ${p.w < 0 ? "down" : "up"} ${Math.abs(p.w).toFixed(1)} this week` : ""}. Tap to flip.">
    <div class="inner"><div class="face front" aria-hidden="${on}">
      <b class="isym">${tk}</b>
      <span class="stk-name">${IDXN[tk]}</span>
      ${scoreBig(r)}
      <span class="sins">${L.n} insurance</span>
      <span class="hint">Tap to flip</span></div>
    <div class="face back" aria-hidden="${!on}">
      <div class="btop"><b>${tk}</b><button class="ib" data-pinfo="${tk}" tabindex="${on ? 0 : -1}" aria-label="Score details for ${tk}">i</button></div>
      ${p ? `<div class="pmini num"><span><em>Today</em><b>${(r * 10).toFixed(1)}</b></span><span><em>Week</em><b class="pdl ${pcls(p.w)}">${pfmt(p.w)}</b></span><span><em>Month</em><b class="pdl ${pcls(p.m)}">${pfmt(p.m)}</b></span></div>
      <div class="ispk">${pspark(p.line)}</div>
      <span class="k">30-day high ${p.hi.toFixed(1)} on ${shortDate(p.hi_d)}${px ? ` \u00b7 ${tk} $${px.toFixed(2)}` : ""}</span>` : ""}
      <button class="vf" data-fc="${tk}" tabindex="${on ? 0 : -1}">View forecast</button>
    </div></div></div>`;
}
function renderBoard() {
  $("psum").innerHTML = premSummary();
  $("icards").innerHTML = ["SPY", "QQQ", "DIA"].map(idxCard).join("");
  const tk = OPENIDX, ip = $("iplays");
  if (!tk) { ip.hidden = true; ip.innerHTML = ""; return; }
  const rows = idxPlays(tk);
  ip.hidden = false;
  ip.innerHTML = `<div class="iph"><h3>${tk} plays</h3><span class="ilg"><span style="color:var(--g)">\ud83d\udfe2 Chill</span> \u00b7 <span style="color:var(--y)">\ud83d\udfe1 Balanced</span> \u00b7 <span style="color:var(--r)">\ud83d\udd34 Spicy</span></span><button class="x" data-close aria-label="Close the ${tk} plays">\u2715</button></div>
    ${DATA ? `<p class="upd">\ud83d\udcc6 All expire ${nice(DATA.expiry)} \u00b7 \u23f3 ${daysTo(DATA.expiry)} days \u00b7 \ud83d\udc46 tap a play to flip it</p>` : ""}
    <div class="ipgrid">${rows.length ? rows.map(t => playCard(t, "", sigOf(t))).join("") : `<p class="card">\ud83d\udced Today's plays post at about 10:05 AM ET.</p>`}</div>`;
}
$("idxSec").addEventListener("click", e => {
  const pi = e.target.closest("[data-pinfo]"); if (pi) { e.stopPropagation(); openPrem(pi.dataset.pinfo, pi); return; }
  const fb = e.target.closest("[data-fc]"); if (fb) { e.stopPropagation(); openForecast(fb.dataset.fc, fb); return; }
  const vp = e.target.closest("[data-plays]");
  if (vp) { e.stopPropagation(); OPENIDX = OPENIDX === vp.dataset.plays ? null : vp.dataset.plays; renderBoard(); if (OPENIDX) $("iplays").scrollIntoView({behavior: "smooth", block: "nearest"}); return; }
  if (e.target.closest("[data-close]")) { e.stopPropagation(); OPENIDX = null; renderBoard(); }
});
/* three spotlights: each index's top play first, swipe or tap the dots for its other two */
function spotOrder(tk) {
  const L = idxPlays(tk), top = L.filter(t => t.rank > 0).sort((a, b) => a.rank - b.rank)[0] || L.find(t => t.lv === "yellow") || L[0];
  return top ? [top, ...L.filter(t => t !== top)] : [];
}
function slideStats(t) {
  return t.debit ? `<span><em>\ud83d\udcb8 You pay</em><b>${usd(t.risk)}</b></span><span><em>\ud83d\udcb0 Most you can make</em><b>${usd(maxP(t))}</b></span>`
    : `<span><em>\ud83d\udcb5 You collect</em><b>${usd(t.collect)}</b></span><span><em>\u26a0\ufe0f Most you can lose</em><b>${usd(t.risk)}</b></span>`;
}
function renderSpots() {
  $("spots").innerHTML = ["SPY", "QQQ", "DIA"].map(tk => {
    const L = spotOrder(tk); if (!L.length) return "";
    return `<section class="spot" data-spot="${tk}" aria-label="${tk} spotlight">
      <div class="spot-h"><span><b>${tk}</b>${IDXN[tk]}</span><span class="spot-n">${L.length} plays \u00b7 swipe</span></div>
      <div class="spot-track" tabindex="0" aria-label="${tk} plays: swipe for the others">${L.map((t, i) => `<div class="slide" style="--c:${LV[t.lv].c}" aria-label="${i + 1} of ${L.length}: ${LV[t.lv].n}">
        <div class="top"><span class="lvl">${LV[t.lv].e} ${LV[t.lv].n}</span>${t.rank ? `<span class="badge">\u2b50 #${t.rank} today</span>` : i === 0 ? `<span class="badge">Top ${tk} pick</span>` : ""}</div>
        ${sigOf(t)}
        <p class="plain">${plain(t)}</p>
        <span class="one">For one contract:</span>
        <div class="fstats two num">${slideStats(t)}</div></div>`).join("")}</div>
      <div class="spot-nav"><button class="snb" data-sn="-1" aria-label="Previous ${tk} play">\u2039</button>${L.map((t, i) => `<button class="sdot" data-si="${i}" style="--c:${LV[t.lv].c}" aria-label="${tk} ${LV[t.lv].n}"></button>`).join("")}<button class="snb" data-sn="1" aria-label="Next ${tk} play">\u203a</button></div>
    </section>`;
  }).join("");
  (typeof R !== "undefined" ? R : document).querySelectorAll(".spot").forEach(sp => {
    const tr = sp.querySelector(".spot-track"), tk = sp.dataset.spot;
    const mark = () => { const i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)); SPOTI[tk] = i; sp.querySelectorAll(".sdot").forEach((d, j) => d.setAttribute("aria-current", String(i === j))); };
    tr.scrollLeft = (SPOTI[tk] || 0) * tr.clientWidth; mark();
    tr.addEventListener("scroll", () => { clearTimeout(tr._t); tr._t = setTimeout(mark, 90); }, {passive: true});
  });
}
if ($("spots")) $("spots").addEventListener("click", e => {
  const sp = e.target.closest(".spot"); if (!sp) return;
  const tr = sp.querySelector(".spot-track"), n = sp.querySelectorAll(".slide").length, tk = sp.dataset.spot;
  const go = i => tr.scrollTo({left: ((i % n) + n) % n * tr.clientWidth, behavior: "smooth"});
  const g = e.target.closest("[data-go]");
  if (g) { OPENIDX = g.dataset.go; renderBoard(); $("iplays").scrollIntoView({behavior: "smooth", block: "start"}); return; }
  const b = e.target.closest("[data-sn]"); if (b) { go((SPOTI[tk] || 0) + Number(b.dataset.sn)); return; }
  const d = e.target.closest("[data-si]"); if (d) go(Number(d.dataset.si));
});


/* section bar */
(function () {
  const nav = $("secnav"); if (!nav) return;
  const ids = ["mktSec", "idxSec", "insSec"];
  nav.addEventListener("click", e => { const b = e.target.closest("[data-sec]"); if (b && $(b.dataset.sec)) $(b.dataset.sec).scrollIntoView({behavior: "smooth", block: "start"}); });
  const mark = () => {
    let cur = ids[0];
    for (const id of ids) { const el = $(id); if (el && el.getBoundingClientRect().top < 140) cur = id; }
    nav.querySelectorAll("[data-sec]").forEach(b => { const on = b.dataset.sec === cur; b.setAttribute("aria-current", String(on)); if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({left: b.offsetLeft - 16, behavior: "smooth"}); });
  };
  window.addEventListener("scroll", () => { clearTimeout(nav._t); nav._t = setTimeout(mark, 80); }, {passive: true});
  setTimeout(mark, 300);
})();

/* detail sheet */
function zone(t) {
  const p = t.price, lo = Math.min(p, t.lo ?? t.lc ?? p) * 0.94, hi = Math.max(p, t.hi ?? p) * 1.05;
  const X = v => ((v - lo) / (hi - lo) * 100).toFixed(2) + "%";
  let ok = "", labs = "";
  if (t.kind === "iron_condor") { ok = `<span class="ok" style="left:${X(t.lo)};width:calc(${X(t.hi)} - ${X(t.lo)})"></span>`; labs = `<span class="lab" style="left:${X(t.lo)}">$${t.lo}</span><span class="lab" style="left:${X(t.hi)}">$${t.hi}</span>`; }
  else if (t.kind === "call_debit") { const be = beOf(t); ok = `<span class="ok" style="left:${X(be)};right:0"></span>`; labs = `<span class="lab" style="left:${X(be)}">$${be.toFixed(2)}</span>`; }
  else { ok = `<span class="ok" style="left:${X(t.lo)};right:0"></span>`; labs = `<span class="lab" style="left:${X(t.lo)}">$${t.lo}</span>`; }
  return `<div class="zone" aria-label="Win zone"><span class="rail"></span>${ok}<span class="now" style="left:${X(p)}">now ${p.toFixed(0)}<i>\ud83d\udccd</i></span>${labs}</div>`;
}
function open(id, opener) {
  const t = all.find(x => x.id === id); if (!t) return;
  const total = Math.max(1, Math.round((D(t.expiry) - D(t.start)) / 864e5)), left = daysTo(t.expiry);
  const room = t.kind === "iron_condor" ? `\ud83d\udccf It can drop ${t.roomDown}% or rise ${t.roomUp}% and still win.`
    : t.kind === "call_debit" ? `\ud83d\ude80 ${t.price >= beOf(t) ? `${t.tk} is ${((t.price / beOf(t) - 1) * 100).toFixed(1)}% above the $${beOf(t).toFixed(2)} break-even. It needs to stay above it,` : `${t.tk} needs to rise ${((beOf(t) / t.price - 1) * 100).toFixed(1)}% to $${beOf(t).toFixed(2)} to break even,`} and reach $${t.sc} for the full ${usd(maxP(t))}. At $${t.lc} or below you lose the ${usd(t.risk)} you paid. \ud83c\udfaf The Friday Playbook does not estimate odds for debit spreads.` : `\ud83d\udccf ${t.tk} can drop ${t.roomDown}% and this still wins.`;
  $("sbody").innerHTML = `<div style="display:grid;gap:12px">
    <span class="tag" style="background:${LV[t.lv].s};color:${LV[t.lv].c}">${LV[t.lv].e} ${LV[t.lv].n}${t.rank ? ` \u00b7 \u2b50 Top ${t.rank}` : ""}</span>${t.oldTag || ""}
    <h2 id="sTitle">${t.tk} ${shape(t)}</h2>
    <p style="font-size:16px">\ud83d\udfe9 Profit zone: ${t.tk} ${winText(t)} on ${nice(t.expiry)}.</p>
    ${trackHTML(t)}
    ${t.oldTag ? OLDNOTE : ""}
    ${sigHTML(t)}${t.sig && t.sig.odds_now != null && t.postedOdds ? `<p style="color:var(--soft);font-size:14px">\ud83c\udfaf ${t.postedOdds}% when posted \u2192 ${t.odds}% now${t.sig.odds_prev != null ? ` (${Math.round(t.sig.odds_prev)}% an hour ago)` : ""}</p>` : ""}
    ${zone(t)}
    <p style="color:var(--soft)">\ud83d\udfe9 green = winning zone \u00b7 \ud83d\udfe5 red = losing zone</p>
    <div class="bigstats num">
      ${t.debit ? `<div><b>${usd(t.risk)}</b><span>\ud83d\udcb8 cost (max loss)</span></div>
      <div><b>${usd(maxP(t))}</b><span>\ud83d\udcb0 max profit</span></div>
      <div><b>$${beOf(t).toFixed(2)}</b><span>\ud83d\udccd break-even</span></div>` : `<div><b>${usd(t.collect)}</b><span>\ud83d\udcb5 premium</span></div>
      <div><b>${usd(t.risk)}</b><span>\u26a0\ufe0f max risk</span></div>
      <div><b>${t.odds ? t.odds + "%" : "\u2014"}</b><span>\ud83c\udfaf probability</span></div>`}
    </div>
    <p>${room}</p>
    <h3 style="font-size:18px">\ud83d\udcc4 The contracts</h3>
    <div style="overflow-x:auto"><table class="ctable">
      <tr><th>Contract</th><th>Position</th><th>Qty</th><th>Price</th></tr>
      ${t.legs.map(l => `<tr><td>${t.tk} ${longDate(t.expiry)} $${l.strike} ${l.type === "put" ? "Put" : "Call"}</td><td>${l.side === "sell" ? "\ud83d\udd3b Short" : "\ud83d\udd3a Long"}</td><td>1</td><td>$${l.px.toFixed(2)}</td></tr>`).join("")}
      <tr class="tot"><td>${strategyName(t)}</td><td>Net ${t.debit ? "debit" : "credit"}</td><td></td><td>$${t.limit.toFixed(2)}</td></tr>
    </table></div>
    <p style="color:var(--soft);font-size:13px">\ud83d\udcb2 Mid prices (halfway between bid and ask) ${t.priced ? `updated ${when(t.asof)}; posted ${when(t.posted).split(" at ")[1]} at $${t.postedLimit.toFixed(2)}` : `collected ${when(t.asof)}`}. They change all day; this page updates every hour at :35. Each contract covers 100 shares, so $${t.limit.toFixed(2)} = ${usd(t.limit * 100)} per set.</p>
    <div class="clock"><span>\u23f3 <b>${left} days</b> to go \u00b7 ends ${nice(t.expiry)}</span><div class="bar"><i style="width:${Math.min(100, (total - left) / total * 100)}%"></i></div></div>
  </div>`;
  $("ov").hidden = false; document.body.style.overflow = "hidden"; $("sx").focus();
  $("ov")._opener = opener;
}
function close() { $("ov").hidden = true; document.body.style.overflow = ""; $("ov")._opener?.focus(); }
R.addEventListener("click", e => { const c = e.target.closest("button.card[data-id]"); if (c) open(c.dataset.id, c); });
bindFlips(R);
$("sx").addEventListener("click", close);
$("ov").addEventListener("click", e => { if (e.target.id === "ov") close(); });
R.addEventListener("keydown", e => { if (e.key === "Escape" && !$("ov").hidden) close(); });


/* ---- Premium Tracker (2026-12): 1-10 score per index and stock, from insurance/data.json premium ---- */
const PL = {Rich: {c: "var(--g)", d: "insurance is pricey right now: option sellers get paid more (usually because the market is nervous)"},
  Fair: {c: "var(--y)", d: "insurance is normally priced"},
  Cheap: {c: "var(--r)", d: "insurance is cheap: option sellers take the same kind of risk for less pay"}};
PL.Normal = PL.Fair; PL.Thin = PL.Cheap;
const scoreBig = r => `<span class="sbig num" title="Insurance score: today's option prices vs. the past year's low (0) and high (10)">${(r * 10).toFixed(1)}<small>/10</small></span>`;
let PMORE = false;
const pfmt = v => v == null ? "\u2013" : (v > 0 ? "\u25b2 +" : v < 0 ? "\u25bc \u2212" : "") + Math.abs(v).toFixed(1);
const pcls = v => v == null || Math.abs(v) < .05 ? "fl" : v > 0 ? "up" : "dn";
function pspark(line) {
  const W = 170, H = 30, n = line.length, X = i => (n < 2 ? W : i / (n - 1) * (W - 4) + 2), Y = v => (H - 3) - v / 10 * (H - 6);
  const pts = line.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ");
  return `<svg class="psp" viewBox="0 0 ${W} ${H}" aria-hidden="true"><line x1="0" x2="${W}" y1="${Y(5)}" y2="${Y(5)}" stroke="var(--line)" stroke-dasharray="2 3"/><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(n - 1)}" cy="${Y(line[n - 1])}" r="3" fill="currentColor"/></svg>`;
}
const pname = k => ({SPY: "S&P 500", QQQ: "Nasdaq-100", DIA: "Dow"})[k] || ((INS.stocks.find(s => s.sym === k) || {}).name || k);
function prow(k) {
  const p = INS.premium[k], L = PL[p.l];
  return `<button class="prow" style="--c:${L.c}" data-prem="${k}" aria-label="${k} premium score ${p.s} ${p.l}. 1 week ${pfmt(p.w)}, 1 month ${pfmt(p.m)}. Tap for details">
    <span class="pnm"><b>${k}</b><small>${pname(k)}</small></span>
    <span class="psc"><b>${p.s.toFixed(1)}</b><i>${p.l}</i></span>
    <span class="pdl ${pcls(p.w)}">${pfmt(p.w)}</span><span class="pdl ${pcls(p.m)}">${pfmt(p.m)}</span>
    ${pspark(p.line)}</button>`;
}
function premTracker() {
  const P = INS.premium, IX = ["SPY", "QQQ", "DIA"].filter(k => P[k]);
  const ST = INS.stocks.map(s => s.sym).filter(k => P[k]).sort((a, b) => P[b].s - P[a].s);
  let sum = "";
  if (IX.length) {
    const av = IX.reduce((a, k) => a + P[k].s, 0) / IX.length, wk = IX.filter(k => P[k].w != null), dw = wk.length ? wk.reduce((a, k) => a + P[k].w, 0) / wk.length : 0;
    const lab = Math.round(av) <= 3 ? "Thin" : Math.round(av) >= 7 ? "Rich" : "Normal";
    const top = IX.map(k => P[k]).sort((a, b) => b.hi - a.hi)[0];
    sum = `<p class="psum">\ud83d\udca1 Index premiums are <b style="color:${PL[lab].c}">${lab}</b>: the three indexes average <b>${av.toFixed(1)}</b>${Math.abs(dw) >= .3 ? `, ${dw < 0 ? "down" : "up"} <b>${Math.abs(dw).toFixed(1)}</b> from a week ago` : ", about the same as a week ago"}. ${dw <= -.3 ? "Sellers get paid less than last week" : dw >= .3 ? "Sellers get paid more than last week" : "Pay for sellers is steady"}${top.hi - av >= 1.5 ? ` (the 30-day high was ${top.hi.toFixed(1)} on ${shortDate(top.hi_d)})` : ""}.</p>`;
  }
  const hd = `<div class="phd" aria-hidden="true"><span></span><span>Today</span><span>Week</span><span>Month</span><span>Last 30 days</span></div>`;
  return `${sum}<div class="ptab">${hd}<p class="pgh">Indexes</p>${IX.map(prow).join("")}
    ${ST.length ? (PMORE ? `<p class="pgh">Top 10 stocks \u00b7 richest first</p>${ST.map(prow).join("")}` : "") : ""}</div>
    ${ST.length ? `<button class="pmore" id="pmore" aria-expanded="${PMORE}">${PMORE ? "Hide the stocks \u25b4" : `Show the ${ST.length} stocks \u25be`}</button>` : ""}
    <div class="pkey"><span><b style="color:var(--r)">1\u20133 Thin</b> low pay for the risk</span><span><b style="color:var(--y)">4\u20136 Normal</b></span><span><b style="color:var(--g)">7\u201310 Rich</b> high pay, nervous market</span><span>Updated hourly \u00b7 \u25b2\u25bc change in score</span></div>`;
}
function pbig(p) {
  const W = 320, H = 156, l = 24, r = 8, t = 20, b = 22, n = p.line.length;
  const X = i => l + (n < 2 ? 0 : i / (n - 1) * (W - l - r)), Y = v => t + (10 - v) / 10 * (H - t - b);
  const band = (a, z, c) => `<rect x="${l}" width="${W - l - r}" y="${Y(z)}" height="${Y(a) - Y(z)}" fill="${c}" opacity=".55"/>`;
  const pts = p.line.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const hi = p.line.lastIndexOf(p.hi);
  return `<svg class="pbig" viewBox="0 0 ${W} ${H}" role="img" aria-label="Insurance score over the last 30 days, from ${p.line[0]} to ${p.s}">
    ${band(0, 3, "var(--r-soft)")}${band(3, 6, "var(--y-soft)")}${band(6, 10, "var(--g-soft)")}
    ${[0, 5, 10].map(v => `<text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="var(--soft)">${v}</text>`).join("")}
    <polyline points="${pts}" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    ${hi >= 0 && hi !== n - 1 ? `<circle cx="${X(hi)}" cy="${Y(p.hi)}" r="4" fill="var(--g)"/><text x="${X(hi)}" y="${Y(p.hi) - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${p.hi.toFixed(1)}</text>` : ""}
    <circle cx="${X(n - 1)}" cy="${Y(p.s)}" r="4.5" fill="${PL[p.l].c}" stroke="var(--card)" stroke-width="2"/>
    <text x="${l}" y="${H - 6}" font-size="11" fill="var(--soft)">${shortDate(p.d0)}</text><text x="${W - r}" y="${H - 6}" text-anchor="end" font-size="11" fill="var(--soft)">Today</text></svg>`;
}
function openPrem(k, opener) {
  const p = INS.premium[k], L = PL[p.l], x = INS.etf[k] || INS.stocks.find(s => s.sym === k) || {};
  const ivp = x.iv ? Math.round(x.iv * 100) : null, hvp = x.hv ? Math.round(x.hv * 100) : null;
  $("sbody").innerHTML = `<div class="ins"><span class="tag" style="background:color-mix(in srgb,${L.c} 18%,var(--card));color:var(--ink)">Insurance score ${p.s.toFixed(1)}/10 \u00b7 ${p.l}</span>
    <h2 id="sTitle">${k} \u00b7 ${pname(k)}</h2>
    ${pbig(p)}
    <div class="pnote">
      <p>${p.l === "Fair" ? "\u2696\ufe0f" : p.l === "Rich" ? "\ud83e\udd11" : "\ud83e\udee3"} At <b>${p.s.toFixed(1)}</b> out of 10, ${k} ${L.d}.</p>
      <p>\ud83d\udcc6 ${p.w == null ? "" : `${p.w < 0 ? "Down" : p.w > 0 ? "Up" : "Flat"} <b>${Math.abs(p.w).toFixed(1)}</b> from a week ago`}${p.m == null ? "" : ` \u00b7 ${p.m < 0 ? "down" : p.m > 0 ? "up" : "flat"} <b>${Math.abs(p.m).toFixed(1)}</b> from a month ago`}. ${p.hi - p.s >= .5 ? `The 30-day high was <b>${p.hi.toFixed(1)}</b> on ${shortDate(p.hi_d)}.` : "It is at or near its 30-day high."}</p>
      ${ivp && hvp ? `<p>\ud83d\udccf Options are pricing moves of about <b>${ivp}%</b> a year. ${k} actually moved at a <b>${hvp}%</b> pace over the last month.</p>` : ""}
      <p class="k">How the score works: today's 30-day option prices compared with their lowest (0) and highest (10) of the past year. It is the IV rank divided by 10. \ud83d\udfe2 6\u201310 Rich \u00b7 \ud83d\udfe1 3\u20135.9 Fair \u00b7 \ud83d\udd34 0\u20132.9 Cheap. History rebuilt from Alpaca daily option prices; live readings hourly.</p>
    </div></div>`;
  $("ov").hidden = false; document.body.style.overflow = "hidden"; $("sx").focus(); $("ov")._opener = opener;
}
function renderPrem() { renderBoard(); }
/* average room to the sold strike(s) over the last 20 trading days, from data.json room_avg */
function roomLine(t) {
  if (t.kind === "call_debit" || t.roomDown == null) return "";
  const a = (DATA && DATA.room_avg || {})[t.id], since = a && a.n < 20 ? ` since ${new Date(a.since + "T12:00:00Z").toLocaleDateString(undefined, {month: "short", day: "numeric", timeZone: "UTC"})}` : " 20-day";
  if (t.kind === "iron_condor") return `<span class="roomln">\ud83d\udccf <b>${t.roomDown}% / ${t.roomUp}%</b> room${a && a.down != null && a.up != null ? ` \u00b7 avg${since} ${a.down}% / ${a.up}%` : ""}</span>`;
  return `<span class="roomln">\ud83d\udccf <b>${t.roomDown}%</b> room to strike${a && a.down != null ? ` \u00b7 avg${since} ${a.down}%` : ""}</span>`;
}
function renderIns() {
  $("vixc").innerHTML = vixMeter(INS.vix); renderPrem();
  $("stks").className = "sgroups"; $("stks").innerHTML = stockGroups();
  $("insUpd").textContent = `${INS.updated ? "\ud83d\udcb2 Updated " + INS.updated + " ET (Alpaca option quotes)" : "\ud83d\udcb2 Snapshot: Robinhood data, " + shortDate(INS.asof) + " close"} \u00b7 \ud83c\udfa8 score and color: today's option prices vs. their past-year range (\ud83d\udfe2 6\u201310 rich, \ud83d\udfe1 3\u20135.9 fair, \ud83d\udd34 0\u20132.9 cheap)`;
}
function openStock(sym, opener) {
  const s = INS.stocks.find(x => x.sym === sym); if (!s) return;
  $("sbody").innerHTML = insPanel(s);
  $("ov").hidden = false; document.body.style.overflow = "hidden"; $("sx").focus(); $("ov")._opener = opener;
}
bindIns(R.getElementById("insSec"), openStock);
renderIns();
/* market stage banner (2026-12-03): stage names only, from stage.json */
const STC = {calm: "var(--g)", warning: "var(--y)", crash: "var(--r)", exhaustion: "#e07b14", bounce: "#2f7de1"};
const stDay = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, {month: "short", day: "numeric"});
let STG = null;
const STO = ["calm", "warning", "crash", "exhaustion", "bounce"];
const STS = {calm: "Calm", warning: "Warning", crash: "Crash", exhaustion: "Tiring", bounce: "Bounce"};
/* 2026-12-04: big-picture confidence (High / Medium / Low), e.g. "Low Confidence Bounce" */
const stName = (c, k) => (c ? c + " Confidence " : "") + STS[k];
const stArrow = d => d == null || Math.abs(d) < 0.05 ? `<span class="ar flat">\u25b6 0.0</span>` : d > 0 ? `<span class="ar up">\u25b2 ${d.toFixed(1)}</span>` : `<span class="ar down">\u25bc ${Math.abs(d).toFixed(1)}</span>`;
/* intraday "Today" mood (2026-12-03): intraday.json, every 15 min over the last 30 min; same names as the big picture (2026-12-04) */
const ITO = ["calm", "pressure", "flush", "tiring", "reversal"];
const ITS = {calm: "Calm", pressure: "Warning", flush: "Crash", tiring: "Tiring", reversal: "Bounce"};
const ITC = {calm: STC.calm, pressure: STC.warning, flush: STC.crash, tiring: STC.exhaustion, reversal: STC.bounce};
let TDY = null;
const tdEnd = t => { const [h, m] = t.slice(11, 16).split(":").map(Number), e = h * 60 + m + 30, hh = Math.floor(e / 60); return `${hh > 12 ? hh - 12 : hh}:${String(e % 60).padStart(2, "0")} ${hh >= 12 ? "PM" : "AM"}`; };
const tdWhen = td => td.date === etToday() ? `as of ${tdEnd(td.asof)}` : `last session, ${stDay(td.date)}`;
const tdAt = (td, v) => td.date === etToday() ? `as of ${tdEnd(v.asof || td.asof)}` : `last session`;
function stThermos(r, O = STO, S = STS, C = STC) {
  const m = r.meters || {}, p = r.prev || {};
  return `<div class="thermos">${O.map((k, i) => {
    const v = +m[k] || 0, on = r.stage === k;
    return `<div class="th ${on ? "on" : ""}" style="--sc:${C[k]}" title="${S[k]}: ${v.toFixed(1)} of 10"><span class="sn">${i + 1}</span><div class="tube" style="--v:${v}"><i></i></div><span class="bulb">${v.toFixed(1)}</span><span class="lab">${S[k]}</span>${on ? `<span class="now">NOW</span>` : stArrow(p[k] != null ? v - p[k] : null)}</div>`;
  }).join("")}</div>${stSigs(r, O === STO ? SGB : SGI)}`;
}
/* 2026-12-04: five circles, one per thing the stages are built from; lit when it is happening now */
const SGB = [["drop", "Drop"], ["dealers", "Dealers"], ["fear", "Fear"], ["expiry", "Expiry"], ["breakout", "Breakout"]];
const SGI = [["drop", "Drop"], ["selling", "Selling"], ["lows", "Lows"], ["fading", "Fading"], ["rebound", "Rebound"]];
const stSigs = (r, L) => r.sig ? `<div class="sigs">${L.map(([k, w]) => `<span class="sg ${r.sig[k] ? "on" : ""}" title="${w}: ${r.sig[k] ? "on" : "off"}"><i></i>${w}</span>`).join("")}</div>` : "";
function openStages(opener) {
  const st = STG, td = TDY; if (!st || !st.idx) return;
  $("sbody").innerHTML = `<div class="ins"><span class="tag" style="background:color-mix(in srgb,${STC[st.overall]} 18%,var(--card));color:var(--ink)">Macro stage ${st.num || STO.indexOf(st.overall) + 1} \u00b7 ${STS[st.overall]}</span>
    <h2 id="sTitle">Index stages</h2>
    <p class="istg-key">The three index stages make up the market stage. Stages: 1 Calm \u00b7 2 Warning \u00b7 3 Crash \u00b7 4 Tiring \u00b7 5 Bounce. <b>Macro</b> (days to weeks, checked hourly): \u25b2\u25bc change since yesterday. <b>Today</b> (intraday, every 15 minutes over the last 30): \u25b2\u25bc change since the last reading. Each meter runs 0\u201310; 10 means that stage is active. A lit circle means that part is happening now.</p>
    <div class="istg">${Object.entries(st.idx).map(([k, v]) => { const t = td && td.idx && td.idx[k]; return `<div class="ic" style="--sc:${STC[v.stage]}"><div class="row"><b class="ixn">${k}</b></div><div class="half" style="--hc:${STC[v.stage]}"><div class="row"><span class="istg-key"><b>Macro</b></span><span class="nm">${lt(v.conf)} ${STS[v.stage]} since ${stDay(v.since)}</span></div>${v.meters ? stThermos(v) : ""}</div>${t ? `<div class="half" style="--hc:${ITC[t.stage]}"><div class="row"><span class="istg-key"><b>Today</b></span><span class="nm">${ITS[t.stage]} ${tdAt(td, t)}</span></div>${t.meters ? stThermos(t, ITO, ITS, ITC) : ""}</div>` : ""}</div>`; }).join("")}</div></div>`;
  $("ov").hidden = false; document.body.style.overflow = "hidden"; $("sx").focus(); $("ov")._opener = opener;
}
/* 2026-12-04: one fixed-size card: Macro (left, confidence as a stop light) + Today (right); one Index stages button */
const lt = c => c ? `<i class="lt ${c}" title="${c} confidence"></i>` : `<i></i>`;
function renderBox() {
  const el = R.getElementById("stage"); if (!el) return;
  const st = STG && STG.idx && STG.name ? STG : null, td = TDY && TDY.idx && TDY.name ? TDY : null;
  if (!st && !td) return;
  el.style.setProperty("--stc", st ? STC[st.overall] : ITC[td.overall]);
  const mac = st ? `<div class="sx-col"><span class="st-k">Macro \u00b7 stage ${st.num || STO.indexOf(st.overall) + 1}</span><span class="sx-h" style="color:${STC[st.overall]}">${lt(st.conf)}${STS[st.overall]}</span>${Object.entries(st.idx).map(([k, v]) => `<span class="sx-r"><strong>${k}</strong>${lt(v.conf)}<span class="nmx" style="color:${STC[v.stage]}">${STS[v.stage]}</span><span class="st-at">${stDay(v.since)}</span></span>`).join("")}</div>` : `<div class="sx-col"></div>`;
  const tdy = td ? `<div class="sx-col"><span class="st-k">Today \u00b7 ${td.date === etToday() ? tdEnd(td.asof) : "last session"}</span><span class="sx-h" style="color:${ITC[td.overall]}">${ITS[td.overall]}</span>${Object.entries(td.idx).map(([k, v]) => `<span class="sx-r"><strong>${k}</strong><i></i><span class="nmx" style="color:${ITC[v.stage]}">${ITS[v.stage]}</span><span class="st-at">${td.date === etToday() && v.asof && v.asof !== td.asof ? tdEnd(v.asof) : ""}</span></span>`).join("")}</div>` : `<div class="sx-col"></div>`;
  el.innerHTML = `<div class="sx-cols">${mac}${tdy}</div><span></span><span class="st-go">\ud83d\udcca Index stages \u203a</span>`;
  if (!el._bound) { el._bound = true; el.addEventListener("click", () => openStages(el)); }
  el.hidden = false;
  const box = el.closest("section"); if (box) box.hidden = false;
}
function renderStage(st) { if (st && st.idx && st.name) { STG = st; renderBox(); } }
function renderToday(td) { if (td && td.idx && td.name) { TDY = td; renderBox(); } }
const loadStage = () => j(STAGE_URL).then(renderStage).catch(() => {});
const loadToday = () => j(TODAY_URL).then(renderToday).catch(() => {});
loadStage(); setInterval(loadStage, 300000);
loadToday(); setInterval(loadToday, 300000);
if (DATA) setInterval(() => Promise.all([j(DATA_URL).catch(() => null), j(HOURLY_URL).catch(() => null)]).then(([nd, h]) => { let ch = false; if (nd && nd.asof && nd.asof !== DATA.asof) { DATA = nd; ch = true; } if (h && (!HR || h.asof !== HR.asof)) { HR = h; ch = true; } if (ch) render(); }), 300000);
/* 2026-12-11 Index Forecast: card back "View forecast" -> 12-day outlook sheet, swipe/arrows between SPY/QQQ/DIA */
(function(){var st=document.createElement("style");st.textContent=`
.vf{margin-top:auto;justify-self:center;font:inherit;font-size:12.5px;font-weight:700;border:1px solid color-mix(in srgb,var(--c) 45%,var(--line));background:color-mix(in srgb,var(--c) 12%,var(--card));color:var(--ink);border-radius:999px;padding:5px 12px;cursor:pointer}
.vf:hover,.vf:focus-visible{background:color-mix(in srgb,var(--c) 24%,var(--card));outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 30%,transparent)}
.fcx{display:grid;gap:14px}
.fcnav{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fcnav h2{margin:0;font-size:22px;text-wrap:balance}
.fcnav .ar{font:inherit;font-size:18px;width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;flex:none}
.fcnav .ar:hover,.fcnav .ar:focus-visible{border-color:var(--blue);outline:none;box-shadow:0 0 0 3px var(--blue-soft)}
.fcdots{display:flex;gap:6px;justify-content:center}
.fcdots button{font:inherit;font-size:12px;font-weight:700;border:1px solid var(--line);background:var(--card);color:var(--soft);border-radius:999px;padding:4px 11px;cursor:pointer}
.fcdots button[aria-current="true"]{background:var(--blue);border-color:var(--blue);color:#fff}
.fcsub{color:var(--soft);font-size:13px;text-align:center}
.fcview{touch-action:pan-y;display:grid;gap:14px;animation:fcin .25s ease}
.fcview.l{animation-name:fcinl}
@keyframes fcin{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
@keyframes fcinl{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
.wxs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(52px,1fr);gap:6px;overflow-x:auto;padding-bottom:4px;scroll-snap-type:x mandatory}
.wxd{scroll-snap-align:start;display:grid;justify-items:center;gap:2px;padding:8px 4px;border-radius:12px;background:color-mix(in srgb,var(--wc) 14%,var(--card));border:1px solid color-mix(in srgb,var(--wc) 35%,var(--line));font-size:11.5px;font-variant-numeric:tabular-nums}
.wxd.fr{box-shadow:inset 0 -3px 0 var(--purple)}
.wxd b{font-size:12px}.wxd i{font-style:normal;font-size:22px;line-height:1.2}.wxd span{color:var(--soft)}
.wxd .wi{animation:wxb 2.6s ease-in-out infinite}
@keyframes wxb{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.fcch{width:100%;height:auto;display:block}
.fcch text{font-size:11px;fill:var(--soft);font-family:inherit}
.fctiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.fct{display:grid;gap:2px;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--card);text-align:center}
.fct em{font-style:normal;font-size:12px;color:var(--soft)}.fct b{font-size:22px;font-variant-numeric:tabular-nums}
.fcrng{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:12.5px}
.fcrng span{border:1px solid var(--line);border-radius:999px;padding:3px 10px;background:var(--bg)}
.fclg{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;font-size:12px;color:var(--soft)}
.fclg i{display:inline-block;width:12px;height:8px;border-radius:2px;margin-right:4px;vertical-align:middle}
@media (max-width:480px){.fctiles{grid-template-columns:1fr 1fr 1fr}.fct b{font-size:18px}.fcnav h2{font-size:18px}}
@media (prefers-reduced-motion:reduce){.fcview,.wxd .wi{animation:none}}
`;R.appendChild(st);})();
var FC = null, FCI = 0;
const FCK = ["SPY", "QQQ", "DIA"];
const FCURL = new URL("forecast.json", DATA_URL).href;
const fcWx = s => s > 44 ? {e: "\u26c8\ufe0f", n: "Storm", c: "var(--r)"} : s > 36 ? {e: "\ud83c\udf27\ufe0f", n: "Rain", c: "var(--y)"} : s > 28 ? {e: "\u26c5", n: "Clouds", c: "var(--blue)"} : {e: "\u2600\ufe0f", n: "Sun", c: "var(--g)"};
const fcDay = (iso, o) => D(iso).toLocaleDateString(undefined, Object.assign({timeZone: "UTC"}, o));
function fcChart(x) {
  const W = 640, H = 250, L = 46, Rr = 12, T = 22, B = 26, h = x.hist, c = x.cone, n = h.length + c.length;
  const xs = i => L + i * (W - L - Rr) / (n - 1);
  const vals = h.map(p => p.c).concat(c.map(p => p.b["5"]), c.map(p => p.b["95"]));
  let lo = Math.min(...vals), hi = Math.max(...vals); const pad = (hi - lo) * .06; lo -= pad; hi += pad;
  const ys = v => T + (hi - v) * (H - T - B) / (hi - lo);
  const i0 = h.length - 1, P0 = h[i0].c;
  const band = (a, b) => [`${xs(i0)},${ys(P0)}`].concat(c.map((p, k) => `${xs(i0 + 1 + k).toFixed(1)},${ys(p.b[a]).toFixed(1)}`), c.slice().reverse().map((p, k) => `${xs(i0 + c.length - k).toFixed(1)},${ys(p.b[b]).toFixed(1)}`)).join(" ");
  const step = (hi - lo) > 80 ? 20 : (hi - lo) > 40 ? 10 : 5, ticks = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v);
  const fr = (x.fronts || []).map(f => { const k = c.findIndex(p => p.date === f.date); return k < 0 ? "" : `<line x1="${xs(i0 + 1 + k)}" x2="${xs(i0 + 1 + k)}" y1="${T - 6}" y2="${H - B}" stroke="var(--purple)" stroke-dasharray="3 4" stroke-width="1.2"/><text x="${xs(i0 + 1 + k)}" y="${T - 9}" text-anchor="middle" style="fill:var(--purple);font-weight:700">${f.kind === "vix" ? "VIX exp" : f.kind === "opx" ? "Expiration" : "Weekly"}</text>`; }).join("");
  const xl = [0, 5, 10, i0].map(i => `<text x="${xs(i)}" y="${H - 8}" text-anchor="middle">${fcDay(h[i].date, {month: "short", day: "numeric"})}</text>`).join("")
    + [3, 7, 11].filter(k => k < c.length).map(k => `<text x="${xs(i0 + 1 + k)}" y="${H - 8}" text-anchor="middle">${fcDay(c[k].date, {month: "short", day: "numeric"})}</text>`).join("");
  return `<svg class="fcch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${x.sym} price path and 12-day range">
    ${ticks.map(v => `<line x1="${L}" x2="${W - Rr}" y1="${ys(v)}" y2="${ys(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L - 6}" y="${ys(v) + 4}" text-anchor="end">${v}</text>`).join("")}
    <polygon points="${band("5", "95")}" fill="var(--blue)" fill-opacity=".12"/>
    <polygon points="${band("16", "84")}" fill="var(--blue)" fill-opacity=".24"/>
    ${fr}
    <polyline points="${xs(i0)},${ys(P0)} ${c.map((p, k) => `${xs(i0 + 1 + k).toFixed(1)},${ys(p.b["50"]).toFixed(1)}`).join(" ")}" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 4"/>
    <polyline points="${h.map((p, i) => `${xs(i).toFixed(1)},${ys(p.c).toFixed(1)}`).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="${xs(i0)}" cy="${ys(P0)}" r="4.5" fill="var(--blue)" stroke="var(--card)" stroke-width="2"/>
    ${xl}
  </svg>`;
}
function fcSlide(dir) {
  const sym = FCK[FCI], x = Object.assign({sym}, FC.idx[sym]), c = x.cone, last = c[c.length - 1];
  const opx = c.find(p => p.date === x.opx), frd = Object.fromEntries((x.fronts || []).map(f => [f.date, f]));
  const iss = new Date(FC.issued);
  const tile = (lab, v) => v == null ? "" : `<div class="fct"><em>${lab}</em><b style="color:${v >= 55 ? "var(--g)" : v <= 45 ? "var(--r)" : "var(--ink)"}">${v}%</b><em>chance higher</em></div>`;
  return `<div class="fcnav"><button class="ar" data-fcgo="-1" aria-label="Previous index">\u2039</button><h2 id="sTitle">${sym} \u00b7 Index Forecast</h2><button class="ar" data-fcgo="1" aria-label="Next index">\u203a</button></div>
    <div class="fcdots" role="tablist">${FCK.map((k, i) => `<button role="tab" data-fcto="${i}" aria-current="${i === FCI}">${k}</button>`).join("")}</div>
    <p class="fcsub">${IDXN[sym]} \u00b7 $${x.price.toFixed(2)} \u00b7 issued ${iss.toLocaleDateString(undefined, {weekday: "short", month: "short", day: "numeric", timeZone: "America/New_York"})} ${iss.toLocaleTimeString(undefined, {hour: "numeric", minute: "2-digit", timeZone: "America/New_York"})} ET</p>
    <div class="fcview${dir < 0 ? " l" : ""}" data-fcswipe>
      <div class="wxs">${c.map((p, k) => { const w = fcWx(p.storm); return `<div class="wxd${frd[p.date] ? " fr" : ""}" style="--wc:${w.c}" title="${w.n}: ${p.storm}% big move (${p.dn}% down, ${p.ups}% up)"><b>${fcDay(p.date, {weekday: "short"})}</b><span>${fcDay(p.date, {month: "numeric", day: "numeric"})}</span><i class="wi" style="animation-delay:${k * .12}s">${w.e}</i><span>${p.storm}%</span><b>${Math.round(p.b["50"])}</b></div>`; }).join("")}</div>
      <div class="fclg"><span>\u2600\ufe0f Sun</span><span>\u26c5 Clouds</span><span>\ud83c\udf27\ufe0f Rain</span><span>\u26c8\ufe0f Storm</span><span>% = chance of a big move</span></div>
      ${fcChart(x)}
      <div class="fclg"><span><i style="background:var(--ink)"></i>Price</span><span><i style="background:var(--blue)"></i>Middle path</span><span><i style="background:var(--blue);opacity:.45"></i>68% range</span><span><i style="background:var(--blue);opacity:.2"></i>90% range</span></div>
      <div class="fctiles">${tile(fcDay(c[0].date, {weekday: "short"}), x.chance.next)}${tile(fcDay(x.opx, {month: "short", day: "numeric"}) + " exp", x.chance.opx)}${tile("Week after", x.chance.after)}</div>
      <div class="fcrng">${opx ? `<span>${fcDay(x.opx, {month: "short", day: "numeric"})}: $${Math.round(opx.b["16"])} \u2013 $${Math.round(opx.b["84"])}</span>` : ""}<span>${fcDay(last.date, {month: "short", day: "numeric"})}: $${Math.round(last.b["16"])} \u2013 $${Math.round(last.b["84"])}</span>${(x.fronts || []).map(f => `<span style="border-color:var(--purple)">${fcDay(f.date, {month: "short", day: "numeric"})} ${f.kind === "vix" ? "VIX expiration" : f.kind === "opx" ? f.name : "Weekly expiration"}</span>`).join("")}</div>
    </div>`;
}
function fcRender(dir) { $("sbody").innerHTML = `<div class="fcx">${fcSlide(dir || 0)}</div>`; }
function fcGo(d) { FCI = (FCI + d + FCK.length) % FCK.length; fcRender(d); }
function openForecast(sym, opener) {
  FCI = Math.max(0, FCK.indexOf(sym));
  const show = () => { fcRender(0); $("ov").hidden = false; document.body.style.overflow = "hidden"; $("sx").focus(); $("ov")._opener = opener; $("ov")._fc = true; };
  if (FC) return show();
  j(FCURL).then(d => { FC = d; show(); }).catch(() => { $("sbody").innerHTML = `<p class="card">The forecast could not load right now.</p>`; $("ov").hidden = false; $("ov")._opener = opener; });
}
$("sbody").addEventListener("click", e => {
  const g = e.target.closest("[data-fcgo]"); if (g) { fcGo(+g.dataset.fcgo); return; }
  const t = e.target.closest("[data-fcto]"); if (t) { const i = +t.dataset.fcto; if (i !== FCI) { const d = i > FCI ? 1 : -1; FCI = i; fcRender(d); } }
});
(function () {
  let x0 = null, y0 = null;
  $("sbody").addEventListener("touchstart", e => { if (!e.target.closest("[data-fcswipe]") || e.target.closest(".wxs")) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive: true});
  $("sbody").addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) fcGo(dx < 0 ? 1 : -1); }, {passive: true});
})();
document.addEventListener("keydown", e => { if ($("ov").hidden || !$("sbody").querySelector(".fcx")) return; if (e.key === "ArrowRight") fcGo(1); else if (e.key === "ArrowLeft") fcGo(-1); });
setInterval(() => j(FCURL).then(d => { if (d && (!FC || d.issued !== FC.issued)) { FC = d; if (!$("ov").hidden && $("sbody").querySelector(".fcx")) fcRender(0); } }).catch(() => {}), 900000);
const loadQuote = () => j(QUOTE_URL).then(q => { if (q && q.asof && (!QT || q.asof !== QT.asof)) { QT = q; if (DATA) render(); } }).catch(() => {});
loadQuote(); setInterval(loadQuote, 300000);
if (DATA) render(); else R.getElementById("date").textContent = "\ud83d\udced Today's update posts at about 10:05 AM ET";

}
customElements.define("opty-spread-desk",OptySpreadDesk);
})();
