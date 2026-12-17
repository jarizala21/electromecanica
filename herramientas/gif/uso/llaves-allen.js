/* Llaves Allen: meterla hasta el fondo, brazo corto o largo dentro, y qué pasa a medio meter.
   1 meter la llave hasta el fondo (lupa) · 2 brazo corto dentro: palanca larga, aprieta fuerte
   3 brazo largo dentro: gira rápido · 4 (mal) a medio meter: resbala y redondea la huella (lupa) */
(function(){
  var X0 = 228, BANCO = 302, S = 1.3;    // pieza, tornillo y llave ampliados S veces desde (X0, BANCO)
  var SUP = -50, CAB = -72, FONDO = -60; // cara de la pieza, cara de arriba de la cabeza y fondo de la huella (medidas locales)
  var LX = 96, LY = 126, LR = 64;        // lupa (corte de la cabeza)
  var CORTO = 36, LARGO = 128;

  /* Llave en L: brazo vertical de largo «v» con la punta en yp; brazo horizontal de largo «h» que gira «th» grados
     (se ve en perspectiva: su punta hace una elipse) */
  function llave(yp, v, h, th){
    var r = th * Math.PI / 180, top = yp - v, ex = Math.cos(r) * h, ey = top - Math.sin(r) * h * 0.3;
    var hor = E.linea(0, top, ex, ey, E.C.tinta, 10) + E.linea(0, top, ex, ey, E.C.aceroD, 6);
    var ver = E.rect(-4, top, 8, v, "hsd");
    var s = Math.sin(r) > 0 ? hor + ver : ver + hor;        // el brazo que va por detrás se dibuja antes
    return { svg: s + E.circ(0, top, 5, "hsd"), punta: [ex, ey], top: top };
  }
  function pieza(){
    return E.rect(-120, SUP, 240, -SUP + 2, "hs") + E.linea(-110, SUP + 7, 110, SUP + 7, "#e6e9ee", 2) +
      E.rect(-16, CAB, 32, SUP - CAB, "hn", 3) + E.path("M-16 " + (CAB + 6) + "H16", "", ' stroke="#59606e" stroke-width="2"');
  }
  /* Corte de la cabeza dentro de la lupa. prof: cuánto entra la llave (0 → 1) · comida: huella redondeada */
  function corte(prof, comida){
    var cx = LX, top = LY - 8, cav = 14, dep = 30;
    var s = E.rect(cx - 80, top, 160, 120, "hs") + '<rect x="' + (cx - 80) + '" y="' + top + '" width="160" height="120" fill="url(#ray)"/>' +
      E.linea(cx - 80, top, cx + 80, top, E.C.tinta, 2.4);
    s += E.rect(cx - cav, top - 2, 2 * cav, dep + 2, "hb");
    if (comida) s += E.path("M" + (cx - cav - 9) + " " + (top - 1) + "Q" + (cx - cav) + " " + (top + 3) + " " + (cx - cav) + " " + (top + 12) + "V" + top + "Z", "hb") +
      E.path("M" + (cx + cav + 9) + " " + (top - 1) + "Q" + (cx + cav) + " " + (top + 3) + " " + (cx + cav) + " " + (top + 12) + "V" + top + "Z", "hb") +
      E.linea(cx - cav - 6, top + 1, cx - cav - 1, top + 9, "#ffffff", 2.4) + E.linea(cx + cav + 6, top + 1, cx + cav + 1, top + 9, "#ffffff", 2.4);
    var yk = top + dep * prof;
    s += E.rect(cx - cav + 1.5, yk - 90, 2 * cav - 3, 90, "hsd");
    return s;
  }

  ESCENA({
    pasos: [2.8, 2.8, 2.6, 2.8],
    mal: [4],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var loc = pieza(), fuera = "", ll, prof = 1, comida = false, marca = "";
      if (p === 1){
        prof = E.tramo(u, 0.1, 0.65);
        var yp = E.lerp(CAB - 26, FONDO, prof);
        ll = llave(yp, CORTO, LARGO, -20);
        loc += ll.svg + E.mano(ll.punta[0], ll.punta[1], 180, { brazo: -112, largo: 200 });
        if (u < 0.6) loc += E.flecha(-30, CAB - 70, -30, CAB - 40, E.C.naranja, 3.4);
        if (u > 0.7) marca = E.ok(LX + 54, LY - 52, 1);
        prof = Math.max(0, (yp - (CAB - 26)) / 26 - 0) ; prof = E.clamp((yp - CAB) / (FONDO - CAB), -1, 1);
      } else if (p === 2){
        var th = E.lerp(-35, 45, E.tramo(u, 0.1, 0.85));
        ll = llave(FONDO, CORTO, LARGO, th);
        loc += M1.arcoE(0, ll.top, LARGO + 16, (LARGO + 16) * 0.3, 20, -50, E.C.naranja, 4);
        loc += ll.svg + E.mano(ll.punta[0], ll.punta[1], 180, { brazo: -112, largo: 200 });
        if (u > 0.88) marca = E.ok(LX + 54, LY - 52, 1);
      } else if (p === 3){
        var th3 = -30 + u * 900;
        ll = llave(FONDO, LARGO, CORTO, th3);
        loc += M1.arcoE(0, ll.top, CORTO + 22, (CORTO + 22) * 0.35, 30, -200, E.C.naranja, 4);
        loc += ll.svg + E.mano(ll.punta[0], ll.punta[1], 180, { brazo: 160, largo: 200 });
        if (u > 0.85) marca = E.ok(LX + 54, LY - 52, 1);
      } else {
        comida = true;
        var q = (u * 2.2) % 1, n = Math.floor(u * 2.2), salta = n < 2 && q > 0.5 ? E.suave((q - 0.5) / 0.2) * (1 - E.tramo(q, 0.75, 1)) : 0;
        var th4 = E.lerp(-30, 10, Math.min(1, q / 0.5));
        prof = 0.3 - salta * 0.5;
        ll = llave(CAB + 4 - salta * 12, CORTO, LARGO, th4);
        loc += ll.svg + E.mano(ll.punta[0], ll.punta[1], 180, { brazo: -112, largo: 200 });
        if (salta > 0.3) loc += E.golpe(8, CAB - 4, 0.7, -60);
        marca = E.mal(LX + 54, LY - 52, 1);
      }
      var s = E.banco(BANCO) + M1.esc(X0, BANCO, S, loc);
      s += E.lupa(LX, LY, LR, corte(E.clamp(prof, -0.6, 1), comida), [X0, BANCO + S * (CAB + 2)]) + marca;
      return s;
    }
  });
})();
