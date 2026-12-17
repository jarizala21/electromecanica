/* Tronzadora de disco vista de lado: el brazo gira en el eje de atrás (izquierda) y la persona está delante (derecha).
   El tubo se ve de punta, sujeto entre la guía de atrás y la mordaza de delante.
   1 pieza bien sujeta en la mordaza · 2 el disco coge velocidad arriba · 3 baja suave, sin forzar (chispas hacia atrás)
   4 suelta el gatillo, espera a que el disco pare y después sube el brazo */
(function(){
  var BANCO = 302, BASE = 282;
  var P = [152, 222];                 // eje del brazo
  var D = [340, 220], R = 72;         // centro del disco con el brazo abajo y radio
  var TX = 340, LADO = 50;            // tubo
  var ARRIBA = -30;                   // giro del brazo levantado (grados)

  function fondo(jm){
    var s = E.banco(BANCO, 100, 530) + E.rect(118, BASE, 358, BANCO - BASE, "hsd", 3);
    s += E.rect(P[0] - 22, P[1] - 6, 44, BASE - P[1] + 6, "hsd", 4);                                     // soporte del eje
    s += E.rect(TX - LADO / 2 - 18, BASE - 46, 18, 46, "hs");                                             // guía fija
    s += E.rect(TX - LADO / 2, BASE - LADO, LADO, LADO, "hs") + E.rect(TX - LADO / 2 + 6, BASE - LADO + 6, LADO - 12, LADO - 12, "hsl");
    s += E.rect(jm + 18, BASE - 30, 470 - jm - 18, 10, "hs") + E.rect(jm, BASE - 46, 18, 46, "hs");       // husillo y mordaza
    return s;
  }
  /* Manivela del husillo (de frente se ve como un mango que sube y baja). giro: grados */
  function manivela(giro){
    var l = 22 * Math.cos(giro * Math.PI / 180), y = BASE - 25;
    return { svg: E.rect(466, y - 12, 12, 24, "hsd", 3) + E.linea(482, y, 482, y - l, E.C.tinta, 8) + E.linea(482, y, 482, y - l, E.C.acero, 4) + E.circ(482, y - l, 7, "hm"),
      pomo: [482, y - l] };
  }
  /* Brazo (motor, protector, disco y mango) girado «ang» grados alrededor del eje. mano: con la mano en el mango */
  function brazo(ang, fase, borroso, mano, gatillo){
    var s = E.rect(P[0] - 12, P[1] - 12, 160, 24, "ha", 12);
    s += E.rect(206, 160, 96, 56, "ha", 10) + E.path("M220 172v32M228 172v32M236 172v32", "hf") + E.rect(288, 168, 14, 40, "hsd", 3);
    // disco
    s += E.circ(D[0], D[1], R, "hn");
    if (borroso) s += '<circle cx="' + D[0] + '" cy="' + D[1] + '" r="40" fill="none" stroke="#59606e" stroke-width="22"/>';
    else for (var k = 0; k < 3; k++){
      var a = (fase + k * 120) * Math.PI / 180;
      s += E.linea(D[0] + Math.cos(a) * 18, D[1] + Math.sin(a) * 18, D[0] + Math.cos(a) * 62, D[1] + Math.sin(a) * 62, "#8d99a6", 3);
    }
    // protector de arriba
    var r1 = R + 8, a0 = 196 * Math.PI / 180, a1 = 344 * Math.PI / 180;
    s += E.path("M" + E.n(D[0] + Math.cos(a0) * r1) + " " + E.n(D[1] + Math.sin(a0) * r1) + "A" + r1 + " " + r1 + " 0 0 1 " +
      E.n(D[0] + Math.cos(a1) * r1) + " " + E.n(D[1] + Math.sin(a1) * r1) + "L" + E.n(D[0] + Math.cos(a1) * 30) + " " + E.n(D[1] + Math.sin(a1) * 30) +
      "A30 30 0 0 0 " + E.n(D[0] + Math.cos(a0) * 30) + " " + E.n(D[1] + Math.sin(a0) * 30) + "Z", "hsl");
    s += E.circ(D[0], D[1], 14, "hs") + E.circ(D[0], D[1], 5, "hsd");
    // mango delante con su gatillo
    s += E.rect(398 + (gatillo ? -3 : 0), 192, 10, 16, "hn", 3);
    s += E.path("M392 178L404 166H452Q462 166 462 176V184Q462 194 452 194H408L398 200Z", "hn");
    if (mano) s += E.mano(436, 180, 0, { brazo: 72 - ang, largo: 150 });   // el antebrazo baja siempre hacia la persona
    return E.g(E.R(ang, P[0], P[1]), s) + E.circ(P[0], P[1], 9, "hs");
  }
  /* Centro del disco con el brazo girado «ang» grados */
  function centro(ang){
    var a = ang * Math.PI / 180, x = D[0] - P[0], y = D[1] - P[1];
    return [P[0] + x * Math.cos(a) - y * Math.sin(a), P[1] + x * Math.sin(a) + y * Math.cos(a)];
  }
  function giro(c, largo){ return E.arco(c[0], c[1], R + 16, 200, 200 + largo) + E.arco(c[0], c[1], R + 16, 20, 20 + largo); }

  ESCENA({
    pasos: [2.4, 2.2, 2.8, 2.4],
    colores: 48,
    pintar: function(t, p, u){
      var s;
      if (p === 1){
        // la mordaza de delante se cierra contra el tubo
        var cierra = E.tramo(u, 0.1, 0.75), jm = E.lerp(TX + LADO / 2 + 40, TX + LADO / 2, cierra), m = manivela(cierra * 720);
        s = fondo(jm) + brazo(ARRIBA, 0, false, false) + m.svg;
        s += E.mano(m.pomo[0], m.pomo[1], -90, { brazo: 160, largo: 120 });
        if (u > 0.1 && u < 0.76) s += E.flecha(jm + 40, BASE - 62, jm + 6, BASE - 62);
        if (u > 0.78) s += E.ok(430, 120);
      } else if (p === 2){
        // arranca arriba: el disco coge velocidad antes de bajar
        var v = E.clamp(u / 0.6, 0, 1), fase = 2400 * v * v;
        s = fondo(TX + LADO / 2) + manivela(0).svg + brazo(ARRIBA, fase, u > 0.4, true, true);
        if (u > 0.08) s += giro(centro(ARRIBA), E.lerp(16, 70, v));
        if (u > 0.7) s += E.ok(450, 70);
      } else if (p === 3){
        // baja suave: el disco corta el tubo y las chispas salen hacia atrás y abajo
        var ang = E.lerp(ARRIBA, 0, E.tramo(u, 0.06, 0.86)), c = centro(ang);
        s = fondo(TX + LADO / 2) + manivela(0).svg + brazo(ang, 0, true, true, true) + giro(c, 70);
        if (c[1] + R > BASE - LADO + 2 && u < 0.92) s += E.chispas(TX - 16, Math.min(c[1] + R - 6, BASE - 6), 168, 36, t, 20, 110);
        if (u > 0.9) s += E.ok(450, 70);
      } else {
        // suelta el gatillo: el disco frena abajo; cuando para, sube el brazo
        var fr = E.clamp(u / 0.55, 0, 1), fase4 = 2400 * (fr - fr * fr / 2) * 1.2, sube = E.tramo(u, 0.62, 0.88);
        var ang4 = E.lerp(0, ARRIBA, sube);
        s = fondo(TX + LADO / 2) + manivela(0).svg + brazo(ang4, fase4, fr < 0.45, true, false);
        if (fr < 1) s += giro(centro(ang4), Math.max(70 * (1 - fr), 14));
        if (u > 0.6 && u < 0.88) s += E.flecha(470, 150, 470, 100);
        if (u > 0.88) s += E.ok(450, 70);
      }
      return s;
    }
  });
})();
