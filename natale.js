/* Tema di Natale di LONEBURDEGAZZ 2.0: si accende e si spegne da solo. */
(function () {
  'use strict';
  var INIZIO = Date.parse('2026-12-23T00:00:00+01:00');
  var FINE = Date.parse('2027-01-06T23:59:59+01:00'); // ora italiana

  // elementi del sito
  var LOGO = '.clanlogo', TESTATA = '.top', CONTENUTO = '.wrap', FOTO = '.fas .fc';
  var SCURO = '.nat-scuro'; // classe messa qui sotto quando il sito è scuro
  var TASTI = ['.tasto-installa', '.tasto-esci', '.torcia', '.tasto-stagione', '.tasto-rinomina', '.tasto-chiudi', '.tasto-excel'];

  var radice = document.documentElement, scarto = 0, nodi = [], icone = [], stile = null;
  var tasti = function (fine) { return TASTI.map(function (t) { return '.natale ' + t + fine; }).join(','); };

  var CSS = [
    '.natale ' + LOGO + '{content:url("logo_natale.webp");object-fit:contain;height:74px;margin:-9px 0}',
    tasti('') + '{position:relative}',
    tasti('::before') + '{content:"";position:absolute;left:-3px;right:-3px;top:-9px;height:22px;box-sizing:border-box;pointer-events:none;border:solid transparent;border-width:0 22px;border-image:NEVE 0 22 fill/0 22px/0 round stretch;transform-origin:50% 45%;transition:transform .45s cubic-bezier(.3,1.9,.5,1)}',
    // passando sopra la neve si gonfia, premendo si schiaccia; ogni tanto ne cade un mucchietto
    '@media (hover:hover){' + tasti(':hover::before') + '{transform:translateY(-2px) scaleY(1.14)}}',
    tasti(':active::before') + '{transform:translateY(2px) scaleY(.7);transition-duration:.08s}',
    tasti('::after') + '{content:"";position:absolute;left:14%;top:3px;width:5px;height:5px;border-radius:50%;background:#fff;box-shadow:6px -2px 0 -1px #fff,-4px -3px 0 -1.5px #e4eef7;opacity:0;pointer-events:none;animation:nat-crolla 7s ease-in infinite}',
    '@media (max-width:759px){.natale .tasto-installa::before{border-image-width:0 50%}}',
    tasti(':active::after') + '{animation-duration:.7s;animation-delay:0s}',
    '.natale .torcia::after{left:70%;animation-delay:-3s}.natale .tasto-rinomina::after{left:76%;animation-delay:-5s}.natale .tasto-chiudi::after{left:88%;animation-delay:-1.5s}.natale .tasto-excel::after{left:82%;animation-delay:-4s}',
    '@keyframes nat-crolla{0%,80%{opacity:0;transform:none}82%{opacity:1;transform:none}96%{opacity:.9}100%{opacity:0;transform:translateY(52px) scale(.6)}}',
    '.nat-luci{position:absolute;left:0;right:0;top:100%;height:44px;pointer-events:none;background:LUCI 0 0 repeat-x}',
    '.natale ' + FOTO + '{position:relative}',
    '.natale ' + FOTO + '::after{content:"";position:absolute;left:-20%;top:-52%;width:118%;aspect-ratio:118/93;pointer-events:none;background:url("natale_cappello.webp") center/100% 100% no-repeat}',
    '.nat-fondo{position:fixed;left:0;right:0;bottom:0;height:min(440px,72vh);overflow:hidden;pointer-events:none;z-index:38}',
    '.nat-fondo::before{content:"";position:absolute;left:0;right:0;bottom:0;height:78px;background:BOSCO1 center bottom repeat-x}',
    SCURO + ' .nat-fondo::before{background-image:BOSCO2}',
    '.nat-fondo::after{content:"";position:absolute;left:0;right:0;bottom:0;height:46px;z-index:1;background:MONTE1 center/100% 100% no-repeat}',
    SCURO + ' .nat-fondo::after{background-image:MONTE2}',
    '.nat-slitta{position:absolute;inset:0;width:100%;height:100%}',
    '.nat-pino{position:absolute;line-height:0;margin-left:-60px;transform-origin:50% 100%;animation:nat-dondola 7s ease-in-out infinite}.nat-pino1{left:6.25%;bottom:29px}.nat-pino2{left:93.75%;bottom:29px;animation-delay:-3s}',
    '.nat-pino svg{width:120px;height:150px;overflow:visible;transform-origin:50% 100%}@keyframes nat-dondola{0%,100%{transform:rotate(-.6deg)}50%{transform:rotate(.6deg)}}',
    // al passaggio della slitta: gli alberi si scuotono, il pupazzo saluta col cilindro
    '.nat-scossa svg{animation:nat-scossa 1.1s ease-out}@keyframes nat-scossa{0%{transform:none}18%{transform:rotate(2.6deg)}38%{transform:rotate(-1.8deg)}58%{transform:rotate(1.1deg)}78%{transform:rotate(-.5deg)}100%{transform:none}}',
    '.nat-capp{transform-origin:16px 13px}.nat-ciao .nat-capp{animation:nat-capp 1.5s cubic-bezier(.4,0,.2,1)}@keyframes nat-capp{0%,100%{transform:none}12%{transform:translateY(1.5px)}35%,65%{transform:translate(-5px,-11px) rotate(-24deg)}88%{transform:translateY(1px)}}',
    '.nat-cosa{position:absolute;overflow:visible}',
    '.nat-luce{animation:nat-luce 2.4s ease-in-out infinite}.nat-l1{animation-delay:.6s}.nat-l2{animation-delay:1.2s}.nat-l3{animation-delay:1.8s}@keyframes nat-luce{0%,45%,100%{opacity:1}72%{opacity:.15}}',
    '.nat-neve{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:40}',
    '.nat-neve i{position:absolute;top:-24px;color:#6594c4;animation:nat-cade linear infinite}' + SCURO + ' .nat-neve i{color:#fff}',
    '.nat-neve i::before{content:"";display:block;width:100%;height:100%;border-radius:50%;background:currentColor;animation:nat-vento ease-in-out infinite alternate;animation-duration:var(--v);animation-delay:inherit}',
    '.nat-neve .nat-crist::before{border-radius:0;-webkit-mask:CRIST center/contain no-repeat;mask:CRIST center/contain no-repeat;animation-name:nat-gira}',
    '@keyframes nat-cade{to{transform:translate(var(--x),calc(100vh + 48px))}}@keyframes nat-vento{from{transform:translateX(-11px)}to{transform:translateX(11px)}}@keyframes nat-gira{from{transform:translateX(-18px) rotate(0)}to{transform:translateX(18px) rotate(200deg)}}',
    // stelle cadenti: davanti al sito, non bloccano i clic
    '.nat-scie{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:37}',
    '.nat-scia{position:absolute;opacity:0;animation:nat-scia 16s linear infinite}',
    '.nat-scia::before{content:"";display:block;width:170px;height:3px;border-radius:3px;background:linear-gradient(90deg,rgba(217,142,0,0),#d98e00)}',
    '.nat-scia::after{content:"";position:absolute;right:-9px;top:-8px;width:19px;height:19px;background:#d98e00;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)}',
    SCURO + ' .nat-scia::before{background:linear-gradient(90deg,rgba(255,255,255,0),#fff6d6)}' + SCURO + ' .nat-scia::after{background:#fff6d6}',
    '@keyframes nat-scia{0%{opacity:0;transform:rotate(24deg) translateX(0)}1%{opacity:1}6%{opacity:1}8%,100%{opacity:0;transform:rotate(24deg) translateX(620px)}}',
    '@media (max-width:759px){.nat-scia::before{width:100px}}',
    // foto su due righe: spazio per i cappellini di sotto
    '@media (max-width:1199px){.natale .fas .fl{row-gap:15px}}',
    // telefono: versione leggera, senza luci, alberi, slitta e neve in fondo
    '@media (max-width:759px){.nat-luci,.nat-fondo{display:none}.natale ' + LOGO + '{height:52px;margin:-6px 0}}',
    '@media (min-width:760px){.natale ' + TESTATA + '{position:relative}.natale ' + CONTENUTO + '{margin-top:22px;margin-bottom:120px}}',
    '@media (max-width:1050px){.nat-fondo>svg:nth-of-type(5),.nat-fondo>svg:nth-of-type(8){display:none}}',
    '@media (prefers-reduced-motion:reduce){.natale .tasto3d::after,.nat-pino,.nat-scossa svg,.nat-ciao .nat-capp,.nat-luce,.nat-neve i,.nat-scia{animation:none}.nat-neve{display:none!important}}'
  ].join('\n');
  var IMG = {
    NEVE: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'88\' height=\'22\' viewBox=\'0 0 88 22\'%3E%3Cdefs%3E%3ClinearGradient id=\'n\' x1=\'0\' y1=\'0\' x2=\'0\' y2=\'1\'%3E%3Cstop offset=\'.45\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'1\' stop-color=\'%23b4cde4\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=\'M35.300 14.500L36.900 19.500L38.500 14.500ZM73 14L74.200 19L75.600 13.500Z\' fill=\'%23d9eefc\' stroke=\'%238fb0cf\' stroke-width=\'.6\'/%3E%3Cpath d=\'M1 12C0 6 5 3 11 3.500C15 1.500 19 2.200 22 2.500C28 3.200 31 1 38 1C46 1 50 4 56 3C60 2.300 63 2.200 66 2.500C70 2.900 74 1.500 78 3.500C84 3 88 6 87 12C87 16 83 17 81 14C79 12 77 12 75 14.500C73 17 69 14 66 12.500C62 10.500 60 13 58 16C56 19 53 18.500 52 15.500C51 12.500 47 12 44 13C41 14 40 16 37 15.500C34 15 33 12 30 11.500C27 11 25 13.800 22 12.500C19 11 17 12.500 15 15C13 18 9.500 17.500 8.500 14.500C7.500 12.500 5 16.500 3 15C1.500 14 1 13.500 1 12Z\' fill=\'url(%23n)\' stroke=\'%238fb0cf\' stroke-width=\'.8\'/%3E%3Cpath d=\'M6 7.500C9 5.800 12 5.800 15 6.300M29 5.500C33 3.800 39 3.500 43 4.500M70 5.500C73 4.800 76 4.800 79 6\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'1.8\' stroke-linecap=\'round\'/%3E%3Cpath d=\'M12 10.500C14 9.500 17 9.500 19 10.300M46 10C49 9.300 52 9.800 54 11M61 9.500C64 8.800 67 9 70 10\' fill=\'none\' stroke=\'%23c6daec\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3C/svg%3E")',
    LUCI: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'360\' height=\'44\'%3E%3Cstyle%3E.a,.d%7Banimation:a 2.5s ease-in-out infinite%7D.o%7Banimation:o 3.6s ease-in-out infinite%7D.t0%7Banimation-delay:-2.5s%7D.t1%7Banimation-delay:-2.25s%7D.t2%7Banimation-delay:-2s%7D.t3%7Banimation-delay:-1.75s%7D.t4%7Banimation-delay:-1.5s%7D.t5%7Banimation-delay:-1.25s%7D.t6%7Banimation-delay:-1s%7D.t7%7Banimation-delay:-0.75s%7D.t8%7Banimation-delay:-0.5s%7D.t9%7Banimation-delay:-0.25s%7D%40keyframes a%7B0%25,45%25,100%25%7Bopacity:1%7D72%25%7Bopacity:.12%7D%7D%40keyframes o%7B0%25,100%25%7Btransform:rotate(-5deg)%7D50%25%7Btransform:rotate(5deg)%7D%7D%40media(prefers-reduced-motion:reduce)%7B.a,.d,.o%7Banimation:none%7D%7D%3C/style%3E%3Cdefs%3E%3CradialGradient id=\'ar\'%3E%3Cstop offset=\'.15\' stop-color=\'%23ff2a3f\' stop-opacity=\'.8\'/%3E%3Cstop offset=\'.5\' stop-color=\'%23ff2a3f\' stop-opacity=\'.28\'/%3E%3Cstop offset=\'1\' stop-color=\'%23ff2a3f\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'br\' cx=\'.5\' cy=\'.45\' r=\'.62\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.18\' stop-color=\'%23ffb0a6\'/%3E%3Cstop offset=\'.58\' stop-color=\'%23ff2a3f\'/%3E%3Cstop offset=\'1\' stop-color=\'%23a30d1e\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'ag\'%3E%3Cstop offset=\'.15\' stop-color=\'%23ffb514\' stop-opacity=\'.8\'/%3E%3Cstop offset=\'.5\' stop-color=\'%23ffb514\' stop-opacity=\'.28\'/%3E%3Cstop offset=\'1\' stop-color=\'%23ffb514\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bg\' cx=\'.5\' cy=\'.45\' r=\'.62\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.18\' stop-color=\'%23fff3c4\'/%3E%3Cstop offset=\'.58\' stop-color=\'%23ffb514\'/%3E%3Cstop offset=\'1\' stop-color=\'%23a86a00\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'av\'%3E%3Cstop offset=\'.15\' stop-color=\'%231ed15a\' stop-opacity=\'.8\'/%3E%3Cstop offset=\'.5\' stop-color=\'%231ed15a\' stop-opacity=\'.28\'/%3E%3Cstop offset=\'1\' stop-color=\'%231ed15a\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bv\' cx=\'.5\' cy=\'.45\' r=\'.62\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.18\' stop-color=\'%23c4ffd4\'/%3E%3Cstop offset=\'.58\' stop-color=\'%231ed15a\'/%3E%3Cstop offset=\'1\' stop-color=\'%230b7030\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'ab\'%3E%3Cstop offset=\'.15\' stop-color=\'%232f8dff\' stop-opacity=\'.8\'/%3E%3Cstop offset=\'.5\' stop-color=\'%232f8dff\' stop-opacity=\'.28\'/%3E%3Cstop offset=\'1\' stop-color=\'%232f8dff\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bb\' cx=\'.5\' cy=\'.45\' r=\'.62\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.18\' stop-color=\'%23cde6ff\'/%3E%3Cstop offset=\'.58\' stop-color=\'%232f8dff\'/%3E%3Cstop offset=\'1\' stop-color=\'%230f4694\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'ac\'%3E%3Cstop offset=\'.15\' stop-color=\'%23ff7a1a\' stop-opacity=\'.8\'/%3E%3Cstop offset=\'.5\' stop-color=\'%23ff7a1a\' stop-opacity=\'.28\'/%3E%3Cstop offset=\'1\' stop-color=\'%23ff7a1a\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bc\' cx=\'.5\' cy=\'.45\' r=\'.62\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.18\' stop-color=\'%23ffe0bd\'/%3E%3Cstop offset=\'.58\' stop-color=\'%23ff7a1a\'/%3E%3Cstop offset=\'1\' stop-color=\'%23a34300\'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d=\'M0 3.0L3 4.8L6 4.4L9 4.0L12 5.7L15 7.5L18 7.0L21 6.4L24 8.1L27 9.7L30 9.1L33 8.5L36 10.0L39 11.6L42 10.9L45 10.2L48 11.6L51 13.0L54 12.2L57 11.4L60 12.8L63 14.1L66 13.2L69 12.3L72 13.6L75 14.8L78 13.8L81 12.8L84 14.0L87 15.1L90 14.0L93 12.9L96 14.0L99 15.0L102 13.8L105 12.6L108 13.6L111 14.5L114 13.2L117 11.9L120 12.8L123 13.6L126 12.2L129 10.8L132 11.6L135 12.3L138 10.9L141 9.4L144 10.0L147 10.7L150 9.1L153 7.5L156 8.1L159 8.6L162 7.0L165 5.3L168 5.7L171 6.2L174 4.4L177 2.6L180 3.0L183 4.8L186 4.4L189 4.0L192 5.7L195 7.5L198 7.0L201 6.4L204 8.1L207 9.7L210 9.1L213 8.5L216 10.0L219 11.6L222 10.9L225 10.2L228 11.6L231 13.0L234 12.2L237 11.4L240 12.8L243 14.1L246 13.2L249 12.3L252 13.6L255 14.8L258 13.8L261 12.8L264 14.0L267 15.1L270 14.0L273 12.9L276 14.0L279 15.0L282 13.8L285 12.6L288 13.6L291 14.5L294 13.2L297 11.9L300 12.8L303 13.6L306 12.2L309 10.8L312 11.6L315 12.3L318 10.9L321 9.4L324 10.0L327 10.7L330 9.1L333 7.5L336 8.1L339 8.6L342 7.0L345 5.3L348 5.7L351 6.2L354 4.4L357 2.6L360 3.0\' fill=\'none\' stroke=\'%230f3d25\' stroke-width=\'1.7\'/%3E%3Cpath d=\'M0 3.0L3 2.6L6 4.4L9 6.2L12 5.7L15 5.3L18 7.0L21 8.6L24 8.1L27 7.5L30 9.1L33 10.7L36 10.0L39 9.4L42 10.9L45 12.3L48 11.6L51 10.8L54 12.2L57 13.6L60 12.8L63 11.9L66 13.2L69 14.5L72 13.6L75 12.6L78 13.8L81 15.0L84 14.0L87 12.9L90 14.0L93 15.1L96 14.0L99 12.8L102 13.8L105 14.8L108 13.6L111 12.3L114 13.2L117 14.1L120 12.8L123 11.4L126 12.2L129 13.0L132 11.6L135 10.2L138 10.9L141 11.6L144 10.0L147 8.5L150 9.1L153 9.7L156 8.1L159 6.4L162 7.0L165 7.5L168 5.7L171 4.0L174 4.4L177 4.8L180 3.0L183 2.6L186 4.4L189 6.2L192 5.7L195 5.3L198 7.0L201 8.6L204 8.1L207 7.5L210 9.1L213 10.7L216 10.0L219 9.4L222 10.9L225 12.3L228 11.6L231 10.8L234 12.2L237 13.6L240 12.8L243 11.9L246 13.2L249 14.5L252 13.6L255 12.6L258 13.8L261 15.0L264 14.0L267 12.9L270 14.0L273 15.1L276 14.0L279 12.8L282 13.8L285 14.8L288 13.6L291 12.3L294 13.2L297 14.1L300 12.8L303 11.4L306 12.2L309 13.0L312 11.6L315 10.2L318 10.9L321 11.6L324 10.0L327 8.5L330 9.1L333 9.7L336 8.1L339 6.4L342 7.0L345 7.5L348 5.7L351 4.0L354 4.4L357 4.8L360 3.0\' fill=\'none\' stroke=\'%232f7a50\' stroke-width=\'1.5\'/%3E%3Cg transform=\'translate(18 7.0) rotate(-7.2)\'%3E%3Cg class=\'o t0\'%3E%3Ccircle class=\'a t0\' cy=\'12\' r=\'15\' fill=\'url(%23ar)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%23a30d1e\'/%3E%3Cpath class=\'d t0\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23br)\' stroke=\'%23a30d1e\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(54 12.2) rotate(-3.6)\'%3E%3Cg class=\'o t7\'%3E%3Ccircle class=\'a t1\' cy=\'12\' r=\'15\' fill=\'url(%23ag)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%23a86a00\'/%3E%3Cpath class=\'d t1\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bg)\' stroke=\'%23a86a00\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(90 14.0) rotate(-0.0)\'%3E%3Cg class=\'o t4\'%3E%3Ccircle class=\'a t2\' cy=\'12\' r=\'15\' fill=\'url(%23av)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%230b7030\'/%3E%3Cpath class=\'d t2\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bv)\' stroke=\'%230b7030\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(126 12.2) rotate(3.6)\'%3E%3Cg class=\'o t1\'%3E%3Ccircle class=\'a t3\' cy=\'12\' r=\'15\' fill=\'url(%23ab)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%230f4694\'/%3E%3Cpath class=\'d t3\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bb)\' stroke=\'%230f4694\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(162 7.0) rotate(7.2)\'%3E%3Cg class=\'o t8\'%3E%3Ccircle class=\'a t4\' cy=\'12\' r=\'15\' fill=\'url(%23ac)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%23a34300\'/%3E%3Cpath class=\'d t4\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bc)\' stroke=\'%23a34300\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(198 7.0) rotate(-7.2)\'%3E%3Cg class=\'o t5\'%3E%3Ccircle class=\'a t5\' cy=\'12\' r=\'15\' fill=\'url(%23ar)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%23a30d1e\'/%3E%3Cpath class=\'d t5\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23br)\' stroke=\'%23a30d1e\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(234 12.2) rotate(-3.6)\'%3E%3Cg class=\'o t2\'%3E%3Ccircle class=\'a t6\' cy=\'12\' r=\'15\' fill=\'url(%23ag)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%23a86a00\'/%3E%3Cpath class=\'d t6\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bg)\' stroke=\'%23a86a00\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(270 14.0) rotate(-0.0)\'%3E%3Cg class=\'o t9\'%3E%3Ccircle class=\'a t7\' cy=\'12\' r=\'15\' fill=\'url(%23av)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%230b7030\'/%3E%3Cpath class=\'d t7\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bv)\' stroke=\'%230b7030\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(306 12.2) rotate(3.6)\'%3E%3Cg class=\'o t6\'%3E%3Ccircle class=\'a t8\' cy=\'12\' r=\'15\' fill=\'url(%23ab)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%230f4694\'/%3E%3Cpath class=\'d t8\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bb)\' stroke=\'%230f4694\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cg transform=\'translate(342 7.0) rotate(7.2)\'%3E%3Cg class=\'o t3\'%3E%3Ccircle class=\'a t9\' cy=\'12\' r=\'15\' fill=\'url(%23ac)\'/%3E%3Cpath d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'%23a34300\'/%3E%3Cpath class=\'d t9\' d=\'M-3 6C-6.200 10 -5.600 15.500 0 20C5.600 15.500 6.200 10 3 6Z\' fill=\'url(%23bc)\' stroke=\'%23a34300\' stroke-width=\'.7\'/%3E%3Cpath d=\'M-2.600 9C-3.600 11 -3.400 13 -2.400 14.500\' fill=\'none\' stroke=\'%23fff\' stroke-opacity=\'.75\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3Crect x=\'-3.400\' y=\'0\' width=\'6.800\' height=\'6.500\' rx=\'1.400\' fill=\'%2314492f\'/%3E%3Cpath d=\'M-3.400 2.300H3.400M-3.400 4.400H3.400\' stroke=\'%233f9a68\' stroke-width=\'.8\'/%3E%3C/g%3E%3C/g%3E%3Cpath d=\'M-9 1.500C-9 -3 9 -3 9 1.500C7 5.500 4 4 2 6.500C0 8.500 -2 4.500 -4 5C-7 5.500 -9 4 -9 1.500Z\' fill=\'%23fff\' stroke=\'%23b9cde0\' stroke-width=\'.7\'/%3E%3Cpath d=\'M171 1.500C171 -3 189 -3 189 1.500C187 5.500 184 4 182 6.500C180 8.500 178 4.500 176 5C173 5.500 171 4 171 1.500Z\' fill=\'%23fff\' stroke=\'%23b9cde0\' stroke-width=\'.7\'/%3E%3Cpath d=\'M351 1.500C351 -3 369 -3 369 1.500C367 5.500 364 4 362 6.500C360 8.500 358 4.500 356 5C353 5.500 351 4 351 1.500Z\' fill=\'%23fff\' stroke=\'%23b9cde0\' stroke-width=\'.7\'/%3E%3C/svg%3E")',
    HAT: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'-62 -90 124 102\'%3E%3Cpath d=\'M-49 -22C-57 -50 -46 -81 -22 -85C2 -89 20 -80 23 -60L15 -58C10 -66 3 -68 -4 -64L-6 -52Z\' fill=\'%23d3122a\'/%3E%3Cpath d=\'M-4 -66C-9 -74 -16 -77 -24 -76C-15 -72 -11 -64 -10 -54L-6 -52Z\' fill=\'%239c0c1e\'/%3E%3Cg fill=\'none\' stroke-linecap=\'round\'%3E%3Cpath d=\'M-50.4 -16.4A53 53 0 0 1 -1.8 -53\' stroke=\'%23b9c9d8\' stroke-width=\'15\'/%3E%3Cpath d=\'M-50.4 -16.4A53 53 0 0 1 -1.8 -53\' stroke=\'%23fff\' stroke-width=\'12.5\'/%3E%3C/g%3E%3Ccircle cx=\'19\' cy=\'-60\' r=\'8.5\' fill=\'%23fff\' stroke=\'%23b9c9d8\' stroke-width=\'1.3\'/%3E%3C/svg%3E")',
    MONTE1: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1440 70\' preserveAspectRatio=\'none\'%3E%3Cdefs%3E%3ClinearGradient id=\'n\' x1=\'0\' y1=\'0\' x2=\'0\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%23ffffff\'/%3E%3Cstop offset=\'1\' stop-color=\'%23bdd3e8\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=\'M0 10.7L30 10.8L60 11.3L90 12.2L120 13.3L150 14.7L180 16.4L210 18.4L240 20.5L270 22.9L300 25.3L330 27.9L360 30.4L390 33.0L420 35.6L450 38.0L480 40.3L510 42.5L540 44.4L570 46.1L600 47.6L630 48.7L660 49.5L690 50.0L720 50.2L750 50.0L780 49.5L810 48.7L840 47.6L870 46.1L900 44.4L930 42.5L960 40.3L990 38.0L1020 35.6L1050 33.0L1080 30.4L1110 27.9L1140 25.3L1170 22.9L1200 20.5L1230 18.4L1260 16.4L1290 14.7L1320 13.3L1350 12.2L1380 11.3L1410 10.8L1440 10.7V70H0Z\' fill=\'url(%23n)\'/%3E%3Cpath d=\'M0 10.7L30 10.8L60 11.3L90 12.2L120 13.3L150 14.7L180 16.4L210 18.4L240 20.5L270 22.9L300 25.3L330 27.9L360 30.4L390 33.0L420 35.6L450 38.0L480 40.3L510 42.5L540 44.4L570 46.1L600 47.6L630 48.7L660 49.5L690 50.0L720 50.2L750 50.0L780 49.5L810 48.7L840 47.6L870 46.1L900 44.4L930 42.5L960 40.3L990 38.0L1020 35.6L1050 33.0L1080 30.4L1110 27.9L1140 25.3L1170 22.9L1200 20.5L1230 18.4L1260 16.4L1290 14.7L1320 13.3L1350 12.2L1380 11.3L1410 10.8L1440 10.7\' fill=\'none\' stroke=\'%238fb0cf\' stroke-width=\'1.6\' vector-effect=\'non-scaling-stroke\'/%3E%3C/svg%3E")',
    MONTE2: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1440 70\' preserveAspectRatio=\'none\'%3E%3Cdefs%3E%3ClinearGradient id=\'n\' x1=\'0\' y1=\'0\' x2=\'0\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%23eef4fb\'/%3E%3Cstop offset=\'1\' stop-color=\'%23b9cbe0\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=\'M0 10.7L30 10.8L60 11.3L90 12.2L120 13.3L150 14.7L180 16.4L210 18.4L240 20.5L270 22.9L300 25.3L330 27.9L360 30.4L390 33.0L420 35.6L450 38.0L480 40.3L510 42.5L540 44.4L570 46.1L600 47.6L630 48.7L660 49.5L690 50.0L720 50.2L750 50.0L780 49.5L810 48.7L840 47.6L870 46.1L900 44.4L930 42.5L960 40.3L990 38.0L1020 35.6L1050 33.0L1080 30.4L1110 27.9L1140 25.3L1170 22.9L1200 20.5L1230 18.4L1260 16.4L1290 14.7L1320 13.3L1350 12.2L1380 11.3L1410 10.8L1440 10.7V70H0Z\' fill=\'url(%23n)\'/%3E%3C/svg%3E")',
    BOSCO1: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'720\' height=\'78\' viewBox=\'0 0 720 78\'%3E%3Cpath d=\'M668 17.0L671.6 27.0H664.4ZM668 22.2L673.3 33.4H662.7ZM668 27.5L675.1 39.8H660.9Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M668 17.0l2.1 4.8h-4.3Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M335 38.6L338.2 47.7H331.8ZM335 43.4L339.9 53.6H330.1ZM335 48.1L341.5 59.4H328.5Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M335 38.6l1.9 4.3h-3.9Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M420 26.7L424.0 37.8H416.0ZM420 32.5L425.9 44.9H414.1ZM420 38.3L427.9 52.0H412.1Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M420 26.7l2.4 5.3h-4.7Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M530 33.0L533.4 42.4H526.6ZM530 37.9L535.1 48.5H524.9ZM530 42.9L536.7 54.6H523.3Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M530 33.0l2.0 4.5h-4.0Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M552 33.0L555.2 41.9H548.8ZM552 37.6L556.7 47.5H547.3ZM552 42.3L558.3 53.2H545.7Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M552 33.0l1.9 4.2h-3.8Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M640 15.7L644.0 26.8H636.0ZM640 21.6L645.9 34.0H634.1ZM640 27.4L647.9 41.1H632.1Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M640 15.7l2.4 5.3h-4.8Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M505 20.9L510.2 35.4H499.8ZM505 28.5L512.8 44.8H497.2ZM505 36.1L515.4 54.2H494.6Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M505 20.9l3.1 6.9h-6.2Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M150 13.6L154.9 27.3H145.1ZM150 20.8L157.4 36.2H142.6ZM150 28.0L159.8 45.0H140.2Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M150 13.6l3.0 6.6h-5.9Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M172 14.4L176.8 27.9H167.2ZM172 21.4L179.3 36.6H164.7ZM172 28.5L181.7 45.3H162.3Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M172 14.4l2.9 6.4h-5.8Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M260 33.9L263.5 43.8H256.5ZM260 39.1L265.3 50.2H254.7ZM260 44.3L267.1 56.6H252.9Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M260 33.9l2.1 4.7h-4.2Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M282 31.4L286.3 43.4H277.7ZM282 37.7L288.4 51.1H275.6ZM282 44.0L290.6 58.9H273.4Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M282 31.4l2.6 5.7h-5.1Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M700 17.7L703.7 27.9H696.3ZM700 23.1L705.5 34.5H694.5ZM700 28.4L707.3 41.1H692.7Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M700 17.7l2.2 4.9h-4.4Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M48 25.6L51.4 35.2H44.6ZM48 30.7L53.1 41.4H42.9ZM48 35.7L54.8 47.5H41.2Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M48 25.6l2.0 4.6h-4.1Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M70 27.4L73.3 36.5H66.7ZM70 32.2L74.9 42.4H65.1ZM70 37.0L76.5 48.3H63.5Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M70 27.4l2.0 4.3h-3.9Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M20 22.7L23.5 32.5H16.5ZM20 27.8L25.3 38.8H14.7ZM20 33.0L27.0 45.2H13.0Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M20 22.7l2.1 4.7h-4.2Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M306 26.3L311.2 41.0H300.8ZM306 34.0L313.8 50.4H298.2ZM306 41.7L316.5 59.8H295.5Z\' fill=\'%233d7a5b\'/%3E%3Cpath d=\'M306 26.3l3.1 7.0h-6.3Z\' fill=\'%23ffffff\'/%3E%3Cpath d=\'M0 41.0L20 43.1L40 44.9L60 45.9L80 46.1L100 45.5L120 44.5L140 43.6L160 43.3L180 44.0L200 45.8L220 48.4L240 51.5L260 54.5L280 56.8L300 58.1L320 58.0L340 56.9L360 55.0L380 52.9L400 51.1L420 50.1L440 49.9L460 50.5L480 51.5L500 52.4L520 52.7L540 52.0L560 50.2L580 47.6L600 44.5L620 41.5L640 39.2L660 37.9L680 38.0L700 39.1L720 41.0V78H0Z\' fill=\'%23a3bfd9\'/%3E%3C/svg%3E")',
    BOSCO2: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'720\' height=\'78\' viewBox=\'0 0 720 78\'%3E%3Cpath d=\'M668 17.0L671.6 27.0H664.4ZM668 22.2L673.3 33.4H662.7ZM668 27.5L675.1 39.8H660.9Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M668 17.0l2.1 4.8h-4.3Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M335 38.6L338.2 47.7H331.8ZM335 43.4L339.9 53.6H330.1ZM335 48.1L341.5 59.4H328.5Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M335 38.6l1.9 4.3h-3.9Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M420 26.7L424.0 37.8H416.0ZM420 32.5L425.9 44.9H414.1ZM420 38.3L427.9 52.0H412.1Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M420 26.7l2.4 5.3h-4.7Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M530 33.0L533.4 42.4H526.6ZM530 37.9L535.1 48.5H524.9ZM530 42.9L536.7 54.6H523.3Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M530 33.0l2.0 4.5h-4.0Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M552 33.0L555.2 41.9H548.8ZM552 37.6L556.7 47.5H547.3ZM552 42.3L558.3 53.2H545.7Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M552 33.0l1.9 4.2h-3.8Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M640 15.7L644.0 26.8H636.0ZM640 21.6L645.9 34.0H634.1ZM640 27.4L647.9 41.1H632.1Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M640 15.7l2.4 5.3h-4.8Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M505 20.9L510.2 35.4H499.8ZM505 28.5L512.8 44.8H497.2ZM505 36.1L515.4 54.2H494.6Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M505 20.9l3.1 6.9h-6.2Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M150 13.6L154.9 27.3H145.1ZM150 20.8L157.4 36.2H142.6ZM150 28.0L159.8 45.0H140.2Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M150 13.6l3.0 6.6h-5.9Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M172 14.4L176.8 27.9H167.2ZM172 21.4L179.3 36.6H164.7ZM172 28.5L181.7 45.3H162.3Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M172 14.4l2.9 6.4h-5.8Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M260 33.9L263.5 43.8H256.5ZM260 39.1L265.3 50.2H254.7ZM260 44.3L267.1 56.6H252.9Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M260 33.9l2.1 4.7h-4.2Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M282 31.4L286.3 43.4H277.7ZM282 37.7L288.4 51.1H275.6ZM282 44.0L290.6 58.9H273.4Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M282 31.4l2.6 5.7h-5.1Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M700 17.7L703.7 27.9H696.3ZM700 23.1L705.5 34.5H694.5ZM700 28.4L707.3 41.1H692.7Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M700 17.7l2.2 4.9h-4.4Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M48 25.6L51.4 35.2H44.6ZM48 30.7L53.1 41.4H42.9ZM48 35.7L54.8 47.5H41.2Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M48 25.6l2.0 4.6h-4.1Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M70 27.4L73.3 36.5H66.7ZM70 32.2L74.9 42.4H65.1ZM70 37.0L76.5 48.3H63.5Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M70 27.4l2.0 4.3h-3.9Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M20 22.7L23.5 32.5H16.5ZM20 27.8L25.3 38.8H14.7ZM20 33.0L27.0 45.2H13.0Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M20 22.7l2.1 4.7h-4.2Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M306 26.3L311.2 41.0H300.8ZM306 34.0L313.8 50.4H298.2ZM306 41.7L316.5 59.8H295.5Z\' fill=\'%2324483c\'/%3E%3Cpath d=\'M306 26.3l3.1 7.0h-6.3Z\' fill=\'%23a9bccf\'/%3E%3Cpath d=\'M0 41.0L20 43.1L40 44.9L60 45.9L80 46.1L100 45.5L120 44.5L140 43.6L160 43.3L180 44.0L200 45.8L220 48.4L240 51.5L260 54.5L280 56.8L300 58.1L320 58.0L340 56.9L360 55.0L380 52.9L400 51.1L420 50.1L440 49.9L460 50.5L480 51.5L500 52.4L520 52.7L540 52.0L560 50.2L580 47.6L600 44.5L620 41.5L640 39.2L660 37.9L680 38.0L700 39.1L720 41.0V78H0Z\' fill=\'%235f7690\'/%3E%3C/svg%3E")',
    CRIST: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'-12 -12 24 24\'%3E%3Cg fill=\'none\' stroke=\'%23000\' stroke-width=\'1.7\' stroke-linecap=\'round\'%3E%3Cpath d=\'M0 0V-10.5M0 -6.500L-3 -9.300M0 -6.500L3 -9.300M0 -3.500L-2.200 -5.500M0 -3.500L2.200 -5.500\' transform=\'rotate(0)\'/%3E%3Cpath d=\'M0 0V-10.5M0 -6.500L-3 -9.300M0 -6.500L3 -9.300M0 -3.500L-2.200 -5.500M0 -3.500L2.200 -5.500\' transform=\'rotate(60)\'/%3E%3Cpath d=\'M0 0V-10.5M0 -6.500L-3 -9.300M0 -6.500L3 -9.300M0 -3.500L-2.200 -5.500M0 -3.500L2.200 -5.500\' transform=\'rotate(120)\'/%3E%3Cpath d=\'M0 0V-10.5M0 -6.500L-3 -9.300M0 -6.500L3 -9.300M0 -3.500L-2.200 -5.500M0 -3.500L2.200 -5.500\' transform=\'rotate(180)\'/%3E%3Cpath d=\'M0 0V-10.5M0 -6.500L-3 -9.300M0 -6.500L3 -9.300M0 -3.500L-2.200 -5.500M0 -3.500L2.200 -5.500\' transform=\'rotate(240)\'/%3E%3Cpath d=\'M0 0V-10.5M0 -6.500L-3 -9.300M0 -6.500L3 -9.300M0 -3.500L-2.200 -5.500M0 -3.500L2.200 -5.500\' transform=\'rotate(300)\'/%3E%3C/g%3E%3C/svg%3E")'
  };
  // collina di neve davanti: altezza in px dal fondo, u da 0 a 1 sulla larghezza
  function collina(u) { return 26 + 13 * Math.cos(u * Math.PI * 2); }

  // Babbo Natale e renne: galoppa sulla neve, saluta, decolla; poi ripassa piccolo in lontananza
  function slitta(tela, alPassaggio) {
    var x = tela.getContext('2d'), W = 0, H = 0, fase = 0, X = 0, t = 0, attesa = 0, prima = 0, giro = 0, polvere = [], saluto = 0, vSaluto = 0, punta = 0, vPunta = 0, passati = {};
    var fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, PI = Math.PI, memo = {};
    var RENNE = [300, 215, 130]; // distanza dalla slitta, dalla prima all'ultima
    function P(d) { return memo[d] || (memo[d] = new Path2D(d)); }
    function pieno(d, c) { x.fillStyle = c; x.fill(P(d)); }
    function tratto(d, c, w) { x.strokeStyle = c; x.lineWidth = w; x.stroke(P(d)); }
    function tondo(a, b, r, c) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = c; x.fill(); }
    function sfuma(y1, y2, c1, c2) { var g = x.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; }
    function alone(a, b, r, c) { var g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, 'rgba(' + c + ',.75)'); g.addColorStop(.4, 'rgba(' + c + ',.28)'); g.addColorStop(1, 'rgba(' + c + ',0)'); tondo(a, b, r, g); }
    var ROSSO = sfuma(-76, -14, '#f0283d', '#a80c20'), PELO = sfuma(-60, -30, '#c98a4e', '#9a5f30'), PELO2 = sfuma(-60, -30, '#99643a', '#744523'), COLLO = sfuma(-84, -40, '#d1935a', '#b0743f'), COLLO2 = sfuma(-84, -40, '#a06b40', '#84532d'), SACCO = sfuma(-112, -40, '#b98a4e', '#7b5527');

    // percorso: quota dal fondo per una posizione in orizzontale
    function quota(px) {
      if (fase) return 285 + 45 * Math.sin(px / W * PI) + 7 * Math.sin(px / 95);
      var u = Math.max(0, (px - W * .5) / (W * .5 + 100));
      return collina(px / W) - 3 + 235 * Math.pow(u, 1.8);
    }
    function inVolo(px) { return fase || quota(px) - collina(px / W) > 5; }
    function scala() { return fase ? .42 : 1; }

    function zampa(ax, ay, p, dietro, c) {
      var s = .08 + .62 * Math.sin(p), g = .12 + 1.25 * Math.pow(Math.max(0, -Math.cos(p)), 1.2);
      x.save(); x.translate(ax, ay); x.rotate(s);
      x.lineCap = 'round'; x.strokeStyle = c; x.lineWidth = dietro ? 9 : 7.5; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 12); x.stroke();
      x.lineWidth = 5; x.beginPath(); x.moveTo(0, 10); x.lineTo(0, 18); x.stroke();
      x.translate(0, 18); x.rotate(g); x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 14); x.stroke();
      x.fillStyle = '#2c1c12'; x.beginPath(); x.moveTo(-2.6, 13); x.lineTo(2.4, 13); x.lineTo(4.4, 19); x.lineTo(-3, 19); x.closePath(); x.fill(); x.restore();
    }
    function renna(p, lontana, capo) {
      var c = lontana ? '#7d4c28' : '#a5683a', c2 = lontana ? '#643b1e' : '#865230', corna = lontana ? '#b08a55' : '#d9b477';
      x.save(); x.translate(0, -4 * Math.max(0, Math.sin(p + .6)) - 1); x.rotate(.075 * Math.sin(p));
      zampa(-17, -40, p + .7, 1, c2); zampa(17, -38, p + PI + .7, 0, c2);
      x.save(); x.translate(-27, -49); x.rotate(.35 * Math.sin(p + 1)); pieno('M2 3C-4 2-12-4-10-10C-5-10 2-7 4-2Z', '#f6ead8'); x.restore(); // coda
      pieno('M-29-45C-30-57-15-58-2-55.500C9-54 17-59 25-54C32-49 30-37 21-33C11-30 3-34-8-33.500C-19-32-28-33-29-45Z', lontana ? PELO2 : PELO);
      pieno('M-14-34C-4-36 8-35 19-32.500C10-29 2-33-8-33Z', lontana ? '#9c7a58' : '#e2bd90');
      zampa(-20, -40, p, 1, c); zampa(20, -38, p + PI, 0, c);
      // collo e testa: contrappeso al galoppo
      x.save(); x.translate(18, -46); x.rotate(-.11 * Math.sin(p + .5)); x.translate(-18, 46);
      pieno('M7-53C17-58 20-70 25-80L41-73C40-60 36-46 26-36C18-34 10-42 7-53Z', lontana ? COLLO2 : COLLO);
      pieno('M40-70C41-58 36-45 26-36C24-42 28-46 27-50C32-53 31-57 33-60C37-62 38-66 40-70Z', lontana ? '#b79a78' : '#f3e2c8');
      x.save(); x.translate(31, -76); x.rotate(.09 * Math.sin(p + 1.4)); x.translate(-31, 76);
      x.lineCap = x.lineJoin = 'round';
      tratto('M35-85C33-97 24-101 25-115M29-100C35-104 34-109 38-114M26-108C20-111 19-114 17-118', lontana ? '#8f6e42' : '#b48d54', 2.8);
      tratto('M31-85C27-97 15-99 13-113M21-97.500C26-103 24-109 27-114M15-104C9-105 6-108 4-111', corna, 3.4);
      x.save(); x.translate(26, -82); x.rotate(.2 * Math.sin(p + 2.2)); pieno('M2 1C-5-1-12-6-14-11C-7-13 1-9 5-4Z', c2); x.restore();
      pieno('M23-80C26-89 39-89 46-82C50-78 55-76 59-74C64-71 62-64 56-64.500C49-65 43-64 37-65.500C28-67 21-73 23-80Z', lontana ? '#97623a' : '#c58449');
      pieno('M50-71C54-74 60-74 62-70C62-65 58-64 55-64.500C51-65 49-67 50-71Z', lontana ? '#b79a78' : '#ecd2ae');
      tondo(43.500, -78.500, 2.100, '#1b1410'); tondo(44.200, -79.200, .7, '#fff');
      if (capo) { alone(61, -71.500, 20, '255,60,70'); tondo(61, -71.500, 3.900, '#ff2f45'); tondo(60, -73, 1.200, '#ffd0d4'); } else tondo(61, -71.500, 2.900, '#1b1410');
      tratto('M48-81C46-75 46-70 47-65M46-74L27-74', '#c4142a', 1.900);
      x.restore();
      tratto('M9-57C15-50 20-43 28-37', '#c4142a', 5.500); tratto('M9-57C15-50 20-43 28-37', '#ffc93c', 1.200); // collare con sonagli
      tondo(17, -46, 2.600, '#ffd966'); tondo(23, -40, 2.600, '#ffd966'); x.restore();
      pieno('M-13-57.500C-6-57 0-56.500 6-56C8-50 8-46 7-41C0-39.500-6-39.500-13-41C-15-47-15-52-13-57.500Z', '#c4142a'); // gualdrappa
      tratto('M-13.500-42.500C-6-41 0-41 7-42.500', '#ffc93c', 2.200); tratto('M-3-40V-33', '#7d1220', 2.400);
      x.restore();
    }

    function braccio(ax, ay, hx, hy, piega, c) { // due segmenti da 21
      var L = 21, dx = hx - ax, dy = hy - ay, d = Math.min(Math.hypot(dx, dy), L * 1.98), a = Math.atan2(dy, dx), b = Math.acos(d / 2 / L) * piega;
      var ex = ax + Math.cos(a + b) * L, ey = ay + Math.sin(a + b) * L; hx = ax + Math.cos(a) * d; hy = ay + Math.sin(a) * d;
      var v = Math.atan2(hy - ey, hx - ex); x.lineCap = x.lineJoin = 'round';
      x.strokeStyle = c; x.lineWidth = 12; x.beginPath(); x.moveTo(ax, ay); x.lineTo(ex, ey); x.lineTo(hx - Math.cos(v) * 5, hy - Math.sin(v) * 5); x.stroke();
      x.save(); x.translate(hx, hy); x.rotate(v);
      x.fillStyle = '#1f8a4c'; x.beginPath(); x.ellipse(5, 0, 7, 5.800, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(3, -5.500, 2.600, 4.200, .5, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-6, -7, 7, 14, 3.500); x.fill(); x.restore();
      return [hx, hy];
    }
    function carro(p, volo) {
      var salta = fermo ? 0 : volo ? .8 * Math.sin(t * 2.6) : 1.1 * Math.sin(p * 2), ritardo = fermo ? 0 : 1.6 * Math.sin(p * 2 - 1.1) * (volo ? .4 : 1), mano;
      x.save(); x.translate(0, salta); x.lineCap = x.lineJoin = 'round';
      // sacco con i doni
      x.save(); x.translate(-40, -50); x.rotate(-.05 + ritardo * .018); x.translate(40, 50 + ritardo);
      x.save(); x.translate(-55, -100); x.rotate(-.28); x.fillStyle = '#2a76d2'; x.fillRect(-9, -9, 18, 22); x.fillStyle = '#fff'; x.fillRect(-2, -9, 4, 22); x.restore();
      x.save(); x.translate(-31, -101); x.rotate(.22); x.fillStyle = '#2fa04f'; x.fillRect(-9, -8, 18, 22); x.fillStyle = '#ffc93c'; x.fillRect(-2, -8, 4, 22); x.fillRect(-9, -3, 18, 3.500); x.restore();
      tratto('M-43-96V-112C-43-121-33-120-34-112', '#fff', 5.500); x.setLineDash([4, 4.500]); tratto('M-43-96V-112C-43-121-33-120-34-112', '#e0182e', 5.500); x.setLineDash([]);
      pieno('M-62-42C-76-62-72-84-59-93C-50-97-34-97-26-92C-13-82-12-60-22-40Z', SACCO);
      pieno('M-62-93C-52-101-32-101-23-93C-26-87-34-89-42-88C-50-88-58-87-62-93Z', '#d3a565'); tratto('M-58-88C-48-84-36-84-27-88', '#ffc93c', 2.600);
      tratto('M-61-76C-64-66-62-56-58-50M-33-80C-29-70-29-60-32-50', 'rgba(70,40,10,.35)', 2.200); x.restore();
      // braccio lontano con le redini
      mano = braccio(8, -66, 37, -57 + salta, 1, '#8f0d1e');
      // corpo
      x.save(); x.translate(0, -38); x.rotate(.02 * Math.sin(p * 2 - .6) - (volo ? .05 : 0)); x.translate(0, 38);
      pieno('M-24-34C-27-60-17-77 1-77C19-77 27-60 25-34Z', ROSSO);
      pieno('M5-77C11-66 12-50 11-34H18.500C19-52 17-68 11-75.500Z', '#fff'); pieno('M-25.500-49C-8-45 10-45 25.500-49V-41.500C10-37.500-8-37.500-25.500-41.500Z', '#1d232b');
      x.fillStyle = '#ffc93c'; x.beginPath(); x.roundRect(8, -50.500, 13, 12, 2.500); x.fill(); x.fillStyle = '#1d232b'; x.fillRect(11.500, -47, 6, 5);
      // testa
      x.save(); x.translate(4, -78); x.rotate(.045 * Math.sin(p * 2 - 1.3) - .1 * saluto); x.translate(-4, 78);
      tondo(6, -90, 12.500, '#f6c7a4');
      pieno('M-7-93C-12-78-7-64 7-61C19-61 25-73 21-87C17-82 12-82 8-83C2-83-4-87-7-93Z', '#fff');
      tratto('M-3-79C-2-72 3-68 7-66M8-77C10-72 12-70 14-68', '#d5e0ea', 1.500);
      pieno('M9-83.500C4-86-1-83-2-79C3-77 8-78 12-81C15-78 20-78 23-81C21-85 15-86 12-83.500Z', '#fff'); tratto('M-1-79C4-77.500 8-79 12-81C15-78.500 19-78.500 22.500-81', '#c9d6e2', 1);
      tondo(16.500, -87, 3.300, '#ee9a80'); tondo(3, -86.500, 3, 'rgba(236,110,96,.45)');
      pieno('M2-96.500H20.500C21-91 18-88.500 14.500-88.500C12-88.500 11.500-90.500 11-92.500C10-89.500 8-88.500 5.500-88.500C2.500-88.500 1.500-92 2-96.500Z', '#11151b'); tratto('M4.500-94.500L8-94.500M14-94.500L17-94.500', '#8fb6d9', 1.400); tratto('M2-95.500L-6-94', '#11151b', 1.600);
      // cappello: la punta segue il movimento con ritardo
      x.save(); x.translate(-3, -107); x.rotate(punta); pieno('M9-7C-2-14-17-13-28-3C-30 0-28 4-25 4C-17-2-7-1 0 8Z', '#d3152b'); tondo(-28, 2.500, 5.600, '#fff'); tondo(-26.800, 3.800, 3.600, '#dfe8f1'); x.restore();
      pieno('M-8-97C-10-110-1-118 8-117C16-115 20-106 20-98Z', '#e41e35');
      x.save(); x.translate(6.500, -98); x.rotate(-.06); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-17, -4.500, 34, 9, 4.500); x.fill(); x.fillStyle = '#d5e0ea'; x.beginPath(); x.roundRect(-14, 1.500, 28, 2.400, 1.200); x.fill(); x.restore(); x.restore();
      // braccio vicino: dalle redini al saluto
      var s = saluto, onda = Math.sin(t * 9.5) * 8 * Math.max(0, Math.min(1, s));
      braccio(4 + 9 * s, -65, 35 + 6 * s + onda, -53 - 42 * s + Math.abs(onda) * .25, 1, '#dc1c32'); x.restore();
      // slitta
      tratto('M-40-15L-44-3M-4-14V-3M32-15L36-3', '#b9821c', 4);
      pieno('M-70-60C-76-34-60-13-36-12H32C54-12 66-28 65-52C64-62 53-63 51-55C48-43 38-38 20-38H-12C-25-38-33-47-38-63C-43-78-66-78-70-60Z', ROSSO);
      pieno('M-66-40C-61-22-50-13-36-12H32C48-12 59-21 63-35C54-24 44-20 30-20H-34C-49-20-60-27-66-40Z', 'rgba(70,0,12,.32)');
      tratto('M65-52C64-62 53-63 51-55C48-43 38-38 20-38H-12C-25-38-33-47-38-63C-43-78-66-78-70-60', '#ffc93c', 4); tratto('M-56-58C-53-40-44-29-28-28H26C38-28 47-32 53-40', '#ffc93c', 1.500);
      pieno('M-8-33L-5.800-28.200L-.6-27.600L-4.500-24L-3.400-18.900L-8-21.500L-12.600-18.900L-11.500-24L-15.400-27.600L-10.200-28.200Z', '#ffc93c');
      tratto('M-72-2H46C66-2 80-13 76-28C73-37 61-35 63-26', '#8a5f10', 5.500); tratto('M-72-2.800H46C65-2.800 78.500-13 75-28C72.500-35.500 62.500-34 63.500-26.500', '#ffc93c', 3.800);
      // lanterna
      alone(66, -60, 26, '255,205,90'); pieno('M61-67H71L73-54H59Z', '#fff0b0'); pieno('M60-67L66-73L72-67ZM58-54H74V-51H58Z', '#3a2c12');
      x.restore(); return mano;
    }

    function granello(px, py, tipo, forza) {
      if (polvere.length > 170) return;
      polvere.push(tipo ? { x: px, y: py, vx: -20 - Math.random() * 60, vy: -12 + Math.random() * 40, r: 1.6 + Math.random() * 3.6, v: 0, d: .9 + Math.random() * 1.1, s: 1, f: Math.random() * 6 }
        : { x: px, y: py, vx: -30 - Math.random() * 70, vy: -(35 + Math.random() * 75) * forza, r: 1.4 + Math.random() * 2.8, v: 0, d: .45 + Math.random() * .4, s: 0 });
    }
    function particelle(dt) {
      for (var i = polvere.length - 1; i >= 0; i--) {
        var g = polvere[i]; g.v += dt; if (g.v > g.d) { polvere.splice(i, 1); continue; }
        g.x += g.vx * dt; g.y += g.vy * dt; g.vy += (g.s ? 22 : 300) * dt; g.vx *= 1 - dt;
        var q = 1 - g.v / g.d;
        if (g.s) {
          var r = g.r * scala() * 1.7 * (.6 + .4 * Math.sin(g.v * 14 + g.f)) * Math.sqrt(q);
          x.globalAlpha = Math.min(1, q * 1.6); x.fillStyle = g.f > 4 ? (chiaro ? '#ffb000' : '#fff6d6') : chiaro ? '#d97f00' : '#ffb91f'; x.beginPath();
          x.moveTo(g.x, g.y - r * 1.7); x.quadraticCurveTo(g.x, g.y, g.x + r * 1.7, g.y); x.quadraticCurveTo(g.x, g.y, g.x, g.y + r * 1.7); x.quadraticCurveTo(g.x, g.y, g.x - r * 1.7, g.y); x.quadraticCurveTo(g.x, g.y, g.x, g.y - r * 1.7); x.fill();
        } else { x.globalAlpha = q * .95; tondo(g.x, g.y, g.r * (1.3 - q * .3), '#fff'); }
      }
      x.globalAlpha = 1;
    }

    var chiaro = false;
    function passo(dt) {
      if (attesa > 0) { attesa -= dt; if (attesa > 0) return; fase = 1 - fase; polvere = []; passati = {}; X = -RENNE[0] * scala() - 90; }
      t += dt;
      var u = X / W, v = fase ? 135 : 175 - 55 * Math.exp(-Math.pow((u - .3) / .16, 2)) + 190 * Math.pow(Math.max(0, u - .45), 1.2);
      X += v * dt; giro += dt * (fase ? 11 : 9.5 + v / 60);
      // saluto con slancio e assestamento (molla)
      var meta = !fase && u > .1 && u < .46 ? 1 : 0; vSaluto += ((meta - saluto) * 90 - vSaluto * 11) * dt; saluto += vSaluto * dt;
      var tira = inVolo(X) ? .28 : 0; vPunta += ((tira + .1 * Math.sin(giro * 2) - punta) * 60 - vPunta * 6) * dt; punta += vPunta * dt;
      if (X > W + 130) attesa = fase ? .9 : 1.4;
      if (!fase && alPassaggio) alPassaggio(X, passati);
      // neve dagli zoccoli e dai pattini, stelle in volo
      var k = scala(), i, a;
      for (i = 0; i < 3; i++) { a = X + RENNE[i] * k; if (a > -20 && a < W + 20 && !inVolo(a) && Math.random() < dt * 26) granello(a - 16 + Math.random() * 30, H - quota(a) - 1, 0, 1); }
      if (inVolo(X)) { for (i = 0; i < 2; i++) if (Math.random() < dt * (fase ? 14 : 34)) { a = X - 60 * k + Math.random() * (fase ? 100 : 330) * k; granello(a, H - quota(a) + (Math.random() * 16 - 4) * k, 1); } }
      else { if (Math.random() < dt * 34) granello(X - 66, H - quota(X - 66) - 1, 0, .7); if (Math.random() < dt * 22) granello(X + 62, H - quota(X + 62) - 1, 0, .8); }
    }
    function posa(px, k, f) {
      var q = 26 * k; x.save(); x.translate(px, H - quota(px)); x.rotate(Math.atan2(quota(px - q) - quota(px + q), q * 2)); x.scale(k, k); var r = f(); x.restore(); return r;
    }
    function punto(px, k, lx, ly) { // da coordinate locali a schermo
      var q = 26 * k, a = Math.atan2(quota(px - q) - quota(px + q), q * 2), c = Math.cos(a), s = Math.sin(a);
      return [px + (lx * c - ly * s) * k, H - quota(px) + (lx * s + ly * c) * k];
    }
    function corda(a, b, giu, c, w) { x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + giu, b[0], b[1]); x.strokeStyle = c; x.lineWidth = w; x.stroke(); }
    function disegna(dt) {
      x.clearRect(0, 0, W, H); if (attesa > 0) return;
      var k = scala(), kr = k * .8, i, onda = 3 * Math.sin(giro * 2);
      x.save(); if (fase) { x.translate(W, 0); x.scale(-1, 1); }
      chiaro = !tela.closest('.nat-scuro');
      for (i = 0; i < 3; i++) (function (i) { posa(X + (RENNE[i] + 13) * k, kr, function () { x.translate(0, -7); renna(giro + i * 1.3 + 1, 1, 0); }); })(i);
      var a = punto(X, k, 60, -30), b; x.lineCap = 'round';
      for (i = 2; i >= 0; i--) { b = punto(X + RENNE[i] * k, kr, -4, -46); corda(a, b, 4 * k + onda * k * .5, '#8a5f10', 2.6 * k); a = punto(X + RENNE[i] * k, kr, 24, -42); }
      for (i = 2; i >= 0; i--) (function (i) { posa(X + RENNE[i] * k, kr, function () { renna(giro + i * 1.3, 0, i === 0); }); })(i);
      var m = posa(X, k, function () { return carro(giro, inVolo(X)); }); m = punto(X, k, m[0] + 6, m[1]);
      for (i = 2; i >= 0; i--) { b = punto(X + RENNE[i] * k, kr, i ? 12 : 30, i ? -60 : -72); corda(m, b, (i === 2 ? 5 : 8) * k + onda * k, chiaro ? '#c98a00' : '#ffc93c', 1.5 * k); m = b; }
      particelle(dt); x.restore();
    }
    function misura() {
      var w = tela.clientWidth, h = tela.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
      if (!w) { W = 0; return; }
      if (!W) { X = fermo ? w * .3 : -RENNE[0] - 90; if (!prima && !fermo) { prima = performance.now(); requestAnimationFrame(ciclo); } }
      W = w; H = h; tela.width = w * d; tela.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
      if (fermo) { saluto = 1; disegna(0); }
    }
    function ciclo(ora) {
      if (!tela.isConnected || !W) { prima = 0; return; } // tema spento o telefono: si ferma da solo
      var dt = Math.max(0, Math.min(.05, (ora - prima) / 1000)); prima = ora; passo(dt); disegna(dt); requestAnimationFrame(ciclo);
    }
    new ResizeObserver(misura).observe(tela);
  }

  // albero: quattro palchi di rami con neve, palline e luci
  var ALBERO = (function () {
    var s = '', G = [['ag', '#ffc21a'], ['ar', '#ff2a3f'], ['ab', '#2f9bff'], ['ac', '#ffe27a']], C = ['#ffd84d', '#ff5263', '#6fc0ff', '#fff3b8'];
    var PALCHI = [[62, 108, 43, 7], [44, 85, 35, 6], [28, 63, 26, 5], [12, 41, 17, 4]], n = 0;
    function r(v) { return Math.round(v * 10) / 10; }
    PALCHI.forEach(function (p, j) {
      var a = p[0], b = p[1], w = p[2], k = p[3], q = 2 * w / k, i, onde = '', punte = '', d;
      for (i = 0; i < k; i++) { var x0 = 50 + w - i * q, y = b - 5 * Math.pow((x0 - q / 2 - 50) / w, 2); onde += 'Q' + r(x0 - q * .35) + ' ' + r(y + 7) + ' ' + r(x0 - q) + ' ' + r(b - 5 * Math.pow((x0 - q - 50) / w, 2)); }
      d = 'M50 ' + a + 'C' + r(50 + w * .28) + ' ' + r(a + (b - a) * .5) + ' ' + r(50 + w * .6) + ' ' + r(b - 14) + ' ' + (50 + w) + ' ' + (b - 5) + onde + 'C' + r(50 - w * .6) + ' ' + r(b - 14) + ' ' + r(50 - w * .28) + ' ' + r(a + (b - a) * .5) + ' 50 ' + a + 'Z';
      s += '<path d="' + d + '" fill="url(#nat-v' + (j % 2) + ')"/>';
      // aghi in chiaro
      for (i = 0; i < k * 2; i++) { var ax = 50 - w * .72 + i * w * 1.44 / (k * 2 - 1), ay = b - 9 - (i % 2) * 6; punte += 'M' + r(ax) + ' ' + ay + 'q' + r((ax - 50) * .07) + ' 3 ' + r((ax - 50) * .12) + ' 6'; }
      s += '<path d="' + punte + '" fill="none" stroke="#5cc488" stroke-opacity=".5" stroke-width="1.1" stroke-linecap="round"/>';
      // neve sulle punte dei rami
      [-1, 1].forEach(function (z) {
        var X = function (v) { return r(50 + z * w * v); };
        s += '<path d="M' + X(1.03) + ' ' + (b - 4) + 'C' + X(.8) + ' ' + (b - 9) + ' ' + X(.62) + ' ' + r(b - 15) + ' ' + X(.45) + ' ' + r(b - 21) + 'C' + X(.44) + ' ' + r(b - 14) + ' ' + X(.55) + ' ' + r(b - 13) + ' ' + X(.6) + ' ' + r(b - 8) + 'C' + X(.7) + ' ' + r(b - 10) + ' ' + X(.76) + ' ' + r(b - 5) + ' ' + X(.82) + ' ' + r(b - 2.5) + 'C' + X(.9) + ' ' + r(b - 4) + ' ' + X(1) + ' ' + b + ' ' + X(1.03) + ' ' + (b - 4) + 'Z" fill="' + (z < 0 ? '#fff' : '#e4eef7') + '" stroke="#9db8d2" stroke-width=".7" stroke-linejoin="round"/>';
      });
    });
    s += '<path d="M39 35Q52 43 62 34M31 57Q52 69 71 55M23 79Q51 94 79 77M15 101Q50 117 86 99" fill="none" stroke="#ffc93c" stroke-width="1.5"/>';
    [[42, 49, 1], [59, 52, 0], [35, 74, 2], [54, 72, 1], [66, 71, 0], [27, 96, 0], [44, 94, 1], [61, 96, 2], [74, 92, 1]].forEach(function (p) { // palline
      var c = [['#ffc93c', '#b97a10'], ['#f0324a', '#8f0d1c'], ['#3f93ea', '#174f96']][p[2]];
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.7" fill="' + c[1] + '"/><circle cx="' + (p[0] - .5) + '" cy="' + (p[1] - .5) + '" r="3" fill="' + c[0] + '"/><circle cx="' + (p[0] - 1.4) + '" cy="' + (p[1] - 1.5) + '" r=".9" fill="#fff"/>';
    });
    [[41, 36], [51, 39], [60, 35.5], [34, 58.5], [45, 63], [57, 63], [68, 57], [27, 81], [39, 85.500], [52, 86.500], [65, 84], [76, 78.500], [19, 102.500], [32, 107], [46, 109], [60, 108.500], [73, 105], [83, 100.500]].forEach(function (p) { // luci
      var c = n++ % 4; s += '<circle class="nat-luce nat-l' + c + '" cx="' + p[0] + '" cy="' + p[1] + '" r="7.5" fill="url(#nat-' + G[c][0] + ')"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.3" fill="' + C[c] + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1" fill="#fff"/>';
    });
    return '<svg width="112" height="140" viewBox="0 0 100 125" aria-hidden="true"><defs>' + G.map(function (g) { return '<radialGradient id="nat-' + g[0] + '"><stop offset=".2" stop-color="' + g[1] + '" stop-opacity=".9"/><stop offset="1" stop-color="' + g[1] + '" stop-opacity="0"/></radialGradient>'; }).join('') +
      '<linearGradient id="nat-v0" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#0f4a2c"/><stop offset="1" stop-color="#25854f"/></linearGradient><linearGradient id="nat-v1" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#125434"/><stop offset="1" stop-color="#2f9a5e"/></linearGradient></defs>' +
      '<path d="M44 103H56L58 125H42Z" fill="#6b4426"/><path d="M51 103H56L58 125H52Z" fill="#4e2f18"/>' + s +
      '<circle class="nat-luce" cx="50" cy="12" r="12" fill="url(#nat-ac)"/><path d="M50 0L53.500 8L62 8.700L55.500 14.300L57.600 22.600L50 18.200L42.400 22.600L44.500 14.300L38 8.700L46.500 8Z" fill="#ffc93c"/><path d="M50 0V18.200L42.400 22.600L44.500 14.300L38 8.700L46.500 8Z" fill="#ffe48a"/></svg>';
  })();
  var COSE = '<svg class="nat-cosa" width="30" height="36" viewBox="0 0 30 36" style="left:calc(6.25% + -62px);bottom:34px"><rect x="1" y="19" width="28" height="17" rx="1.5" fill="#1f5fae"/><rect x="0" y="12" width="30" height="7" rx="1.5" fill="#2a76d2"/><path d="M15.0 12V36" stroke="#fff" stroke-width="4"/><path d="M15.0 12C1.0 12 3.0 1 9.0 2C14.0 3 15.0 8 15.0 12C15.0 8 16.0 3 21.0 2C27.0 1 29.0 12 15.0 12Z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="36" height="42" viewBox="0 0 36 42" style="left:calc(6.25% + 34px);bottom:34px"><rect x="1" y="20" width="34" height="22" rx="1.5" fill="#d3122a"/><rect x="0" y="12" width="36" height="9" rx="1.5" fill="#f03248"/><path d="M18.0 12V42" stroke="#ffc93c" stroke-width="4"/><path d="M18.0 12C4.0 12 6.0 1 12.0 2C17.0 3 18.0 8 18.0 12C18.0 8 19.0 3 24.0 2C30.0 1 32.0 12 18.0 12Z" fill="none" stroke="#ffc93c" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="26" height="32" viewBox="0 0 26 32" style="left:calc(6.25% + 64px);bottom:34px"><rect x="1" y="18" width="24" height="14" rx="1.5" fill="#e0a100"/><rect x="0" y="12" width="26" height="6" rx="1.5" fill="#ffc93c"/><path d="M13.0 12V32" stroke="#d3122a" stroke-width="4"/><path d="M13.0 12C-1.0 12 1.0 1 7.0 2C12.0 3 13.0 8 13.0 12C13.0 8 14.0 3 19.0 2C25.0 1 27.0 12 13.0 12Z" fill="none" stroke="#d3122a" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="56" height="76" viewBox="0 0 56 76" style="left:calc(6.25% + 92px);bottom:32px"><path d="M14 42L2 32M5 35L2 38M42 42L54 31M51 34L55 37" stroke="#6b4426" stroke-width="2.4" stroke-linecap="round"/><circle cx="28" cy="58" r="17" fill="#fff" stroke="#b9cde0"/><circle cx="28" cy="38" r="12.5" fill="#fff" stroke="#b9cde0"/><circle cx="28" cy="21" r="9.5" fill="#fff" stroke="#b9cde0"/><path d="M18 28Q28 34 38 28L38 32Q28 38 18 32Z" fill="#d3122a"/><path d="M34 31L39 43L34 44L31 33Z" fill="#a80f24"/><g class="nat-capp"><rect x="20" y="2" width="16" height="11" rx="1" fill="#232c35"/><rect x="15" y="11" width="26" height="3.5" rx="1.7" fill="#232c35"/><path d="M20 10.5H36" stroke="#d3122a" stroke-width="2.5"/></g><circle cx="25" cy="20" r="1.3" fill="#1b1410"/><circle cx="32" cy="20" r="1.3" fill="#1b1410"/><path d="M28.5 22L40 24L28.5 25.5Z" fill="#f08a24"/><circle cx="28" cy="42" r="1.5" fill="#1b1410"/><circle cx="28" cy="52" r="1.5" fill="#1b1410"/><circle cx="28" cy="60" r="1.5" fill="#1b1410"/></svg><svg class="nat-cosa" width="24" height="50" viewBox="0 0 24 50" style="left:calc(20% + 0px);bottom:26px"><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#c5d3e0" stroke-width="7.6" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#d3122a" stroke-width="6.4" stroke-dasharray="5 6"/></svg><svg class="nat-cosa" width="26" height="30" viewBox="0 0 26 30" style="left:calc(42% + 0px);bottom:11px"><rect x="1" y="17" width="24" height="13" rx="1.5" fill="#1d7446"/><rect x="0" y="12" width="26" height="5" rx="1.5" fill="#2fa04f"/><path d="M13.0 12V30" stroke="#ffc93c" stroke-width="4"/><path d="M13.0 12C-1.0 12 1.0 1 7.0 2C12.0 3 13.0 8 13.0 12C13.0 8 14.0 3 19.0 2C25.0 1 27.0 12 13.0 12Z" fill="none" stroke="#ffc93c" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="24" height="30" viewBox="0 0 24 30" style="left:calc(60% + 0px);bottom:13px"><rect x="1" y="17" width="22" height="13" rx="1.5" fill="#d3122a"/><rect x="0" y="12" width="24" height="5" rx="1.5" fill="#f03248"/><path d="M12.0 12V30" stroke="#fff" stroke-width="4"/><path d="M12.0 12C-2.0 12 0.0 1 6.0 2C11.0 3 12.0 8 12.0 12C12.0 8 13.0 3 18.0 2C24.0 1 26.0 12 12.0 12Z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="28" height="46" viewBox="0 0 28 46" style="left:calc(80% + 0px);bottom:30px"><path d="M9 8C9 0 19 0 19 8" fill="none" stroke="#2b343c" stroke-width="2"/><path d="M4 14L14 6L24 14Z" fill="#d3122a"/><rect x="5" y="14" width="18" height="26" fill="#fff0b8"/><path class="nat-luce" d="M14 20C19 27 18 34 14 34C10 34 9 27 14 20Z" fill="#ff9d2e"/><path d="M5 14V40M14 14V19M23 14V40" stroke="#2b343c" stroke-width="2"/><rect x="3" y="39" width="22" height="6" rx="1" fill="#2b343c"/></svg><svg class="nat-cosa" width="24" height="50" viewBox="0 0 24 50" style="left:calc(93.75% + -128px);bottom:30px"><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#c5d3e0" stroke-width="7.6" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#d3122a" stroke-width="6.4" stroke-dasharray="5 6"/></svg><svg class="nat-cosa" width="24" height="50" viewBox="0 0 24 50" style="left:calc(93.75% + -104px);bottom:30px"><g transform="matrix(-1 0 0 1 24 0)"><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#c5d3e0" stroke-width="7.6" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#d3122a" stroke-width="6.4" stroke-dasharray="5 6"/></g></svg><svg class="nat-cosa" width="36" height="40" viewBox="0 0 36 40" style="left:calc(93.75% + -72px);bottom:34px"><rect x="1" y="20" width="34" height="20" rx="1.5" fill="#1d7446"/><rect x="0" y="12" width="36" height="8" rx="1.5" fill="#2fa04f"/><path d="M18.0 12V40" stroke="#d3122a" stroke-width="4"/><path d="M18.0 12C4.0 12 6.0 1 12.0 2C17.0 3 18.0 8 18.0 12C18.0 8 19.0 3 24.0 2C30.0 1 32.0 12 18.0 12Z" fill="none" stroke="#d3122a" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="24" height="32" viewBox="0 0 24 32" style="left:calc(93.75% + -44px);bottom:34px"><rect x="1" y="18" width="22" height="14" rx="1.5" fill="#ffc93c"/><rect x="0" y="12" width="24" height="6" rx="1.5" fill="#ffe08a"/><path d="M12.0 12V32" stroke="#d3122a" stroke-width="4"/><path d="M12.0 12C-2.0 12 0.0 1 6.0 2C11.0 3 12.0 8 12.0 12C12.0 8 13.0 3 18.0 2C24.0 1 26.0 12 12.0 12Z" fill="none" stroke="#d3122a" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="32" height="38" viewBox="0 0 32 38" style="left:calc(93.75% + 36px);bottom:34px"><rect x="1" y="19" width="30" height="19" rx="1.5" fill="#d3122a"/><rect x="0" y="12" width="32" height="8" rx="1.5" fill="#f03248"/><path d="M16.0 12V38" stroke="#fff" stroke-width="4"/><path d="M16.0 12C2.0 12 4.0 1 10.0 2C15.0 3 16.0 8 16.0 12C16.0 8 17.0 3 22.0 2C28.0 1 30.0 12 16.0 12Z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>'; // pacchi, pupazzo, bastoncini, lanterna

  function crea(classe, html) {
    var n = document.createElement('div');
    n.className = classe; n.setAttribute('aria-hidden', 'true'); n.innerHTML = html || '';
    nodi.push(n); return n;
  }

  // Babbo Natale con occhiali da sole e pollice in su, a destra della data nell'immagine delle Fazioni
  var BABBO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 300" width="760" height="600"><defs><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ec2338"/><stop offset="1" stop-color="#b80d22"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset=".6" stop-color="#0b0d12"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3b0"/><stop offset="1" stop-color="#f3ab84"/></linearGradient></defs><path d="M50 300C50 235 95 212 170 212S290 235 290 300Z" fill="url(#r)"/><path d="M155 230h30v70h-30z" fill="#fff"/><path d="M262 300C290 296 330 275 336 236L286 226C284 244 270 250 250 252Z" fill="url(#r)"/><path d="M250 252C240 262 236 280 238 300" stroke="#8d0819" stroke-width="4" fill="none"/><path d="M284 214V160C284 146 291 138 292 120C292 104 314 102 317 120C319 134 314 146 312 154H332V214Z" fill="url(#s)" stroke="#a85f3c" stroke-width="4" stroke-linejoin="round"/><g fill="url(#s)" stroke="#a85f3c" stroke-width="3.5"><rect x="304" y="150" width="42" height="18" rx="9"/><rect x="304" y="167" width="44" height="18" rx="9"/><rect x="304" y="184" width="42" height="17" rx="8.5"/><rect x="304" y="200" width="37" height="15" rx="7.5"/></g><rect x="272" y="212" width="78" height="28" rx="14" fill="#fff" stroke="#c9d6e2" stroke-width="3" transform="rotate(6 311 226)"/><circle cx="104" cy="148" r="14" fill="#f3ab84"/><circle cx="236" cy="148" r="14" fill="#f3ab84"/><ellipse cx="170" cy="138" rx="65" ry="62" fill="url(#s)"/><path d="M102 142C88 170 92 205 112 222C120 244 146 250 170 268C194 250 220 244 228 222C248 205 252 170 238 142C232 164 214 172 170 172S108 164 102 142Z" fill="#fff" stroke="#cbd8e4" stroke-width="3"/><path d="M146 196Q170 224 194 196Z" fill="#8a1420"/><path d="M151 198H189L186 204H154Z" fill="#fff"/><path d="M170 176C158 164 128 168 116 192C136 202 160 200 170 186C180 200 204 202 224 192C212 168 182 164 170 176Z" fill="#fff" stroke="#cbd8e4" stroke-width="3"/><circle cx="126" cy="164" r="10" fill="#f0776a" opacity=".55"/><circle cx="214" cy="164" r="10" fill="#f0776a" opacity=".55"/><ellipse cx="170" cy="164" rx="14" ry="12" fill="#ee8066"/><ellipse cx="166" cy="160" rx="4" ry="3" fill="#ffd0bd"/><path d="M102 122H238V130L230 134C230 156 218 162 203 162C186 162 180 150 177 136H163C160 150 154 162 137 162C122 162 110 156 110 134L102 130Z" fill="url(#g)" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M122 130H138L126 152Q118 146 118 134ZM190 130H206L194 152Q187 146 186 134Z" fill="#fff" opacity=".6"/><path d="M104 100C104 45 145 12 190 16C120 14 84 34 66 78L52 72C62 22 120 -2 175 6C222 14 238 60 236 100Z" fill="url(#r)"/><path d="M130 30C100 36 78 54 66 78" stroke="#8d0819" stroke-width="4" fill="none"/><circle cx="58" cy="88" r="19" fill="#fff" stroke="#cbd8e4" stroke-width="3"/><rect x="92" y="88" width="156" height="32" rx="16" fill="#fff" stroke="#cbd8e4" stroke-width="3"/></svg>';

  // immagine delle Fazioni (canvas in index.html): sfondo, cappellini e ornamenti
  function immagine(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function preparaFazioni() {
    var hat = IMG.HAT.slice(5, -2).replace('%3Csvg ', "%3Csvg width='496' height='408' ");
    var pino = 'data:image/svg+xml,' + encodeURIComponent(ALBERO.replace('<svg width="112" height="140"', '<svg xmlns="http://www.w3.org/2000/svg" width="448" height="560"'));
    var luci = IMG.LUCI.slice(5, -2).replace(/%3Cstyle%3E.*?%3C\/style%3E/, '').replace("width=\'360\' height=\'44\'", "width='1080' height='132' viewBox='0 0 360 44'");
    Promise.all([immagine(hat), immagine(pino), immagine(luci), immagine('data:image/svg+xml,' + encodeURIComponent(BABBO))]).then(function (im) {
      if (!stile) return;
      var V = ['#0a2a1c', '#14492f', '#0b2418']; // verde pino: bordi, centro, riquadri
      function palla(x, cx, cy, r, c1, c2) {
        var g = x.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r); g.addColorStop(0, '#fff3d0'); g.addColorStop(.35, c1); g.addColorStop(1, c2);
        x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = g; x.fill();
      }
      function aghi(x, px, py, a, k) { // ciuffo di aghi di pino
        for (var j = -3; j <= 3; j++) {
          var b = a + j * .42, l = 21 - Math.abs(j) * 2 + (k * 7 + j * 5 & 3);
          x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(b) * l, py + Math.sin(b) * l);
          x.strokeStyle = ['#1d6b3c', '#2c8a4f', '#175a32', '#3aa062'][(k + j + 8) % 4]; x.lineWidth = 3.4; x.stroke();
        }
      }
      function fiocco(x, cx, cy, t) {
        x.save(); x.translate(cx, cy); x.scale(t, t); x.lineWidth = 1.5; x.strokeStyle = '#8f0d1c'; x.fillStyle = '#e0182e';
        [-1, 1].forEach(function (d) {
          x.beginPath(); x.moveTo(0, 0); x.lineTo(d * 22, 34); x.lineTo(d * 13, 31); x.lineTo(d * 8, 38); x.closePath(); x.fill(); x.stroke();
          x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(d * 14, -26, d * 40, -22, d * 36, 0); x.bezierCurveTo(d * 38, 18, d * 14, 16, 0, 0); x.fill(); x.stroke();
        });
        x.beginPath(); x.arc(0, 0, 7, 0, 7); x.fillStyle = '#ffc93c'; x.fill(); x.restore();
      }
      function regalo(x, X, Y, w, h, c, n) {
        x.fillStyle = c; x.fillRect(X, Y - h, w, h); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(X, Y - h + 10, w, 4);
        x.fillStyle = n; x.fillRect(X + w / 2 - 4, Y - h, 8, h); x.strokeStyle = n; x.lineWidth = 4;
        x.beginPath(); x.ellipse(X + w / 2 - 9, Y - h - 6, 9, 6, .5, 0, 7); x.stroke(); x.beginPath(); x.ellipse(X + w / 2 + 9, Y - h - 6, 9, 6, -.5, 0, 7); x.stroke();
      }
      window.lbgNatale = {
        sfondo: function (x, W, H) {
          var g = x.createRadialGradient(W / 2, 430, 60, W / 2, 430, 1000), i;
          g.addColorStop(0, V[1]); g.addColorStop(1, V[0]); x.fillStyle = g; x.fillRect(0, 0, W, H);
          for (i = 0; i < 46; i++) { // luci dorate sfocate; posizioni fisse: l'immagine è sempre uguale
            var X = i * 373 % W, Y = i * 211 % 830, R = 16 + i * 13 % 44; g = x.createRadialGradient(X, Y, 0, X, Y, R);
            g.addColorStop(0, 'rgba(255,205,110,' + (.12 + i % 4 * .06) + ')'); g.addColorStop(.7, 'rgba(255,180,80,.09)'); g.addColorStop(1, 'rgba(255,180,80,0)');
            x.fillStyle = g; x.fillRect(X - R, Y - R, R * 2, R * 2);
          }
          for (i = 0; i < 110; i++) { x.beginPath(); x.arc(i * 397 % W, i * 233 % 840, 1.5 + i % 4 * .8, 0, 7); x.fillStyle = 'rgba(255,248,232,' + (.3 + i % 4 * .13) + ')'; x.fill(); }
          x.fillStyle = V[2]; x.globalAlpha = .62; x.fillRect(60, 175, 700, 640); x.fillRect(840, 175, 700, 640); x.globalAlpha = 1;
          x.beginPath(); x.moveTo(0, 838); x.bezierCurveTo(420, 822, 520, 862, 800, 852); x.bezierCurveTo(1080, 842, 1200, 822, W, 838); x.lineTo(W, H); x.lineTo(0, H); x.closePath();
          x.fillStyle = '#fff8ee'; x.fill();
          if (im[2]) for (i = 0; i < 5; i++) x.drawImage(im[2], i * 352, 0, 352, 43);
        },
        cappello: function (x, cx, cy, r) { if (im[0]) x.drawImage(im[0], cx - r * 1.24, cy - r * 1.8, r * 2.48, r * 2.04); },
        ornamenti: function (x, W, H) {
          if (im[3]) x.drawImage(im[3], 1235, 40, 180, 142); // prima dei rami: spunta da dietro
          x.lineCap = 'round';
          [60, 840].forEach(function (x0) { // ramo di pino sul bordo alto dei riquadri
            for (var i = 0; i <= 50; i++) aghi(x, x0 + i * 14, 178 + (i % 2) * 3, i < 25 ? Math.PI * (i % 2 ? .95 : 1.1) : (i % 2 ? .05 : -.1) * Math.PI, i);
            for (i = 0; i < 12; i++) if (i !== 5 && i !== 6) palla(x, x0 + 20 + i * 60, 184, 9, i % 2 ? '#ffc93c' : '#f0324a', i % 2 ? '#b97a10' : '#8f0d1c');
            fiocco(x, x0 + 350, 168, .8);
          });
          for (var i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2; aghi(x, W / 2 + Math.cos(a) * 50, 495 + Math.sin(a) * 50, a + 1.2, i); } // ghirlanda del VS
          for (i = 0; i < 8; i++) { var b = i / 8 * Math.PI * 2 + .4; palla(x, W / 2 + Math.cos(b) * 56, 495 + Math.sin(b) * 56, 7, i % 2 ? '#ffc93c' : '#f0324a', i % 2 ? '#b97a10' : '#8f0d1c'); }
          if (im[1]) { x.drawImage(im[1], -8, H - 192, 144, 180); x.drawImage(im[1], W - 136, H - 192, 144, 180); }
          [[122, 46, 34, '#c8142a', '#ffc93c'], [172, 36, 44, '#1d7446', '#fff'], [212, 44, 28, '#ffc93c', '#c8142a']].forEach(function (r) {
            regalo(x, r[0], H - 16, r[1], r[2], r[3], r[4]); regalo(x, W - r[0] - r[1], H - 16, r[1], r[2], r[3], r[4]);
          });
          x.lineCap = 'butt';
        },
        fioccoVS: function (x, W) { fiocco(x, W / 2, 548, .75); }
      };
      document.dispatchEvent(new Event('lbg-natale'));
    });
  }

  function accendi() {
    stile = document.createElement('style');
    stile.textContent = CSS.replace(/\b(NEVE|LUCI|HAT|MONTE1|MONTE2|BOSCO1|BOSCO2|CRIST)\b/g, function (k) { return IMG[k]; });
    document.head.appendChild(stile);
    radice.classList.add('natale');
    preparaFazioni();
    var testata = document.querySelector(TESTATA);
    if (testata) {
      testata.appendChild(crea('nat-luci'));
    }
    // scena fissa in basso, sopra al sito: non blocca i clic
    var fondo = crea('nat-fondo', '<canvas class="nat-slitta"></canvas><div class="nat-pino nat-pino1">' + ALBERO + '</div><div class="nat-pino nat-pino2">' + ALBERO + '</div>' + COSE);
    document.body.appendChild(fondo);
    var pini = fondo.querySelectorAll('.nat-pino'), cilindro = fondo.querySelector('.nat-capp'), pupazzo = cilindro && cilindro.closest('svg');
    var reazione = function (n, classe) { if (!n) return; n.classList.remove(classe); void n.getBoundingClientRect(); n.classList.add(classe); };
    var alPassaggio = function (X, fatti) { // X: posizione della slitta; ogni reazione una volta per passaggio
      var W = fondo.clientWidth, davanti = X + 300;
      if (!fatti.a && davanti > W * .0625) { fatti.a = 1; reazione(pini[0], 'nat-scossa'); }
      if (!fatti.b && X > W * .16 - 40) { fatti.b = 1; reazione(pupazzo, 'nat-ciao'); }
      if (!fatti.c && davanti > W * .9375) { fatti.c = 1; reazione(pini[1], 'nat-scossa'); }
    };
    // slitta 3D; se manca WebGL, il file non si scarica o il computer scatta, resta il disegno 2D. Sul telefono non si scarica
    var tela = fondo.firstChild, due = function () { slitta(tela, alPassaggio); };
    var guarda = new ResizeObserver(function () {
      if (!tela.clientWidth) return;
      guarda.disconnect();
      import('./slitta3d.js').then(function (m) { if (tela.isConnected) window.lbgSlitta = m.avvia(tela, alPassaggio, due); }).catch(function () { if (tela.isConnected) due(); });
    });
    guarda.observe(tela);
    // neve su tre piani: puntini lontani, fiocchi medi, pochi cristalli vicini
    var fiocchi = '', telefono = window.innerWidth < 760, quanti = telefono ? 20 : 54;
    for (var i = 0; i < quanti; i++) {
      var piano = i % 9 === 4 ? 2 : i % 9 % 2, d = [2, 4, 11][piano] + Math.random() * [2, 3, 7][piano], t = [17, 11, 8.5][piano] + Math.random() * 5;
      fiocchi += '<i' + (piano === 2 ? ' class="nat-crist"' : '') + ' style="left:' + ((i * 37 % quanti) + Math.random()) / quanti * 100 + '%;width:' + d + 'px;height:' + d + 'px;opacity:' + ([.45, .8, .6][piano] + Math.random() * .2) +
        ';--x:' + (20 + Math.random() * 50) * (piano + 1) / 2 + 'px;--v:' + (2.4 + Math.random() * 2.4) + 's;animation-duration:' + t + 's;animation-delay:-' + Math.random() * t + 's"></i>';
    }
    document.body.appendChild(crea('nat-neve', fiocchi));
    // stelle cadenti: due, sfasate, ogni volta partono da un punto diverso
    var scie = crea('nat-scie', '<i class="nat-scia"></i><i class="nat-scia" style="animation-delay:9s"></i>');
    var sposta = function (s) { s.style.left = Math.random() * (window.innerWidth < 760 ? 40 : 65) + '%'; s.style.top = 6 + Math.random() * 38 + '%'; };
    [].forEach.call(scie.children, sposta);
    scie.addEventListener('animationiteration', function (e) { sposta(e.target); });
    document.body.appendChild(scie);
    // icona della scheda del browser: si salva quella normale per rimetterla alla scadenza
    icone = [].map.call(document.querySelectorAll('link[rel~="icon"]'), function (l) {
      var prima = { l: l, href: l.getAttribute('href'), type: l.getAttribute('type') };
      l.type = 'image/png'; l.href = 'icona_natale.png'; return prima;
    });
  }

  function spegni() {
    radice.classList.remove('natale', 'nat-scuro');
    nodi.forEach(function (n) { n.remove(); }); nodi = [];
    icone.forEach(function (p) {
      p.l.setAttribute('href', p.href);
      if (p.type) p.l.setAttribute('type', p.type); else p.l.removeAttribute('type');
    }); icone = [];
    stile.remove(); stile = null;
    window.lbgNatale = null; document.dispatchEvent(new Event('lbg-natale'));
  }

  function controlla() {
    var ora = Date.now() + scarto, attivo = ora >= INIZIO && ora <= FINE;
    if (attivo && !stile) accendi();
    if (!attivo && stile) spegni();
    if (!stile) return;
    var t = radice.getAttribute('data-theme');
    radice.classList.toggle('nat-scuro', t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches));
  }

  // Solo per le prove, dalla console: provaNatale('2027-01-06T23:59:50+01:00')
  window.provaNatale = function (data) { scarto = data ? Date.parse(data) - Date.now() : 0; controlla(); };

  function avvia() { controlla(); setInterval(controlla, 1000); document.addEventListener('visibilitychange', controlla);
    new MutationObserver(controlla).observe(radice, { attributes: true, attributeFilter: ['data-theme'] }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
