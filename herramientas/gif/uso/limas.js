/* Limas: limar una pieza sujeta en el tornillo de banco (vista de lado).
   1 siempre con mango (sin mango, la espiga se clava en la mano) · 2 dos manos: una en el mango y otra en la punta
   3 corta al empujar, apretando · 4 al volver, sin apretar */
(function(){
  var BANCO = 300, VX = 250, AB = 44;     // encimera, centro del tornillo de banco y apertura de las mordazas
  var PT = 186;                           // cara de arriba de la pieza
  var LL = 230, W = 9;                    // largo del cuerpo de la lima y grueso (de lado)

  function fondo(){
    return E.banco(BANCO) + E.tornilloBanco(VX, BANCO, AB, 90) +
      E.rect(VX - AB / 2, PT, AB, BANCO - 96 - PT + 30, "hsl") + E.linea(VX - AB / 2 + 4, PT + 2, VX + AB / 2 - 4, PT + 2, "#fff", 2);
  }
  /* Lima de lado con la punta a la izquierda: hombro en (x, y). op: opciones de M2.lima */
  function lima(x, y, op){ return E.g(E.T(x, y) + " rotate(180)", M2.lima(LL, Object.assign({ w: W }, op || {}))); }
  /* Lima con las dos manos: hombro en (x, y) */
  function conManos(x, y){
    return lima(x, y) +
      M2.mano(x + 44, y, 0, { brazo: 62, largo: 120 }) +
      M2.mano(x - LL + 22, y - 4, 0, { brazo: 128, largo: 120 });
  }

  ESCENA({
    pasos: [2.6, 2.0, 2.4, 2.2],
    colores: 56,
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      var s = fondo(), y = PT - W / 2 - 1;
      if (p === 1){
        /* lima en el aire: primero la espiga al aire (mal), luego se mete el mango */
        var lx = 300, ly = 104, dx = 70 * (1 - E.tramo(u, 0.45, 0.75));
        s += E.g(E.T(lx, ly) + " scale(1.15) translate(" + (-lx) + " " + (-ly) + ")", lima(lx, ly, { w: 14, mangoLejos: dx > 0.5 ? dx : 0 }));
        if (u > 0.08 && u < 0.45) s += E.mal(lx + 34, ly - 36, 1.2);
        if (u > 0.45 && u < 0.75) s += E.flecha(lx + 1.15 * dx + 110, ly - 30, lx + 1.15 * dx + 50, ly - 30);
        if (u > 0.8) s += E.ok(lx + 60, ly - 40, 1.2);
        return s;
      }
      if (p === 2){
        /* se apoyan las dos manos */
        var x2 = 400;
        s += lima(x2, y);
        var a = E.tramo(u, 0.05, 0.45);
        s += M2.mano(x2 + 44 + 60 * (1 - a), y + 40 * (1 - a), 0, { brazo: 62, largo: 120 });
        s += M2.mano(x2 - LL + 22 - 60 * (1 - a), y - 4 - 50 * (1 - a), 0, { brazo: 128, largo: 120 });
        if (u > 0.55) s += E.ok(x2 + 44, y - 60) + E.ok(x2 - LL + 22, y - 64);
        return s;
      }
      var ida = p === 3, v = E.tramo(u, 0.06, 0.66);
      var xx = ida ? E.lerp(420, 300, v) : E.lerp(300, 420, v), yy = y - (ida ? 0 : 4);
      s += conManos(xx, yy);
      if (ida){
        if (v > 0 && v < 1) s += E.virutas(VX, PT + 6, t, 8) + E.flecha(380, 70, 250, 70) +
          E.flecha(xx + 44, yy - 92, xx + 44, yy - 40, E.C.naranja, 5) + E.flecha(xx - LL + 22, yy - 92, xx - LL + 22, yy - 40, E.C.naranja, 5);
      } else if (v > 0 && v < 1) s += E.flecha(250, 70, 380, 70) + E.flecha(xx - LL + 22, yy - 40, xx - LL + 22, yy - 64, E.C.naranja, 3);
      if (u > 0.74) s += E.ok(460, 70);
      return s;
    }
  });
})();
