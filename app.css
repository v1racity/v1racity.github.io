:root{--fg:#f6f7fb;--dim:rgba(246,247,251,.58);--ease:cubic-bezier(.22,1,.36,1);--spring:cubic-bezier(.2,.9,.25,1.12);--red:#a30f22;--red2:#d4162f;--accl:#ff4d63;--accrgb:163,15,34}
[data-t=l]{--fg:#14151c;--dim:rgba(20,21,28,.55)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;color:var(--fg);font:15px/1.45 -apple-system,"SF Pro Display","Inter",system-ui,sans-serif;background:#0a0b10;overflow-x:hidden}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
[hidden]{display:none!important}
#pcv{position:fixed;inset:0;width:100%;height:100%;z-index:-2}
[data-t=l] svg{display:block;flex:none}
.view{min-height:100vh;padding:22px;max-width:1180px;margin:auto}
.in{animation:pin 1.25s var(--ease) both}
@keyframes pin{from{opacity:0;transform:translateY(26px) scale(.965)}}

/* ───── бренд ───── */
.brand{display:inline-flex;align-items:center;gap:.55em;font-family:Oswald,"Arial Narrow",sans-serif;text-transform:uppercase;line-height:1;font-size:18px;user-select:none}
.brand .bm{height:2.1em;width:auto;display:block;filter:drop-shadow(0 6px 14px rgba(212,22,47,.45))}
.bw{display:inline-flex;gap:.2em;letter-spacing:.16em}
.bw i,.bw b{font-style:normal;background:linear-gradient(180deg,#fff 0%,#dfe2ec 38%,#8a90a3 54%,#f1f2f7 74%,#9aa0b3 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.bw i{font-weight:300}.bw b{font-weight:700}
[data-t=l] .bw i,[data-t=l] .bw b{background-image:linear-gradient(180deg,#2a2c36,#0e0f14 55%,#4a4e5c)}
.brand.st .bw{flex-direction:column;gap:.02em;letter-spacing:.12em}.brand.st .bw i{letter-spacing:.38em;font-size:.56em}.brand.st .bw b{font-size:1em}
.brand.lg{font-size:54px;gap:.42em}.brand.sm{font-size:15px}

/* ───── стекло ───── */
.glass{position:relative;overflow:hidden;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.18);border-radius:32px;box-shadow:0 18px 50px rgba(0,0,0,.28)}
[data-t=l] .glass{background:rgba(255,255,255,.35);border-color:rgba(255,255,255,.7);box-shadow:0 14px 40px rgba(70,80,120,.16)}
.glass:not([data-lg]){backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4)}
.glass[data-lg]{backdrop-filter:none;-webkit-backdrop-filter:none}
.lgl{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
.glass>*:not(.lgl){position:relative;z-index:1}
button{font:inherit;color:inherit}
.btn{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);border-radius:999px;padding:10px 20px;cursor:pointer;transition:transform .45s var(--spring),background .3s,opacity .3s}
[data-t=l] .btn{background:rgba(255,255,255,.55);border-color:rgba(255,255,255,.9)}
.btn:hover{transform:scale(1.04)}.btn:active{transform:scale(.94)}
.btn.main{background:var(--red);color:#fff;border:0;font-weight:600;box-shadow:0 8px 24px rgba(var(--accrgb),.4)}
.btn.sm{padding:6px 12px;font-size:13px}
.btn.on{background:rgba(255,255,255,.22);box-shadow:0 0 0 2px rgba(255,255,255,.28)}
.ib{width:42px;height:42px;padding:0;justify-content:center}
input[type=text],input[type=password]{width:100%;padding:15px 20px 15px 50px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:inherit;font:inherit;outline:0;transition:.35s var(--ease);}
input[type=text]:focus,input[type=password]:focus{background:rgba(255,255,255,.14);box-shadow:0 0 0 4px rgba(255,255,255,.14)}
.fld{position:relative;margin:8px 0 14px}.fld svg{position:absolute;left:19px;top:15px;opacity:.6}
h1{font-size:clamp(28px,4vw,44px);margin:0 0 8px;letter-spacing:-.03em;font-weight:700}
.dim{color:var(--dim)}
.seg{position:relative;display:flex;padding:3px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18)}
.seg button{flex:1;position:relative;z-index:1;background:none;border:0;padding:8px 16px;border-radius:999px;opacity:.65;cursor:pointer;transition:opacity .3s}
.seg .on{opacity:1}
.seg .th{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px)/var(--n,2));border-radius:999px;background:rgba(255,255,255,.2);transform:translateX(calc(var(--i,0)*100%));transition:transform .6s var(--ease)}

/* ───── заставка ───── */
#splash{position:fixed;inset:0;z-index:300;display:grid;place-items:center;background:radial-gradient(70% 60% at 50% 55%,#1b0509,#050507 70%);transition:opacity .9s var(--ease),transform 1.1s var(--ease),visibility 0s 1.1s}
#splash .brand{animation:spl 1.5s var(--ease) both}
#splash .bm{animation:drop 1.4s var(--spring) both}
@keyframes spl{from{opacity:0;transform:scale(1.14)}}
@keyframes drop{from{opacity:0;transform:translateY(-40px) scale(.7)}}
#splash.out{opacity:0;transform:scale(1.12);visibility:hidden;pointer-events:none}

/* ───── заявка ───── */
#apply{display:grid;place-items:center}
.ap-wrap{display:grid;justify-items:center;gap:18px;width:min(470px,100%);padding:20px 0}
.tag{margin:0 0 6px;text-align:center;max-width:380px}
.ap-card{padding:36px 36px 30px;width:100%;border-radius:44px}
.ap-card h1{font-size:30px}
.feat{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px}
.feat span{display:inline-flex;gap:7px;align-items:center;padding:7px 13px;border-radius:999px;font-size:13px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}
.feat svg{width:15px;height:15px;opacity:.8}
.again{margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.16);display:grid;gap:8px;justify-items:center;text-align:center}
.again .btn{justify-content:center}

/* ───── главная ───── */
.sb{display:flex;align-items:center;gap:14px;font-weight:600;padding:0 6px 22px}
.sb .btn{padding:7px 14px;font-size:13px}
.bat{width:26px;height:12px;border-radius:4px;border:1.5px solid currentColor;position:relative;opacity:.8}.bat::after{content:"";position:absolute;inset:2px 7px 2px 2px;background:currentColor;border-radius:2px}
.wid{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:26px 36px;border-radius:44px;max-width:860px;margin:0 auto 48px}
.big{font-size:58px;font-weight:300;letter-spacing:-.04em;line-height:1}.wid h1{margin:0 0 4px}
.icons{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px 30px;max-width:860px;margin:0 auto;padding:0 10px 130px}
@media(max-width:700px){.icons{grid-template-columns:repeat(2,minmax(0,1fr))}.big{font-size:40px}.wid{padding:20px 22px}}
.ap{display:grid;justify-items:center;gap:14px}
.ap span{font-size:14px;font-weight:500;text-shadow:0 1px 8px rgba(0,0,0,.5);text-align:center}
.ap span small{display:block;font-size:12px;font-weight:400;opacity:.55}
[data-t=l] .ap span{text-shadow:none}
.ico{width:100%;aspect-ratio:1;border-radius:23%;cursor:pointer;padding:15%;display:flex;transition:transform .9s var(--spring),box-shadow .6s var(--ease)}
.ico svg{width:100%;height:100%}
.ico:hover{transform:scale(1.08) translateY(-4px)}.ico:active{transform:scale(.94);transition-duration:.25s}
.dock{position:fixed;left:50%;bottom:22px;display:flex;align-items:center;gap:12px;z-index:20;transform:translateX(-50%);animation:dockin 1.3s var(--ease) both}
@keyframes dockin{from{transform:translate(-50%,160%)}}
.dock>div{display:flex}
.proj{display:flex;justify-content:space-between;align-items:center;padding:16px 16px 16px 26px;margin:12px 6px;border-radius:999px;max-width:860px;margin-inline:auto}
.empty{display:grid;place-items:center;gap:10px;padding:70px 0;text-align:center}
#prj{padding-bottom:130px}

/* ───── редактор ───── */
#edit{max-width:none;display:grid;grid-template-columns:350px 1fr;gap:18px;height:100vh;padding:18px}
.side{padding:18px;overflow:auto;border-radius:38px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent}
.side .row{display:flex;gap:8px;align-items:center;margin-bottom:14px}.side .row .btn{padding:9px 16px}
.nav{display:grid;gap:4px;margin-top:6px}
.nav button{display:flex;gap:12px;align-items:center;padding:11px 14px;border:0;border-radius:18px;background:none;opacity:.65;cursor:pointer;text-align:left;transition:background .7s var(--ease),opacity .5s}
.nav button.on{opacity:1;background:rgba(255,255,255,.12);box-shadow:inset 3px 0 0 var(--red)}
#ptabs{grid-template-columns:repeat(3,1fr);gap:4px}
#ptabs button{flex-direction:column;gap:5px;padding:10px 4px;font-size:12px;text-align:center;justify-content:center}
.pane{display:none;margin-top:16px}.pane.on{display:block;animation:pin 1s var(--ease)}
.pane h4{margin:20px 0 6px;font-size:12px;font-weight:600;color:var(--dim);letter-spacing:.04em;text-transform:uppercase}
.pane h4:first-child{margin-top:4px}
.pane label{display:flex;justify-content:space-between;font-size:13px;margin-top:12px}
.pane label b{font-weight:600;font-variant-numeric:tabular-nums;opacity:.85}
.pane input[type=text]{padding:9px 16px;margin:6px 0}
.pane .hint{font-size:12.5px;line-height:1.4}
.chk{display:flex;align-items:center;gap:10px;margin-top:14px;cursor:pointer;font-size:13px;justify-content:flex-start!important}
.chk input{appearance:none;-webkit-appearance:none;width:42px;height:26px;border-radius:99px;background:rgba(255,255,255,.2);position:relative;cursor:pointer;transition:background .35s;flex:none;margin:0}
.chk input::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);transition:transform .45s var(--spring)}
.chk input:checked{background:var(--red2)}.chk input:checked::after{transform:translateX(16px)}
input[type=range]{--p:50%;width:100%;appearance:none;-webkit-appearance:none;height:6px;border-radius:9px;background:linear-gradient(90deg,rgba(255,255,255,.85) var(--p),rgba(255,255,255,.2) var(--p));outline:0;margin:10px 0;cursor:pointer}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35);transition:transform .3s var(--spring)}
input[type=range]::-moz-range-thumb{width:22px;height:22px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}
input[type=range]:active::-webkit-slider-thumb{transform:scale(1.25)}
input[type=color]{width:100%;height:44px;border:0;border-radius:16px;background:none;padding:0}
input[type=file]{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;pointer-events:none;clip:rect(0 0 0 0)}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 4px}
.chips button{padding:7px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);cursor:pointer;font-size:13px;transition:transform .4s var(--spring),background .3s}
.chips button:hover{transform:scale(1.05);background:rgba(255,255,255,.18)}
.mid{min-width:0;min-height:0;display:grid;grid-template-rows:1fr auto;gap:14px}
.stg{min-width:0;min-height:0;container-type:size;display:grid;place-items:center}
.stage{--r:1;position:relative;overflow:hidden;border-radius:34px;width:min(100cqw,calc(100cqh*var(--r)));aspect-ratio:var(--r);container-type:size;transition:width .7s var(--ease),aspect-ratio .7s var(--ease);box-shadow:0 30px 90px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.2)}
#sc{position:absolute;inset:0;width:100%;height:100%}
.fx{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:5;background:radial-gradient(70% 60% at 50% 45%,#fff,rgba(255,255,255,.82) 55%,rgba(255,236,240,.55))}
.pw{--u:calc(min(100cqw,104cqh)*var(--ps,.66)/100);position:absolute;inset:0;margin:auto;width:calc(min(100cqw,104cqh)*var(--ps,.66));height:fit-content;perspective:1400px;touch-action:none}

/* таймлайн под сценой */
.tl{display:flex;align-items:center;gap:14px;padding:10px 14px;border-radius:999px;max-width:min(100%,900px);width:100%;margin:0 auto}
.tl .t{font-size:13px;font-variant-numeric:tabular-nums;min-width:2.6em;text-align:center;opacity:.8}
.tlt{position:relative;flex:1;height:34px;cursor:pointer;touch-action:none}
.tlt::before{content:"";position:absolute;left:0;right:0;top:50%;height:6px;margin-top:-3px;border-radius:9px;background:rgba(255,255,255,.2)}
.tlf{position:absolute;left:0;top:50%;height:6px;margin-top:-3px;border-radius:9px;background:#fff;width:0}
.tlk{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.45);transition:transform .35s var(--spring)}
.tlt.d .tlk{transform:scale(1.3)}
.mk{position:absolute;top:2px;bottom:2px;width:14px;margin-left:-7px;display:grid;justify-items:center;cursor:pointer;color:#ffd0d6}
.mk::before{content:"";width:2px;flex:1;background:currentColor;border-radius:2px;opacity:.9;box-shadow:0 0 8px var(--accl)}
.mk svg{position:absolute;top:-3px;width:13px;height:13px;filter:drop-shadow(0 0 5px var(--accl));fill:#ff8a99;stroke:var(--accl);stroke-width:1.6}
.mk:hover{color:#fff}

/* списки: моменты */
.mom{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:7px 8px 7px 12px;margin-top:6px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-variant-numeric:tabular-nums;font-size:13px}
.mom b{flex:1;font-weight:600}.mom button{width:28px;height:28px;border-radius:50%;border:0;background:rgba(255,255,255,.12);cursor:pointer;display:grid;place-items:center;padding:0;transition:transform .35s var(--spring),background .2s}
.mom button:hover{transform:scale(1.12);background:rgba(255,255,255,.26)}.mom button svg{width:13px;height:13px}
.mom .msl{flex-basis:100%;padding:2px 4px 0 0}.mom .msl label{display:flex;justify-content:space-between;font-size:12px;opacity:.85;margin-top:4px}.mom .msl input[type=range]{margin:6px 0 4px}
.mom.live{background:rgba(var(--accrgb),.45);border-color:var(--accl)}
.empty2{padding:14px;text-align:center;border-radius:16px;border:1px dashed rgba(255,255,255,.25);margin-top:8px;font-size:13px}
.kbd{display:inline-block;padding:1px 7px;border-radius:7px;background:rgba(255,255,255,.16);font-size:12px;border:1px solid rgba(255,255,255,.22)}

/* ───── плеер: всегда квадрат ───── */
.pl{--v:1;font-family:var(--pf,inherit);position:relative;aspect-ratio:1;container-type:inline-size;border-radius:12%;overflow:hidden;color:#fff;font-size:calc(var(--u)*3.5);display:grid;grid-template-rows:auto 1fr auto auto auto auto;gap:calc(var(--u)*1.6);padding:calc(var(--u)*4.4) calc(var(--u)*5) calc(var(--u)*4);text-shadow:0 1px 8px rgba(0,0,0,.25);
background:transparent;border:0;box-shadow:0 40px 90px rgba(0,0,0,.45),0 0 calc(var(--k,0)*70px) rgba(163,15,34,calc(var(--k,0)*.6));animation:fl 9s ease-in-out infinite;
scale:calc(.84 + .16*var(--v));opacity:clamp(0,calc(var(--v)*2.2),1)}
.pl::before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(60% 45% at 30% 90%,var(--tint,rgba(163,15,34,.4)),transparent 70%);opacity:calc(.35 + var(--k,0)*.6);pointer-events:none}
.pl>*:not(.lgl){position:relative;z-index:1;translate:var(--ix,0) var(--iy,0);
--q:clamp(0,calc((var(--v) - var(--o,0))*2.6),1);opacity:var(--q);transform:translateY(calc((1 - var(--q))*2.2cqw))}
.pl>.top{--o:.1}.pl>.hd{--o:.04}.pl>.wvw{--o:.24}.pl>.tm{--o:.3}.pl>.ct{--o:.38}.pl>.vl{--o:.46}
@keyframes fl{0%,100%{transform:translateY(-.6%)}50%{transform:translateY(.6%)}}
.pl svg{width:1em;height:1em;stroke-width:1.5}
[contenteditable]{outline:0;min-width:2em}[contenteditable]:empty::before{content:"Введите текст";opacity:.4}
.hd{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
.al{text-align:center;line-height:1.25}.al small{display:block;font-size:.72em;opacity:.65}.al span{font-weight:500;font-size:.95em;display:inline-block}
.cb,.ab b{display:grid;place-items:center;width:1.9em;height:1.9em;border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);font-size:1em}
.top{display:grid;gap:1.6cqw 3cqw;align-items:center;min-height:0}
.cov{aspect-ratio:1;border-radius:18%;background:rgba(255,255,255,.1) center/cover;display:grid;place-items:center;cursor:pointer;border:1px solid rgba(255,255,255,.3);box-shadow:0 12px 30px rgba(0,0,0,.35);opacity:.95}
.cov svg{width:2em;height:2em;opacity:.7}
.inf{min-width:0}.t{font-size:2em;font-weight:600;line-height:1.1;letter-spacing:-.015em}
.a{font-size:1.15em;font-weight:500;opacity:.8;display:flex;align-items:center;gap:.4em}
.a u{display:grid;place-items:center;width:1.1em;height:1.1em;border-radius:50%;background:#a30f22}.a u svg{width:.7em;height:.7em;stroke-width:3}
.ch{display:flex;gap:.6em;margin-top:.7em;flex-wrap:wrap;font-size:.82em}
.ch i{font-style:normal;display:inline-flex;gap:.4em;align-items:center;padding:.3em .9em;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24);min-width:3em}
.ch i:empty::before{content:"Текст"}
.ab{display:flex;gap:1.4cqw;justify-content:flex-end;font-size:1.15em}
.wv{display:none;align-items:center;justify-content:space-between;height:9cqw}.wv i{flex:0 0 .4cqw;height:100%;transform:scaleY(.08);border-radius:1px;background:rgba(255,255,255,.65);transition:transform .08s}
.t1 .top{grid-template-columns:1fr 27cqw 1fr;grid-template-areas:"wl cov wr" "inf inf ab"}.t1 .wv{display:flex}.t1 .wv.l{grid-area:wl;flex-direction:row-reverse}.t1 .wv.r{grid-area:wr}
.t1 .cov{grid-area:cov}.t1 .inf{grid-area:inf}.t1 .ab{grid-area:ab;align-self:end}
.t0 .top{grid-template-columns:38cqw 1fr;grid-template-areas:"cov inf" "cov ab"}.t2 .top{grid-template-columns:1fr 38cqw;grid-template-areas:"inf cov" "ab cov"}
.t0 .cov,.t2 .cov{grid-area:cov}.t0 .inf,.t2 .inf{grid-area:inf;align-self:end}.t0 .ab,.t2 .ab{grid-area:ab;align-self:start;justify-content:flex-start}
.t3 .top{grid-template-columns:20cqw 1fr;grid-template-areas:"cov inf" "ab ab"}.t3 .cov{grid-area:cov}.t3 .inf{grid-area:inf}.t3 .ab{grid-area:ab;justify-content:flex-start}
.t0 .cov,.t1 .cov,.t2 .cov,.t3 .cov{width:100%}
/* динамичная дорожка громкости + ползунок перемотки */
.wvw{position:relative;height:7.2cqw;cursor:pointer;touch-action:none;outline:0;margin:0 -.6cqw}
.wvw canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.knob{position:absolute;top:50%;left:0;width:3.6cqw;height:3.6cqw;margin:-1.8cqw 0 0 -1.8cqw;border-radius:50%;background:#fff;box-shadow:0 .4cqw 1.4cqw rgba(0,0,0,.45);transition:transform .35s var(--spring),box-shadow .35s;pointer-events:none}
.wvw.d .knob,.wvw:focus-visible .knob{transform:scale(1.35);box-shadow:0 .7cqw 2cqw rgba(0,0,0,.55),0 0 0 1cqw rgba(255,255,255,.22)}
.tm{display:flex;justify-content:space-between;font-size:.78em;opacity:.7;margin-top:-.6cqw;font-variant-numeric:tabular-nums}
.ct{display:flex;justify-content:space-between;align-items:center;font-size:1.55em}.ct b{display:grid;place-items:center;opacity:.9;cursor:pointer;transition:transform .4s var(--spring),opacity .3s}.ct b:hover{transform:scale(1.12)}.ct b:active{transform:scale(.9)}
.ct b.on{opacity:1;color:#ffd0d6;filter:drop-shadow(0 0 6px rgba(255,90,110,.8))}
.ct .pp{width:2em;height:2em;border-radius:50%;background:#fff;color:#14151c;box-shadow:0 8px 24px rgba(0,0,0,.3);opacity:1;font-size:1em;text-shadow:none}.ct .pp svg{width:.8em;height:.8em}
.ct b:not(.pp) svg{width:.75em;height:.75em}
.vl{display:flex;align-items:center;gap:2.2cqw;font-size:1.25em;opacity:.85}.vl input{height:.16em;margin:0;min-width:0;flex:1}.vl input::-webkit-slider-thumb{width:.9em;height:.9em}

.ov{position:fixed;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.3);backdrop-filter:blur(34px) saturate(1.5);-webkit-backdrop-filter:blur(34px) saturate(1.5);z-index:90;animation:fade .5s var(--ease)}
@keyframes fade{from{opacity:0}}.ov .glass{padding:36px;width:min(400px,90%);text-align:center;animation:pin .7s var(--ease)}
.toast{position:fixed;left:50%;top:22px;transform:translateX(-50%);z-index:250;padding:11px 20px;border-radius:999px;font-size:14px;font-weight:500;animation:tin .6s var(--spring) both;pointer-events:none;background:rgba(20,21,28,.7);border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 16px 40px rgba(0,0,0,.4);color:#fff}
@keyframes tin{from{opacity:0;transform:translate(-50%,-24px) scale(.9)}}
.toast.out{opacity:0;transform:translate(-50%,-14px);transition:.5s var(--ease)}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01s!important;transition-duration:.01s!important}}

@font-face{font-family:Oswald;src:url(fonts/Oswald.ttf);font-weight:200 700;font-display:swap}
@font-face{font-family:"Arial Narrow";src:url(fonts/ArialNarrow.ttf);font-weight:400;font-display:swap}
@font-face{font-family:"Arial Narrow";src:url(fonts/ArialNarrowBold.ttf);font-weight:700;font-display:swap}
@font-face{font-family:DSKork;src:url(fonts/DSKork.ttf);font-display:swap}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.gal button{aspect-ratio:1;border-radius:16px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.06) center/cover;color:inherit;cursor:pointer;transition:transform .6s var(--spring)}
.gal button:hover{transform:scale(1.06)}.gal .on{outline:2px solid #fff;outline-offset:2px}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:69;background:radial-gradient(120% 95% at 50% 40%,transparent 52%,rgba(0,0,0,.6))}
[data-t=l] body::before{background:radial-gradient(120% 95% at 50% 40%,transparent 55%,rgba(110,110,130,.28))}
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:70;opacity:.06;background:var(--noise)}
h1,.big{background-image:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.95) 50%,transparent 58%),linear-gradient(180deg,#fff 0%,#c9ccd6 40%,#6d7280 54%,#eceef4 72%,#8b90a0 100%);background-size:250% 100%,100% 100%;background-repeat:no-repeat;background-position:130% 0,0 0;animation:shim 7s ease-in-out infinite;-webkit-background-clip:text;background-clip:text;color:transparent}
@keyframes shim{0%,30%{background-position:130% 0,0 0}70%,100%{background-position:-60% 0,0 0}}
[data-t=l] h1,[data-t=l] .big{background-image:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.9) 50%,transparent 58%),linear-gradient(180deg,#2a2c36,#0e0f14 55%,#4a4e5c)}

.uiset{position:fixed;right:22px;top:76px;z-index:120;width:min(340px,calc(100vw - 44px));padding:20px;border-radius:34px;animation:pin .7s var(--ease);max-height:calc(100vh - 110px);overflow:auto}
.uiset h3{margin:0 0 2px;font-size:18px}.uiset .x{position:absolute;right:14px;top:14px}
.uiset label{display:flex;justify-content:space-between;font-size:13px;margin-top:12px}.uiset label b{font-weight:600;font-variant-numeric:tabular-nums}
.glass.pl-host{overflow:visible}
:root{--lg-fill:#ff5a70}

/* ───── v3: мобильная версия, заявка, профиль, режим записи ───── */
html{-webkit-text-size-adjust:100%}
.view{min-height:100vh;min-height:100dvh;padding:calc(22px + env(safe-area-inset-top)) 22px calc(22px + env(safe-area-inset-bottom))}
#edit{height:100vh;height:100dvh}
.dock{bottom:calc(16px + env(safe-area-inset-bottom))}
.pane label.btn{margin-top:0;font-size:15px;justify-content:center}
.hint-mob{display:none}@media(pointer:coarse){.hint-mob{display:block}}
.gal button:not([style]){font-size:12px}
.sb .btn{position:relative}
.badge{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#d4162f;color:#fff;font:600 11px/18px system-ui,sans-serif;font-style:normal;text-align:center}

/* заявка: шаги */
.steps{list-style:none;margin:16px 0 6px;padding:0;display:grid;gap:11px;text-align:left}
.steps li{display:flex;align-items:center;gap:12px;font-size:14px;opacity:.5;transition:opacity .5s}
.steps li::before{content:"";width:22px;height:22px;flex:none;border-radius:50%;border:1.5px solid currentColor}
.steps li.cur,.steps li.ok,.steps li.bad{opacity:1}
.steps li.cur::before{border-color:rgba(255,255,255,.2);border-top-color:var(--red2);animation:spin .9s linear infinite}
.steps li.ok::before{border-color:#b3122a;background:#b3122a center/12px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")}
.steps li.bad::before{border-color:#7a1020;background:#7a1020 center/12px no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E")}
@keyframes spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.steps li.cur::before{animation:none!important;border-color:var(--red2)}}

/* профиль и сообщения */
.thr{display:grid;gap:8px;max-height:min(38dvh,300px);overflow:auto;margin:8px 0 10px}
.thr .m{max-width:88%;padding:9px 13px;border-radius:18px;font-size:14px;line-height:1.35;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);white-space:pre-wrap;word-break:break-word}
.thr .m.me{justify-self:end;background:rgba(179,18,42,.55);border-color:rgba(var(--accrgb),.6)}
.thr small{display:block;opacity:.55;font-size:11px;margin-top:3px}
[data-t=l] .thr .m{background:rgba(255,255,255,.6)}[data-t=l] .thr .m.me{color:#fff}
.fb{display:flex;gap:8px;align-items:flex-end}
.fb textarea{flex:1;min-width:0;resize:none;min-height:44px;padding:11px 16px;border-radius:20px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:16px;outline:0}

/* режим записи: только сцена на весь экран */
#edit.rec{display:block;padding:0;height:100dvh;overflow:hidden}
.rec .side,.rec .tl{display:none}
.rec .mid{position:fixed;inset:0;z-index:80;margin:0;padding:0;background:#000;backdrop-filter:none;-webkit-backdrop-filter:none;border-radius:0;grid-template-rows:1fr}
.rec .stg{height:100%}.rec .stage{border-radius:0;border:0;box-shadow:none}
.recx{position:fixed;top:calc(12px + env(safe-area-inset-top));right:12px;z-index:90;opacity:.55}

/* планшет и телефон: сцена сверху и закреплена, настройки прокручиваются под ней */
@media(max-width:860px){
  #edit{display:flex;flex-direction:column;height:auto;min-height:100dvh;gap:10px;padding:calc(8px + env(safe-area-inset-top)) 10px calc(14px + env(safe-area-inset-bottom))}
  #edit.rec{display:block;height:100dvh;padding:0}
  .mid{order:-1;position:sticky;top:0;z-index:30;display:grid;grid-template-rows:auto auto;gap:8px;margin:calc(-8px - env(safe-area-inset-top)) -10px 0;padding:calc(8px + env(safe-area-inset-top)) 10px 10px;background:rgba(7,7,10,.64);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-radius:0 0 26px 26px}
  [data-t=l] .mid{background:rgba(238,238,244,.72)}
  .rec .mid{margin:0;padding:0;background:#000;border-radius:0;grid-template-rows:1fr}
  .stg{height:42vh;height:42dvh}
  .stage{border-radius:22px}
  .side{overflow:hidden;padding:14px;border-radius:28px}
  .tl{padding:7px 10px;gap:8px}.tl .btn{padding:7px 12px;font-size:13px}
  input[type=text],.fld input{font-size:16px}
  .side input[type=range],.uiset input[type=range]{height:28px;padding:11px 0;background-clip:content-box;-webkit-background-clip:content-box}
}
@media(max-width:860px) and (orientation:landscape) and (max-height:520px){
  .mid{position:static;margin:0;padding:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none}
  .stg{height:80dvh}.rec .stg{height:100%}
}
@media(max-width:560px){
  .view{padding-left:14px;padding-right:14px}
  .sb{gap:8px;padding-bottom:16px}
  .sb .tx,.sb .bat,.sb [data-i=wifi]{display:none}
  .sb .btn{width:40px;height:40px;padding:0;justify-content:center}
  .wid{flex-direction:column;align-items:flex-start;gap:10px;padding:20px 22px;border-radius:32px;margin-bottom:30px}
  .wid>div:last-child{text-align:left!important}
  .ap-card{padding:26px 20px 22px;border-radius:34px}
  .brand.lg{font-size:40px}
  .icons{gap:28px 18px;padding-bottom:120px}
  .proj{border-radius:26px;padding:12px 12px 12px 18px;margin-inline:0}
  .proj>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-right:8px}
  .uiset{left:12px;right:12px;width:auto;top:calc(62px + env(safe-area-inset-top));max-height:calc(100dvh - 90px)}
}

/* закрытие панелей и удаление аккаунта */
.uiset .x{position:sticky;top:6px;float:right;margin:-8px -8px 0 8px;z-index:5}
.row2{display:flex;gap:8px;flex-wrap:wrap}
.danger{margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.16)}
.danger-b{background:#7a1020;border-color:transparent;color:#fff}

/* ───── окно рендера в MP4 ───── */
.ov .rend{width:min(440px,92%)}
.rend .rl{display:block;text-align:left;margin:16px 0 6px;font-size:13px;opacity:.75}
.rend .chips{justify-content:flex-start}
.rend .chips button.on{background:rgba(255,255,255,.9);color:#14151c}
.rend .rrow{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:22px}
.rend #rprev{display:block;margin:14px auto 0;border-radius:16px;max-width:100%;border:1px solid rgba(255,255,255,.25);background:#000}
.rend .rbar{height:8px;border-radius:9px;background:rgba(255,255,255,.2);overflow:hidden;margin-top:16px}
.rend .rbar i{display:block;height:100%;width:0;background:#fff;border-radius:9px;transition:width .15s linear}

/* блики моментов */
.pl>.shn,.cov>.shn{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;opacity:0;translate:none;display:block}
.pl>.shn{position:absolute;z-index:3}
.cov{position:relative}
.shn>i{position:absolute;top:-50%;height:200%;width:38%;rotate:20deg;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35) 42%,#fff 50%,rgba(255,255,255,.35) 58%,transparent)}
/* обводка текста */
.pl.ol .al,.pl.ol .inf,.pl.ol .tm{-webkit-text-stroke:var(--olw) var(--olc);paint-order:stroke fill;text-shadow:0 0 var(--olg) var(--olsc)}
.pane .chips button.on{background:rgba(255,255,255,.3)}
.pane input[type=color]{width:46px;height:28px;border:0;padding:0;background:none;cursor:pointer}

/* рисунок в иконке шаблона: по центру и в Safari */
.ico{position:relative;padding:0}
.ico>svg.pv{position:absolute;left:15%;top:15%;width:70%;height:70%}
/* меню «три точки» открывается над кнопками, а не поверх них */
#dmenu .lg-menu-card[role=menu]{translate:0 -68px}
/* проекты */
.proj{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.proj>span{flex:1;min-width:140px;overflow-wrap:anywhere}.proj small{display:block;font-size:12px}
#nm .fld{margin:12px 0 0}

/* ───── появление главной ───── */
.hand{margin:0 0 2px;line-height:0}
.hand svg{width:172px;height:64px;margin-left:auto;display:inline-block;overflow:visible}
.hand path{fill:none;stroke:url(#hg);stroke-width:5.5;stroke-linecap:round;stroke-linejoin:round}
.intro .ap{animation:none}
.intro .sb>*{animation:itop .55s var(--ease) backwards}
.intro .sb>:nth-child(1){animation-delay:.02s}.intro .sb>:nth-child(3){animation-delay:.08s}.intro .sb>:nth-child(4){animation-delay:.12s}.intro .sb>:nth-child(5){animation-delay:.16s}
.intro .sb>:nth-child(6){animation-delay:.2s}.intro .sb>:nth-child(7){animation-delay:.24s}.intro .sb>:nth-child(8){animation-delay:.28s}
.intro .bat{animation:itop .55s var(--ease) .16s backwards}
.intro .wid{animation:iwid .7s var(--spring) .22s backwards}
.intro .wid>div:first-child>*{animation:itxt .6s var(--ease) .38s backwards}.intro .wid>div:first-child>.dim{animation-delay:.46s}
.intro .hand path{stroke-dasharray:1;animation:write 1.35s cubic-bezier(.45,.05,.4,1) .5s backwards}
.intro .wid>div:last-child>.dim{animation:itxt .6s var(--ease) 1.5s backwards}
.intro .ico{animation:iico .5s var(--ease) .5s backwards}
.intro .ap>span{animation:itxt .5s var(--ease) .6s backwards}
.dock.late{animation:dockin .8s var(--ease) .8s backwards}
@keyframes itop{from{opacity:0;transform:translateY(-14px)}}
@keyframes iwid{from{opacity:0;transform:translateY(22px) scale(.94)}}
@keyframes itxt{from{opacity:0;transform:translateY(8px)}}
@keyframes iico{from{opacity:0;transform:translateX(-26px) scale(.7)}}
@keyframes write{0%{stroke-dashoffset:1;opacity:0}3%{opacity:1}100%{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.intro *,.dock.late{animation-delay:0s!important}}
.proj>span,.proj small{white-space:normal;overflow:visible}

/* ───── лёгкое и сворачиваемое превью (телефоны и планшеты) ───── */
.pvbar{display:none}
.lite .pvbar{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;line-height:1.3;padding:0 4px}
.lite .pvbar span{opacity:.75}.lite .pvbar button{flex:none}
.lite .mid{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(10,10,14,.96)}
[data-t=l].lite .mid{background:rgba(238,238,244,.97)}
.pl.lite{background:rgba(255,255,255,.1);outline:1px solid rgba(255,255,255,.35);outline-offset:-1px}
.lite .mid.min{grid-template-rows:auto auto;position:sticky;top:0}
.lite .mid.min .stg{position:fixed;left:-10000px;top:0;width:calc(100vw - 20px)}
.lite .rec .pvbar{display:none}
.lite .rec .mid{position:fixed;background:#000;grid-template-rows:1fr}
.lite .rec .mid.min .stg{position:static;width:auto}
@media(min-width:861px){.lite .mid{grid-template-rows:1fr auto auto}.lite .mid.min{position:static;align-content:start}}

/* цвета сайта */
.pals{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.pals button{display:flex;align-items:center;gap:7px;padding:6px 12px 6px 6px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);cursor:pointer;font-size:13px}
.pals button.on{background:rgba(255,255,255,.26);border-color:#fff}
.pals i{width:20px;height:20px;border-radius:50%}
.palc{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:18px}
.palc label{display:flex;align-items:center;gap:8px;font-size:12px;line-height:1.2}
.palc input{width:34px;height:30px;flex:none;border:0;padding:0;background:none;cursor:pointer}
/* окно оформления: плотный фон, чтобы настройки читались поверх страницы */
#uiset{background:rgba(16,16,22,.93)!important;backdrop-filter:blur(22px)!important;-webkit-backdrop-filter:blur(22px)!important}
[data-t=l] #uiset{background:rgba(242,242,248,.95)!important}
#uiset>.lgl{display:none}
#uiset .palc{color:inherit}
#tabbar .lg-tab-copy,#tabbar .lg-tab-copy *{color:var(--accl)!important}
.palc label{justify-content:flex-start!important;margin:0}

/* плашки: всегда в одну строку */
.pl .ch{flex-wrap:nowrap;min-width:0}.pl .ch i{flex:none;white-space:nowrap}
.chiprow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.chiprow input{flex:1;min-width:0;padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:16px}
.chiprow .chips{flex-basis:100%}

/* шаблоны 5–10: места блоков задаёт tpl.js */
.pl{overflow:clip}.pl .t,.pl .al span{white-space:nowrap;overflow:clip;display:block;max-width:100%}
.pl .a>span{white-space:nowrap;overflow:clip;min-width:0}
.pl.u{display:block;padding:0}.pl.u>.top{display:block;pointer-events:none}.u .top>*{pointer-events:auto}
.u .inf{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch}
.u .wv.r{display:flex}.u .wv.r i{flex-basis:.7cqw}
.u .ab{display:flex;align-items:center;justify-content:space-between;font-size:1.1em}.u7 .ab{justify-content:center;gap:6cqw}.u7 .ab b{width:2.8em;height:2.8em}
.u8 .ab,.u9 .ab,.u10 .ab{justify-content:flex-end;gap:2cqw}
.u .vl span{font-size:.55em;white-space:nowrap}.u .vl b{display:flex;gap:.35em;align-items:center}
.u5 .vl{flex-wrap:wrap;align-content:space-between}.u5 .vl input{flex:1 1 70%}.u5 .vl b:first-of-type{margin-right:auto}
.u6 .vl{justify-content:space-between}.u6 .vl input,.u6 .vl>svg,.u8 .vl input,.u8 .vl>svg{display:none}.u8 .vl b:first-child{margin-right:auto}
.u6 .ch{order:-1;margin:0 0 1cqw}.u9 .ch{justify-content:space-between}
.u10 .ch{position:absolute;left:44cqw;top:17cqw;translate:-50%;margin:0;font-size:.65em}

/* размеры текста заданы жёстко, чтобы блок названия не залезал на соседей */
.u .t{font-size:6cqw;line-height:7cqw;flex:none}.u .a{font-size:3.6cqw;line-height:4.6cqw;flex:none}
.u .ch{font-size:2.7cqw;margin:1cqw 0 0;flex:none}.u .ch i{padding:0 2.4cqw;height:5cqw;line-height:1}
.u6 .ch{margin:0 0 1cqw}.u10 .ch{position:absolute;left:44cqw;top:21cqw;translate:-50%;margin:0;font-size:2.2cqw}.u10 .ch i{height:4cqw}

/* панели: стекло не уезжает при прокрутке */
.side>.lgl,.uiset>.lgl{display:none}
.side,#uiset,#inbox{background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.04))!important;backdrop-filter:blur(24px) saturate(1.6)!important;-webkit-backdrop-filter:blur(24px) saturate(1.6)!important;border:1px solid rgba(255,255,255,.25)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 24px 70px rgba(0,0,0,.4)}
[data-t=l] .side,[data-t=l] #uiset,[data-t=l] #inbox{background:rgba(255,255,255,.55)!important}
.side,.uiset{scrollbar-width:none;overscroll-behavior:contain;contain:paint}.side::-webkit-scrollbar,.uiset::-webkit-scrollbar{display:none}
#home{padding-bottom:150px}
.a u{background:var(--chk,#a30f22)!important}
.insi{width:100%;margin-top:8px;padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:inherit;font-size:16px}
.pl.shake{aspect-ratio:456/440;border-radius:9%;display:block;padding:0;--x:.2193cqw}
.pl.shake>.hd,.pl.shake>.top{position:absolute;inset:0;display:block;pointer-events:none}
.shake .hd>*,.shake .top>*{position:absolute;pointer-events:auto;box-sizing:border-box;margin:0}
.shake .cb{top:calc(15*var(--x));width:calc(38*var(--x));height:calc(38*var(--x))}.shake .cb:first-child{left:calc(15*var(--x))}.shake .cb:last-child{right:calc(15*var(--x))}
.shake .al{left:calc(112*var(--x));top:calc(16*var(--x));width:calc(224*var(--x));height:calc(40*var(--x));border-radius:99px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24);font-size:calc(13*var(--x));text-transform:uppercase;padding-top:calc(4*var(--x))}
.shake .al span{font-weight:800}
.shake .wv.l{display:none}
.shake .cov,.shake .covw{left:calc(20*var(--x));top:calc(66*var(--x));width:calc(199*var(--x));height:calc(199*var(--x));border-radius:calc(22*var(--x))}
.shake .covw{height:auto;top:calc(232*var(--x));pointer-events:none;text-align:center;font-size:calc(36*var(--x));font-weight:900;color:inherit;text-shadow:none;white-space:nowrap;overflow:hidden}
.shake .inf{left:calc(234*var(--x));top:calc(70*var(--x));width:calc(212*var(--x))}
.shake .t{font-size:calc(46*var(--x));font-weight:900;white-space:nowrap;color:inherit}
.shake .a{font-size:calc(20*var(--x));font-weight:800;opacity:1}.shake .a u{display:none}
.shake .inf:after{content:none;font-size:calc(14*var(--x));opacity:.7}
.shake .ch{position:absolute;margin:0;left:calc(-44*var(--x));top:calc(251*var(--x));font-size:calc(8*var(--x))}
.shake .ch i{background:none;border:0;padding:0;font-weight:800;min-width:0}
.shake .ab{left:calc(233*var(--x));top:calc(170*var(--x));display:flex;gap:calc(7*var(--x));font-size:calc(19*var(--x))}
.shake .ab b{width:calc(33*var(--x));height:calc(33*var(--x))}.shake .ab .hrt{color:inherit}.shake .ab .hrt path{fill:currentColor}
.shake .ab .pill{width:calc(120*var(--x));border-radius:99px;font-size:calc(12*var(--x))}
.shake .wv.r{display:flex;left:calc(234*var(--x));top:calc(210*var(--x));width:calc(196*var(--x));height:calc(58*var(--x));padding:0 calc(8*var(--x));border-radius:calc(14*var(--x));border:1px solid rgba(255,255,255,.24);background:rgba(255,255,255,.08)}
.shake .wv.r i{flex:0 0 calc(3.5*var(--x));background:#fff}
.pl.shake>.wvw,.pl.shake>.tm,.pl.shake>.ct,.pl.shake>.vl{position:absolute;margin:0;box-sizing:border-box}
.pl.shake>.wvw{left:calc(22*var(--x));top:calc(280*var(--x));width:calc(410*var(--x));height:calc(40*var(--x));border-radius:calc(14*var(--x)) calc(14*var(--x)) 0 0}
.pl.shake>.tm{left:calc(36*var(--x));right:calc(36*var(--x));top:calc(322*var(--x));font-size:calc(11*var(--x));font-weight:800;opacity:1}
.pl.shake>.ct{left:calc(46*var(--x));right:calc(46*var(--x));top:calc(341*var(--x));font-size:calc(34*var(--x))}
.shake .ct b:not(.pp){width:calc(44*var(--x));height:calc(44*var(--x));border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24);font-size:calc(28*var(--x))}
.shake .ct .pp{width:calc(64*var(--x));height:calc(64*var(--x))}
.pl.shake>.vl{left:calc(30*var(--x));right:calc(30*var(--x));top:calc(408*var(--x));height:calc(24*var(--x));font-size:calc(17*var(--x));color:inherit}
.shake .vl input,.shake .vl>svg{display:none}.shake .vl b:first-child{margin-right:auto;display:flex;gap:.4em;align-items:center;font-size:calc(11*var(--x))}
.u5 .vl>b+svg{display:none}

/* в режиме записи экрана подсказки и пустые плашки не видны */
.rec [contenteditable]:empty::before{content:""}
.rec .pl .pill:empty{visibility:hidden}
