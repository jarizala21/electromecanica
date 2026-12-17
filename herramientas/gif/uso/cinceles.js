/* Cinceles y botadores: sacar un pasador con el botador (vista de lado).
   1 botador del mismo diámetro que el pasador, y recto (lupa) · 2 golpe seco con el martillo: el pasador sale
   3 (mal) cabeza con rebabas en forma de seta: al golpear salta metralla */
(function(){
  var X = 260, BANCO = 318, PZ = 226, PB = 272;   // eje del pasador, encimera, cara de arriba y de abajo de la pieza
  var DP = 14, LP = 50;                           // diámetro y largo del pasador
  var LB = 112;                                   // largo del botador

  function fondo(){
    return E.banco(BANCO, -10, 530) + E.rect(150, PB, 84, BANCO - PB, "hsd") + E.rect(286, PB, 84, BANCO - PB, "hsd") +
      E.rect(170, PZ, 180, PB - PZ, "hs") + E.rect(X - DP / 2 - 1, PZ, DP + 2, PB - PZ, "hsd");
  }
  function pasador(y){ return E.rect(X - DP / 2, y, DP, LP, "hsl") + E.linea(X - 2, y + 4, X - 2, y + LP - 4, "#fff", 2.5); }
  /* Botador con la punta en (X, y). seta: cabeza aplastada con rebabas */
  function botador(y, seta){
    var s = E.rect(X - 6, y - 46, 12, 46, "hs") + E.path("M" + (X - 6) + " " + (y - 46) + "l-6-12h24l-6 12z", "hs") +
      E.rect(X - 12, y - LB + 8, 24, LB - 66, "hsd", 2);
    for (var k = 0; k < 6; k++) s += E.linea(X - 12, y - LB + 18 + k * 6, X + 12, y - LB + 22 + k * 6, E.C.tinta, 1);
    if (seta) s += E.path("M" + (X - 12) + " " + (y - LB + 10) + "c-12 0-16-4-14-10l-4-2 6-1c4-5 14-6 24-6s20 1 24 6l6 1-4 2c2 6-2 10-14 10z", "hs") +
      E.path("M" + (X - 24) + " " + (y - LB + 2) + "l-5 4M" + (X + 24) + " " + (y - LB + 2) + "l5 4", "hl");
    else s += E.rect(X - 10, y - LB, 20, 10, "hs", 3);
    return s;
  }
  function manoBotador(y){ return M2.mano(X - 2, y - 72, -90, { brazo: 228, largo: 130 }); }
  function martillo(yTop, k){
    return E.g("translate(" + (2 * X) + " 0) scale(-1 1)", M2.brazoMartillo(X, yTop, k, { esc: 0.85 }));
  }

  ESCENA({
    pasos: [2.6, 3.2, 2.6],
    mal: [3],
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      var s = fondo();
      if (p === 1){
        var baja = 1 - E.tramo(u, 0.05, 0.4), yb = PZ - 60 * baja;
        s += pasador(PZ) + botador(yb) + manoBotador(yb);
        if (u > 0.45){
          s += E.discontinua(X, yb - LB - 26, X, PB + 30, E.C.naranjaD, 2);
          var LX = 110, LY = 150;
          s += E.lupa(LX, LY, 62, E.g("translate(" + LX + " " + LY + ") scale(3) translate(" + (-X) + " " + (-PZ) + ")", fondo() + pasador(PZ) + botador(PZ)), [X, PZ]);
          s += E.linea(LX - 21, LY + 40, LX + 21, LY + 40, E.C.naranja, 3) + E.linea(LX - 21, LY - 40, LX + 21, LY - 40, E.C.naranja, 3);
          s += E.ok(LX + 48, LY + 46, 0.9);
        }
        return s;
      }
      if (p === 2){
        /* tres golpes secos: el pasador baja y al final se cae */
        var n = 3, v = E.lin(u, 0, 0.78) * n, i = Math.min(n - 1, Math.floor(v)), g = M2.golpeArriba(v - i, 0.35);
        var hechos = i + (g.hecho ? 1 : 0), yp = PZ + 16 * hechos;
        var cae = E.lin(u, 0.8, 1), yPas = yp;
        if (hechos >= n) yPas = yp + 4 + cae * cae * 60;
        s += pasador(yPas) + botador(yp) + manoBotador(yp) + martillo(yp - LB, (hechos >= n && u > 0.8) ? 0.4 : g.k * 0.42);
        if (g.choque) s += E.golpe(X, yp - LB, 1, -90);
        if (u > 0.9) s += E.ok(120, 130);
        return s;
      }
      /* 3: cabeza en seta: al golpear salta metralla */
      var g3 = M2.golpeArriba(Math.min(1, u * 1.4), 0.3);
      s += pasador(PZ) + botador(PZ, true) + manoBotador(PZ) + martillo(PZ - LB - 2, g3.k * 0.42);
      if (g3.hecho){
        var f = E.lin(u * 1.4, 0.44, 1);
        for (var k = 0; k < 7; k++){
          var a = (-160 + k * 23) * Math.PI / 180, d = 20 + f * (62 + 24 * E.azar(k, 9));
          s += E.g(E.T(X + Math.cos(a) * d, PZ - LB + Math.sin(a) * d) + " " + E.R(f * 400 + k * 50), E.poly([[-5, -3], [5, -4], [3, 4], [-4, 3]], "hsd"));
        }
        if (g3.choque) s += E.golpe(X, PZ - LB, 1.1, -90);
        s += E.mal(120, 130, 1.4);
        s += E.lupa(446, 66, 50, E.g("translate(446 66) scale(2.2) translate(" + (-X) + " " + (-(PZ - LB + 4)) + ")", botador(PZ, true)), [X, PZ - LB + 4]);
      }
      return s;
    }
  });
})();
