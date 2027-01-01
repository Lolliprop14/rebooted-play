import{Yp as e,Z as t,ht as n,lt as r,vt as i}from"./character-BSXejmLU.js";var a=0,o=0;function s(){a=window.innerWidth,o=window.innerHeight}typeof window<`u`&&typeof window.addEventListener==`function`&&(window.addEventListener(`resize`,s,{capture:!0}),window.addEventListener(`orientationchange`,s,{capture:!0}),window.visualViewport?.addEventListener(`resize`,s));function c(){return a===0&&s(),a}function l(){return o===0&&s(),o}function u(){return typeof navigator>`u`?!1:/iPad/.test(navigator.userAgent)||/Mac/.test(navigator.platform??``)&&(navigator.maxTouchPoints??0)>1}function d(){return typeof navigator<`u`&&navigator.standalone===!0}function f(e,t,n,r){return Math.max(e,t)>=Math.max(n,r)-1&&Math.min(e,t)>=Math.min(n,r)-1}var p=!1;function m(){p=!0}function h(){return p||!u()||d()?!1:document.fullscreenElement!==null||f(c(),l(),screen.width,screen.height)}function g(){return typeof navigator>`u`?!1:(_!==navigator&&(_=navigator,v=/iPhone|iPod|Android.*Mobile/.test(navigator.userAgent)),v)}var _=null,v=!1,ee=()=>g()?Math.max(1,Math.max(c(),l())/Math.max(screen.width,screen.height)):1,te={showTopStrip:!1,diary:{buttonLabel:`{diary} · Quests`,title:`QUEST DIARY`,exploreLine:`Explore`,buttonHeight:30},topCentreMaxWidth:400,strip:{barHeight:5},notices:{showSeconds:3.6,fadeSeconds:.25,maxQueued:8},inspect:{bracketColor:`rgba(255, 214, 64, 0.95)`,bracketWidth:2,bracketPad:4,armFraction:.28,minArm:6,maxArm:18,cardGap:10,cardWidth:250,cardMargin:8,avoidEveryMs:250}},y={xpColor:`#d9b45a`,pointColor:`#ffd36b`,bannerColor:`#ffd36b`,bannerMs:2600,autoPickSafeSec:1.2,autoPickThreatRadius:22},ne={pickFeedbackMs:480,pickGuardMs:700},b={maxLines:4,lineSeconds:2.4,noteSeconds:4,fadeSeconds:.35,gap:8,fontPx:17,right:456,lineH:26,lineGap:3,indent:26,colors:{scrap:`#c9bfae`,good:`#8fd18a`,bad:`#e07a68`,note:`#e6c27a`,knowledge:`#9fd0dc`}},x={on:!1,param:`hud`,value:`new`},S={slant:.36,pad:5,gap:4,levelW:42,barW:240,hpH:24,staminaH:8,actionH:14,xpH:4,facetW:{hp:24,stamina:18,action:24,hack:14},pieceGap:3,maxPieces:16,perPiece:[1,2,5,10,20,50],hack:{gap:8,w:176,h:54,barH:13,ramH:6,chip:26,icon:17},heatColors:{calm:`#e6a43c`,warm:`#f07a2c`,over:`#ff4a30`,down:`#8a3324`,ghost:`#ffe0d0`,mark:`#fff3da`},font:`'Avenir Next Condensed', 'Bahnschrift SemiCondensed', 'Roboto Condensed', 'Arial Narrow', sans-serif`,chipHoldS:.38,chipDrainPerS:1.6,easePerS:14,healEasePerS:5,shardPer:.05,shards:[2,7],shardMs:620,shakeMs:340,shakePx:4,readyMs:520,nameS:1.8,lowPulseBelow:.35,pulseSlowS:1.1,pulseFastS:.55,colors:{frame:`#1d1510`,tile:`#33261c`,tileEdge:`#5a4634`,trough:`#3a2c22`,text:`#fff3da`,gold:`#e6a43c`,goldText:`#ffd06e`,empty:`#6b2a1e`,xp:`#f4e6c4`,chip:`#ffe0d0`,heal:`#d6f7c4`,hack:`#ffb347`,lowGlow:`#ff4a30`,keyInk:`#241a10`}},re={desatBelow:.2,desatMin:.45,recoverS:.9,hitFlash:{minPeak:.28,perMaxHp:3.2,maxPeak:.95},reducedScale:.4},C={slant:S.slant,font:S.font,cut:44,slotCut:14,facet:{w:264,h:24,cells:10,seed:61},padBar:40,screen:{w:1300,h:798,refW:1440,refH:900,sideX:44,sideY:14,band:88,tabs:50,gap:8,bodyGap:16,bodyH:636,cut:26,slotCut:16},bandFacet:{w:960,h:60,cells:24,seed:7},band:{own:`#c8452c`,town:`#2f7f78`,steel:`#4a6a80`,gold:`#c98a2e`},ram:{programs:`#e0a93b`,bots:`#57c2a6`,free:`#4a382c`},classes:{melee:{label:`Melee`,color:`#ff7a5c`,icon:`M4 20l4-4M5 14l5 5M8 16L19 5V3h2v2L10 18`},ranged:{label:`Ranged`,color:`#ffd257`,icon:`M12 3v5M12 16v5M3 12h5M16 12h5M12 5a7 7 0 1 0 .01 0`},hacker:{label:`Hacker`,color:`#4fdcc6`,icon:`M3 9h18v5l-3 3h-4l-2-3-2 3H6l-3-3zM6 5h12`}},quest:{main:`#ffc24a`,side:`#8cc4ba`,mainInk:`#a8321f`,sideInk:`#3d6f68`},colors:{sheet:`#241a14`,sheetLine:`#3b2b22`,grid:`#19110c`,plate:`var(--rb-plate, #1d1510e6)`,panel:`#1d1510`,tile:`#33261c`,raised:`#281d15`,tileEdge:`#5a4634`,trough:`#120d09`,cell:`#231a13`,line:`#3a2c22`,text:S.colors.text,dim:`#b8a488`,faint:`#8a7760`,gold:S.colors.gold,select:`#ffc933`,selectGlow:`#ffb42e8c`,goldText:S.colors.goldText,ink:S.colors.keyInk,good:`#8fd16a`,bad:`#ff6a5a`,shade:`rgba(12, 8, 5, 0.55)`,screenShade:`rgba(12, 8, 5, 0.68)`,pickShade:`rgba(12, 8, 5, 0.84)`}},w={width:1280,height:800};function T(){return Math.max(1,Math.min(c()/w.width,l()/w.height))}function E(e){let t=()=>{e.style.zoom=String(T())};t(),window.addEventListener(`resize`,t)}var D={resources:{left:20,top:16},feed:{left:20,bottom:24},debug:{right:16,top:16,width:260},enemyStrip:{left:440,right:440,top:16},visorFrameInset:12,visorFrameArm:120,programs:{right:28,bottom:96,width:260},diary:{right:28,bottom:28,width:242},diaryPanel:{right:300,bottom:28,width:242},notices:{left:440,right:440,top:74}},ie={panelBg:`rgba(18, 20, 24, 0.6)`,panelBorder:`rgba(120, 130, 140, 0.45)`,text:`#e8ecef`,title:`#d7b98a`,health:`#c4574b`,stamina:`#5fa86b`,staminaExhausted:`#a8743f`,gunEnergy:`#d9a64a`,gunEnergyLow:`#c4574b`,barBg:`rgba(255, 255, 255, 0.12)`,fontFamily:`'Inter', 'Segoe UI', system-ui, sans-serif`},O={scale:.58,share:{w:.82,h:.88},rim:12,minW:1e3,head:62,gap:8,side:8,bottom:10,cell:54,pad:10,oneColumn:4,mapWords:1.5,figure:270};function k(){return null}var ae=()=>k(),A=C.colors,j=O.head+12;`${O.rim}${O.head}${j}${O.head}${O.gap}${O.head}${j}`,`${O.gap}`,O.cell*12+2*O.pad,`${O.pad}${O.pad}${O.cell*12+2*O.pad+O.gap}${O.gap}${A.dim}${O.cell*12+2*O.pad+O.gap}`,`${A.sheet}${A.sheet}`,`${O.head+16}`,`${O.rim}${A.panel}${O.head}${j}${O.head+66}${O.head+12}${A.raised}${A.panel}`,`${O.head+12}${O.head+12}${A.sheet}${O.head+8}${O.head+14}${O.head+14}${O.head+O.gap}`,`${O.head+O.gap}${O.figure}${O.figure+10}${O.head+O.gap}${e.figure.phone}${e.figure.phone+8}`,e.figure.phone*2+18;var M=C.colors,N=C.screen,P=-(Math.atan(C.slant)*180)/Math.PI;function F(e){return e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e])}function I(e=C.facet,t=`#ffe9b8`,n=`#2a0c04`){let{w:r,h:i,cells:a,seed:o}=e,s=o,c=(e,t)=>(s=s*16807%0x7fffffff,e+(t-e)*s/0x7fffffff),l=r/a*.2,u=Array.from({length:a+1},(e,t)=>t===0||t===a?[r*t/a,r*t/a]:[r*t/a+c(-l,l),r*t/a+c(-l,l)]),d=(e,r)=>`<path d="M${e.map(e=>e.toFixed(1)).join(` `)}Z" fill="${r>0?t:n}" fill-opacity="${Math.abs(r).toFixed(2)}"/>`,f=``;for(let e=0;e<a;e++){let[t,n]=u[e],[o,s]=u[e+1],p=r*(e+.5)/a+c(-l,l),m=i*c(.42,.6);f+=d([t,0,o,0,p,m],c(.22,.36))+d([n,i,s,i,p,m],-c(.3,.44))+d([t,0,p,m,n,i],c(.02,.12))+d([o,0,p,m,s,i],-c(.08,.22))}let p=`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${i}" preserveAspectRatio="none" viewBox="0 0 ${r} ${i}">${f}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(p)}")`}function L(e=C.cut){let t=(e*C.slant).toFixed(1);return`polygon(${t}px 0, 100% 0, 100% calc(100% - ${e}px), calc(100% - ${t}px) 100%, 0 100%, 0 ${e}px)`}function R(e,t){let n=Math.max(.1,e*C.slant),r=Math.max(.1,e),i=1+t*Math.hypot(1/n,1/r),a=e=>`${Math.max(t,e).toFixed(1)}px`,o=a(n*(i-t/r)),s=a(r*(i-t/n)),c=n.toFixed(1);return`polygon(evenodd, ${c}px 0, 100% 0, 100% calc(100% - ${r}px), calc(100% - ${c}px) 100%, 0 100%, 0 ${r}px, ${c}px 0, ${o} ${t}px, calc(100% - ${t}px) ${t}px, calc(100% - ${t}px) calc(100% - ${s}), calc(100% - ${o}) calc(100% - ${t}px), ${t}px calc(100% - ${t}px), ${t}px ${s}, ${o} ${t}px)`}function z(e){return`<span class="rb-cap">${F(e)}</span>`}function B(e,t,n={}){return`<button ${e} class="rb-btn${n.primary?` rb-primary`:``}${n.big?` rb-big`:``}" ${n.enabled===!1?`disabled`:``}${n.off?`data-off`:``}>${X(F(t))}${n.key?z(n.key):``}</button>`}function V(e,t,n,r){return`<button ${e} class="rb-tab" ${n?`data-on`:``}>${F(t)}${r===void 0?``:`<i>${r}</i>`}</button>`}function H(e,t=``){return`<div class="rb-head"><div class="rb-title">${F(e)}</div><div class="rb-head-right">${t}</div></div>`}function U(e,t=``,n=C.band.own){return`<div class="rb-band" style="--rb-band:${n}"><h1>${F(e)}</h1><div class="rb-band-right">${t}</div></div>`}function W(e){let n=r()===`pad`,i=e=>n?z(t(e)):``;return`<div class="rb-navs">${i(6)}${e.map(e=>`<button type="button" tabindex="-1" ${e.attrs} class="rb-nav"${e.on?` data-on`:``}${e.wide?` data-wide`:``}${e.off?` data-off disabled`:``}>${e.icon?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e.icon}"/></svg>`:``}${e.key&&!e.off&&!n?z(e.key):``}<span>${F(e.label)}</span>${e.count===void 0?``:`<i>${e.count}</i>`}</button>`).join(``)}${i(7)}</div>`}function G(e,t,n,r=``){return`<div ${e} class="rb-slot"${t?``:` data-empty`} style="${t?`--q:${t};`:``}${r}">${n}</div>`}function K(e,t,n){return`<div class="rb-stat"><span>${F(e)}</span><b>${F(t)}</b>${n===void 0?``:`<em>${F(n)}</em>`}</div>`}function q(e){return e.length===0?``:`<span class="rb-classes">${e.map(e=>`<span class="rb-class" style="--c:${C.classes[e].color}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${C.classes[e].icon}"/></svg>${C.classes[e].label}</span>`).join(``)}</span>`}function oe(e){return`<div ${e.attrs??``} class="rb-icard" style="--q:${e.color}"><div class="rb-icard-band">${e.icon??``}<div class="rb-icard-name"><h3>${F(e.name)}</h3><p>${F(e.sub)}</p></div>${e.lock||e.badges?`<div class="rb-icard-tags">${e.badges??``}${e.lock?`<span class="rb-lock">${F(e.lock)}</span>`:``}</div>`:``}</div><div class="rb-icard-body">${e.body}${e.foot?`<div class="rb-icard-foot">${e.foot}</div>`:``}</div></div>`}function se(e){let t=k();if(t)return e.style.transform=`translate(${t.left}px, ${t.top}px) scale(${t.k})`,t.k;let n=C.screen,i=window.innerWidth,a=window.innerHeight-(r()===`pad`?C.padBar:0),o=Math.max(.4,Math.min((i-2*n.sideX)/n.w,(a-2*n.sideY)/n.h,Math.max(1,Math.min(i/n.refW,a/n.refH))));return e.style.transform=`translate(${Math.round((i-n.w*o)/2)}px, ${Math.round((a-n.h*o)/2)}px) scale(${o})`,o}var J=`M10.3 4.0 10.5 0.7 13.5 0.7 13.7 4.0 16.4 5.1 18.9 2.9 21.1 5.1 18.9 7.6 20.0 10.3 23.3 10.5 23.3 13.5 20.0 13.7 18.9 16.4 21.1 18.9 18.9 21.1 16.4 18.9 13.7 20.0 13.5 23.3 10.5 23.3 10.3 20.0 7.6 18.9 5.1 21.1 2.9 18.9 5.1 16.4 4.0 13.7 0.7 13.5 0.7 10.5 4.0 10.3 5.1 7.6 2.9 5.1 5.1 2.9 7.6 5.1ZM15.9 12.0 14.0 15.4 10.1 15.4 8.1 12.0 10.0 8.6 14.0 8.6Z`,ce=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${J}" fill="#c98a2e" fill-rule="evenodd"/><clipPath id="c"><path d="${J}" clip-rule="evenodd"/></clipPath><path d="M0 0H24L0 24Z" fill="#ffd27a" clip-path="url(#c)"/><path d="M12 5.4L18.600 12 12 18.600 5.400 12Z" fill="#8a5a1c" fill-opacity=".3" clip-path="url(#c)"/></svg>`)}")`,Y=`<i class="rb-sign" title="Scrap"></i>`;function le(e,t=`data-scrap`){return`<span ${t} class="rb-scrap">${Y}${e}</span>`}function ue(e,t,n=16){return`<b class="${t?`rb-gold`:`rb-bad`}" style="font-size:${n}px;white-space:nowrap">${Y}${e}</b>`}function X(e){return n()&&(e=e.replace(/(^|>)([^<>]*\d+ scrap\b[^<>]*)/g,(e,t,n)=>`${t}${i(n).replace(/(\d+)(?: de| di)? (?:chatarra|rottami)\b/g,`${Y}$1`)}`)),e.replace(/(\d+) scrap\b/g,`${Y}$1`)}function de(e,t,n,r=!1){return`<div class="rb-bar" style="height:${n}px"><div${r?` class="rb-facets"`:``} style="width:${(Math.max(0,Math.min(1,e))*100).toFixed(1)}%;background-color:${t}"></div></div>`}function fe(e,t,n=!1){return`<span class="rb-pips">${Array.from({length:e},(e,r)=>`<i${r<t?` data-on`:r===t&&n?` data-next`:``}></i>`).join(``)}</span>`}var pe={font:`600 15px/1.2 ${C.font}`,color:M.text,webkitTextStroke:`3px ${M.panel}`,paintOrder:`stroke fill`,letterSpacing:`0`},me=`skewX(${P.toFixed(2)}deg)`,Z=new WeakMap,Q=new WeakSet,$=400;function he(e,t,n){let r=T(),i=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px) scale(${r.toFixed(3)}) translate(-50%, -100%)`,a=Z.get(e);if(a===i||a!==void 0&&e.style.opacity===`0`)return;let o=t<-400||n<-400||t>c()+$||n>l()+$;a!==void 0&&o&&Q.has(e)||(o?Q.add(e):Q.delete(e),a===void 0&&(e.style.transformOrigin=`0 0`),Z.set(e,i),e.style.transform=i)}var ge=`polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)`;function _e(){if(document.getElementById(`rb-kit-css`))return;let e=document.createElement(`style`);e.id=`rb-kit-css`,e.textContent=`
:root { --rb-facets: ${I()}; --rb-bold: ${I(C.bandFacet,`#ffffff`,`#000000`)}; }
.rb-kit { font: 500 15px/1.3 ${C.font}; color: ${M.text}; font-variant-numeric: tabular-nums; }
.rb-kit i { font-style: normal; }
.rb-facets { background-image: var(--rb-facets); background-size: auto 100%; }
.rb-panel { background: ${M.panel}; clip-path: ${L()}; }
.rb-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.rb-head-right { display: flex; align-items: center; gap: 16px; }
.rb-title { font-size: 30px; font-weight: 700; line-height: 34px; white-space: nowrap; }
.rb-h { margin: 0; font-size: 18px; font-weight: 700; line-height: 22px; }
.rb-dim { color: ${M.dim}; }
.rb-gold { color: ${M.goldText}; }
.rb-good { color: ${M.good}; }
.rb-bad { color: ${M.bad}; }
.rb-scrap { font-size: 24px; font-weight: 700; line-height: 28px; color: ${M.goldText}; white-space: nowrap; }
.rb-sign { display: inline-block; width: 1em; height: 1em; margin-right: .22em; vertical-align: -.13em; background: ${ce} center / contain no-repeat; }
.rb-btn[data-off] .rb-sign, .rb-btn:disabled .rb-sign { opacity: .45; }
.rb-primary .rb-sign { filter: brightness(.42) saturate(1.2); }
.rb-btn, .rb-tab, .rb-cap, .rb-tile { position: relative; isolation: isolate; }
.rb-btn::before, .rb-tab::before, .rb-cap::before, .rb-tile::before { content: ''; position: absolute; inset: 0; z-index: -1; transform: skewX(${P.toFixed(2)}deg); }
.rb-btn, .rb-tab { margin: 0; border: 0; background: none; font: 700 16px/20px ${C.font}; white-space: nowrap; cursor: pointer; outline: none; }
.rb-btn { margin: 0 6px; padding: 6px 18px; color: ${M.text}; }
.rb-btn::before { background-color: ${M.tileEdge}; }
.rb-btn:hover::before { background-color: #74593f; }
.rb-primary { color: ${M.ink}; }
.rb-primary::before { background: var(--rb-bold) 0 0 / 520px 100% ${M.gold}; }
.rb-primary:hover::before { background-color: #ffc25e; }
.rb-btn:active { transform: translateY(1px); }
.rb-btn:disabled, .rb-btn[data-off] { color: ${M.faint}; cursor: default; transform: none; }
.rb-btn:disabled::before, .rb-btn[data-off]::before { background-color: #291e16; }
.rb-btn:focus-visible::before, .rb-tab:focus-visible::before { outline: 2px solid ${M.select}; outline-offset: 2px; }
.rb-btn .rb-cap { margin-left: 9px; margin-right: -6px; }
.rb-tabs { display: flex; gap: 3px; padding-left: 7px; }
.rb-tab { padding: 6px 13px; color: ${M.dim}; }
.rb-tab::before { background-color: #291e16; }
.rb-tab:hover { color: ${M.text}; }
.rb-tab:hover::before { background-color: ${M.tile}; }
.rb-tab[data-on] { color: ${M.ink}; }
.rb-tab[data-on]::before { background-color: ${M.gold}; }
.rb-tab i { margin-left: 7px; font-weight: 500; font-size: 14px; }
.rb-cap { display: inline-block; padding: 0 7px; min-width: 9px; text-align: center; color: ${M.ink}; font: 700 14px/18px ${C.font}; }
.rb-cap::before { background: var(--rb-cap, ${M.goldText}); }
.rb-plate { position: relative; isolation: isolate; letter-spacing: 0; font-family: ${C.font}; color: ${M.text}; }
.rb-plate::before { content: ''; position: absolute; inset: 0; z-index: -1; background: ${M.plate}; transform: skewX(${P.toFixed(2)}deg); }
.rb-cased { text-transform: lowercase; display: inline-block; }
.rb-cased::first-letter { text-transform: uppercase; }
.rb-tile { display: flex; align-items: center; justify-content: center; font-weight: 700; }
.rb-tile::before { background: ${M.tile}; border-top: 3px solid ${M.tileEdge}; box-sizing: border-box; }
.rb-bar { overflow: hidden; background: ${M.line}; transform: skewX(${P.toFixed(2)}deg); }
.rb-bar > div { height: 100%; }
.rb-pips { display: inline-flex; gap: 3px; vertical-align: middle; }
.rb-pips i { width: 16px; height: 9px; background: ${M.line}; transform: skewX(${P.toFixed(2)}deg); }
.rb-pips i[data-on] { background: ${M.gold}; }
.rb-pips i[data-next] { background: none; box-shadow: inset 0 0 0 1.5px ${M.gold}; }
.rb-frame { position: absolute; left: 0; top: 0; width: ${N.w}px; height: ${N.h}px; transform-origin: 0 0; font-size: 19px; line-height: 1.25; }
.rb-frame p, .rb-frame h1, .rb-frame h3 { margin: 0; }
.rb-band { position: relative; height: ${N.band}px; box-sizing: border-box; padding: 0 34px; display: flex; align-items: center; justify-content: space-between; gap: 24px; background: var(--rb-bold) 0 0 / ${N.w}px 100% var(--rb-band); clip-path: ${L(N.cut)}; }
.rb-band h1 { font-size: 50px; font-weight: 800; line-height: 1; white-space: nowrap; text-shadow: 0 3px 0 rgba(0,0,0,.35); }
.rb-band-right { display: flex; align-items: center; gap: 22px; }
.rb-band .rb-scrap { font-size: 36px; font-weight: 800; line-height: 1; color: ${M.text}; text-shadow: 0 2px 0 rgba(0,0,0,.35); }
.rb-band .rb-btn::before { background-color: ${M.sheet}; }
.rb-band .rb-btn:hover::before { background-color: ${M.tileEdge}; }
.rb-navs { position: relative; height: ${N.tabs}px; margin-top: ${N.gap}px; display: flex; gap: ${N.gap}px; padding: 0 9px; }
.rb-nav { position: relative; isolation: isolate; flex: 1; min-width: 0; margin: 0; border: 0; padding: 0 14px; background: none; display: flex; align-items: center; justify-content: center; gap: 12px; font: 700 22px/1 ${C.font}; color: ${M.text}; white-space: nowrap; cursor: pointer; outline: none; }
.rb-navs > .rb-cap { align-self: center; flex: none; margin: 0 8px; font-size: 18px; line-height: 26px; }
.rb-nav::before { content: ''; position: absolute; inset: 0; z-index: -1; background: ${M.sheetLine}; transform: skewX(${P.toFixed(2)}deg); }
.rb-nav:hover::before { background: ${M.tileEdge}; }
.rb-nav[data-wide] { flex: 1.45; font-size: 26px; }
.rb-nav svg { flex: none; width: 28px; height: 28px; margin: 0 -2px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.rb-nav[data-wide] svg { width: 34px; height: 34px; }
.rb-nav[data-off] { cursor: default; color: ${M.faint}; opacity: .55; }
.rb-nav[data-off]::before { background: ${M.sheetLine}; }
.rb-nav .rb-cap { --rb-cap: #cdb994; font-size: 16px; line-height: 22px; }
.rb-nav i { font-weight: 500; font-size: 18px; opacity: .75; }
.rb-nav[data-on] { color: #2a1a08; cursor: default; }
.rb-nav[data-on]::before { background: var(--rb-bold) 0 0 / 520px 100% #eba936; }
.rb-nav[data-on] .rb-cap { --rb-cap: #2a1a08; color: #ffe2a0; }
.rb-body { position: absolute; left: 0; bottom: 0; width: ${N.w}px; height: ${N.bodyH}px; }
.rb-sheet { background: ${M.sheet}; clip-path: ${L(24)}; box-sizing: border-box; }
.rb-slot { position: relative; box-sizing: border-box; overflow: hidden; clip-path: ${L(N.slotCut)}; background: linear-gradient(color-mix(in srgb, var(--q) 48%, ${M.panel}), color-mix(in srgb, var(--q) 27%, ${M.panel})); }
.rb-slot[data-empty] { background: ${M.sheetLine}; }
.rb-cell { box-sizing: border-box; background: color-mix(in srgb, var(--q) 38%, ${M.panel}); box-shadow: inset 0 -4px 0 var(--q); }
.rb-slot[data-shown]::after { content: ''; position: absolute; inset: 0; background: ${M.select}; clip-path: ${R(N.slotCut,4)}; pointer-events: none; }
body[data-rb-device="pad"] .rb-slot[data-shown]::after { background: ${M.dim}; }
body[data-rb-device="pad"] .rb-cell[data-shown] { outline-color: ${M.dim} !important; box-shadow: inset 0 -4px 0 var(--q); }
.rb-cell[data-shown] { outline: 3px solid ${M.select} !important; outline-offset: 0 !important; box-shadow: inset 0 -4px 0 var(--q), 0 0 14px 3px ${M.selectGlow}; z-index: 2; }
.rb-stats { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; }
.rb-stats[data-one] { grid-template-columns: 1fr; }
.rb-stat { display: flex; align-items: baseline; gap: 12px; padding: 5px 0; border-bottom: 2px solid ${M.sheetLine}; }
.rb-stat span { flex: 1; min-width: 0; }
.rb-stat b { font-weight: 800; white-space: nowrap; }
.rb-stat em { font-style: normal; min-width: 62px; text-align: right; color: ${M.dim}; white-space: nowrap; }
.rb-stats[data-big] .rb-stat { padding: 7px 0; }
.rb-stats[data-big] .rb-stat b { font-size: 30px; line-height: 1.15; }
.rb-icard { height: 100%; display: flex; flex-direction: column; }
.rb-icard-band { position: relative; flex: none; min-height: 94px; box-sizing: border-box; padding: 7px 24px 7px 22px; display: flex; align-items: center; gap: 16px; background: var(--rb-bold) 0 0 / 700px 100% color-mix(in srgb, var(--q) 62%, #101820); }
.rb-icard-band img { flex: none; }
.rb-icard-name { flex: 1; min-width: 0; }
.rb-icard h3 { font-size: 27px; font-weight: 800; line-height: 1.05; text-shadow: 0 2px 0 rgba(0,0,0,.4); overflow-wrap: anywhere; }
.rb-icard-band p { margin-top: 3px; text-shadow: 0 1px 0 rgba(0,0,0,.45); }
.rb-icard-body { flex: 1; min-height: 0; padding: 10px 22px 24px; display: flex; flex-direction: column; }
.rb-icard-foot { margin-top: auto; padding-top: 9px; }
.rb-icard-tags { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.rb-classes { display: inline-flex; gap: 6px; }
.rb-class { display: inline-flex; align-items: center; gap: 7px; padding: 4px 13px 5px 10px; background: ${M.panel}; color: var(--c); font-size: 20px; line-height: 24px; font-weight: 800; white-space: nowrap; clip-path: ${L(9)}; -webkit-text-stroke: 0; text-shadow: none; }
.rb-class svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.rb-lock { position: relative; isolation: isolate; flex: none; padding: 3px 14px; font-weight: 800; color: ${M.panel}; white-space: nowrap; }
.rb-lock::before { content: ''; position: absolute; inset: 0; z-index: -1; background: ${M.bad}; transform: skewX(${P.toFixed(2)}deg); }
.rb-big-number { font-size: 46px; font-weight: 800; line-height: 1.05; white-space: nowrap; }
.rb-big-number small { margin-left: 4px; font-size: 19px; font-weight: 500; }
.rb-btn.rb-big { padding: 11px 26px; font-size: 22px; line-height: 26px; }
.rb-row { border-top: 1px solid ${M.line}; }
.rb-kit ::-webkit-scrollbar { width: 6px; }
.rb-kit ::-webkit-scrollbar-track { background: ${M.trough}; }
.rb-kit ::-webkit-scrollbar-thumb { background: ${M.tileEdge}; }
`,document.head.append(e)}export{ie as A,y as B,K as C,ae as D,k as E,ne as F,m as G,f as H,S as I,l as J,ee as K,b as L,E as M,T as N,O,C as P,te as R,G as S,W as T,g as U,re as V,u as W,c as Y,z as _,de as a,ue as b,X as c,F as d,I as f,oe as g,_e as h,U as i,w as j,D as k,L as l,H as m,ge as n,B as o,se as p,h as q,pe as r,q as s,me as t,R as u,he as v,V as w,le as x,fe as y,x as z};
