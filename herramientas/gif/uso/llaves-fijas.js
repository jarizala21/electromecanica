/* Llaves fijas, de estrella y mixtas (vista desde arriba).
   1 medida justa: la grande baila (mal), la de su medida encaja (bien) · 2 la estrella agarra mejor que la fija (lupa)
   3 tirar hacia ti: la llave gira y aprieta · 4 (mal) alargar con un tubo o golpear la llave */
(function(){
  var NX = 190, NY = 178, RN = 22;        // tuerca (radio a las esquinas)
  var LX = 418, LY = 92, LR = 60;         // lupa

  /* Llave vista desde arriba, en medidas propias: centro de la tuerca en (0, 0) y mango hacia +x.
     tipo: "fija" (boca abierta hacia -x) o "estrella" · F: entrecaras de la boca */
  function llave(tipo, F){
    var R = F * 0.95 + 8, s = "";
    s += E.path("M" + (R * 0.55) + " -11L215 -12Q226 -12 226 0Q226 12 215 12L" + (R * 0.55) + " 11Z", "hs");
    s += E.linea(R + 10, 0, 200, 0, "#e6e9ee", 3);
    if (tipo === "fija"){
      var h = F / 2, a = Math.asin(Math.min(0.95, h / R));
      var x0 = -Math.cos(a) * R;
      s += E.path("M" + E.n(x0) + " " + (-h) + "A" + R + " " + R + " 0 1 1 " + E.n(x0) + " " + h + "L" + (x0 + 6) + " " + h +
                  "L" + E.n(-h * 0.2) + " " + h + "Q" + E.n(h * 0.9) + " " + h + " " + E.n(h * 0.9) + " 0Q" + E.n(h * 0.9) + " " + (-h) + " " + E.n(-h * 0.2) + " " + (-h) + "Z", "hs");
    } else {
      s += E.circ(0, 0, R, "hs");
      var p = [];
      for (var i = 0; i < 12; i++){ var b = (i * 30) * Math.PI / 180, r = i % 2 ? F * 0.52 : F * 0.6; p.push([Math.cos(b) * r, Math.sin(b) * r]); }
      s += E.poly(p, "hsd");
    }
    return s;
  }
  /* Tuerca en medidas propias (centro 0, 0), con las caras planas arriba y abajo cuando giro = 0 */
  function tuerca(giro){ return M1.tuerca(0, 0, RN, giro - 30); }
  /* Llave + tuerca puestas en la pantalla. rot: giro de la llave (grados) · gT: giro de la tuerca */
  function conjunto(tipo, F, rot, gT, mano){
    var dentro = E.g(E.R(gT), tuerca(0));
    var ll = E.g(E.R(rot), llave(tipo, F) + (mano ? E.mano(196, 0, 180, { brazo: -90 - rot, largo: 240 }) : ""));
    return E.g(E.T(NX, NY), (tipo === "fija" ? ll + dentro : ll + dentro));
  }
  function lupa(tipo){
    var k = 1.9, d = E.g(E.T(LX, LY) + " scale(" + k + ")", llave(tipo, RN * 1.732 + 1) + tuerca(0));
    var pts = tipo === "fija" ? [[-120, RN], [60, RN]] : [[-90, RN * 0.92], [-30, RN * 0.92], [30, RN * 0.92], [90, RN * 0.92], [150, RN * 0.92], [210, RN * 0.92]];
    pts.forEach(function(q){
      var a = (q[0] + (tipo === "fija" ? 0 : 0)) * Math.PI / 180;
      var r = tipo === "fija" ? q[1] : q[1];
      d += '<circle cx="' + E.n(LX + Math.cos(a) * r * k) + '" cy="' + E.n(LY + Math.sin(a) * r * k) + '" r="6" fill="' + E.C.naranja + '" stroke="#fff" stroke-width="2"/>';
    });
    return E.lupa(LX, LY, LR, d, [NX, NY]);
  }

  ESCENA({
    pasos: [2.6, 2.8, 2.6, 3.0],
    mal: [4],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var s = E.rect(30, 60, 470, 260, "hsl", 14), F = RN * 1.732 + 1;
      if (p === 1){
        if (u < 0.48){
          var w = 9 * Math.sin(u * 30);
          s += conjunto("fija", F + 14, w, 0, true);
          if (u > 0.12) s += E.mal(NX, 85, 1.2);
        } else {
          var e = E.tramo(u, 0.5, 0.7);
          s += conjunto("fija", F, 0, 0, true);
          if (u > 0.72) s += E.ok(NX, 85, 1.2);
        }
      } else if (p === 2){
        var est = u > 0.5;
        s += conjunto(est ? "estrella" : "fija", F, 0, 0, true) + lupa(est ? "estrella" : "fija");
        if (est && u > 0.6) s += E.ok(LX - 52, LY + 48, 1);
      } else if (p === 3){
        var g = 38 * E.tramo(u, 0.1, 0.8);
        s += conjunto("estrella", F, g, g, true);
        if (u < 0.82) s += E.arco(NX, NY, 255, -2, 36, E.C.naranja, 5);
        if (u > 0.84) s += E.ok(NX, 85, 1.2);
      } else {
        s += conjunto("estrella", F, 0, 0, u < 0.5 ? false : false);
        if (u < 0.5){
          var tb = E.tramo(u, 0.02, 0.18);
          s += M1.tubo(NX + 120 + (1 - tb) * 60, NY, NX + 290 + (1 - tb) * 60, NY, 30);
          s += E.mano(NX + 270 + (1 - tb) * 60, NY, 180, { brazo: -90, largo: 240 });
          if (tb < 1) s += E.flecha(NX + 300, NY - 40, NX + 250, NY - 40, E.C.naranja, 4);
          else s += E.mal(NX, 85, 1.2);
        } else {
          var q = (u - 0.5) / 0.5 * 2, i = Math.floor(q), f = q - i, lev = f < 0.55 ? E.suave(f / 0.55) : (f < 0.75 ? 1 - Math.pow((f - 0.55) / 0.2, 2) : 0);
          s += E.mano(NX + 196, NY, 180, { brazo: -90, largo: 240 });
          s += M1.esc(NX + 150, NY - 12, 0.8, M1.golpeMartillo(0, 0, lev, { largo: 200 }));
          if (f > 0.75 && f < 0.92) s += E.golpe(NX + 150, NY - 12, 1, -90);
          s += E.mal(NX - 70, 85, 1.2);
        }
      }
      return s;
    }
  });
})();
