import{a as e,i as t,r as n}from"./palette-BDr5KAFM.js";import{A as r,P as i,h as a,i as o}from"./kit-BJacYi9G.js";var s={title:{logoRevealMs:1100,menuDelayMs:650,menuStaggerMs:70,glitchEveryS:6.5,glitchMs:260,shadeLeft:.78,shadeEnds:.62,leaveMs:420},menu:{enterMs:180,shade:`rgba(12, 8, 5, 0.66)`},hud:{ghostHoldMs:420,ghostDrainMs:520,frameSweepS:7},results:{countDelayMs:380,countStaggerMs:120,countMs:650,rankDelayMs:160,rankMs:420}},c={parTimeS:360,overParPerS:1/6,overParCap:30,detectedPenalty:25,alarmPenalty:10,alarmCap:30,damagePerHp:.1,damageCap:15,thresholds:[{rank:`S`,min:90},{rank:`A`,min:75},{rank:`B`,min:55}],colors:{S:`#ffd76a`,A:`#4de0ff`,B:`#9fe6b4`,C:`#c9b79a`},captions:{S:`GHOST PROTOCOL`,A:`CLEAN EXECUTION`,B:`MISSION COMPLETE`,C:`SYSTEM SURVIVED`}},l={quest:{color:`#ffc24a`,icon:`M12 3v10.5M12 18.6v1.6`},choice:{color:`#ffe9b8`,icon:`M12 21v-8M12 13L5.500 6.500M12 13l6.500-6.500M5 11V6h5M19 11V6h-5`},shop:{color:`#8fd16a`,icon:`M12 4v16M7.500 20h9M4.500 7h15M4.500 7L2 14h5zM19.500 7L17 14h5z`},service:{color:`#74bde6`,icon:`M14.500 6.500a4.200 4.200 0 0 1 5.200-1.200l-3 3 1.600 1.600 3-3a4.200 4.200 0 0 1-5.600 5.200L8.200 19.600a2.400 2.400 0 0 1-3.500-3.500z`},lore:{color:`#c3a8f0`,icon:`M12 6.500C9.800 5 7 4.500 3 4.500v13.500c4 0 6.800.5 9 2 2.200-1.500 5-2 9-2V4.500c-4 0-6.800.5-9 2zM12 6.500V20`},talk:{color:`#d9c7a6`,icon:`M4 4.500h16v11h-8l-5 5v-5H4z`},leave:{color:`#a2a9ac`,icon:`M10.500 4H5v16h5.500M9.500 12H20M16 7.800l4.200 4.200-4.200 4.200`}},u={layout:{bottom:110,width:600},themes:{warm:{bg:`linear-gradient(180deg, rgba(34,24,15,0.95), rgba(22,15,9,0.95))`,border:`rgba(214,160,92,0.45)`,accent:`#e8b56a`,text:`#f0e8d6`,selected:`rgba(232,181,106,0.2)`,primaryBg:`rgba(232,181,106,0.08)`,danger:`#f2826f`},danger:{bg:`linear-gradient(180deg, rgba(44,16,13,0.96), rgba(28,10,8,0.96))`,border:`rgba(242,97,77,0.5)`,accent:`#f2614d`,text:`#f6e6e0`,selected:`rgba(242,97,77,0.22)`,primaryBg:`rgba(242,97,77,0.08)`,danger:`#ff8a76`},cool:{bg:`linear-gradient(180deg, rgba(12,20,26,0.95), rgba(7,12,16,0.95))`,border:`rgba(77,224,255,0.35)`,accent:`#4de0ff`,text:`#dff6ff`,selected:`rgba(77,224,255,0.16)`,primaryBg:`rgba(77,224,255,0.06)`,danger:`#ff8a76`}}},d=(t,n)=>e([t[0],t[1],t[2],n]),f={font:r.fontFamily,mono:`'JetBrains Mono', 'SF Mono', 'Menlo', 'Consolas', monospace`,accent:e(n.accent),accentSoft:d(n.accent,.14),accentFaint:d(n.accent,.06),accentGlow:d(n.accent,.55),text:e(n.text),textDim:d(n.text,.55),border:e(n.panelBorder),borderDim:d(n.panelBorder,.3),panel:d(n.panelBg,.88),panelSolid:e(n.panelBg),amber:e(t.amber),chamfer:14},p=i.colors,m={font:i.font,accent:p.goldText,text:p.text,textDim:p.dim,plate:`rgba(51, 38, 28, 0.86)`,skewDeg:Math.atan(i.slant)*180/Math.PI};function h(e,t=``,n=i.band.steel){let r=v(`div`);r.innerHTML=o(e,``,n);let a=r.querySelector(`.rb-band-right`);return t&&a.append(v(`span`,{},t)),r.firstElementChild}function g(e,t){e.addEventListener(`mousemove`,n=>{e.dataset.selected!==`true`&&(n.movementX!==0||n.movementY!==0)&&t()})}function _(e){let t=v(`div`);t.className=`rb-hint`;for(let n of e.split(`   `)){let e=n.indexOf(` `),r=v(`span`),i=v(`span`,{},n.slice(0,e));i.className=`rb-cap`,r.append(i,n.slice(e+1)),t.append(r)}return t}function v(e,t={},n){let r=document.createElement(e);return Object.assign(r.style,t),n!==void 0&&(r.textContent=n),r}function y(){if(a(),document.getElementById(`rb-menu-css`))return;let e=document.createElement(`style`);e.id=`rb-menu-css`;let t=s.title,n=s.menu,r=m,o=r.skewDeg.toFixed(2);e.textContent=`
@keyframes rb-in { from { transform: translateY(10px); opacity: 0.2 } to { transform: none; opacity: 1 } }
.rb-anim { animation: rb-in ${n.enterMs}ms cubic-bezier(.2,.8,.2,1) both; }
/* ---- Title: logo and buttons stand on one leaning line (the HUD block's slant); words are leaned back upright ---- */
.rb-lean { transform: skewX(-${o}deg); transform-origin: 0 100%; display: flex; flex-direction: column; align-items: flex-start; }
.rb-up { display: inline-block; transform: skewX(${o}deg); }
@keyframes rb-logo-reveal { 0% { clip-path: inset(0 100% 0 0) } 25% { clip-path: inset(0 66% 0 0) } 40% { clip-path: inset(34% 30% 28% 0) } 55% { clip-path: inset(0 18% 0 0) } 75% { clip-path: inset(0 0 46% 0) } 100% { clip-path: inset(0) } }
.rb-logo { position: relative; width: min(41vw, 68vh); animation: rb-logo-reveal ${t.logoRevealMs}ms steps(1, end) 120ms backwards; }
.rb-logo svg { display: block; width: 100%; overflow: visible; }
.rb-logo-text { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; }
.rb-logo-slice { position: absolute; left: 0; top: 0; }
@keyframes rb-item-in { from { opacity: 0; transform: translateX(-18px) } to { opacity: 1; transform: none } }
.rb-stagger > * { animation: rb-item-in 320ms cubic-bezier(.2,.8,.2,1) both; }
@keyframes rb-fade-up { from { opacity: 0 } to { opacity: 1 } }
.rb-fade-late { animation: rb-fade-up 600ms ease-out ${t.menuDelayMs+300}ms both; }
.rb-item { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 12px; width: 100%; padding: 7px 14px; cursor: pointer;
  font: 700 18px/22px ${r.font}; color: ${r.text}; font-variant-numeric: tabular-nums; }
/* The big buttons: title, pause, questions. The chosen one is cut stone. */
.rb-plates { display: flex; flex-direction: column; gap: 6px; }
.rb-plates .rb-item { position: relative; overflow: hidden; }
/* D248 one button is chosen, whatever chose it (mouse, keys, pad): it springs out towards you and light runs over it.
   'scale' and 'translate', because the entrance animation holds 'transform'. */
.rb-plates .rb-item { transform-origin: 0 50%; transition: scale 240ms cubic-bezier(.3,1.9,.5,1), translate 240ms cubic-bezier(.3,1.9,.5,1), background-color 120ms; }
.rb-plates .rb-item[data-selected="true"] { color: ${p.ink}; background: var(--rb-bold) 0 0 / auto 100% #eba936; scale: 1.09; translate: 12px 0; z-index: 1; }
.rb-plates .rb-item[data-selected="true"]::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(100deg, transparent 38%, #fff6d8a6 50%, transparent 62%) no-repeat; background-size: 300% 100%; animation: rb-shine 2600ms ease-out infinite; }
@keyframes rb-shine { 0% { background-position: 120% 0 } 30%, 100% { background-position: -20% 0 } }
.rb-plates .rb-item:active { scale: 1.03; transition-duration: 60ms; }
@media (prefers-reduced-motion: reduce) { .rb-plates .rb-item { transition: none; } .rb-plates .rb-item[data-selected="true"]::after { animation: none; content: none; } }
.rb-title-fit.rb-plates { margin-top: 30px; }
.rb-title-fit .rb-item { width: 350px; height: 54px; padding: 0 22px; font-size: 26px; line-height: 30px; background: ${r.plate}; }
.rb-title-fit .rb-go { width: 470px; height: 64px; font-size: 34px; line-height: 38px; font-weight: 800; }
.rb-title-fit .rb-go:has(.rb-go-save) { flex-direction: column; align-items: flex-start; justify-content: center; gap: 1px; height: 122px; }
.rb-go-save { font-size: 19px; font-weight: 600; line-height: 24px; white-space: nowrap; }
.rb-go-save b, .rb-go-save span { display: block; max-width: 262px; overflow: hidden; text-overflow: ellipsis; }
.rb-go-save b { font-weight: 700; }
.rb-go-pic { position: absolute; inset: 0 0 0 auto; width: 176px; overflow: hidden; }
.rb-go-pic svg { position: absolute; left: -26px; top: 0; width: 228px; height: 100%; transform: skewX(${o}deg); }
.rb-item:not([data-selected="true"]) .rb-go-pic { filter: brightness(.62); }
.rb-face { position: absolute; right: 4px; bottom: 0; height: 100%; aspect-ratio: 1; filter: drop-shadow(0 0 5px #0009); pointer-events: none; }
.rb-go-pic .rb-face { right: 14px; height: 100%; bottom: 0; transform: skewX(${o}deg); }
.rb-face[data-late] { animation: rb-face-in .35s ease-out both; }
@keyframes rb-face-in { from { opacity: 0; translate: 0 6px; } }
[data-face] > svg { filter: blur(2px) saturate(.8) brightness(.9); scale: 1.06; }
.rb-shot .rb-face { right: 44px; height: 100%; bottom: 0; }
.rb-ask .rb-shot .rb-face { right: 90px; }
.rb-go-pic[data-ended] { filter: grayscale(.9) brightness(.6); }
.rb-shot { position: relative; overflow: hidden; }
.rb-go-pic::before { content: ''; position: absolute; z-index: 1; left: 0; top: 0; bottom: 0; width: 5px; background: ${p.panel}; }
/* ---- Pause: the choices on the left, where you are on the right ---- */
.rb-pause .rb-panel-plates { position: absolute; left: 22px; top: 104px; width: 500px; gap: 10px; }
.rb-panel-plates .rb-item { width: 100%; height: 94px; padding: 0 36px; font-size: 34px; line-height: 38px; background: ${p.sheetLine}; transform: skewX(-${o}deg); }
.rb-pause .rb-go { height: 132px; font-size: 50px; line-height: 52px; font-weight: 800; }
.rb-pause .rb-hint { position: absolute; left: 14px; bottom: 6px; margin: 0; padding: 7px 14px; background: ${p.sheet}; font-size: 19px; line-height: 24px; }
.rb-pause .rb-panel-plates .rb-item:not(.rb-go) { height: 88px; }
.rb-pause .rb-panel-plates .rb-item[data-selected="true"] { scale: 1.05; translate: 3px 0; }
body[data-rb-menu] #hud-feed { visibility: hidden !important; }
.rb-pause .rb-panel-plates:has(.rb-item:nth-child(7)) .rb-item:not(.rb-go) { height: 78px; }
.rb-pause[data-alone] .rb-panel-plates { left: 400px; }
.rb-pause[data-alone] .rb-hint { left: 392px; }
.rb-here { position: absolute; left: 560px; right: 0; top: 104px; bottom: 0; }
.rb-here-pic { height: 420px; }
.rb-here-pic svg, .rb-shot svg { display: block; width: 100%; height: 100%; }
.rb-here-level { position: absolute; left: 34px; top: 352px; width: 132px; height: 128px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: ${p.ink}; isolation: isolate; }
.rb-here-level::before { content: ''; position: absolute; inset: 0; z-index: -1; transform: skewX(-${o}deg); background: var(--rb-bold) 0 0 / 960px 100% #eba936; box-shadow: 0 0 0 6px ${p.sheet}; }
.rb-here-level b { font-size: 70px; font-weight: 800; line-height: 68px; }
.rb-here-level span { font-size: 20px; font-weight: 700; line-height: 20px; }
.rb-here-name { position: absolute; left: 204px; right: 30px; top: 430px; }
.rb-here-name b { display: block; font-size: 40px; font-weight: 800; line-height: 44px; }
.rb-here-name span { font-size: 21px; color: ${p.dim}; }
.rb-here-quest { position: absolute; left: 34px; right: 34px; top: 520px; padding-top: 14px; border-top: 2px solid ${p.sheetLine}; }
.rb-here-quest b { display: block; font-size: 22px; line-height: 28px; color: ${p.goldText}; }
.rb-here-quest span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-size: 26px; font-weight: 700; line-height: 31px; }
.rb-here-quest span + span { -webkit-line-clamp: 2; margin-top: 3px; font-size: 20px; font-weight: 500; line-height: 25px; color: ${p.dim}; }
.rb-band-right > span { font-size: 24px; font-weight: 700; text-shadow: 0 2px 0 rgba(0,0,0,.35); }
/* What stands under the frame, on every menu screen. */
.rb-btn[data-selected="true"]:not([data-off]) { color: ${p.ink}; }
.rb-btn[data-selected="true"]:not([data-off])::before { background: var(--rb-bold) 0 0 / 800px 100% #eba936; outline: 3px solid ${i.colors.select}; }
.rb-danger[data-selected="true"] { color: ${p.text}; }
.rb-danger[data-selected="true"]::before { background-color: ${i.band.own}; }
@media (min-width: 1800px) and (min-height: 1000px) { .rb-title-fit { zoom: 1.3; } }
@media (min-width: 2400px) and (min-height: 1300px) { .rb-title-fit { zoom: 1.7; } }
@media (max-height: 640px) { .rb-title-fit { zoom: .8; } }
@media (min-height: 641px) and (max-height: 800px) { .rb-title-fit.rb-plates:has(> :nth-child(9)) { zoom: .86; } }
/* Title and its sub-screens: the game HUD (other #app children) steps aside, only the camp shows (D58). */
body[data-rb-title] #app > *:not(#rb-menu):not(#rb-fps):not(canvas) { visibility: hidden; }
@keyframes rb-veil { from { opacity: 1 } to { opacity: 0 } }
.rb-veil { position: fixed; inset: 0; z-index: 49; background: #05070a; pointer-events: none; animation: rb-veil ${t.leaveMs}ms ease-out both; }
.rb-hint .rb-cap { margin: 0 8px 0 4px; }
.rb-hint .rb-cap::before { background: ${p.dim}; }
.rb-hint { display: flex; gap: 18px; margin-top: 14px; font: 600 16px/20px ${r.font}; color: ${r.textDim}; white-space: nowrap; }
`,document.head.append(e)}export{_ as a,u as c,s as d,v as i,c as l,f as n,y as o,h as r,g as s,m as t,l as u};
