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
    tasti('::before') + '{content:"";position:absolute;left:3px;right:3px;top:-6px;height:13px;pointer-events:none;background:NEVE center/100% 100% no-repeat}',
    '.nat-luci{position:absolute;left:0;right:0;top:100%;height:36px;pointer-events:none;background:LUCI 0 0 repeat-x}',
    '.natale ' + FOTO + '{position:relative}',
    '.natale ' + FOTO + '::after{content:"";position:absolute;left:-12%;top:-40%;width:124%;aspect-ratio:124/102;pointer-events:none;background:HAT center/contain no-repeat}',
    '.nat-fondo{position:fixed;left:0;right:0;bottom:0;height:180px;overflow:hidden;pointer-events:none;z-index:38}',
    '.nat-fondo::after{content:"";position:absolute;left:0;right:0;bottom:0;height:46px;z-index:1;background:MONTE1 center/100% 100% no-repeat}',
    SCURO + ' .nat-fondo::after{background-image:MONTE2}',
    '.nat-slitta{position:absolute;left:0;bottom:36px;width:380px;animation:nat-passa 20s linear infinite}',
    '.nat-slitta svg{display:block;overflow:visible}',
    '@keyframes nat-passa{from{transform:translateX(-400px)}to{transform:translateX(100vw)}}',
    '.nat-pino{position:absolute;line-height:0;margin-left:-56px}.nat-pino1{left:6.25%;bottom:29px}.nat-pino2{left:93.75%;bottom:29px}',
    '.nat-cosa{position:absolute;overflow:visible}',
    '.nat-luce{animation:nat-luce 2.4s ease-in-out infinite}.nat-l1{animation-delay:.6s}.nat-l2{animation-delay:1.2s}.nat-l3{animation-delay:1.8s}@keyframes nat-luce{50%{opacity:.4}}',
    '.nat-salto{animation:nat-salto .6s ease-in-out infinite}@keyframes nat-salto{50%{transform:translateY(-3px)}}',
    '.nat-zampa{animation:nat-zampa .6s ease-in-out infinite}.nat-z2{animation-delay:-.3s}@keyframes nat-zampa{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(18deg)}}',
    '.nat-neve{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:40}',
    SCURO + ' .nat-neve i{background:#fff}',
    '.nat-neve i{position:absolute;top:-12px;border-radius:50%;background:#8fb0d0;animation:nat-cade linear infinite}',
    '@keyframes nat-cade{50%{transform:translate(16px,50vh)}to{transform:translate(-6px,calc(100vh + 24px))}}',
    // foto su due righe: spazio per i cappellini di sotto
    '@media (max-width:1199px){.natale .fas .fl{row-gap:15px}}',
    // telefono: versione leggera, senza luci, alberi, slitta e neve in fondo
    '@media (max-width:759px){.nat-luci,.nat-fondo{display:none}.natale ' + LOGO + '{height:52px;margin:-6px 0}}',
    '@media (min-width:760px){.natale ' + TESTATA + '{position:relative}.natale ' + CONTENUTO + '{margin-top:14px;margin-bottom:120px}}',
    '@media (max-width:1050px){.nat-fondo>svg:nth-of-type(5),.nat-fondo>svg:nth-of-type(8){display:none}}',
    '@media (prefers-reduced-motion:reduce){.nat-slitta,.nat-salto,.nat-zampa,.nat-luce,.nat-neve i{animation:none}.nat-slitta{left:calc(50% - 190px)}.nat-neve{display:none!important}}'
  ].join('\n');
  var IMG = {
    NEVE: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 14\' preserveAspectRatio=\'none\' aria-hidden=\'true\'%3E%3Cpath d=\'M0 7C0 2 5 1 10 1H90C96 1 100 3 100 7C100 11 95 11 93 8C90 5 86 9 83 11C79 14 75 8 70 7C64 6 62 12 56 12C50 12 49 6 43 7C37 8 36 13 30 12C25 11 24 6 18 7C13 8 12 12 7 12C3 12 0 11 0 7Z\' fill=\'%23fff\' stroke=\'%23b9cde0\' stroke-width=\'.8\'/%3E%3C/svg%3E")',
    LUCI: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'360\' height=\'36\'%3E%3Cstyle%3E.l%7Banimation:l 2.4s ease-in-out infinite%7D.l1%7Banimation-delay:.6s%7D.l2%7Banimation-delay:1.2s%7D.l3%7Banimation-delay:1.8s%7D@keyframes l%7B50%25%7Bopacity:.4%7D%7D@media(prefers-reduced-motion:reduce)%7B.l%7Banimation:none%7D%7D%3C/style%3E%3Cdefs%3E%3CradialGradient id=\'ar\'%3E%3Cstop offset=\'.2\' stop-color=\'%23ff2a3f\' stop-opacity=\'.85\'/%3E%3Cstop offset=\'.55\' stop-color=\'%23ff2a3f\' stop-opacity=\'.35\'/%3E%3Cstop offset=\'1\' stop-color=\'%23ff2a3f\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'br\' cy=\'.55\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.35\' stop-color=\'%23ffb3a8\'/%3E%3Cstop offset=\'.85\' stop-color=\'%23ff2a3f\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'ag\'%3E%3Cstop offset=\'.2\' stop-color=\'%23ffc21a\' stop-opacity=\'.85\'/%3E%3Cstop offset=\'.55\' stop-color=\'%23ffc21a\' stop-opacity=\'.35\'/%3E%3Cstop offset=\'1\' stop-color=\'%23ffc21a\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bg\' cy=\'.55\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.35\' stop-color=\'%23fffbe0\'/%3E%3Cstop offset=\'.85\' stop-color=\'%23ffc21a\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'av\'%3E%3Cstop offset=\'.2\' stop-color=\'%231fd655\' stop-opacity=\'.85\'/%3E%3Cstop offset=\'.55\' stop-color=\'%231fd655\' stop-opacity=\'.35\'/%3E%3Cstop offset=\'1\' stop-color=\'%231fd655\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bv\' cy=\'.55\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.35\' stop-color=\'%23d2ffd6\'/%3E%3Cstop offset=\'.85\' stop-color=\'%231fd655\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'ab\'%3E%3Cstop offset=\'.2\' stop-color=\'%232f9bff\' stop-opacity=\'.85\'/%3E%3Cstop offset=\'.55\' stop-color=\'%232f9bff\' stop-opacity=\'.35\'/%3E%3Cstop offset=\'1\' stop-color=\'%232f9bff\' stop-opacity=\'0\'/%3E%3C/radialGradient%3E%3CradialGradient id=\'bb\' cy=\'.55\'%3E%3Cstop offset=\'0\' stop-color=\'%23fff\'/%3E%3Cstop offset=\'.35\' stop-color=\'%23d6f0ff\'/%3E%3Cstop offset=\'.85\' stop-color=\'%232f9bff\'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d=\'M0 2Q45 22 90 2Q135 22 180 2Q225 22 270 2Q315 22 360 2\' fill=\'none\' stroke=\'%232f5d3c\' stroke-width=\'2\'/%3E%3Ccircle class=\'l l0\' cx=\'18\' cy=\'16\' r=\'15\' fill=\'url(%23ar)\'/%3E%3Crect x=\'16\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'18\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23br)\'/%3E%3Ccircle class=\'l l1\' cx=\'45\' cy=\'20\' r=\'15\' fill=\'url(%23ag)\'/%3E%3Crect x=\'43\' y=\'11\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'45\' cy=\'20\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bg)\'/%3E%3Ccircle class=\'l l2\' cx=\'72\' cy=\'16\' r=\'15\' fill=\'url(%23av)\'/%3E%3Crect x=\'70\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'72\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bv)\'/%3E%3Ccircle class=\'l l3\' cx=\'108\' cy=\'16\' r=\'15\' fill=\'url(%23ab)\'/%3E%3Crect x=\'106\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'108\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bb)\'/%3E%3Ccircle class=\'l l0\' cx=\'135\' cy=\'20\' r=\'15\' fill=\'url(%23ar)\'/%3E%3Crect x=\'133\' y=\'11\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'135\' cy=\'20\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23br)\'/%3E%3Ccircle class=\'l l1\' cx=\'162\' cy=\'16\' r=\'15\' fill=\'url(%23ag)\'/%3E%3Crect x=\'160\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'162\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bg)\'/%3E%3Ccircle class=\'l l2\' cx=\'198\' cy=\'16\' r=\'15\' fill=\'url(%23av)\'/%3E%3Crect x=\'196\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'198\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bv)\'/%3E%3Ccircle class=\'l l3\' cx=\'225\' cy=\'20\' r=\'15\' fill=\'url(%23ab)\'/%3E%3Crect x=\'223\' y=\'11\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'225\' cy=\'20\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bb)\'/%3E%3Ccircle class=\'l l0\' cx=\'252\' cy=\'16\' r=\'15\' fill=\'url(%23ar)\'/%3E%3Crect x=\'250\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'252\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23br)\'/%3E%3Ccircle class=\'l l1\' cx=\'288\' cy=\'16\' r=\'15\' fill=\'url(%23ag)\'/%3E%3Crect x=\'286\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'288\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bg)\'/%3E%3Ccircle class=\'l l2\' cx=\'315\' cy=\'20\' r=\'15\' fill=\'url(%23av)\'/%3E%3Crect x=\'313\' y=\'11\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'315\' cy=\'20\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bv)\'/%3E%3Ccircle class=\'l l3\' cx=\'342\' cy=\'16\' r=\'15\' fill=\'url(%23ab)\'/%3E%3Crect x=\'340\' y=\'7\' width=\'4\' height=\'4\' fill=\'%232b343c\'/%3E%3Cellipse cx=\'342\' cy=\'16\' rx=\'4.5\' ry=\'6.5\' fill=\'url(%23bb)\'/%3E%3C/svg%3E")',
    HAT: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'-62 -90 124 102\'%3E%3Cpath d=\'M-49 -22C-57 -50 -46 -81 -22 -85C2 -89 20 -80 23 -60L15 -58C10 -66 3 -68 -4 -64L-6 -52Z\' fill=\'%23d3122a\'/%3E%3Cpath d=\'M-4 -66C-9 -74 -16 -77 -24 -76C-15 -72 -11 -64 -10 -54L-6 -52Z\' fill=\'%239c0c1e\'/%3E%3Cg fill=\'none\' stroke-linecap=\'round\'%3E%3Cpath d=\'M-50.4 -16.4A53 53 0 0 1 -1.8 -53\' stroke=\'%23b9c9d8\' stroke-width=\'15\'/%3E%3Cpath d=\'M-50.4 -16.4A53 53 0 0 1 -1.8 -53\' stroke=\'%23fff\' stroke-width=\'12.5\'/%3E%3C/g%3E%3Ccircle cx=\'19\' cy=\'-60\' r=\'8.5\' fill=\'%23fff\' stroke=\'%23b9c9d8\' stroke-width=\'1.3\'/%3E%3C/svg%3E")',
    MONTE1: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1440 70\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 16C30 12 60 12 90 12C380 12 480 50 720 50C960 50 1060 12 1350 12C1380 12 1410 12 1440 16V70H0Z\' fill=\'%23fff\'/%3E%3C/svg%3E")',
    MONTE2: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1440 70\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 16C30 12 60 12 90 12C380 12 480 50 720 50C960 50 1060 12 1350 12C1380 12 1410 12 1440 16V70H0Z\' fill=\'%23dfe8f2\'/%3E%3C/svg%3E")'
  };
  var SLITTA = '<svg viewBox="0 -8 340 74" width="380" height="83" aria-hidden="true"><path d="M71 34C110 42 130 36 150 30S220 36 236 30S290 30 306 26" fill="none" stroke="#ffc93c" stroke-width="1.6"/><g class="nat-salto" style="animation-delay: -.2s"><path d="M8 40C2 26 8 14 20 13C32 12 38 24 35 40Z" fill="#8a6a3d"/><path d="M14 15L20 8L27 14Z" fill="#8a6a3d"/><path d="M14 15H27" stroke="#ffc93c" stroke-width="2.5"/><rect x="25" y="17" width="11" height="11" rx="1" fill="#2fa04f" transform="rotate(14 30 22)"/><path d="M36 46C34 30 40 22 50 22C61 22 66 32 64 46Z" fill="#d3122a"/><path d="M50 23V46" stroke="#fff" stroke-width="4"/><path d="M55 29L69 34" stroke="#d3122a" stroke-width="7" stroke-linecap="round"/><circle cx="71" cy="34.5" r="3.5" fill="#2b343c"/><circle cx="52" cy="14" r="7.5" fill="#f2c3a0"/><path d="M45 14C44 24 49 28 54 27C59 26 60 20 59 16C55 19 49 18 45 14Z" fill="#fff"/><circle cx="55" cy="12.5" r="1.1" fill="#1b1410"/><circle cx="59.5" cy="14.5" r="1.7" fill="#e58a74"/><path d="M44 9C44 0 52-4 58 6Z" fill="#d3122a"/><path d="M47 2C42-2 37 0 36 7" fill="none" stroke="#d3122a" stroke-width="5" stroke-linecap="round"/><circle cx="35.5" cy="9" r="3.4" fill="#fff"/><path d="M44 9.5L59 7" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M3 24C4 44 12 52 26 52H66C78 52 83 44 80 32C76 39 70 40 62 40H30C18 40 13 34 11 24Z" fill="#a80f24"/><path d="M3 24C5 38 14 43 30 43H62C71 43 77 40 80 32" fill="none" stroke="#ffc93c" stroke-width="2.5" stroke-linecap="round"/><path d="M24 52V61M60 52V61M8 61H74C84 61 89 55 85 49" fill="none" stroke="#ffc93c" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(112 8)"><g class="nat-salto" style="animation-delay: -0.1s"><path class="nat-zampa nat-z1" style="transform-origin: 16px 32px" d="M16 32L11 42L14 51" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z2" style="transform-origin: 20px 33px" d="M20 33L23 43L19 52" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z2" style="transform-origin: 34px 32px" d="M34 32L40 41L37 50" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z1" style="transform-origin: 37px 31px" d="M37 31L45 37L47 46" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 25L6 20L9 28Z" fill="#f3e6d2"/><ellipse cx="26" cy="27" rx="16" ry="8.5" fill="#b0743f"/><path d="M31 25L43 9L51 15L41 32Z" fill="#b0743f"/><path d="M44 8C43 2 38 1 36-5M41.5 1L46-5M48 8C50 2 54 1 55-5M51 2L47-4" fill="none" stroke="#e3c794" stroke-width="2.2" stroke-linecap="round"/><path d="M44 9L37 7L42 13Z" fill="#8d5a30"/><ellipse cx="51" cy="12.5" rx="8" ry="5" transform="rotate(14 51 12.5)" fill="#b0743f"/><circle cx="51" cy="11" r="1.2" fill="#1b1410"/><circle cx="58.5" cy="14.5" r="2.4" fill="#1b1410"/><path d="M36 19L44 27M25 18.5V35.5" stroke="#d3122a" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="24" r="2.2" fill="#ffc93c"/></g></g><g transform="translate(192 8)"><g class="nat-salto" style="animation-delay: -0.35s"><path class="nat-zampa nat-z1" style="transform-origin: 16px 32px" d="M16 32L11 42L14 51" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z2" style="transform-origin: 20px 33px" d="M20 33L23 43L19 52" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z2" style="transform-origin: 34px 32px" d="M34 32L40 41L37 50" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z1" style="transform-origin: 37px 31px" d="M37 31L45 37L47 46" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 25L6 20L9 28Z" fill="#f3e6d2"/><ellipse cx="26" cy="27" rx="16" ry="8.5" fill="#b0743f"/><path d="M31 25L43 9L51 15L41 32Z" fill="#b0743f"/><path d="M44 8C43 2 38 1 36-5M41.5 1L46-5M48 8C50 2 54 1 55-5M51 2L47-4" fill="none" stroke="#e3c794" stroke-width="2.2" stroke-linecap="round"/><path d="M44 9L37 7L42 13Z" fill="#8d5a30"/><ellipse cx="51" cy="12.5" rx="8" ry="5" transform="rotate(14 51 12.5)" fill="#b0743f"/><circle cx="51" cy="11" r="1.2" fill="#1b1410"/><circle cx="58.5" cy="14.5" r="2.4" fill="#1b1410"/><path d="M36 19L44 27M25 18.5V35.5" stroke="#d3122a" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="24" r="2.2" fill="#ffc93c"/></g></g><g transform="translate(272 8)"><g class="nat-salto" style="animation-delay: 0s"><path class="nat-zampa nat-z1" style="transform-origin: 16px 32px" d="M16 32L11 42L14 51" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z2" style="transform-origin: 20px 33px" d="M20 33L23 43L19 52" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z2" style="transform-origin: 34px 32px" d="M34 32L40 41L37 50" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path class="nat-zampa nat-z1" style="transform-origin: 37px 31px" d="M37 31L45 37L47 46" fill="none" stroke="#8d5a30" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 25L6 20L9 28Z" fill="#f3e6d2"/><ellipse cx="26" cy="27" rx="16" ry="8.5" fill="#b0743f"/><path d="M31 25L43 9L51 15L41 32Z" fill="#b0743f"/><path d="M44 8C43 2 38 1 36-5M41.5 1L46-5M48 8C50 2 54 1 55-5M51 2L47-4" fill="none" stroke="#e3c794" stroke-width="2.2" stroke-linecap="round"/><path d="M44 9L37 7L42 13Z" fill="#8d5a30"/><ellipse cx="51" cy="12.5" rx="8" ry="5" transform="rotate(14 51 12.5)" fill="#b0743f"/><circle cx="51" cy="11" r="1.2" fill="#1b1410"/><circle cx="58.5" cy="14.5" r="2.4" fill="#ff2f45"/><path d="M36 19L44 27M25 18.5V35.5" stroke="#d3122a" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="24" r="2.2" fill="#ffc93c"/></g></g></svg>';
  var ALBERO = '<svg width="112" height="140" viewBox="0 0 100 125" aria-hidden="true"><defs><radialGradient id="nat-ag"><stop offset=".25" stop-color="#ffc21a" stop-opacity=".9"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient><radialGradient id="nat-ar"><stop offset=".25" stop-color="#ff2a3f" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a3f" stop-opacity="0"/></radialGradient><radialGradient id="nat-ab"><stop offset=".25" stop-color="#2f9bff" stop-opacity=".9"/><stop offset="1" stop-color="#2f9bff" stop-opacity="0"/></radialGradient><radialGradient id="nat-ac"><stop offset=".25" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs><rect x="43" y="104" width="14" height="19" fill="#6b4426"/><path d="M50 60L92 106Q71 112 50 107Q29 112 8 106Z" fill="#17603a"/><path d="M50 36L82 83Q66 89 50 84Q34 89 18 83Z" fill="#1d7446"/><path d="M50 14L72 56Q61 61 50 57Q39 61 28 56Z" fill="#258a54"/><path d="M50 14L58 29Q54 34 50 29Q46 34 42 29ZM28 56L34 45Q37 51 33 56ZM72 56L66 45Q63 51 67 56ZM18 83L26 71Q30 78 25 84ZM82 83L74 71Q70 78 75 84ZM8 106L19 94Q23 101 17 107ZM92 106L81 94Q77 101 83 107Z" fill="#fff"/><path d="M34 50Q52 58 68 48M24 74Q52 88 78 72M16 100Q50 88 88 100" fill="none" stroke="#ffc93c" stroke-width="1.6"/><circle class="nat-luce nat-l0" cx="50" cy="33" r="9" fill="url(#nat-ag)"/><circle cx="50" cy="33" r="3.4" fill="#ffd84d"/><circle cx="50" cy="33" r="1.5" fill="#fff"/><circle class="nat-luce nat-l1" cx="39" cy="44" r="9" fill="url(#nat-ar)"/><circle cx="39" cy="44" r="3.4" fill="#ff5263"/><circle cx="39" cy="44" r="1.5" fill="#fff"/><circle class="nat-luce nat-l2" cx="60" cy="47" r="9" fill="url(#nat-ab)"/><circle cx="60" cy="47" r="3.4" fill="#6fc0ff"/><circle cx="60" cy="47" r="1.5" fill="#fff"/><circle class="nat-luce nat-l3" cx="33" cy="62" r="9" fill="url(#nat-ac)"/><circle cx="33" cy="62" r="3.4" fill="#fff3b8"/><circle cx="33" cy="62" r="1.5" fill="#fff"/><circle class="nat-luce nat-l1" cx="50" cy="58" r="9" fill="url(#nat-ar)"/><circle cx="50" cy="58" r="3.4" fill="#ff5263"/><circle cx="50" cy="58" r="1.5" fill="#fff"/><circle class="nat-luce nat-l0" cx="68" cy="64" r="9" fill="url(#nat-ag)"/><circle cx="68" cy="64" r="3.4" fill="#ffd84d"/><circle cx="68" cy="64" r="1.5" fill="#fff"/><circle class="nat-luce nat-l2" cx="27" cy="76" r="9" fill="url(#nat-ab)"/><circle cx="27" cy="76" r="3.4" fill="#6fc0ff"/><circle cx="27" cy="76" r="1.5" fill="#fff"/><circle class="nat-luce nat-l0" cx="43" cy="78" r="9" fill="url(#nat-ag)"/><circle cx="43" cy="78" r="3.4" fill="#ffd84d"/><circle cx="43" cy="78" r="1.5" fill="#fff"/><circle class="nat-luce nat-l3" cx="59" cy="79" r="9" fill="url(#nat-ac)"/><circle cx="59" cy="79" r="3.4" fill="#fff3b8"/><circle cx="59" cy="79" r="1.5" fill="#fff"/><circle class="nat-luce nat-l1" cx="76" cy="82" r="9" fill="url(#nat-ar)"/><circle cx="76" cy="82" r="3.4" fill="#ff5263"/><circle cx="76" cy="82" r="1.5" fill="#fff"/><circle class="nat-luce nat-l0" cx="19" cy="97" r="9" fill="url(#nat-ag)"/><circle cx="19" cy="97" r="3.4" fill="#ffd84d"/><circle cx="19" cy="97" r="1.5" fill="#fff"/><circle class="nat-luce nat-l1" cx="35" cy="100" r="9" fill="url(#nat-ar)"/><circle cx="35" cy="100" r="3.4" fill="#ff5263"/><circle cx="35" cy="100" r="1.5" fill="#fff"/><circle class="nat-luce nat-l2" cx="51" cy="98" r="9" fill="url(#nat-ab)"/><circle cx="51" cy="98" r="3.4" fill="#6fc0ff"/><circle cx="51" cy="98" r="1.5" fill="#fff"/><circle class="nat-luce nat-l0" cx="67" cy="101" r="9" fill="url(#nat-ag)"/><circle cx="67" cy="101" r="3.4" fill="#ffd84d"/><circle cx="67" cy="101" r="1.5" fill="#fff"/><circle class="nat-luce nat-l3" cx="83" cy="98" r="9" fill="url(#nat-ac)"/><circle cx="83" cy="98" r="3.4" fill="#fff3b8"/><circle cx="83" cy="98" r="1.5" fill="#fff"/><path d="M50 1L53.5 9L62 9.5L55.5 15L57.7 23L50 18.5L42.300 23L44.5 15L38 9.5L46.5 9Z" fill="#ffc93c"/></svg>';
  var COSE = '<svg class="nat-cosa" width="30" height="36" viewBox="0 0 30 36" style="left:calc(6.25% + -62px);bottom:34px"><rect x="1" y="19" width="28" height="17" rx="1.5" fill="#1f5fae"/><rect x="0" y="12" width="30" height="7" rx="1.5" fill="#2a76d2"/><path d="M15.0 12V36" stroke="#fff" stroke-width="4"/><path d="M15.0 12C1.0 12 3.0 1 9.0 2C14.0 3 15.0 8 15.0 12C15.0 8 16.0 3 21.0 2C27.0 1 29.0 12 15.0 12Z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="36" height="42" viewBox="0 0 36 42" style="left:calc(6.25% + 34px);bottom:34px"><rect x="1" y="20" width="34" height="22" rx="1.5" fill="#d3122a"/><rect x="0" y="12" width="36" height="9" rx="1.5" fill="#f03248"/><path d="M18.0 12V42" stroke="#ffc93c" stroke-width="4"/><path d="M18.0 12C4.0 12 6.0 1 12.0 2C17.0 3 18.0 8 18.0 12C18.0 8 19.0 3 24.0 2C30.0 1 32.0 12 18.0 12Z" fill="none" stroke="#ffc93c" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="26" height="32" viewBox="0 0 26 32" style="left:calc(6.25% + 64px);bottom:34px"><rect x="1" y="18" width="24" height="14" rx="1.5" fill="#e0a100"/><rect x="0" y="12" width="26" height="6" rx="1.5" fill="#ffc93c"/><path d="M13.0 12V32" stroke="#d3122a" stroke-width="4"/><path d="M13.0 12C-1.0 12 1.0 1 7.0 2C12.0 3 13.0 8 13.0 12C13.0 8 14.0 3 19.0 2C25.0 1 27.0 12 13.0 12Z" fill="none" stroke="#d3122a" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="56" height="76" viewBox="0 0 56 76" style="left:calc(6.25% + 92px);bottom:32px"><path d="M14 42L2 32M5 35L2 38M42 42L54 31M51 34L55 37" stroke="#6b4426" stroke-width="2.4" stroke-linecap="round"/><circle cx="28" cy="58" r="17" fill="#fff" stroke="#b9cde0"/><circle cx="28" cy="38" r="12.5" fill="#fff" stroke="#b9cde0"/><circle cx="28" cy="21" r="9.5" fill="#fff" stroke="#b9cde0"/><path d="M18 28Q28 34 38 28L38 32Q28 38 18 32Z" fill="#d3122a"/><path d="M34 31L39 43L34 44L31 33Z" fill="#a80f24"/><rect x="20" y="2" width="16" height="11" rx="1" fill="#232c35"/><rect x="15" y="11" width="26" height="3.5" rx="1.7" fill="#232c35"/><path d="M20 10.5H36" stroke="#d3122a" stroke-width="2.5"/><circle cx="25" cy="20" r="1.3" fill="#1b1410"/><circle cx="32" cy="20" r="1.3" fill="#1b1410"/><path d="M28.5 22L40 24L28.5 25.5Z" fill="#f08a24"/><circle cx="28" cy="42" r="1.5" fill="#1b1410"/><circle cx="28" cy="52" r="1.5" fill="#1b1410"/><circle cx="28" cy="60" r="1.5" fill="#1b1410"/></svg><svg class="nat-cosa" width="24" height="50" viewBox="0 0 24 50" style="left:calc(20% + 0px);bottom:26px"><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#c5d3e0" stroke-width="7.6" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#d3122a" stroke-width="6.4" stroke-dasharray="5 6"/></svg><svg class="nat-cosa" width="26" height="30" viewBox="0 0 26 30" style="left:calc(42% + 0px);bottom:11px"><rect x="1" y="17" width="24" height="13" rx="1.5" fill="#1d7446"/><rect x="0" y="12" width="26" height="5" rx="1.5" fill="#2fa04f"/><path d="M13.0 12V30" stroke="#ffc93c" stroke-width="4"/><path d="M13.0 12C-1.0 12 1.0 1 7.0 2C12.0 3 13.0 8 13.0 12C13.0 8 14.0 3 19.0 2C25.0 1 27.0 12 13.0 12Z" fill="none" stroke="#ffc93c" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="24" height="30" viewBox="0 0 24 30" style="left:calc(60% + 0px);bottom:13px"><rect x="1" y="17" width="22" height="13" rx="1.5" fill="#d3122a"/><rect x="0" y="12" width="24" height="5" rx="1.5" fill="#f03248"/><path d="M12.0 12V30" stroke="#fff" stroke-width="4"/><path d="M12.0 12C-2.0 12 0.0 1 6.0 2C11.0 3 12.0 8 12.0 12C12.0 8 13.0 3 18.0 2C24.0 1 26.0 12 12.0 12Z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="28" height="46" viewBox="0 0 28 46" style="left:calc(80% + 0px);bottom:30px"><path d="M9 8C9 0 19 0 19 8" fill="none" stroke="#2b343c" stroke-width="2"/><path d="M4 14L14 6L24 14Z" fill="#d3122a"/><rect x="5" y="14" width="18" height="26" fill="#fff0b8"/><path class="nat-luce" d="M14 20C19 27 18 34 14 34C10 34 9 27 14 20Z" fill="#ff9d2e"/><path d="M5 14V40M14 14V19M23 14V40" stroke="#2b343c" stroke-width="2"/><rect x="3" y="39" width="22" height="6" rx="1" fill="#2b343c"/></svg><svg class="nat-cosa" width="24" height="50" viewBox="0 0 24 50" style="left:calc(93.75% + -128px);bottom:30px"><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#c5d3e0" stroke-width="7.6" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#d3122a" stroke-width="6.4" stroke-dasharray="5 6"/></svg><svg class="nat-cosa" width="24" height="50" viewBox="0 0 24 50" style="left:calc(93.75% + -104px);bottom:30px"><g transform="matrix(-1 0 0 1 24 0)"><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#c5d3e0" stroke-width="7.6" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round"/><path d="M8 49V13C8 1 21 1 20 13V16" fill="none" stroke="#d3122a" stroke-width="6.4" stroke-dasharray="5 6"/></g></svg><svg class="nat-cosa" width="36" height="40" viewBox="0 0 36 40" style="left:calc(93.75% + -72px);bottom:34px"><rect x="1" y="20" width="34" height="20" rx="1.5" fill="#1d7446"/><rect x="0" y="12" width="36" height="8" rx="1.5" fill="#2fa04f"/><path d="M18.0 12V40" stroke="#d3122a" stroke-width="4"/><path d="M18.0 12C4.0 12 6.0 1 12.0 2C17.0 3 18.0 8 18.0 12C18.0 8 19.0 3 24.0 2C30.0 1 32.0 12 18.0 12Z" fill="none" stroke="#d3122a" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="24" height="32" viewBox="0 0 24 32" style="left:calc(93.75% + -44px);bottom:34px"><rect x="1" y="18" width="22" height="14" rx="1.5" fill="#ffc93c"/><rect x="0" y="12" width="24" height="6" rx="1.5" fill="#ffe08a"/><path d="M12.0 12V32" stroke="#d3122a" stroke-width="4"/><path d="M12.0 12C-2.0 12 0.0 1 6.0 2C11.0 3 12.0 8 12.0 12C12.0 8 13.0 3 18.0 2C24.0 1 26.0 12 12.0 12Z" fill="none" stroke="#d3122a" stroke-width="2.6" stroke-linejoin="round"/></svg><svg class="nat-cosa" width="32" height="38" viewBox="0 0 32 38" style="left:calc(93.75% + 36px);bottom:34px"><rect x="1" y="19" width="30" height="19" rx="1.5" fill="#d3122a"/><rect x="0" y="12" width="32" height="8" rx="1.5" fill="#f03248"/><path d="M16.0 12V38" stroke="#fff" stroke-width="4"/><path d="M16.0 12C2.0 12 4.0 1 10.0 2C15.0 3 16.0 8 16.0 12C16.0 8 17.0 3 22.0 2C28.0 1 30.0 12 16.0 12Z" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>'; // pacchi, pupazzo, bastoncini, lanterna

  function crea(classe, html) {
    var n = document.createElement('div');
    n.className = classe; n.setAttribute('aria-hidden', 'true'); n.innerHTML = html || '';
    nodi.push(n); return n;
  }

  // immagine delle Fazioni (canvas in index.html): sfondo, cappellini e ornamenti
  function immagine(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function preparaFazioni() {
    var hat = IMG.HAT.slice(5, -2).replace('%3Csvg ', "%3Csvg width='496' height='408' ");
    var pino = 'data:image/svg+xml,' + encodeURIComponent(ALBERO.replace('<svg width="112" height="140"', '<svg xmlns="http://www.w3.org/2000/svg" width="448" height="560"'));
    var luci = IMG.LUCI.slice(5, -2).replace(/%3Cstyle%3E.*?%3C\/style%3E/, '').replace("width=\'360\' height=\'36\'", "width='1080' height='108' viewBox='0 0 360 36'");
    Promise.all([immagine(hat), immagine(pino), immagine(luci)]).then(function (im) {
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
          if (im[2]) for (i = 0; i < 4; i++) x.drawImage(im[2], i * 432, 0, 432, 43);
        },
        cappello: function (x, cx, cy, r) { if (im[0]) x.drawImage(im[0], cx - r * 1.24, cy - r * 1.8, r * 2.48, r * 2.04); },
        ornamenti: function (x, W, H) {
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
    stile.textContent = CSS.replace(/\b(NEVE|LUCI|HAT|MONTE1|MONTE2)\b/g, function (k) { return IMG[k]; });
    document.head.appendChild(stile);
    radice.classList.add('natale');
    preparaFazioni();
    var testata = document.querySelector(TESTATA);
    if (testata) {
      testata.appendChild(crea('nat-luci'));
    }
    // scena fissa in basso, sopra al sito: non blocca i clic
    document.body.appendChild(crea('nat-fondo', '<div class="nat-slitta">' + SLITTA + '</div><div class="nat-pino nat-pino1">' + ALBERO + '</div><div class="nat-pino nat-pino2">' + ALBERO + '</div>' + COSE));
    var fiocchi = '', quanti = window.innerWidth < 760 ? 18 : 45;
    for (var i = 0; i < quanti; i++) {
      var d = 3 + Math.random() * 5, t = 9 + Math.random() * 9;
      fiocchi += '<i style="left:' + (i + Math.random()) / quanti * 100 + '%;width:' + d + 'px;height:' + d + 'px;opacity:' + (0.6 + Math.random() * 0.4) +
        ';animation-duration:' + t + 's;animation-delay:-' + Math.random() * t + 's"></i>';
    }
    document.body.appendChild(crea('nat-neve', fiocchi));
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
