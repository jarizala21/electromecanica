/* Dibujos que comparten varias escenas de herramientas manuales
   (sujecion, destornilladores, alicates, llaves-fijas, llaves-allen, carraca, llaves-ajustables, extractores).
   Se carga con  usa: ["_man1-comun"]  y deja sus ayudas en el objeto M1. */
var M1 = (function(){
  var n = E.n, C = E.C;
  var CLASES = ["hs", "hsl", "hsd", "hn", "hm", "ha", "hr", "hv", "hy", "hc", "hw", "hwd", "hb", "hp", "hg", "hx", "hl"];

  /* Grupo ampliado «s» veces con el origen en (x, y), sin que engorden las líneas de contorno */
  function esc(x, y, s, dentro){
    var k = "m1e" + Math.round(s * 100);
    var css = '<style>' + CLASES.map(function(c){ return "." + k + " ." + c; }).join(",") + '{stroke-width:' + n(2 / s) + 'px}.' + k + ' .hf{stroke-width:' + n(1.2 / s) + 'px}</style>';
    return css + '<g class="' + k + '" transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')">' + dentro + '</g>';
  }
  /* Mano de E.mano, ampliada «s» veces */
  function mano(x, y, ang, op, s){ return esc(x, y, s || 1, E.mano(0, 0, ang, op)); }
  /* Mano como E.mano, pero con el puño de alto 2·h (para agarrar los dos mangos de unos alicates) */
  function manoAlto(x, y, ang, op, h){
    op = op || {}; h = Math.max(16, h || 16);
    var piel = op.guante ? "hg" : "hp";
    var ba = (op.brazo === undefined ? 100 : op.brazo) * Math.PI / 180, lb = op.largo || 110;
    var ex = Math.cos(ba) * lb, ey = Math.sin(ba) * lb, nx = -Math.sin(ba), ny = Math.cos(ba), mx = ex * 0.5, my = ey * 0.5;
    var w0 = Math.min(h, 22);
    var brazo = E.poly([[nx * w0, ny * w0], [mx + nx * 14, my + ny * 14], [mx - nx * 14, my - ny * 14], [-nx * w0, -ny * w0]], piel) +
      E.poly([[mx + nx * 17, my + ny * 17], [ex + nx * 20, ey + ny * 20], [ex - nx * 20, ey - ny * 20], [mx - nx * 17, my - ny * 17]], "hx");
    var puno = E.rect(-15, -h, 30, 2 * h, piel, 11);
    for (var i = 0; i < 3; i++) puno += E.linea(-7.5 + 7.5 * i, h - 15, -7.5 + 7.5 * i, h - 2, C.tinta, 1.4);
    puno += '<ellipse cx="1" cy="' + n(-h + 3) + '" rx="12.5" ry="5.5" class="' + piel + '"/>';
    return E.g(E.T(x, y) + " " + E.R(ang), brazo + puno);
  }

  /* Flecha en arco de elipse (para giros vistos de lado). Ángulos en grados, como E.arco */
  function arcoE(cx, cy, rx, ry, a0, a1, color, w){
    color = color || C.naranja; w = w || 4;
    var pts = [], N = 24, c = 5 + w * 2.2;
    function P(a){ a = a * Math.PI / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; }
    // recortar el final para dejar sitio a la punta
    var largo = 0, prev = P(a1), cort = a0, i, a, q;
    for (i = 1; i <= 60; i++){
      a = a1 - (a1 - a0) * i / 60; q = P(a);
      largo += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q;
      if (largo >= c){ cort = a; break; }
    }
    for (i = 0; i <= N; i++) pts.push(P(a0 + (cort - a0) * i / N));
    var fin = P(a1), b = pts[pts.length - 1], ang = Math.atan2(fin[1] - b[1], fin[0] - b[0]);
    var d = "M" + pts.map(function(p){ return n(p[0]) + " " + n(p[1]); }).join("L");
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polygon points="' + n(fin[0]) + ',' + n(fin[1]) + ' ' + n(b[0] + Math.sin(ang) * c * 0.6) + ',' + n(b[1] - Math.cos(ang) * c * 0.6) + ' ' +
      n(b[0] - Math.sin(ang) * c * 0.6) + ',' + n(b[1] + Math.cos(ang) * c * 0.6) + '" fill="' + color + '"/>';
  }

  /* Hexágono (tuerca o cabeza vista desde arriba). r: radio a las esquinas · ang: giro en grados */
  function hexPts(cx, cy, r, ang){
    var p = [];
    for (var i = 0; i < 6; i++){ var a = (ang + 30 + 60 * i) * Math.PI / 180; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    return p;
  }
  function hex(cx, cy, r, ang, cls){ return E.poly(hexPts(cx, cy, r, ang), cls || "hs"); }
  /* Tuerca vista desde arriba, con la punta del tornillo en el centro. redonda: 0 → 1 (esquinas comidas) */
  function tuerca(cx, cy, r, ang, redonda){
    var s;
    if (redonda){
      var p = hexPts(cx, cy, r, ang), d = "", k = 0.18 + 0.3 * redonda;
      for (var i = 0; i < 6; i++){
        var a = p[i], b = p[(i + 1) % 6], c = p[(i + 2) % 6];
        var m1 = [E.lerp(a[0], b[0], 1 - k), E.lerp(a[1], b[1], 1 - k)], m2 = [E.lerp(b[0], c[0], k), E.lerp(b[1], c[1], k)];
        d += (i ? "L" : "M") + n(m1[0]) + " " + n(m1[1]) + "Q" + n(b[0] * 0.6 + (m1[0] + m2[0]) * 0.2) + " " + n(b[1] * 0.6 + (m1[1] + m2[1]) * 0.2) + " " + n(m2[0]) + " " + n(m2[1]);
      }
      s = E.path(d + "Z", "hs");
      // marcas brillantes donde la llave ha comido las esquinas
      for (i = 0; i < 6; i++){
        var q = p[i], ux = q[0] - cx, uy = q[1] - cy;
        s += E.linea(cx + ux * 0.8 - uy * 0.12, cy + uy * 0.8 + ux * 0.12, cx + ux * 0.8 + uy * 0.12, cy + uy * 0.8 - ux * 0.12, "#fff", 2.5);
      }
    } else s = hex(cx, cy, r, ang, "hs");
    return s + E.circ(cx, cy, r * 0.62, "hf") + E.circ(cx, cy, r * 0.42, "hsl");
  }

  /* Martillo de bola: centro de la cabeza en (0, 0), mango hacia la izquierda, la cara que golpea abajo (y = 30) */
  function martillo(){
    return E.path("M-150-7Q-156 0-150 7H-8V-5Z", "hw") + E.linea(-132, 0, -40, -1, C.maderaD, 1.4) +
      E.rect(-7, -30, 14, 12, "hs") + E.circ(0, -40, 11, "hs") + E.rect(-11, -19, 22, 42, "hs") + E.rect(-13, 22, 26, 8, "hs", 2);
  }
  /* Mano con martillo que golpea el punto (px, py) desde la derecha. k: 0 = golpeando · 1 = levantado */
  function golpeMartillo(px, py, k, op){
    op = op || {};
    var mx = px + 118, my = py - 30;                         // mano
    var ex = mx + 42, ey = my + 100;                         // codo: el golpe gira alrededor de él
    var a = 30 * k + (op.giro || 0);
    // el martillo mira a la izquierda: lo volteamos para que el mango salga hacia la mano
    var cuerpo = E.g(E.T(px, py - 30) + " scale(-1 1)", martillo());
    return E.g(E.R(a, ex, ey), cuerpo + E.mano(mx, my, 180, { brazo: -112, largo: op.largo || 120 }));
  }

  /* Tubo de alargar visto de lado, de (x1, y1) a (x2, y2), grosor g */
  function tubo(x1, y1, x2, y2, g){
    g = g || 16;
    var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1);
    return E.g(E.T(x1, y1) + " " + E.R(a), E.rect(0, -g / 2, L, g, "hsd", 3) + E.linea(6, -g / 2 + 4, L - 6, -g / 2 + 4, "#c9cfd8", 2.2) +
      E.path("M" + n(L - 3) + " " + n(-g / 2) + "q5 " + n(g / 2) + " 0 " + g, "hf"));
  }

  return { esc: esc, mano: mano, manoAlto: manoAlto, arcoE: arcoE, hexPts: hexPts, hex: hex, tuerca: tuerca, martillo: martillo,
    golpeMartillo: golpeMartillo, tubo: tubo };
})();
