/* Martillo neumático: cómo se corta la cabeza de un remache.
   1 el útil (cincel) entra y se sujeta con su muelle · 2 apoya el cincel y luego acciona
   3 corta la cabeza del remache con el cincel inclinado · 4 haz pausas: las vibraciones dañan las manos */
(function(){
  var B = 292, RX = 384;                   // encimera y eje del remache
  var TOPE = B - 28;                       // cara de arriba de las chapas
  var SC = 0.85, ANG = 24;                 // escala y ángulo del martillo al cortar
  var REPOSO = Math.atan2(108, 295) * 180 / Math.PI;   // ángulo con el que queda tumbado (punta y empuñadura en el banco)

  /* Martillo con la punta del cincel en (0, 0), cuerpo hacia la izquierda.
     op.cincel: cuánto está fuera el cincel · op.muelle: cuánto está fuera el muelle · op.gat: gatillo */
  function martillo(op){
    var s = "", dc = op.cincel || 0, dm = op.muelle || 0;
    s += E.g(E.T(-170, 0), N.pistola({ gatillo: op.gat || 0 }));
    s += E.rect(-172, -12, 66, 24, "hsd", 2) + E.path("M-160 -12v24M-150 -12v24", "hf");    // cañón
    s += E.g(E.T(dc, 0), E.rect(-120, -5, 104, 10, "hsl") + E.poly([[-16, -5], [0, -1.2], [0, 1.2], [-16, 5]], "hsl") + E.rect(-120, -7, 12, 14, "hs"));   // cincel
    var m = "";
    for (var x = -108; x < -86; x += 4) m += E.linea(x, -14, x + 4, 14, E.C.tinta, 4.5) + E.linea(x, -14, x + 4, 14, E.C.acero, 2);
    s += E.g(E.T(dm, 0), m);                                                                  // muelle de retención
    return s;
  }
  /* Martillo colocado (punta en px, py, ángulo a) con manos con guantes y manguera */
  function maquina(px, py, a, op, manos){
    var s = "", e = N.punto(px, py, a, [N.ENTRADA[0] - 170, N.ENTRADA[1]], SC);
    s += N.manguera(e[0], e[1], N.ANG_ENTRADA + a, null, { baja: true, k1: 14 });
    s += E.g(E.T(px, py) + " " + E.R(a) + " scale(" + SC + ")", martillo(op));
    if (manos){
      var m1 = N.punto(px, py, a, [N.PUNO[0] - 170, N.PUNO[1]], SC), m2 = N.punto(px, py, a, [-140, 0], SC);
      s += E.mano(m1[0], m1[1], N.ANG_PUNO + a, { brazo: 215, largo: 115, guante: true });
      if (manos > 1) s += E.mano(m2[0], m2[1], a, { brazo: 100, largo: 115, guante: true });
      if (op.vibra){ s += vib(m1[0] - 26, m1[1]) + vib(m2[0] + 22, m2[1] - 4); }
    }
    return s;
  }
  var TT = 0;           // tiempo del fotograma (para que las rayas de vibración parpadeen)
  function vib(x, y){   // rayas de vibración junto a una mano
    var s = "", k = Math.floor(TT * 10) % 2 ? 3 : -3; x += k;
    [-10, 0, 10].forEach(function(d){ s += '<path d="M' + E.n(x - 6) + ' ' + E.n(y + d) + 'l3-4l3 8l3-8l3 4" fill="none" stroke="' + E.C.naranja + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'; });
    return s;
  }
  function chapas(cabeza){
    var s = E.rect(300, B - 14, 190, 14, "hs") + E.rect(312, TOPE, 166, 14, "hs") + E.rect(RX - 8, TOPE, 16, 28, "hsl");
    s += cabeza ? E.path("M" + (RX - 17) + " " + TOPE + "Q" + (RX - 16) + " " + (TOPE - 15) + " " + RX + " " + (TOPE - 15) + "Q" + (RX + 16) + " " + (TOPE - 15) + " " + (RX + 17) + " " + TOPE + "Z", "hsl")
                : E.rect(RX - 8, TOPE - 3, 16, 3, "hsl");
    return s;
  }
  function reloj(x, y, f){
    var a = (f * 360 - 90) * Math.PI / 180;
    return E.circ(x, y, 22, "hb") + E.rect(x - 5, y - 30, 10, 6, "hs", 2) + E.linea(x, y, x + Math.cos(a) * 15, y + Math.sin(a) * 15, E.C.tinta, 3) + E.circ(x, y, 3, "hn") +
      '<path d="M' + x + ' ' + (y - 18) + 'A18 18 0 ' + (f > 0.5 ? 1 : 0) + ' 1 ' + E.n(x + Math.cos(a) * 18) + ' ' + E.n(y + Math.sin(a) * 18) + 'L' + x + ' ' + y + 'Z" fill="' + E.C.naranja + '" opacity="0.45"/>';
  }
  var PUNTA = [RX - 17, TOPE - 4];          // donde apoya el cincel

  ESCENA({
    pasos: [2.6, 2.4, 2.6, 2.8],
    colores: 64,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = E.banco(B), v; TT = t;
      if (p === 1){
        var dc = 70 * (1 - E.tramo(u, 0, 0.32)), dm = 70 * (1 - E.tramo(u, 0.4, 0.72));
        var px = 420, py = 140;
        s += maquina(px, py, 0, { cincel: dc, muelle: dm }, 1);
        if (u < 0.32) s += E.flecha(px + dc * SC + 10, py - 34, px + dc * SC - 40, py - 34, E.C.naranja, 4);
        if (u > 0.4 && u < 0.74){ var mx = px + (-97 + dm) * SC; s += E.arco(mx, py, 22, -70, 200, E.C.naranja, 4); }
        if (u > 0.8) s += E.ok(px - 70, py - 64, 1.2);
      } else if (p === 2){
        var lleva = E.tramo(u, 0, 0.4), back = 50 * (1 - lleva), r = ANG * Math.PI / 180;
        var gat = u > 0.62 ? 1 : 0, vibra = 0;   // la máquina no se mueve: las rayas de vibración y los golpes ya lo cuentan (y el GIF pesa mucho menos)
        s += chapas(true);
        s += maquina(PUNTA[0] - Math.cos(r) * back + vibra, PUNTA[1] - Math.sin(r) * back + vibra * 0.5, ANG, { gat: gat, vibra: gat }, 2);
        if (u > 0.42 && u < 0.62) s += E.ok(PUNTA[0] + 6, PUNTA[1] - 52, 1);
        if (gat && Math.floor(t * 10) % 2 === 0) s += E.golpe(PUNTA[0] + 2, PUNTA[1] + 2, 0.7, -40);
      } else if (p === 3){
        var corta = u > 0.62, r3 = ANG * Math.PI / 180, ava = 14 * E.lin(u, 0, 0.62), vb = 0;
        s += chapas(!corta);
        s += maquina(PUNTA[0] + Math.cos(r3) * ava + vb, PUNTA[1] + Math.sin(r3) * ava * 0.3 + vb * 0.5, ANG, { gat: u < 0.7 ? 1 : 0, vibra: u < 0.7 }, 2);
        if (!corta && Math.floor(t * 10) % 2 === 0) s += E.golpe(PUNTA[0] + 8, PUNTA[1], 0.7, -40);
        if (corta){
          var f = E.lin(u, 0.62, 0.95);
          s += E.g(E.T(RX + 10 + f * 90, TOPE - 10 - f * 70 + f * f * 110) + " " + E.R(f * 400),
            E.path("M-17 7Q-16 -8 0 -8Q16 -8 17 7Z", "hsl"));
        }
        if (u > 0.82) s += E.ok(RX + 60, 96, 1.2);
      } else {
        var deja = E.tramo(u, 0.45, 0.62);
        if (u < 0.45){
          v = 0;
          s += chapas(false) + maquina(PUNTA[0] + 14 + v, PUNTA[1] + v * 0.5, ANG, { gat: 1, vibra: true }, 2);
        } else {
          s += chapas(false);
          s += maquina(E.lerp(PUNTA[0] + 14, 290, deja), E.lerp(PUNTA[1], B - 1, deja), E.lerp(ANG, REPOSO, deja), {}, 0);
          s += reloj(400, 110, E.lin(u, 0.6, 1));
          if (u > 0.88) s += E.ok(452, 74, 1.1);
        }
      }
      return s;
    }
  });
})();
