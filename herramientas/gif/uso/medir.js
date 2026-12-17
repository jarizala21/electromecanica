/* Instrumentos de medida: medir un eje con el calibre (pie de rey) y leer el nonio.
   1 abre, mete el eje y cierra sin apretar · 2 los mm enteros: la raya de la regla antes del 0 del nonio (lupa)
   3 la raya del nonio que coincide con una de la regla: las décimas (24 + 0,4 = 24,4 mm) */
(function(){
  var X0 = 80, MM = 4;            // cara de la boca fija y píxeles por mm (dibujo grande)
  var MED = 24.4;                 // diámetro del eje (mm)
  var VY = 138;                   // borde de abajo de la regla (donde empieza el nonio)
  var LX = 410, LY = 230, LR = 95, LMM = 15;   // lupa: centro, radio y píxeles por mm
  var TXT = ' font-family="Segoe UI,Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#242d5f"';

  function texto(x, y, t, tam, color){ return '<text x="' + E.n(x) + '" y="' + E.n(y) + '" font-size="' + tam + '"' + TXT.replace("#242d5f", color || "#242d5f") + '>' + t + '</text>'; }

  /* Calibre con la boca móvil abierta «d» mm */
  function calibre(d){
    var J = X0 + d * MM, s = "";
    /* regla con su escala */
    s += E.rect(30, 112, 478, 26, "hsl");
    for (var m = 0; X0 + m * MM < 505; m++){
      var x = X0 + m * MM, l = m % 10 === 0 ? 10 : m % 5 === 0 ? 7 : 4;
      s += E.linea(x, VY, x, VY - l, E.C.tinta, 1);
      if (m % 10 === 0 && m > 0) s += texto(x, VY - 13, m, 10);
    }
    /* boca fija (abajo, exteriores) y orejeta (arriba, interiores) */
    s += E.poly([[30, 104], [X0, 104], [X0, 146], [30, 146]], "hs");
    s += E.poly([[X0 - 30, 146], [X0, 146], [X0, 252], [X0 - 5, 262], [X0 - 15, 238], [X0 - 30, 172]], "hs");
    s += E.poly([[X0 - 14, 104], [X0, 104], [X0, 78], [X0 - 3, 74], [X0 - 14, 92]], "hs");
    /* cursor con el nonio, la boca móvil y la rueda */
    s += E.poly([[J, 104], [J + 122, 104], [J + 122, 150], [J + 34, 150], [J + 34, 172], [J + 16, 238], [J + 5, 262], [J, 252]], "hs");
    s += E.poly([[J, 104], [J + 14, 104], [J + 14, 92], [J + 3, 74], [J, 78]], "hs");
    s += E.rect(J + 2, VY, 52, 10, "hsl");
    for (var k = 0; k <= 10; k++) s += E.linea(J + 3 + k * 0.9 * MM, VY, J + 3 + k * 0.9 * MM, VY + (k % 5 ? 4 : 7), E.C.tinta, 1);
    s += E.rect(J + 78, 96, 14, 9, "hn", 2);
    s += E.circ(J + 64, 158, 9, "hsd") + E.linea(J + 58, 158, J + 70, 158, E.C.tinta, 1.2) + E.linea(J + 64, 152, J + 64, 164, E.C.tinta, 1.2);
    return s;
  }
  /* Eje visto de frente (cortado): centro (x, y), radio r */
  function eje(x, y, r){
    return E.circ(x, y, r, "hs") + E.circ(x, y, r - 7, "hsl") + E.circ(x, y, 3, "hsd") +
      '<path d="M' + E.n(x - r * 0.55) + ' ' + E.n(y - r * 0.35) + 'a' + E.n(r * 0.7) + ' ' + E.n(r * 0.7) + ' 0 0 1 ' + E.n(r * 0.45) + ' ' + E.n(-r * 0.3) + '" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
  }
  /* Lo que se ve dentro de la lupa: regla arriba, nonio abajo. c: mm que quedan en el centro. marca: { naranja, verde } */
  function escalas(c, marca){
    var s = E.rect(LX - LR, LY - LR, 2 * LR, LR + 6, "hsl") + E.rect(LX - LR, LY + 6, 2 * LR, LR, "hs");
    function X(mm){ return LX + (mm - c) * LMM; }
    for (var m = Math.floor(c - 8); m <= c + 8; m++){
      var x = X(m), l = m % 10 === 0 ? 34 : m % 5 === 0 ? 24 : 15, col = E.C.tinta, w = 1.6;
      if (marca.naranja && m === 24){ col = E.C.naranja; w = 4.5; l = 30; }
      if (marca.verde && m === 28){ col = E.C.verde; w = 4.5; }
      s += E.linea(x, LY + 6, x, LY + 6 - l, col, w);
      if (m % 10 === 0) s += texto(x, LY - 36, m, 20);
    }
    for (var k = 0; k <= 10; k++){
      var xv = X(MED + 0.9 * k), lv = k % 5 ? 15 : 24, cv = E.C.tinta, wv = 1.6;
      if (marca.naranja && k === 0){ cv = E.C.naranja; wv = 4.5; }
      if (marca.verde && k === 4){ cv = E.C.verde; wv = 4.5; }
      s += E.linea(xv, LY + 6, xv, LY + 6 + lv, cv, wv) + texto(xv, LY + 44, k, 12, k === 4 && marca.verde ? E.C.verde : null);
    }
    return s;
  }
  function cifra(t, ancho){
    return E.rect(250 - ancho / 2, 276, ancho, 40, "hb", 12) + texto(250, 305, t, 26);
  }

  ESCENA({
    pasos: [3.4, 3.0, 3.6],
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      var d, ey = 210, s = "";
      if (p === 1){
        d = u < 0.25 ? E.lerp(12, 36, E.tramo(u, 0, 0.22)) : u < 0.5 ? 36 : E.lerp(36, MED, E.tramo(u, 0.5, 0.78));
        ey = E.lerp(330, 210, E.tramo(u, 0.24, 0.48));
      } else d = MED;
      s += eje(X0 + MED * MM / 2, ey, MED * MM / 2 - 1) + calibre(d);
      var J = X0 + d * MM;
      s += M2.mano(J + 104, 132, -40, { brazo: 300, largo: 150 }, 1.25);
      if (p === 1){
        if (u < 0.22) s += E.flecha(J + 40, 62, J + 80, 62);
        if (u > 0.52 && u < 0.78) s += E.flecha(J + 80, 62, J + 40, 62);
        if (u > 0.82) s += E.ok(X0 + MED * MM / 2, 300);
        return s;
      }
      /* lupa sobre el 0 del nonio */
      var c = p === 2 ? 25 : E.lerp(25, 29, E.tramo(u, 0.05, 0.35));
      var abre = p === 2 ? E.tramo(u, 0, 0.2) : 1;
      var marca = { naranja: p === 3 || u > 0.3, verde: p === 3 && u > 0.42 };
      var lupa = E.lupa(LX, LY, LR, escalas(c, marca), [J + 3, VY + 4]);
      s += abre < 1 ? E.g("translate(" + LX + " " + LY + ") scale(" + E.n(Math.max(0.05, abre)) + ") translate(" + (-LX) + " " + (-LY) + ")", lupa) : lupa;
      if (p === 2 && u > 0.55) s += cifra("24", 64);
      if (p === 3){
        s += cifra(u > 0.62 ? "24,4" : "24", u > 0.62 ? 92 : 64);
        if (u > 0.45) s += E.ok(LX + 70, LY + 68, 0.9);
      }
      return s;
    }
  });
})();
