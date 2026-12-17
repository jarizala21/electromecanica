/* Extractor de 2 garras sacando un rodamiento del eje de un motor (vista de lado).
   1 garras detrás del rodamiento · 2 husillo centrado en la punta del eje
   3 apretar poco a poco con la llave: el rodamiento sale · 4 (mal) husillo descentrado: el extractor se tuerce y la garra se suelta */
(function(){
  var Y = 205;                 // eje del motor
  var FIN = 315;               // punta del eje
  var RX = 260, RW = 30;       // rodamiento: cara izquierda y ancho
  var YK = 360;                // travesaño del extractor (en su sitio)
  var HL = 110;                // largo del husillo (punta → cabeza)

  function motor(){
    var s = E.rect(150, 145, 20, 120, "hs", 4);                                   // tapa
    s += E.rect(40, 120, 115, 170, "ha", 10);                                       // carcasa azul
    for (var x = 56; x < 150; x += 16) s += E.linea(x, 126, x, 284, "#1c3d8a", 2);   // aletas
    s += E.rect(50, 288, 100, 12, "hn", 3);                                         // patas
    s += E.rect(168, Y - 12, FIN - 168, 24, "hs");                                  // eje
    s += E.path("M" + FIN + " " + (Y - 5) + "l-8 5 8 5", "hf");                     // punto de centrado
    return s;
  }
  function rodamiento(dx){
    var x = RX + dx, s = E.rect(x, Y - 42, RW, 84, "hs", 3);
    s += E.linea(x, Y - 28, x + RW, Y - 28, E.C.tinta, 1.6) + E.linea(x, Y + 28, x + RW, Y + 28, E.C.tinta, 1.6);
    s += E.circ(x + RW / 2, Y - 21, 6, "hsd") + E.circ(x + RW / 2, Y + 21, 6, "hsd");
    s += E.rect(x + 2, Y - 14, RW - 4, 2, "hsd") + E.rect(x + 2, Y + 12, RW - 4, 2, "hsd");
    return s;
  }
  /* Garra de arriba (sg = 1) o de abajo (sg = -1); pivote en el extremo del travesaño; a: apertura (grados) */
  function garra(yk, sg, a){
    var p = "M0 -6H-106Q-112 -6 -112 0V" + (sg > 0 ? 34 : 34) + "H-100V6H0Z";
    var g = E.path(p, "hs") + E.circ(0, 0, 5, "hsd");
    return E.g(E.T(yk, Y - sg * 64) + " scale(1 " + sg + ") " + E.R(a), g);
  }
  /* Extractor completo: yk = x del travesaño, punta = x de la punta del husillo, fase: giro de la rosca, a: apertura */
  function extractor(yk, punta, fase, a){
    var s = garra(yk, 1, a) + garra(yk, -1, a);
    s += E.rect(yk - 6, Y - 76, 22, 152, "hs", 5);                                  // travesaño
    s += E.rect(punta, Y - 6, HL, 12, "hsl");                                       // husillo
    for (var x = punta + 8 + ((fase || 0) % 1) * 6; x < punta + HL - 4; x += 6) s += E.linea(x, Y - 6, x + 3, Y + 6, E.C.tinta, 1.2);
    s += E.path("M" + punta + " " + (Y - 6) + "l-6 6 6 6", "hsl");                  // punta cónica
    s += E.rect(punta + HL, Y - 15, 18, 30, "hsd", 2) + E.linea(punta + HL, Y, punta + HL + 18, Y, E.C.tinta, 1.4);   // cabeza hexagonal
    return s;
  }
  /* Llave en la cabeza del husillo: gira alrededor del husillo, así que de lado se ve su mango acortarse (cos) */
  function llave(hx, giro){
    var L = 118 * Math.cos(giro * Math.PI / 180), s = "";
    s += E.rect(hx - 7, Y, 14, L, "hs") + E.rect(hx - 8, Y + L - 46, 16, 46, "hn", 6);
    s += E.rect(hx - 13, Y - 20, 26, 40, "hs", 6);
    s += M1.mano(hx, Y + L - 22, 90, { brazo: -35, largo: 150 });
    return s;
  }

  ESCENA({
    pasos: [2.8, 2.4, 3.4, 2.4],
    mal: [4],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var s = E.rect(30, 62, 470, 260, "hsl", 14) + motor(), dx = 0, extra = "";
      if (p === 1){
        var v = E.tramo(u, 0.05, 0.45), a = 14 * (1 - E.tramo(u, 0.5, 0.75));
        var yk = YK + 16 * (1 - v);
        s += rodamiento(0) + extractor(yk, yk - 10, 0, a);
        if (u > 0.78) extra = E.ok(RX - 30, 108, 1.1);
      } else if (p === 2){
        var w = E.tramo(u, 0.1, 0.75), punta = YK - 10 - (YK - 10 - FIN) * w;
        s += rodamiento(0) + extractor(YK, punta, w * 9, 0);
        s += M1.arcoE(punta + HL + 9, Y, 14, 26, -60, 60, E.C.naranja, 3.4);
        if (u > 0.78) extra = E.linea(60, Y, 500, Y, E.C.verde, 1.6) + E.ok(RX - 30, 108, 1.1);
      } else if (p === 3){
        var k = E.tramo(u, 0.05, 0.92), m = 46 * k;
        var giro = 70 * Math.abs(Math.sin(k * Math.PI * 3));                         // va y viene: carraca
        s += rodamiento(m) + extractor(YK + m, FIN, k * 30, 0);
        s += llave(FIN + HL + 9, giro);
        s += E.flecha(RX + RW + m + 6, Y - 56, RX + RW + m + 40, Y - 56, E.C.naranja, 4);
      } else {
        var r = 8 * E.tramo(u, 0.1, 0.6);                                           // el extractor se tuerce
        s += rodamiento(0);
        s += E.g(E.R(r, FIN, Y - 12), extractor(YK, FIN, 0, r * 1.2));
        if (u > 0.5 && u < 0.7) extra = E.golpe(RX - 6, Y + 66, 0.8, 90);
        extra += E.mal(RX - 30, 108, 1.1);
      }
      return s + extra;
    }
  });
})();
