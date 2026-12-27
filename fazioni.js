/* Immagine «Fazioni».
   Normale: carta militare e cornici in ottone. Natale: bosco innevato, decorazioni 3D e cornici dorate. */
(function () {
  'use strict';
  var W = 1600, H = 900, TAU = Math.PI * 2;
  var DISP = '"Barlow Condensed", Impact, "Arial Narrow", sans-serif', BODY = '"Barlow", Arial, sans-serif';
  var HI, MID, LO; /* metallo delle cornici: luce, tono medio, ombra */
  var img = {}, attese = {};

  function carica(f) {
    if (!attese[f]) attese[f] = new Promise(function (ok) {
      var im = new Image();
      im.onload = function () { img[f] = im; ok(); };
      im.onerror = function () { attese[f] = null; ok(); }; /* senza rete: fondo pieno, riprova al prossimo disegno */
      im.src = f + '.webp';
    });
    return attese[f];
  }
  /* carica solo le immagini della versione che serve, una volta sola */
  function pronto(natale) { return Promise.all((natale ? ['natale_sfondo', 'natale_davanti', 'natale_cappello'] : ['sfondo_fazioni']).map(carica)); }
  function metallo(natale) { if (natale) { HI = '#ffe9a8'; MID = '#c08a2c'; LO = '#5a3710'; } else { HI = '#c9b38a'; MID = '#6d5d43'; LO = '#29231a'; } }

  function lin(x, x0, y0, x1, y1, st) { var g = x.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rad(x, cx, cy, r0, r1, st) { var g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function ombra(x, a, blur, dy) { x.shadowColor = 'rgba(0,0,0,' + a + ')'; x.shadowBlur = blur; x.shadowOffsetY = dy; }
  /* rettangolo con gli angoli tagliati; al contrario serve per bucare la cornice */
  function taglio(x, X, Y, w, h, c, contrario) {
    var p = [[X + c, Y], [X + w - c, Y], [X + w, Y + c], [X + w, Y + h - c], [X + w - c, Y + h], [X + c, Y + h], [X, Y + h - c], [X, Y + c]];
    if (contrario) p.reverse();
    p.forEach(function (q, i) { if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); });
    x.closePath();
  }
  function poligono(x, p) { x.beginPath(); p.forEach(function (q) { x.lineTo(q[0], q[1]); }); x.closePath(); }
  function scritta(x, t, cx, y, font, max) { /* rimpicciolisce finché ci sta */
    var s = font[1]; x.font = font[0] + ' ' + s + 'px ' + font[2];
    while (x.measureText(t).width > max && s > font[3]) { s--; x.font = font[0] + ' ' + s + 'px ' + font[2]; }
    while (x.measureText(t).width > max && t.length > 3) t = t.slice(0, -2) + '…';
    x.fillText(t, cx, y);
  }

  function freccia(x, verso, col) {
    x.save(); x.translate(verso > 0 ? 0 : W, 0); x.scale(verso, 1);
    x.beginPath(); x.moveTo(28, 150); x.bezierCurveTo(90, 70, 190, 48, 318, 72); x.lineTo(312, 44); x.lineTo(392, 96); x.lineTo(300, 132); x.lineTo(308, 104); x.bezierCurveTo(200, 84, 130, 104, 84, 158); x.lineTo(62, 140); x.closePath();
    x.globalAlpha = 0.55; x.fillStyle = col; x.fill();
    x.globalAlpha = 0.9; x.lineJoin = 'round'; x.strokeStyle = col; x.lineWidth = 4; x.stroke();
    x.restore();
  }

  function vite(x, cx, cy, r) {
    x.save(); ombra(x, 0.8, 5, 2);
    x.fillStyle = lin(x, cx - r, cy - r, cx + r, cy + r, [[0, '#c3ccd4'], [0.5, '#737e88'], [1, '#333b43']]);
    x.beginPath(); for (var i = 0; i < 6; i++) x.lineTo(cx + r * Math.cos(i * TAU / 6 + 0.4), cy + r * Math.sin(i * TAU / 6 + 0.4)); x.closePath(); x.fill(); x.restore();
    x.fillStyle = 'rgba(20,25,30,0.55)'; x.beginPath(); x.arc(cx, cy, r * 0.45, 0, TAU); x.fill();
  }

  function soldato(x, P, p, im, cx, cy, r, cw, iniziale, natale) {
    var R = r + 3, f = r - 4.7; /* anello di ottone, filo del colore della squadra, foto */
    x.save(); ombra(x, 0.8, 16, 6); x.fillStyle = LO; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill(); x.restore();
    x.fillStyle = lin(x, cx - R, cy - R, cx + R, cy + R, [[0, HI], [0.35, MID], [0.6, LO], [1, MID]]); x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill();
    x.fillStyle = P.col; x.beginPath(); x.arc(cx, cy, f + 4, 0, TAU); x.fill();
    x.save(); x.beginPath(); x.arc(cx, cy, f, 0, TAU); x.clip();
    x.fillStyle = rad(x, cx, cy, f * 0.1, f, [[0, P.dark], [1, '#14191e']]); x.fillRect(cx - f, cy - f, f * 2, f * 2);
    if (im) x.drawImage(im, cx - f, cy - f, f * 2, f * 2);
    else { x.fillStyle = '#eceef0'; x.font = '800 ' + Math.round(r) + 'px ' + DISP; x.textBaseline = 'middle'; x.fillText(iniziale, cx, cy + 4); x.textBaseline = 'alphabetic'; }
    x.restore();
    x.strokeStyle = 'rgba(0,0,0,0.45)'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, f, 0, TAU); x.stroke();
    x.strokeStyle = '#15110d'; x.lineWidth = 11;
    if (!natale) for (var i = 0; i < 4; i++) { var a = i * TAU / 4 + TAU / 8; x.beginPath(); x.arc(cx, cy, R - 1, a - 0.035, a + 0.035); x.stroke(); }
    if (natale && img.natale_cappello) { x.save(); ombra(x, 0.55, 10, 4); x.drawImage(img.natale_cappello, cx - r * 1.4, cy - r * 2.05, r * 2.36, r * 1.86); x.restore(); }
    x.save(); ombra(x, 1, 6, 2); x.fillStyle = '#ffffff'; scritta(x, p.n, cx, cy + r + 31, ['700', r > 70 ? 26 : 22, BODY, 17], cw - 14); x.restore();
  }

  function pannello(x, P, X, d) {
    var N = d.natale, Y = 175, w = 700, h = 640, c = N ? 26 : 18, t = N ? 11 : 15, ci = c - t * 0.42;
    /* ombra e fondo scuro che lascia intravedere la carta */
    x.save(); ombra(x, 0.75, 30, 10); x.beginPath(); taglio(x, X, Y, w, h, c); taglio(x, X + t, Y + t, w - 2 * t, h - 2 * t, ci, true); x.fillStyle = MID; x.fill(); x.restore();
    x.beginPath(); taglio(x, X + t, Y + t, w - 2 * t, h - 2 * t, ci); x.fillStyle = lin(x, 0, Y, 0, Y + h, N ? [[0, 'rgba(6,16,34,0.70)'], [1, 'rgba(6,13,28,0.80)']] : [[0, 'rgba(16,13,12,0.76)'], [1, 'rgba(12,11,12,0.88)']]); x.fill();
    x.save(); x.clip(); x.globalCompositeOperation = 'screen';
    x.fillStyle = rad(x, X + w / 2, Y + h, 20, 520, [[0, P.col + '66'], [1, P.col + '00']]); x.fillRect(X, Y, w, h);
    x.fillStyle = lin(x, 0, Y, 0, Y + 150, [[0, P.col + '38'], [1, P.col + '00']]); x.fillRect(X, Y, w, 150); x.restore();
    /* cornice */
    x.beginPath(); taglio(x, X, Y, w, h, c); taglio(x, X + t, Y + t, w - 2 * t, h - 2 * t, ci, true);
    x.fillStyle = lin(x, X, Y, X + w, Y + h, [[0, HI], [0.16, MID], [0.4, LO], [0.56, MID], [0.68, HI], [0.8, MID], [1, LO]]); x.fill();
    x.lineWidth = 1.5; x.strokeStyle = 'rgba(255,255,255,0.42)'; x.beginPath(); taglio(x, X + 1, Y + 1, w - 2, h - 2, c); x.stroke();
    x.strokeStyle = 'rgba(0,0,0,0.7)'; x.beginPath(); taglio(x, X + t, Y + t, w - 2 * t, h - 2 * t, ci); x.stroke();
    var u = t + 6;
    x.save(); x.shadowColor = P.col; x.shadowBlur = 16; x.strokeStyle = P.col; x.lineWidth = 3; x.beginPath(); taglio(x, X + u, Y + u, w - 2 * u, h - 2 * u, c - u * 0.42); x.stroke(); x.stroke(); x.restore();
    /* angolari avvitati */
    if (!N) [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (s) {
      x.save(); x.translate(X + s[0] * w, Y + s[1] * h); x.scale(s[0] ? -1 : 1, s[1] ? -1 : 1); ombra(x, 0.6, 8, 0);
      poligono(x, [[18, -5], [92, -5], [80, 20], [30, 20], [20, 30], [20, 80], [-5, 92], [-5, 18]]);
      x.fillStyle = lin(x, 0, 0, 70, 70, [[0, '#a08a62'], [1, '#4c402d']]); x.fill();
      x.shadowBlur = 0; x.strokeStyle = 'rgba(255,240,205,0.4)'; x.lineWidth = 1.2; x.stroke(); x.restore();
      vite(x, X + (s[0] ? w - 60 : 60), Y + (s[1] ? h - 8 : 8), 5); vite(x, X + (s[0] ? w - 8 : 8), Y + (s[1] ? h - 60 : 60), 5);
    });
    /* targhetta: nome della squadra */
    var tw = 440, tx = X + w / 2 - tw / 2, ty = Y - 3, th = 62, targa = [[0, HI], [0.3, MID], [0.55, LO], [0.8, MID], [1, HI]];
    if (!N) {
      x.save(); ombra(x, 0.6, 12, 4); poligono(x, [[tx, ty], [tx + tw, ty], [tx + tw - 26, ty + th], [tx + 26, ty + th]]); x.fillStyle = lin(x, tx, ty, tx + tw, ty + th, targa); x.fill(); x.restore();
      poligono(x, [[tx + 9, ty + 5], [tx + tw - 9, ty + 5], [tx + tw - 30, ty + th - 5], [tx + 30, ty + th - 5]]); x.fillStyle = lin(x, 0, ty, 0, ty + th, [[0, P.col], [1, P.dark]]); x.fill();
    }
    var n = P.list.length;
    x.fillStyle = '#ffffff'; scritta(x, P.name.toUpperCase() + '  ·  ' + n + (n === 1 ? ' GIOCATORE' : ' GIOCATORI'), X + w / 2, N ? 240 : ty + 40, ['700', 26, BODY, 18], N ? 560 : tw - 66);
    /* soldati: a Natale serve posto per ghirlanda e cappellini */
    var areaY = N ? 252 : Y + 75, areaH = N ? 440 : h - 75 - 130;
    if (n) {
      var cols = n <= 3 ? n : n <= 8 ? Math.ceil(n / 2) : Math.ceil(n / 3), rows = Math.ceil(n / cols);
      var cw = (w - 40) / cols, ch = areaH / rows, r = N ? Math.min(cw * 0.33, (ch - 38) / 3, 80) : Math.min(cw * 0.36, (ch - 44) / 2, 88);
      P.list.forEach(function (p, k) {
        var row = Math.floor(k / cols), inRow = row === rows - 1 ? n - row * cols : cols;
        soldato(x, P, p, d.imgs[p.k], X + w / 2 + ((k % cols) - (inRow - 1) / 2) * cw, N ? areaY + ch * row + (ch - 38 - r * 3) / 2 + r * 2 : areaY + ch * row + ch / 2 - 13, r, cw, d.iniziale(p.n), N);
      });
    } else { x.fillStyle = '#b3bac1'; x.font = '500 26px ' + BODY; x.fillText('Nessun giocatore', X + w / 2, areaY + areaH / 2); }
    /* targa: fazione */
    var bx = X + 60, by = Y + h - 112, bw = w - 120, bh = 84;
    x.save(); ombra(x, 0.6, 14, 5); x.beginPath(); taglio(x, bx, by, bw, bh, 18); x.fillStyle = lin(x, bx, by, bx + bw, by + bh, targa); x.fill(); x.restore();
    x.beginPath(); taglio(x, bx + 6, by + 6, bw - 12, bh - 12, 14.5); x.fillStyle = lin(x, bx, 0, bx + bw, 0, [[0, P.dark], [0.5, P.col], [1, P.dark]]); x.fill();
    x.fillStyle = lin(x, 0, by, 0, by + bh, [[0, 'rgba(255,255,255,0.24)'], [0.45, 'rgba(255,255,255,0.03)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.28)']]); x.fill();
    x.save(); ombra(x, 0.55, 6, 3); x.fillStyle = '#ffffff'; scritta(x, P.label, X + w / 2, by + 66, ['900', 66, DISP, 36], bw - 40); x.restore();
  }

  function vs(x, L, R) {
    var cx = W / 2, cy = 495;
    x.save(); ombra(x, 0.8, 22, 6); x.beginPath(); x.arc(cx, cy, 56, 0, TAU); x.fillStyle = lin(x, cx - 56, cy - 56, cx + 56, cy + 56, [[0, HI], [0.35, MID], [0.6, LO], [1, HI]]); x.fill(); x.restore();
    x.fillStyle = lin(x, cx - 46, 0, cx + 46, 0, [[0, L.col], [0.499, L.dark], [0.501, R.dark], [1, R.col]]); x.beginPath(); x.arc(cx, cy, 48, 0, TAU); x.fill();
    x.fillStyle = '#0d1217'; x.beginPath(); x.arc(cx, cy, 40, 0, TAU); x.fill(); x.strokeStyle = '#f0a830'; x.lineWidth = 2.5; x.stroke();
    x.fillStyle = '#ffc04a'; x.font = '900 46px ' + DISP; x.fillText('VS', cx, cy + 16);
  }

  /* d = { left, right, imgs, clan, titolo, iniziale, natale } */
  function disegna(x, d) {
    x.save(); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    metallo(d.natale);
    var fondo = d.natale ? img.natale_sfondo : img.sfondo_fazioni;
    if (fondo) x.drawImage(fondo, 0, 0, W, H); else { x.fillStyle = d.natale ? '#0c2740' : '#3a4029'; x.fillRect(0, 0, W, H); }
    if (!d.natale) { freccia(x, 1, d.left.col); freccia(x, -1, d.right.col); }
    x.save(); ombra(x, 0.75, 12, 3);
    if (d.clan) { x.fillStyle = '#e6edf4'; scritta(x, d.clan.toUpperCase().split('').join(String.fromCharCode(8202)), W / 2, d.natale ? 48 : 58, ['700', 28, BODY, 18], 780); }
    x.fillStyle = lin(x, 0, d.natale ? 64 : 78, 0, d.natale ? 126 : 140, [[0, '#ffd36a'], [1, '#f0a020']]); x.font = '900 84px ' + DISP; x.fillText(d.titolo, W / 2, d.natale ? 124 : d.clan ? 138 : 120); x.restore();
    pannello(x, d.left, 60, d); pannello(x, d.right, 840, d); vs(x, d.left, d.right);
    if (d.natale && img.natale_davanti) x.drawImage(img.natale_davanti, 0, 0, W, H); /* ghirlande, Babbo Natale, alberi, regali, neve */
    x.save(); if (!d.natale) ombra(x, 1, 12, 0); x.fillStyle = d.natale ? '#7c1620' : '#eef3f7'; x.font = '600 20px ' + BODY; x.fillText('LONEBURDEGAZZ 2.0', W / 2, d.natale ? 872 : 864); x.restore();
    x.restore();
  }

  window.lbgFazioni = { pronto: pronto, disegna: disegna };
  document.dispatchEvent(new Event('lbg-natale')); /* se la pagina Fazioni è già aperta, la ridisegna */
})();
