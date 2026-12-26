import{G as e,HD as t,JD as n,Qd as r,rt as i,zD as a}from"./character-GAXL_vX_.js";var o={showTopStrip:!1,diary:{buttonLabel:`{diary} · Quests`,title:`QUEST DIARY`,exploreLine:`Explore`,buttonHeight:30},topCentreMaxWidth:400,strip:{barHeight:5},notices:{showSeconds:3.6,fadeSeconds:.25,maxQueued:8},inspect:{bracketColor:`rgba(255, 214, 64, 0.95)`,bracketWidth:2,bracketPad:4,armFraction:.28,minArm:6,maxArm:18,cardGap:10,cardWidth:250,cardMargin:8,avoidEveryMs:250}},s={xpColor:`#d9b45a`,pointColor:`#ffd36b`,bannerColor:`#ffd36b`,bannerMs:2600,autoPickSafeSec:1.2,autoPickThreatRadius:22},c={pickFeedbackMs:480,pickGuardMs:700},l={maxLines:4,lineSeconds:2.4,noteSeconds:4,fadeSeconds:.35,gap:8,fontPx:17,right:456,lineH:26,lineGap:3,indent:26,colors:{scrap:`#c9bfae`,good:`#8fd18a`,bad:`#e07a68`,note:`#e6c27a`,knowledge:`#9fd0dc`}},u={slant:.36,pad:5,gap:4,levelW:42,barW:240,hpH:24,staminaH:8,actionH:14,xpH:4,facetW:{hp:24,stamina:18,action:24,hack:14},pieceGap:3,maxPieces:16,perPiece:[1,2,5,10,20,50],hack:{gap:8,w:176,h:54,barH:13,ramH:6,chip:26,icon:17},heatColors:{calm:`#e6a43c`,warm:`#f07a2c`,over:`#ff4a30`,down:`#8a3324`,ghost:`#ffe0d0`,mark:`#fff3da`},font:`'Avenir Next Condensed', 'Bahnschrift SemiCondensed', 'Roboto Condensed', 'Arial Narrow', sans-serif`,chipHoldS:.38,chipDrainPerS:1.6,easePerS:14,healEasePerS:5,shardPer:.05,shards:[2,7],shardMs:620,shakeMs:340,shakePx:4,readyMs:520,nameS:1.8,lowPulseBelow:.35,pulseSlowS:1.1,pulseFastS:.55,colors:{frame:`#1d1510`,tile:`#33261c`,tileEdge:`#5a4634`,trough:`#3a2c22`,text:`#fff3da`,gold:`#e6a43c`,goldText:`#ffd06e`,empty:`#6b2a1e`,xp:`#f4e6c4`,chip:`#ffe0d0`,heal:`#d6f7c4`,hack:`#ffb347`,lowGlow:`#ff4a30`,keyInk:`#241a10`}},d={desatBelow:.2,desatMin:.45,recoverS:.9,hitFlash:{minPeak:.28,perMaxHp:3.2,maxPeak:.95},reducedScale:.4},f={slant:u.slant,font:u.font,cut:44,slotCut:14,facet:{w:264,h:24,cells:10,seed:61},padBar:40,screen:{w:1300,h:798,refW:1440,refH:900,sideX:44,sideY:14,band:88,tabs:50,gap:8,bodyGap:16,bodyH:636,cut:26,slotCut:16},bandFacet:{w:960,h:60,cells:24,seed:7},band:{own:`#c8452c`,town:`#2f7f78`,steel:`#4a6a80`,gold:`#c98a2e`},ram:{programs:`#e0a93b`,bots:`#57c2a6`,free:`#4a382c`},classes:{melee:{label:`Melee`,color:`#ff7a5c`,icon:`M4 20l4-4M5 14l5 5M8 16L19 5V3h2v2L10 18`},ranged:{label:`Ranged`,color:`#ffd257`,icon:`M12 3v5M12 16v5M3 12h5M16 12h5M12 5a7 7 0 1 0 .01 0`},hacker:{label:`Hacker`,color:`#4fdcc6`,icon:`M3 9h18v5l-3 3h-4l-2-3-2 3H6l-3-3zM6 5h12`}},quest:{main:`#ffc24a`,side:`#8cc4ba`,mainInk:`#a8321f`,sideInk:`#3d6f68`},colors:{sheet:`#241a14`,sheetLine:`#3b2b22`,grid:`#19110c`,plate:`var(--rb-plate, #1d1510e6)`,panel:`#1d1510`,tile:`#33261c`,raised:`#281d15`,tileEdge:`#5a4634`,trough:`#120d09`,cell:`#231a13`,line:`#3a2c22`,text:u.colors.text,dim:`#b8a488`,faint:`#8a7760`,gold:u.colors.gold,select:`#ffc933`,selectGlow:`#ffb42e8c`,goldText:u.colors.goldText,ink:u.colors.keyInk,good:`#8fd16a`,bad:`#ff6a5a`,shade:`rgba(12, 8, 5, 0.55)`,screenShade:`rgba(12, 8, 5, 0.68)`,pickShade:`rgba(12, 8, 5, 0.84)`}},p=0,m=0;function h(){p=window.innerWidth,m=window.innerHeight}typeof window<`u`&&typeof window.addEventListener==`function`&&(window.addEventListener(`resize`,h,{capture:!0}),window.addEventListener(`orientationchange`,h,{capture:!0}),window.visualViewport?.addEventListener(`resize`,h));function g(){return p===0&&h(),p}function _(){return m===0&&h(),m}function v(){return typeof navigator>`u`?!1:/iPad/.test(navigator.userAgent)||/Mac/.test(navigator.platform??``)&&(navigator.maxTouchPoints??0)>1}function ee(){return typeof navigator<`u`&&navigator.standalone===!0}function y(e,t,n,r){return Math.max(e,t)>=Math.max(n,r)-1&&Math.min(e,t)>=Math.min(n,r)-1}var b=!1;function te(){b=!0}function ne(){return b||!v()||ee()?!1:document.fullscreenElement!==null||y(g(),_(),screen.width,screen.height)}function x(){return typeof navigator<`u`&&/iPhone|iPod|Android.*Mobile/.test(navigator.userAgent)}var S=()=>x()?Math.max(1,Math.max(g(),_())/Math.max(screen.width,screen.height)):1,C={width:1280,height:800};function w(){return Math.max(1,Math.min(g()/C.width,_()/C.height))}function re(e){let t=()=>{e.style.zoom=String(w())};t(),window.addEventListener(`resize`,t)}var ie={resources:{left:20,top:16},feed:{left:20,bottom:24},debug:{right:16,top:16,width:260},enemyStrip:{left:440,right:440,top:16},visorFrameInset:12,visorFrameArm:120,programs:{right:28,bottom:96,width:260},diary:{right:28,bottom:28,width:242},diaryPanel:{right:300,bottom:28,width:242},notices:{left:440,right:440,top:74}},ae={panelBg:`rgba(18, 20, 24, 0.6)`,panelBorder:`rgba(120, 130, 140, 0.45)`,text:`#e8ecef`,title:`#d7b98a`,health:`#c4574b`,stamina:`#5fa86b`,staminaExhausted:`#a8743f`,gunEnergy:`#d9a64a`,gunEnergyLow:`#c4574b`,barBg:`rgba(255, 255, 255, 0.12)`,fontFamily:`'Inter', 'Segoe UI', system-ui, sans-serif`},T={scale:.58,share:{w:.82,h:.88},rim:12,minW:1e3,head:62,gap:8,side:8,bottom:10,cell:54,pad:10,oneColumn:4,mapWords:1.5,figure:270},E=x()&&!oe();E&&typeof document<`u`&&(document.documentElement.dataset.bigMenus=``);function oe(){try{return JSON.parse(window.localStorage.getItem(n.storageKey)??`null`)?.phoneMenus===`small`}catch{return!1}}var D=null,O=null;function k(){if(!E||typeof document>`u`)return null;D||(D=document.createElement(`div`),D.style.cssText=`position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;box-sizing:content-box;width:0;height:0;padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)`,document.body.append(D));let e=S(),t=getComputedStyle(D),n=e=>parseFloat(e)||0,r=Math.max(window.innerWidth,window.innerHeight),i=Math.min(window.innerWidth,window.innerHeight),a=Math.max(n(t.paddingLeft),T.side*e),o=r-a-Math.max(n(t.paddingRight),T.side*e),s=i-Math.min(n(t.paddingBottom),T.bottom*e),c=o*T.share.w,l=s*T.share.h,u=Math.min(T.scale*e,c/T.minW),d=Math.floor(c/u),f=Math.floor(l/u),p=Math.round(a+(o-d*u)/2),m=Math.round((s-f*u)/2);O={left:p,top:m,k:u,w:d,h:f,bodyH:f-T.head-T.gap};let h=document.documentElement.style;for(let[e,t]of[[`--fw`,d],[`--fh`,f],[`--bh`,O.bodyH],[`--pl`,p],[`--pt`,m],[`--edge`,a],[`--back`,T.head*u]])h.setProperty(e,`${t}px`);return h.setProperty(`--pz`,String(u)),O}var se=()=>O??k(),A=f.colors,j=T.head+12,ce=`
.rb-frame { width: var(--fw); height: var(--fh); background: #1a120d; box-shadow: 0 0 0 ${T.rim}px #1a120d; }
.rb-frame > .rb-body { width: var(--fw); height: var(--bh); }
:is(.rb-frame, .rb-frame > div:first-child) > .rb-band { height: ${T.head}px; padding: 0 16px 0 20px; background-size: var(--fw) 100%; clip-path: none; }
body[data-rb-back] :is(.rb-frame, .rb-frame > div:first-child) > .rb-band { padding-left: ${j}px; }
.rb-band h1 { font-size: 32px; }
.rb-band .rb-scrap { font-size: 28px; }
.rb-band-right { gap: 14px; margin-left: auto; }
.rb-band:has(+ .rb-navs) h1 { display: none; }
body[data-rb-back] :is(.rb-band, .rb-head) :is([data-btn=close], [data-close], [data-act=close]) { display: none; }
.rb-frame > div:first-child:has(> .rb-band) { height: ${T.head}px; margin-bottom: ${T.gap}px; }
:is(.rb-frame, .rb-frame > div:first-child) > .rb-navs { position: absolute; z-index: 1; left: 12px; right: 138px; top: 0; height: ${T.head}px; margin: 0; padding: 0; gap: 7px; }
body[data-rb-back] :is(.rb-frame, .rb-frame > div:first-child) > .rb-navs { left: ${j}px; }
#rb-map .rb-band:has([data-map-action=return]) + .rb-navs { right: 300px; }
#rb-map .rb-band:has([data-map-action=return]) + .rb-navs svg { display: none; }
#rb-map .rb-band .rb-btn { padding: 17px 10px; }
.rb-nav { padding: 0 4px; gap: 6px; font-size: 20px; }
.rb-nav[data-wide] { flex: 1.15; font-size: 21px; }
.rb-nav::before { inset: 6px 0; }
.rb-nav svg, .rb-nav[data-wide] svg { width: 24px; height: 24px; }
.rb-nav i { display: none; }
.rb-nav > span { overflow: hidden; text-overflow: ellipsis; line-height: 1.3; }
#rb-touch-back { zoom: 1 !important; left: var(--pl); top: var(--pt); width: var(--back); height: var(--back); padding: calc(var(--back) * .2); clip-path: none; background: #120d09a6; }
:is(#inventory-panel, #character-panel, #rb-journal, #rb-map, #rb-workshop, #rb-garage, #rb-defences) { background: #1a120d59 !important; }
.rb-btn { padding: 10px 18px; font-size: 19px; line-height: 24px; }
.rb-btn.rb-big { padding: 17px 20px; font-size: 22px; line-height: 28px; }
.rb-kit ::-webkit-scrollbar { width: 5px; }
.rb-kit :is([data-scroll], .rb-icard-body) { -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
`,le=`
#inventory-card { display: flex; }
#inventory-card > .rb-icard { flex: 1; min-width: 0; }
.shop-kind b { font-size: 18px !important; }
[data-level-lock] { font-size: 18px !important; line-height: 20px !important; }
.rb-icard-band { flex: none; min-height: 66px; box-sizing: border-box; padding: 5px 16px; gap: 12px; }
.rb-icard h3 { font-size: 24px; }
.rb-icard-band p { margin-top: 1px; font-size: 18px; }
.rb-icard-tags { flex-direction: row; align-items: center; }
#inventory-card .rb-icard-band > img, #inventory-card .rb-icard-band > div:first-child:not(.rb-icard-name) { display: none; }
#inventory-card .rb-icard-body { overflow-y: auto; padding: 6px 16px 10px; }
#inventory-card .rb-halves { grid-template-columns: 1fr 1fr; gap: 0 20px; }
#inventory-card .rb-big-number { font-size: 32px; }
#inventory-card .rb-stat { padding: 2px 0; }
#inventory-card :is(.rb-group h4, .rb-small, .rb-small div) { font-size: 18px !important; }
#inventory-card .rb-icard-foot { display: none; }
.card-acts { flex: none; width: 156px; box-sizing: border-box; padding: 8px 8px 8px 0; display: flex; flex-direction: column; gap: 8px; }
.card-acts .rb-btn { width: calc(100% - 12px); padding: 17px 4px; }
.card-acts p { margin: 0; font-size: 18px; line-height: 1.15; }
`,ue=`
.shop-face { display: none; }
.rb-band:has(+ .rb-navs) .shop-line, .shop-line { display: none; }
.bench { gap: ${T.gap}px; }
.bench, .bench[data-tall] { height: var(--bh); }
.shop-left { width: ${T.cell*12+2*T.pad}px; height: 100%; }
.shop-half { padding: ${T.pad}px ${T.pad}px 0; }
.shop-cards { left: ${T.cell*12+2*T.pad+T.gap}px; right: 0; top: 0; bottom: 0; flex-direction: column; justify-content: flex-start; gap: ${T.gap}px; overflow-y: auto; pointer-events: auto; }
.shop-cards > .shop-card { width: auto; min-height: 0; flex-direction: column; }
.shop-cards > .shop-card:first-child:not(:last-child) { flex: none; }
.shop-cards > .shop-card:only-child { flex: 1 0 auto; }
.shop-pic { width: auto; height: 112px; flex-direction: row; justify-content: flex-start; }
.shop-pic img, .shop-pic em + img { width: 104px; height: 104px; margin: 4px 8px; }
.shop-pic em { right: auto; padding: 2px 12px 3px 14px; font-size: 18px; z-index: 1; }
.shop-pic em + img { margin-top: 8px; }
.shop-deal { align-self: center; flex: 1; margin: 0 14px 0 4px; padding: 12px; }
.shop-deal[data-btn] { padding: 18px 10px; }
.shop-card + .shop-card .shop-pic { height: 84px; }
.shop-card + .shop-card .shop-pic img { width: 76px; height: 76px; }
.shop-text { padding: 10px 16px 14px; font-size: 19px; }
.shop-text .rb-stats { grid-template-columns: 1fr; }
.shop-text .rb-big-number { font-size: 34px; }
.shop-name p, .shop-hint { font-size: 18px; }
.shop-name h3 { font-size: 24px; }
.shop-price { font-size: 18px; }
.shop-hint { height: auto; min-height: 58px; padding-top: 10px; }
.shop-tap { margin: auto; padding: 20px; text-align: center; color: ${A.dim}; }
.shop-worn { margin-top: 12px; }
.shop-star { font-size: 19px; }
.shop-side { justify-content: flex-start; gap: 10px; }
.shop-side .rb-btn { padding: 18px 4px; font-size: 18px; }
.shop-head { margin-bottom: 8px; }
.shop-head .rb-btn { padding: 18px 26px; }
.shop-pouch { display: flex; flex-direction: column; }
.shop-pouch .shop-parts { flex: 1; min-height: 0; overflow-y: auto; }
.stash .shop-half { overflow-y: auto; }
.stash-card { left: ${T.cell*12+2*T.pad+T.gap}px; width: auto; height: 100%; }
.stash #inventory-card { flex-direction: column; }
.stash #inventory-card .rb-halves { grid-template-columns: 1fr; }
.stash #inventory-card > .rb-icard { min-height: 0; height: auto; }
.stash #inventory-card .rb-halves > div:last-child:not(:empty) { margin-top: 8px; padding: 0; border: 0; }
.stash .card-acts { width: auto; padding: 8px; }
.shop > .bench-stage:not(.shop-bench) { display: none; }
.shop-craft { width: 470px; padding: 10px 4px 0 10px; }
.shop-craft .rb-tabs { padding: 0; gap: 2px; }
.shop-craft .rb-tab { flex: 1; padding: 21px 2px; }
.shop-hint .rb-btn { padding: 19px 16px; }
.sock-pick { min-height: 62px; box-sizing: border-box; }
.shop-recipes { margin-top: 8px; padding: 4px 6px 10px 4px; gap: 9px; }
.shop-recipes .shop-tile span { font-size: 18px; }
.shop > .bench-list { width: 238px !important; flex: none; }
.shop-tiles { grid-template-columns: repeat(2, 100px); }
.shop-wrong { grid-template-columns: 1fr; }
.shop-wrong > div, .shop-socket p, .shop-fit, .shop-tile em { font-size: 18px; }
.shop > .shop-bench { width: 200px; gap: 12px; }
.shop-bench > img { width: 180px !important; height: 180px !important; }
.shop-bench .shop-holes { flex-wrap: wrap; justify-content: center; gap: 8px; }
.shop > .bench-col { width: 190px !important; }
.shop > .bench-col .bench-stage img { width: 180px !important; height: 180px !important; }
.shop-socket { flex-wrap: wrap; }
.shop-socket .rb-btn, .shop-fix .rb-btn { padding: 18px; }
`,de=`
.bench-list { padding: 10px; }
.bench [data-bench-card] .rb-icard-body { gap: 9px; padding: 9px 16px 12px; overflow-y: auto; }
.rb-icard-band .rb-icard-name p { line-height: 1.15; }
.bench-pay { position: sticky; bottom: -12px; margin-bottom: -12px; padding: 6px 0 12px; background: ${A.sheet}; }
.bench-pay .rb-scrap { font-size: 28px; }
.bench-pay > div { gap: 10px; }
.bench-pay .rb-btn.rb-big { padding: 17px 10px; }
.bench-from { flex: none; overflow: visible; }
:is(.bench-from, .bench-need span, .bot-ram-key, .bot-tile, .bot-tile .rb-dim, .bot-out, .bot-figures span, .bot-figures i, .bot-slot span, .bot-slot b, .bot-pick h3 small, .bot-part em small, .bot-job > p) { font-size: 18px; }
.bench-stage > img { width: 100% !important; height: 100% !important; object-fit: contain; }
.bot-build { width: 390px !important; }
.bench > .bot-build + .bench-stage { width: 210px !important; height: 100% !important; }
.bot-mine { width: auto !important; flex: 1; min-width: 0; }
.bot-mine .bot-grid { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
.bot-squad { padding: 8px 14px 10px; gap: 16px; }
.bot-squad p { margin: 0 0 4px; }
.bot-squad .rb-btn { padding: 19px 4px; font-size: 18px; }
.bot-one > .bench-stage { display: none; }
.bot-job { padding: 12px 14px; overflow-y: auto; }
.bot-job .rb-tab { padding: 20px 14px; font-size: 19px; }
.bot-do .rb-btn:not(.rb-big) { padding: 18px 4px; }
.bot-stock { width: 380px !important; }
.bot-part b { font-size: 21px; }
.bot-pick { overflow-y: auto; gap: 8px; padding: 10px 14px 12px; }
.bot-pick h3 { font-size: 24px; }
.bot-figures b { font-size: 22px; }
.bot-turn .rb-btn { min-width: 62px; padding: 20px 6px; }
.bot-turn b { font-size: 19px; text-align: center; }
.bot-foot { position: sticky; bottom: -12px; background: ${A.sheet}; }
.bot-foot > .rb-btn { padding: 18px; }
.garage-bike { width: 340px !important; }
.garage-list { width: 220px !important; overflow-y: auto; }
.garage-item { flex: 1 0 62px; gap: 6px; padding: 0 16px; font-size: 20px; }
.garage-fuel { font-size: 21px; }
.garage-fill { flex-wrap: wrap; margin-top: 8px; }
.defence-list { width: 270px !important; overflow-y: auto; }
.defence-item { flex: 1 0 84px; font-size: 20px; }
.defence-item img { width: 84px !important; height: 78px !important; }
.defence-list + .bench-stage { width: 220px !important; }
`,fe=`
.robots-parts { width: calc(56% - 4px) !important; height: 100% !important; padding: 12px 14px !important; overflow-y: auto; }
.robots-own { left: calc(56% + 4px) !important; width: 44% !important; height: 100% !important; padding: 12px 14px !important; overflow-y: auto; }
.robots-own > [data-robots] { flex: none !important; overflow: visible !important; }
.robots-own > div { max-height: none !important; flex: none !important; }
.robots-how { position: static !important; padding: 10px 0; font-size: 18px !important; }
.pouch-head { font-size: 18px !important; line-height: 24px !important; }
.pouch-grid { grid-template-columns: 1fr 1fr !important; }
.pouch-grid > div { height: 62px !important; }
.robots-own div { font-size: max(1em, 18px); }
[data-give] { transform: translate(-50%, -50%) !important; padding: 18px 20px !important; gap: 14px !important; }
`,pe=`
.rb-ch-you { display: none; }
.rb-ch-level, .rb-ch-level[data-low] { top: 0; bottom: auto; width: 330px; height: 172px; padding: 12px 16px; }
.rb-ch-level[data-low] { height: 92px; }
.rb-ch-lv { margin-bottom: 6px; }
.rb-ch-lv b { font-size: 28px; }
.rb-ch-level .rb-btn { margin-top: 12px; }
.rb-ch-stats { overflow-y: auto; left: 0; top: 180px; width: 330px; height: auto; bottom: 0; padding: 8px 16px; }
.rb-ch-level[data-low] + .rb-ch-stats { top: 100px; }
.rb-ch-stats .rb-stat b { font-size: 25px; }
.rb-ch-stats small { font-size: 18px; }
.rb-ch-wall { left: 338px; width: calc(100% - 338px - 318px); height: 100%; padding: 10px 14px 0; overflow-y: auto; }
.rb-ch-tracks { grid-template-columns: 1fr 1fr; }
.rb-ch-track { height: 64px; }
.rb-ch-tiles, .rb-ch-perks { grid-template-columns: repeat(4, 1fr); flex: none; overflow: visible; }
.rb-ch-tile, .rb-ch-perks .rb-ch-tile { height: 64px; }
.rb-ch-card { left: auto; right: 0; width: 310px; height: 100%; }
.rb-ch-card .rb-icard-band { min-height: 86px; flex-wrap: nowrap; }
.rb-ch-card .rb-icard-body { overflow-y: auto; padding: 10px 16px; }
.rb-ch-terms { font-size: 18px; }
#character-side .rb-dplate { zoom: .8; }
.rb-cards { top: ${T.head+16}px; height: auto; bottom: 80px; gap: 12px; }
.rb-card.rb-marked { transform: none; }
.rb-card:hover { transform: none; }
.rb-card-in { flex-direction: column; }
.rb-card-head { height: 112px !important; }
.rb-card-head > :is(img, svg) { width: 104px !important; height: 104px !important; }
.rb-card-head > :not(.rb-card-kind, .rb-cap) { max-height: 104px; }
.rb-card-kind { left: 16px; top: 8px; font-size: 19px; }
.rb-card-body { padding: 10px 16px 12px; overflow-y: auto; }
.rb-frame .rb-card h3 { font-size: 26px; margin-bottom: 4px; }
.rb-card .rb-ch-say { font-size: 22px; line-height: 26px; }
.rb-card-step, .rb-card-step b { font-size: 24px; margin: 0; }
.rb-pick-foot { bottom: 4px; }
.rb-pick-level { font-size: 24px; }
`,me=`
#rb-journal .jr-book { padding: 8px 10px 9px; }
#rb-journal .jr-book::before { inset: 4px 5px; }
#rb-journal .jr-left { padding: 12px 34px 32px 22px; }
#rb-journal .jr-right { flex: 1.35 1 0; padding: 20px 26px 32px 50px; }
#rb-journal .jr-book::after { left: calc(10px + (100% - 20px) / 2.35); }
#rb-journal .jr-right::before { left: 38px; }
#rb-journal .jr-item { padding: 16px 8px 16px 30px; }
#rb-journal .jr-pin { top: 20px; }
#rb-journal .jr-photo { width: 144px; }
#rb-journal .jr-photo :is(div, img) { width: 126px; height: 126px; }
#rb-journal .jr-photo p { font-size: 20px; line-height: 30px; }
#rb-journal h2 { font-size: 26px; }
#rb-journal .jr-bosses { height: 66px; }
#rb-journal .rb-bosses { padding: 8px 12px 0; }
#rb-journal .rb-bosses-head { height: 56px; }
#rb-journal .rb-bosses-head .rb-btn { font-size: 22px; padding: 14px 24px; }
#rb-journal .rb-bosses-grid { grid-template-columns: repeat(4, 1fr); }
#rb-journal .rb-bosses-arcs { grid-template-columns: repeat(6, 1fr); padding-bottom: 14px; }
#rb-journal .rb-boss { zoom: 1.35; }
#rb-journal .jr-title { font-size: 30px; }
#rb-journal .jr-ribbon { right: 26px; height: 84px; }
#rb-journal .jr-book[data-following] .jr-photo { margin-right: 40px; }
.rb-map-side { padding: 10px 12px; }
.rb-map-side h2 { font-size: 21px; margin-bottom: 3px; }
.rb-map-key[data-many] div { min-height: 29px; font-size: 18px; }
.rb-map-pin { height: 62px; }
.rb-map-tip { font-size: 18px; }
.rb-map-tip.rb-gold { margin-top: 5px; }
.rb-map-hints { flex-flow: row wrap; gap: 0; padding-top: 8px; }
.rb-map-hints span { margin: 0 12px 4px 0; }
.rb-map-hints .rb-btn { flex: 1; padding: 9px 2px; white-space: normal; line-height: 22px; min-height: 62px; }
`,he=`
#rb-terminal { clip-path: none; box-shadow: 0 0 0 ${T.rim}px ${A.panel}; left: calc(var(--pl) / var(--pz)); top: calc(var(--pt) / var(--pz)); transform: none; width: var(--fw); height: var(--fh); padding: 0 12px 0 0; }
#rb-terminal .rb-head { height: ${T.head}px; padding-left: 16px; gap: 10px; }
body[data-rb-back] #rb-terminal .rb-head { padding-left: ${j}px; }
#rb-terminal .rb-title { font-size: 26px; }
#rb-terminal .rb-tab { padding: 21px 22px; font-size: 20px; }
#rb-terminal h4 { margin-bottom: 4px; }
.tm-body { margin: 0; padding-left: 10px; }
.tv { height: 286px; width: 1108px; zoom: calc((var(--fw) - 24px) / 1108px); }
.tv-pic { height: 286px; }
.tv-line { font-size: 21px !important; }
.tv-line:first-of-type { top: 30px !important; }
.tv-rail { height: 100px; top: 56px !important; }
.tv-line ~ .tv-line { top: 163px !important; }
.tv-line ~ .tv-line + .tv-rail { top: 189px !important; height: 52px !important; }
.tc b, .tv-none { font-size: 21px; }
.tm-shelf { height: calc(var(--fh) - ${T.head+66}px - 286px * ((var(--fw) - 24px) / 1108px)); overflow-y: auto; margin-top: 6px; }
.tm-grid, .tm-grid.many { grid-template-columns: repeat(5, 1fr); }
.ts, .ts.sm { height: 64px; padding: 0 8px; }
.ts b, .ts.sm b { font-size: 18px; white-space: normal; line-height: 19px; }
.ts span, .ts.sm i { font-size: 18px; }
.tm-info { padding-top: 5px; gap: 14px; }
.tl-cols { height: calc(var(--fh) - ${T.head+12}px); grid-template-columns: 1fr 360px; gap: 12px; }
.tl-list { overflow-y: auto; grid-template-columns: repeat(3, 1fr); align-content: start; }
.tl > div:last-child, .tl-mark b, .tl-part, .tl-part .rb-dim { font-size: 18px; line-height: 19px; }
.tl > div:last-child > b { font-size: 19px; }
.tl { grid-template-columns: 60px 1fr; height: 72px; }
.tl-side { overflow-y: auto; padding: 10px 14px 0; display: flex; flex-direction: column; }
.tl-side > * { flex: none; }
.tl-big, .tl-big.low { height: 74px; }
.tl-big svg { width: 52px; height: 52px; }
.tl-side p, .tl-side .tl-ahead, .tl-nums, .tl-lv { font-size: 18px; }
.tl-lv .rb-btn { padding: 18px 14px; }
.tl-foot { display: contents; }
.tl-foot > .tl-part:first-child { margin-top: 10px; }
.tl-pay { position: sticky; bottom: 0; margin-top: auto; padding: 8px 0 10px; background: ${A.raised}; }
.tl-foot .rb-btn { padding: 18px 26px; }
.tm-said { position: absolute; left: 24px; bottom: 6px; margin: 0; padding: 4px 12px; height: auto; background: ${A.panel}; font-size: 19px; }
.tm-said:empty { display: none; }
`,ge=`
#rb-dialogue-box { width: min(1130px, 100vw / var(--pz) - 2 * var(--edge) / var(--pz)) !important; bottom: 14px !important; grid-template-columns: 178px 1fr 430px; min-height: 190px; }
#rb-dialogue .rb-dialogue-portrait { width: 160px; height: 160px; margin: 0 0 14px 16px; }
#rb-dialogue .rb-dialogue-speaker { margin-left: 26px; }
#rb-dialogue .rb-dialogue-body { padding: 8px 14px 18px 28px; }
#rb-dialogue .rb-dialogue-answers { padding: 8px 20px 16px 10px; max-height: calc(var(--fh) - 190px); overflow-y: auto; overscroll-behavior: contain; }
#rb-dialogue-box[data-many] .rb-dialogue-answers { padding: 2px 24px 16px 26px; }
#rb-dialogue-box[data-bare] { grid-template-columns: 0 1fr 430px; }
#rb-dialogue .rb-choice { min-height: 62px; padding: 6px 18px; font-size: 21px; line-height: 23px; }
#rb-dialogue .rb-dialogue-body > div:first-child { font-size: 18px !important; }
#rb-dialogue :is(.rb-choice-mood, .rb-choice-detail) { font-size: 18px; }
#rb-dialogue .rb-choice-label > .rb-choice-detail { font-size: 17px; line-height: 20px; }
body[data-rb-glass] #rb-dialogue .rb-choice > .rb-cap { display: none; }
#rb-dialogue input { min-height: 62px; box-sizing: border-box; font-size: 24px; }
`,_e=`
body[data-rb-glass] .rb-hint { display: none !important; }
.rb-title-fit { zoom: 1 !important; }
.rb-screen[data-menu-screen=title] > .rb-anim { left: calc(var(--edge) + 26px) !important; }
.rb-screen[data-menu-screen=title] .rb-logo { width: 460px; margin-left: 20px; }
.rb-title-fit.rb-plates { display: grid; grid-template-columns: repeat(3, 290px); gap: 12px; margin-top: 22px; }
.rb-title-fit .rb-item { width: auto; height: 84px; padding: 0 18px; font-size: 27px; }
.rb-title-fit .rb-go { grid-column: 1 / 3; width: auto; height: 84px; font-size: 38px; }
.rb-title-fit .rb-go:has(.rb-go-save) { height: 132px; grid-column: 1 / 4; }
.rb-go-save { font-size: 24px; line-height: 28px; }
.rb-go-save :is(b, span) { max-width: 600px; }
.rb-title-fit .rb-go:has(.rb-go-save) .rb-go-save { display: flex; gap: 0 18px; flex-wrap: wrap; max-width: 660px; }
.rb-title-fit .rb-item[data-selected="true"] { scale: 1.03; translate: 3px 0; }
.rb-screen[data-menu-screen=title] > .rb-title-fit { font-size: 23px !important; line-height: 28px !important; right: calc(var(--edge) + 6px) !important; bottom: 14px !important; }
.rb-pause .rb-panel-plates, .rb-pause[data-alone] .rb-panel-plates { left: 18px; top: ${T.head+12}px; width: 600px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 10px; }
.rb-pause .rb-panel-plates .rb-item { height: 96px !important; padding: 0 24px; font-size: 27px; line-height: 30px; }
.rb-pause .rb-panel-plates .rb-go { grid-column: 1 / 3; height: 112px !important; font-size: 44px; }
.rb-pause .rb-panel-plates .rb-item[data-selected="true"] { scale: 1.02; }
.rb-here { left: 650px; top: ${T.head+12}px; bottom: 8px; overflow: hidden; }
.rb-here-pic { height: 170px; }
.rb-here-level { left: 22px; top: 118px; width: 104px; height: 100px; }
.rb-here-level b { font-size: 52px; line-height: 50px; }
.rb-here-name { left: 150px; right: 14px; top: 178px; }
.rb-here-name b { font-size: 30px; line-height: 34px; }
.rb-here-name span { font-size: 19px; }
.rb-here-quest { left: 22px; right: 18px; top: 284px; padding-top: 10px; }
.rb-here-quest span { font-size: 23px; line-height: 27px; }
.rb-band-right > span { font-size: 21px; }
.rb-set > .rb-navs > .rb-cap { display: none; }
.rb-set > .rb-navs { right: 12px !important; }
.rb-set-sheet { width: calc(100% - 308px); height: 100%; padding: 6px 4px 6px 8px; }
.rb-set-list { scrollbar-gutter: auto; padding: 0; -webkit-overflow-scrolling: touch; }
.rb-set-row { grid-template-columns: 1fr 70px 300px; min-height: 68px; padding: 0 10px 0 4px; scroll-margin: 8px 0; }
.rb-set-row[data-big] { min-height: 72px; }
.rb-set-name, .rb-set-row[data-big] .rb-set-name { font-size: 22px; line-height: 25px; }
.rb-set-undo { min-height: 62px; }
.rb-set-switch { width: 100px; height: 62px; background-clip: content-box; }
.rb-set-switch i { top: 8px; left: 8px; width: 38px; height: 46px; }
.rb-set-switch[data-on] i { transform: translateX(46px); }
.rb-set-seg .rb-tab { padding: 20px 2px; font-size: 19px; }
.rb-set-slider { height: 62px; }
.rb-set-track, .rb-set-row[data-big] .rb-set-track { inset: 16px 0; }
.rb-set-slider b, .rb-set-row[data-big] .rb-set-slider b { top: 8px; width: 20px; height: 46px; margin-left: -10px; }
.rb-set-row .rb-btn { padding: 19px 20px; }
.rb-set-bind { grid-template-columns: 1fr 112px 112px 96px; }
.rb-set-key { height: 62px; line-height: 62px; }
.rb-set-info { width: 300px; height: calc(100% - 78px); }
.rb-set-info .rb-icard-band { flex: none; min-height: 72px; }
.rb-set .rb-set-info h3 { font-size: 24px; }
.rb-set-info .rb-icard-body { padding: 10px 16px; overflow-y: auto; }
.rb-set-text, .rb-set-status { font-size: 19px; line-height: 24px; margin-bottom: 8px; }
.rb-set-foot { left: auto; width: 300px; height: auto; flex-direction: column; align-items: stretch; padding: 0 10px; gap: 8px; }
.rb-set-foot > :first-child { margin-right: 0; }
.rb-set-foot .rb-btn { padding: 17px 6px; font-size: 21px; }
body[data-rb-back] :is(.rb-set-foot [data-menu-item=Back], .rb-slots-foot [data-menu-item=back]) { display: none; }
.rb-set-ask { padding: 8px; background: ${A.sheet}; font-size: 19px; line-height: 23px; }
.rb-slots-list { top: ${T.head+8}px; bottom: 76px; overflow-y: auto; padding: 0 2px; }
.rb-slot-line { flex: none; height: 104px; }
.rb-shot { width: 190px; }
.rb-save-who { padding: 0 10px 0 18px; }
.rb-save-who b { font-size: 29px; line-height: 33px; }
.rb-save-who span { font-size: 21px; line-height: 25px; }
.rb-save-facts { width: 190px; font-size: 18px; line-height: 23px; }
.rb-slot-act { visibility: visible; width: 128px; margin-right: 18px; }
.rb-slot-del { height: 62px; }
.rb-slots-foot { height: 66px; }
.rb-slots-foot > div:last-child { margin-left: auto; }
.rb-ask { left: 50%; top: 6px; width: 760px; margin-left: -380px; }
.rb-ask .rb-band { height: 58px; }
.rb-ask .rb-band h1 { font-size: 32px; }
.rb-ask-sheet { margin-top: 6px; padding: 12px 20px 16px; }
.rb-ask .rb-save { grid-template: 120px 88px / 1fr 230px; }
.rb-ask .rb-shot { width: 100%; height: 120px; }
.rb-ask p { margin: 10px 4px 14px; font-size: 22px; line-height: 27px; }
.rb-ended-box { left: 50%; top: 6px; width: 900px; margin-left: -450px; }
.rb-ended-box .rb-band { height: 58px; }
.rb-memorial { height: 372px; }
.rb-mem-pic { height: 110px; }
.rb-mem-candle { top: 22px; zoom: .9; }
.rb-mem-who { top: 112px; }
.rb-mem-who > b { font-size: 40px; line-height: 44px; }
.rb-mem-facts { top: 206px; }
.rb-mem-facts div { padding: 4px 0; font-size: 20px; }
.rb-ended-acts .rb-item { height: 70px; font-size: 26px; }
.rb-backups { display: flex; flex-direction: column; gap: 10px; }
.rb-backups > :not(.rb-band) { position: static; flex: none; }
.rb-backups > .rb-backup-list { flex: 1; min-height: 0; }
.rb-backups .rb-btn { min-height: 62px; }
.rb-backup-files { gap: 8px 12px; }
.rb-backup-line { grid-template-columns: 1fr 100px 170px 180px 170px; padding: 6px 10px 6px 18px; }
.rb-backup-foot { padding-bottom: 6px; }
.rb-cloud-body { top: ${T.head+14}px; left: 18px; right: 18px; max-width: none; }
.rb-cloud p { margin-bottom: 10px; font-size: 21px; line-height: 27px; }
.rb-cloud form { display: grid; grid-template-columns: 1fr 1fr; }
.rb-cloud .rb-cloud-row { grid-column: 1 / 3; }
.rb-cloud input { width: 100%; }
.rb-cloud-foot { left: 18px; right: 8px; bottom: 8px; }
.rb-coop { overflow-y: auto; }
.rb-coop > .rb-band { margin-top: 0; }
.rb-coop > .rb-band, .rb-coop > .rb-coop-body { width: 100%; }
.rb-coop-body { margin-top: 8px; min-height: calc(var(--fh) - ${T.head+14}px); padding: 14px 24px; gap: 9px; justify-content: center; }
.rb-coop-body p { max-width: none; }
.rb-coop-body p.rb-coop-dim, .rb-coop-who .rb-item span { font-size: 18px; }
.rb-coop-code { margin: 0; }
.rb-coop-who .rb-item { min-height: 62px; justify-content: center; }
.rb-coop-body > .rb-item { height: 62px; }
.rb-ach .rb-navs { right: 12px !important; }
.rb-ach .rb-nav { font-size: 18px; white-space: normal; line-height: 1.05; }
.rb-ach-body { height: var(--bh); margin: 0; gap: ${T.gap}px; position: absolute; left: 0; right: 0; top: ${T.head+T.gap}px; }
.rb-ach-grid { padding: 12px; grid-auto-rows: 96px; gap: 8px; }
.rb-ach-card { width: 300px; padding: 14px 18px; overflow-y: auto; }
.rb-ach-pic { width: 130px; height: 130px; }
.rb-ach-pic > b { font-size: 80px; }
.rb-ach-card h3 { margin: 10px 0 5px; font-size: 24px; line-height: 27px; }
.rb-ach-card p { font-size: 20px; line-height: 24px; }
body[data-rb-back] .rb-ach-foot { display: none; }
.rb-letters small, .rb-letters p { font-size: 24px; }
.rb-letters button[data-wide] { font-size: 28px; }
`,M=`
.rb-clash { zoom: 1.35; max-width: 92% !important; }
#results-screen .rs-box { left: 50%; top: 14px; width: 760px; margin-left: -380px; }
#results-screen .rs-band { height: 80px; }
#results-screen .rs-sheet { margin-top: 8px; padding: 14px 30px 16px; }
#results-screen #results-stats > div { padding: 4px 0; }
#results-screen .rs-stone { width: 120px; font-size: 90px; line-height: 126px; }
#results-screen #results-hints { margin-top: 12px; }
`,N=`
.rb-toast :is(span, em, i) { font-size: 24px; line-height: 29px; }
#guidance-tracker > div { max-width: 400px !important; }
#guidance-tracker :is(.guidance-done, .guidance-way, .guidance-detail, .guidance-story), #guidance-tracker > div > div:first-child { font-size: 22px !important; line-height: 26px !important; }
#guidance-tracker .guidance-current { font-size: 25px !important; line-height: 28px !important; }
#hud-feed { width: 560px !important; }
.hud-feed-line { max-width: 540px !important; font-size: 22px; line-height: 26px !important; }
.hud-feed-line:nth-last-child(n+4), body[data-rb-bars] .hud-feed-line:nth-last-child(n+3) { display: none; }
body[data-rb-bars=many] .hud-feed-line { max-width: 390px !important; }
#guidance-hint { white-space: normal !important; }
#rb-caption { font-size: 20px; line-height: 1.25; }
#guidance-hint, #rb-zone-level { font-size: 22px !important; line-height: 26px !important; }
/* the notch lies in the middle of its side */
:is(#hud-feed, #rb-story-radio, #rb-zone-level, #party, #own-squad) { margin-left: env(safe-area-inset-left); }
body[data-rb-bars=many] #hud-feed { margin-left: calc(env(safe-area-inset-left) + 206px); }
body:not([data-rb-mini]) #guidance-tracker { margin-right: env(safe-area-inset-right); }
`,P=`
.rb-cr-figure { top: ${T.head+T.gap}px; width: ${T.figure}px; height: var(--bh); }
.rb-cr-right { left: ${T.figure+10}px; top: ${T.head+T.gap}px; height: var(--bh); overflow-y: auto; -webkit-overflow-scrolling: touch; }
.rb-cr-name, .rb-cr-name input, .rb-create .rb-cr-name .rb-btn { height: 62px; }
.rb-cr-name > span { display: none; }
.rb-cr-name input { font-size: 28px; }
.rb-create .rb-cr-tabs { position: static; height: 62px; padding: 0; }
.rb-cr-sheet, .rb-cr-sheet[data-low] { height: auto; min-height: 230px; overflow: visible; padding: 8px 12px; gap: 6px; }
.rb-cr-row > div:first-child { width: 110px; }
.rb-cr-row em, .rb-cr-pics span { font-size: 18px; line-height: 20px; }
.rb-cr-chips button { flex: 0 1 68px; height: 62px; }
.rb-cr-pics button, .rb-cr-pics[data-of=build] button, .rb-cr-pics[data-of=body] button { flex-basis: 118px; height: 68px; }
.rb-cr-diffs { height: auto; min-height: 178px; }
.rb-create .rb-cr-diff { padding: 12px 10px 34px; }
.rb-cr-tag, .rb-cr-why { font-size: 18px; }
.rb-create .rb-cr-life { height: auto; min-height: 66px; }
.rb-cr-chal { height: 64px; }
.rb-cr-chal > b { font-size: 18px; padding: 0 6px; }
.rb-create .rb-cr-chal button { font-size: 18px; }
.rb-cr-foot { box-shadow: 0 12px 0 #1a120d; flex: none; position: sticky; bottom: 0; z-index: 3; height: 74px; padding-right: 10px; background: #1a120d; }
.rb-cr-foot p + p { display: none; }
.rb-cr-foot p { font-size: 18px; line-height: 21px; }
.rb-create .rb-cr-foot .rb-btn { height: 62px; }
.rb-create .rb-cr-foot .rb-cr-go { width: 210px; height: 64px; font-size: 32px; }
.rb-create[data-shop] .rb-cr-figure { width: ${r.figure.phone}px; }
.rb-create[data-shop] .rb-cr-figure[data-side="now"] { left: ${r.figure.phone+8}px; }
.rb-create[data-shop] .rb-cr-right { left: ${r.figure.phone*2+18}px; overflow: hidden; }
.rb-create[data-shop] .rb-cr-sheet { overflow: hidden auto; }
.rb-create[data-shop] .rb-cr-foot { height: 74px; }
.rb-create[data-shop] .rb-hint { display: none !important; }
.rb-create[data-shop] .rb-cr-foot .rb-cr-go { width: 220px; font-size: 26px; }
.rb-cr-chips { flex-wrap: wrap; }
.rb-frame.rb-create > .rb-band { padding-left: 20px !important; }
`;function F(){if(!E)return;let e=document.createElement(`style`);e.id=`rb-phone-css`,e.textContent=I(ce+le+ue+de+fe+pe+me+he+ge+_e+M+N+P),document.head.append(e)}function I(e){return e.replace(/^([^@{}\n]+)\{/gm,(e,t)=>{let n=0,r=``,i=[];for(let e of t)(e===`(`||e===`[`)&&n++,(e===`)`||e===`]`)&&n--,e===`,`&&n===0?(i.push(r),r=``):r+=e;return i.push(r),`${i.map(e=>`html[data-big-menus] ${e.trim()}`).join(`, `)} {`})}var L=f.colors,R=f.screen,z=-(Math.atan(f.slant)*180)/Math.PI;function B(e){return e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e])}function V(e=f.facet,t=`#ffe9b8`,n=`#2a0c04`){let{w:r,h:i,cells:a,seed:o}=e,s=o,c=(e,t)=>(s=s*16807%0x7fffffff,e+(t-e)*s/0x7fffffff),l=r/a*.2,u=Array.from({length:a+1},(e,t)=>t===0||t===a?[r*t/a,r*t/a]:[r*t/a+c(-l,l),r*t/a+c(-l,l)]),d=(e,r)=>`<path d="M${e.map(e=>e.toFixed(1)).join(` `)}Z" fill="${r>0?t:n}" fill-opacity="${Math.abs(r).toFixed(2)}"/>`,p=``;for(let e=0;e<a;e++){let[t,n]=u[e],[o,s]=u[e+1],f=r*(e+.5)/a+c(-l,l),m=i*c(.42,.6);p+=d([t,0,o,0,f,m],c(.22,.36))+d([n,i,s,i,f,m],-c(.3,.44))+d([t,0,f,m,n,i],c(.02,.12))+d([o,0,f,m,s,i],-c(.08,.22))}let m=`<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${i}" preserveAspectRatio="none" viewBox="0 0 ${r} ${i}">${p}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(m)}")`}function H(e=f.cut){let t=(e*f.slant).toFixed(1);return`polygon(${t}px 0, 100% 0, 100% calc(100% - ${e}px), calc(100% - ${t}px) 100%, 0 100%, 0 ${e}px)`}function U(e,t){let n=Math.max(.1,e*f.slant),r=Math.max(.1,e),i=1+t*Math.hypot(1/n,1/r),a=e=>`${Math.max(t,e).toFixed(1)}px`,o=a(n*(i-t/r)),s=a(r*(i-t/n)),c=n.toFixed(1);return`polygon(evenodd, ${c}px 0, 100% 0, 100% calc(100% - ${r}px), calc(100% - ${c}px) 100%, 0 100%, 0 ${r}px, ${c}px 0, ${o} ${t}px, calc(100% - ${t}px) ${t}px, calc(100% - ${t}px) calc(100% - ${s}), calc(100% - ${o}) calc(100% - ${t}px), ${t}px calc(100% - ${t}px), ${t}px ${s}, ${o} ${t}px)`}function W(e){return`<span class="rb-cap">${B(e)}</span>`}function ve(e,t,n={}){return`<button ${e} class="rb-btn${n.primary?` rb-primary`:``}${n.big?` rb-big`:``}" ${n.enabled===!1?`disabled`:``}${n.off?`data-off`:``}>${J(B(t))}${n.key?W(n.key):``}</button>`}function ye(e,t,n,r){return`<button ${e} class="rb-tab" ${n?`data-on`:``}>${B(t)}${r===void 0?``:`<i>${r}</i>`}</button>`}function G(e,t=``){return`<div class="rb-head"><div class="rb-title">${B(e)}</div><div class="rb-head-right">${t}</div></div>`}function be(e,t=``,n=f.band.own){return`<div class="rb-band" style="--rb-band:${n}"><h1>${B(e)}</h1><div class="rb-band-right">${t}</div></div>`}function xe(t){let n=i()===`pad`,r=t=>n?W(e(t)):``;return`<div class="rb-navs">${r(6)}${t.map(e=>`<button type="button" tabindex="-1" ${e.attrs} class="rb-nav"${e.on?` data-on`:``}${e.wide?` data-wide`:``}${e.off?` data-off disabled`:``}>${e.icon?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e.icon}"/></svg>`:``}${e.key&&!e.off&&!n?W(e.key):``}<span>${B(e.label)}</span>${e.count===void 0?``:`<i>${e.count}</i>`}</button>`).join(``)}${r(7)}</div>`}function Se(e,t,n,r=``){return`<div ${e} class="rb-slot"${t?``:` data-empty`} style="${t?`--q:${t};`:``}${r}">${n}</div>`}function Ce(e,t,n){return`<div class="rb-stat"><span>${B(e)}</span><b>${B(t)}</b>${n===void 0?``:`<em>${B(n)}</em>`}</div>`}function we(e){return e.length===0?``:`<span class="rb-classes">${e.map(e=>`<span class="rb-class" style="--c:${f.classes[e].color}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${f.classes[e].icon}"/></svg>${f.classes[e].label}</span>`).join(``)}</span>`}function Te(e){return`<div ${e.attrs??``} class="rb-icard" style="--q:${e.color}"><div class="rb-icard-band">${e.icon??``}<div class="rb-icard-name"><h3>${B(e.name)}</h3><p>${B(e.sub)}</p></div>${e.lock||e.badges?`<div class="rb-icard-tags">${e.badges??``}${e.lock?`<span class="rb-lock">${B(e.lock)}</span>`:``}</div>`:``}</div><div class="rb-icard-body">${e.body}${e.foot?`<div class="rb-icard-foot">${e.foot}</div>`:``}</div></div>`}function Ee(e){let t=k();if(t)return e.style.transform=`translate(${t.left}px, ${t.top}px) scale(${t.k})`,t.k;let n=f.screen,r=window.innerWidth,a=window.innerHeight-(i()===`pad`?f.padBar:0),o=Math.max(.4,Math.min((r-2*n.sideX)/n.w,(a-2*n.sideY)/n.h,Math.max(1,Math.min(r/n.refW,a/n.refH))));return e.style.transform=`translate(${Math.round((r-n.w*o)/2)}px, ${Math.round((a-n.h*o)/2)}px) scale(${o})`,o}var K=`M10.3 4.0 10.5 0.7 13.5 0.7 13.7 4.0 16.4 5.1 18.9 2.9 21.1 5.1 18.9 7.6 20.0 10.3 23.3 10.5 23.3 13.5 20.0 13.7 18.9 16.4 21.1 18.9 18.9 21.1 16.4 18.9 13.7 20.0 13.5 23.3 10.5 23.3 10.3 20.0 7.6 18.9 5.1 21.1 2.9 18.9 5.1 16.4 4.0 13.7 0.7 13.5 0.7 10.5 4.0 10.3 5.1 7.6 2.9 5.1 5.1 2.9 7.6 5.1ZM15.9 12.0 14.0 15.4 10.1 15.4 8.1 12.0 10.0 8.6 14.0 8.6Z`,De=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${K}" fill="#c98a2e" fill-rule="evenodd"/><clipPath id="c"><path d="${K}" clip-rule="evenodd"/></clipPath><path d="M0 0H24L0 24Z" fill="#ffd27a" clip-path="url(#c)"/><path d="M12 5.4L18.600 12 12 18.600 5.400 12Z" fill="#8a5a1c" fill-opacity=".3" clip-path="url(#c)"/></svg>`)}")`,q=`<i class="rb-sign" title="Scrap"></i>`;function Oe(e,t=`data-scrap`){return`<span ${t} class="rb-scrap">${q}${e}</span>`}function ke(e,t,n=16){return`<b class="${t?`rb-gold`:`rb-bad`}" style="font-size:${n}px;white-space:nowrap">${q}${e}</b>`}function J(e){return a()&&(e=e.replace(/(^|>)([^<>]*\d+ scrap\b[^<>]*)/g,(e,n,r)=>`${n}${t(r).replace(/(\d+)(?: de)? chatarra\b/g,`${q}$1`)}`)),e.replace(/(\d+) scrap\b/g,`${q}$1`)}function Ae(e,t,n,r=!1){return`<div class="rb-bar" style="height:${n}px"><div${r?` class="rb-facets"`:``} style="width:${(Math.max(0,Math.min(1,e))*100).toFixed(1)}%;background-color:${t}"></div></div>`}function je(e,t,n=!1){return`<span class="rb-pips">${Array.from({length:e},(e,r)=>`<i${r<t?` data-on`:r===t&&n?` data-next`:``}></i>`).join(``)}</span>`}var Me={font:`600 15px/1.2 ${f.font}`,color:L.text,webkitTextStroke:`3px ${L.panel}`,paintOrder:`stroke fill`,letterSpacing:`0`},Ne=`skewX(${z.toFixed(2)}deg)`,Y=new WeakMap;function Pe(e,t,n){let r=w(),i=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px) scale(${r.toFixed(3)}) translate(-50%, -100%)`;Y.get(e)!==i&&(Y.has(e)||(e.style.transformOrigin=`0 0`),Y.set(e,i),e.style.transform=i)}var Fe=`polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)`;function Ie(){if(document.getElementById(`rb-kit-css`))return;let e=document.createElement(`style`);e.id=`rb-kit-css`,e.textContent=`
:root { --rb-facets: ${V()}; --rb-bold: ${V(f.bandFacet,`#ffffff`,`#000000`)}; }
.rb-kit { font: 500 15px/1.3 ${f.font}; color: ${L.text}; font-variant-numeric: tabular-nums; }
.rb-kit i { font-style: normal; }
.rb-facets { background-image: var(--rb-facets); background-size: auto 100%; }
.rb-panel { background: ${L.panel}; clip-path: ${H()}; }
.rb-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.rb-head-right { display: flex; align-items: center; gap: 16px; }
.rb-title { font-size: 30px; font-weight: 700; line-height: 34px; white-space: nowrap; }
.rb-h { margin: 0; font-size: 18px; font-weight: 700; line-height: 22px; }
.rb-dim { color: ${L.dim}; }
.rb-gold { color: ${L.goldText}; }
.rb-good { color: ${L.good}; }
.rb-bad { color: ${L.bad}; }
.rb-scrap { font-size: 24px; font-weight: 700; line-height: 28px; color: ${L.goldText}; white-space: nowrap; }
.rb-sign { display: inline-block; width: 1em; height: 1em; margin-right: .22em; vertical-align: -.13em; background: ${De} center / contain no-repeat; }
.rb-btn[data-off] .rb-sign, .rb-btn:disabled .rb-sign { opacity: .45; }
.rb-primary .rb-sign { filter: brightness(.42) saturate(1.2); }
.rb-btn, .rb-tab, .rb-cap, .rb-tile { position: relative; isolation: isolate; }
.rb-btn::before, .rb-tab::before, .rb-cap::before, .rb-tile::before { content: ''; position: absolute; inset: 0; z-index: -1; transform: skewX(${z.toFixed(2)}deg); }
.rb-btn, .rb-tab { margin: 0; border: 0; background: none; font: 700 16px/20px ${f.font}; white-space: nowrap; cursor: pointer; outline: none; }
.rb-btn { margin: 0 6px; padding: 6px 18px; color: ${L.text}; }
.rb-btn::before { background-color: ${L.tileEdge}; }
.rb-btn:hover::before { background-color: #74593f; }
.rb-primary { color: ${L.ink}; }
.rb-primary::before { background: var(--rb-bold) 0 0 / 520px 100% ${L.gold}; }
.rb-primary:hover::before { background-color: #ffc25e; }
.rb-btn:active { transform: translateY(1px); }
.rb-btn:disabled, .rb-btn[data-off] { color: ${L.faint}; cursor: default; transform: none; }
.rb-btn:disabled::before, .rb-btn[data-off]::before { background-color: #291e16; }
.rb-btn:focus-visible::before, .rb-tab:focus-visible::before { outline: 2px solid ${L.select}; outline-offset: 2px; }
.rb-btn .rb-cap { margin-left: 9px; margin-right: -6px; }
.rb-tabs { display: flex; gap: 3px; padding-left: 7px; }
.rb-tab { padding: 6px 13px; color: ${L.dim}; }
.rb-tab::before { background-color: #291e16; }
.rb-tab:hover { color: ${L.text}; }
.rb-tab:hover::before { background-color: ${L.tile}; }
.rb-tab[data-on] { color: ${L.ink}; }
.rb-tab[data-on]::before { background-color: ${L.gold}; }
.rb-tab i { margin-left: 7px; font-weight: 500; font-size: 14px; }
.rb-cap { display: inline-block; padding: 0 7px; min-width: 9px; text-align: center; color: ${L.ink}; font: 700 14px/18px ${f.font}; }
.rb-cap::before { background: var(--rb-cap, ${L.goldText}); }
.rb-plate { position: relative; isolation: isolate; letter-spacing: 0; font-family: ${f.font}; color: ${L.text}; }
.rb-plate::before { content: ''; position: absolute; inset: 0; z-index: -1; background: ${L.plate}; transform: skewX(${z.toFixed(2)}deg); }
.rb-cased { text-transform: lowercase; display: inline-block; }
.rb-cased::first-letter { text-transform: uppercase; }
.rb-tile { display: flex; align-items: center; justify-content: center; font-weight: 700; }
.rb-tile::before { background: ${L.tile}; border-top: 3px solid ${L.tileEdge}; box-sizing: border-box; }
.rb-bar { overflow: hidden; background: ${L.line}; transform: skewX(${z.toFixed(2)}deg); }
.rb-bar > div { height: 100%; }
.rb-pips { display: inline-flex; gap: 3px; vertical-align: middle; }
.rb-pips i { width: 16px; height: 9px; background: ${L.line}; transform: skewX(${z.toFixed(2)}deg); }
.rb-pips i[data-on] { background: ${L.gold}; }
.rb-pips i[data-next] { background: none; box-shadow: inset 0 0 0 1.5px ${L.gold}; }
.rb-frame { position: absolute; left: 0; top: 0; width: ${R.w}px; height: ${R.h}px; transform-origin: 0 0; font-size: 19px; line-height: 1.25; }
.rb-frame p, .rb-frame h1, .rb-frame h3 { margin: 0; }
.rb-band { position: relative; height: ${R.band}px; box-sizing: border-box; padding: 0 34px; display: flex; align-items: center; justify-content: space-between; gap: 24px; background: var(--rb-bold) 0 0 / ${R.w}px 100% var(--rb-band); clip-path: ${H(R.cut)}; }
.rb-band h1 { font-size: 50px; font-weight: 800; line-height: 1; white-space: nowrap; text-shadow: 0 3px 0 rgba(0,0,0,.35); }
.rb-band-right { display: flex; align-items: center; gap: 22px; }
.rb-band .rb-scrap { font-size: 36px; font-weight: 800; line-height: 1; color: ${L.text}; text-shadow: 0 2px 0 rgba(0,0,0,.35); }
.rb-band .rb-btn::before { background-color: ${L.sheet}; }
.rb-band .rb-btn:hover::before { background-color: ${L.tileEdge}; }
.rb-navs { position: relative; height: ${R.tabs}px; margin-top: ${R.gap}px; display: flex; gap: ${R.gap}px; padding: 0 9px; }
.rb-nav { position: relative; isolation: isolate; flex: 1; min-width: 0; margin: 0; border: 0; padding: 0 14px; background: none; display: flex; align-items: center; justify-content: center; gap: 12px; font: 700 22px/1 ${f.font}; color: ${L.text}; white-space: nowrap; cursor: pointer; outline: none; }
.rb-navs > .rb-cap { align-self: center; flex: none; margin: 0 8px; font-size: 18px; line-height: 26px; }
.rb-nav::before { content: ''; position: absolute; inset: 0; z-index: -1; background: ${L.sheetLine}; transform: skewX(${z.toFixed(2)}deg); }
.rb-nav:hover::before { background: ${L.tileEdge}; }
.rb-nav[data-wide] { flex: 1.45; font-size: 26px; }
.rb-nav svg { flex: none; width: 28px; height: 28px; margin: 0 -2px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.rb-nav[data-wide] svg { width: 34px; height: 34px; }
.rb-nav[data-off] { cursor: default; color: ${L.faint}; opacity: .55; }
.rb-nav[data-off]::before { background: ${L.sheetLine}; }
.rb-nav .rb-cap { --rb-cap: #cdb994; font-size: 16px; line-height: 22px; }
.rb-nav i { font-weight: 500; font-size: 18px; opacity: .75; }
.rb-nav[data-on] { color: #2a1a08; cursor: default; }
.rb-nav[data-on]::before { background: var(--rb-bold) 0 0 / 520px 100% #eba936; }
.rb-nav[data-on] .rb-cap { --rb-cap: #2a1a08; color: #ffe2a0; }
.rb-body { position: absolute; left: 0; bottom: 0; width: ${R.w}px; height: ${R.bodyH}px; }
.rb-sheet { background: ${L.sheet}; clip-path: ${H(24)}; box-sizing: border-box; }
.rb-slot { position: relative; box-sizing: border-box; overflow: hidden; clip-path: ${H(R.slotCut)}; background: linear-gradient(color-mix(in srgb, var(--q) 48%, ${L.panel}), color-mix(in srgb, var(--q) 27%, ${L.panel})); }
.rb-slot[data-empty] { background: ${L.sheetLine}; }
.rb-cell { box-sizing: border-box; background: color-mix(in srgb, var(--q) 38%, ${L.panel}); box-shadow: inset 0 -4px 0 var(--q); }
.rb-slot[data-shown]::after { content: ''; position: absolute; inset: 0; background: ${L.select}; clip-path: ${U(R.slotCut,4)}; pointer-events: none; }
body[data-rb-device="pad"] .rb-slot[data-shown]::after { background: ${L.dim}; }
body[data-rb-device="pad"] .rb-cell[data-shown] { outline-color: ${L.dim} !important; box-shadow: inset 0 -4px 0 var(--q); }
.rb-cell[data-shown] { outline: 3px solid ${L.select} !important; outline-offset: 0 !important; box-shadow: inset 0 -4px 0 var(--q), 0 0 14px 3px ${L.selectGlow}; z-index: 2; }
.rb-stats { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; }
.rb-stats[data-one] { grid-template-columns: 1fr; }
.rb-stat { display: flex; align-items: baseline; gap: 12px; padding: 5px 0; border-bottom: 2px solid ${L.sheetLine}; }
.rb-stat span { flex: 1; min-width: 0; }
.rb-stat b { font-weight: 800; white-space: nowrap; }
.rb-stat em { font-style: normal; min-width: 62px; text-align: right; color: ${L.dim}; white-space: nowrap; }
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
.rb-class { display: inline-flex; align-items: center; gap: 7px; padding: 4px 13px 5px 10px; background: ${L.panel}; color: var(--c); font-size: 20px; line-height: 24px; font-weight: 800; white-space: nowrap; clip-path: ${H(9)}; -webkit-text-stroke: 0; text-shadow: none; }
.rb-class svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.rb-lock { position: relative; isolation: isolate; flex: none; padding: 3px 14px; font-weight: 800; color: ${L.panel}; white-space: nowrap; }
.rb-lock::before { content: ''; position: absolute; inset: 0; z-index: -1; background: ${L.bad}; transform: skewX(${z.toFixed(2)}deg); }
.rb-big-number { font-size: 46px; font-weight: 800; line-height: 1.05; white-space: nowrap; }
.rb-big-number small { margin-left: 4px; font-size: 19px; font-weight: 500; }
.rb-btn.rb-big { padding: 11px 26px; font-size: 22px; line-height: 26px; }
.rb-row { border-top: 1px solid ${L.line}; }
.rb-kit ::-webkit-scrollbar { width: 6px; }
.rb-kit ::-webkit-scrollbar-track { background: ${L.trough}; }
.rb-kit ::-webkit-scrollbar-thumb { background: ${L.tileEdge}; }
`,document.head.append(e),F()}var X={panelBg:[13,14,17,.72],panelBorder:[232,200,150,.16],text:[240,232,214,1],accent:[232,181,106,1],health:[214,74,50,1],stamina:[128,166,60,1],barBg:[0,0,0,.5]},Z={panelBg:[3,9,14,.8],panelBorder:[51,184,214,.65],text:[204,235,247,1],accent:[77,224,255,1],health:[77,224,255,1],stamina:[77,224,255,1],barBg:[6,15,22,1]},Le={amber:[255,196,82,1],danger:[242,97,77,1]},Re=.35;function Q(e,t,n){let r=Math.min(1,Math.max(0,n));return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r,e[3]+(t[3]-e[3])*r]}function ze(e){return`rgba(${Math.round(e[0])}, ${Math.round(e[1])}, ${Math.round(e[2])}, ${+e[3].toFixed(3)})`}var $=Z;function Be(e){let t=(e,t)=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16),t],n=t(e.accent,1);$={panelBg:t(e.panel,.9),panelBorder:t(e.line,.65),text:t(e.text,1),accent:n,health:n,stamina:n,barBg:t(e.trough,1)}}function Ve(e){return{panelBg:Q(X.panelBg,$.panelBg,e),panelBorder:Q(X.panelBorder,$.panelBorder,e),text:Q(X.text,$.text,e),accent:Q(X.accent,$.accent,e),health:Q(X.health,$.health,e),stamina:Q(X.stamina,$.stamina,e),barBg:Q(X.barBg,$.barBg,e)}}export{o as $,ye as A,w as B,W as C,Oe as D,ke as E,T as F,S as G,x as H,ie as I,g as J,ne as K,ae as L,E as M,k as N,Se as O,se as P,l as Q,C as R,Te as S,je as T,v as U,y as V,te as W,c as X,f as Y,u as Z,B as _,Ve as a,G as b,Fe as c,Ae as d,s as et,ve as f,U as g,H as h,ze as i,xe as j,Ce as k,Me as l,J as m,Z as n,Be as o,we as p,_ as q,Le as r,Ne as s,Re as t,d as tt,be as u,V as v,Pe as w,Ie as x,Ee as y,re as z};
