/* Taladro eléctrico: cómo se hace un agujero en una pieza de metal.
   1 granetear el centro (lupa: la marca en el cruce de las líneas) · 2 sujetar la pieza en la mordaza
   3 taladrar despacio y recto · 4 (mal) sujetar la pieza con la mano: la broca la agarra y gira */
(function(){
  var X = 330;                   // eje del agujero
  var BANCO = 300;               // encimera
  var PIEZA = 224, GR = 18;      // cara de arriba de la pieza en la mordaza y grueso de la pieza
  var MEDIA = 45;                // media anchura de la pieza

  /* Granete vertical con la punta en (x, y) */
  function granete(x, y){
    return E.poly([[x - 6, y - 14], [x, y], [x + 6, y - 14]], "hs") + E.rect(x - 6, y - 98, 12, 85, "hs") +
      E.rect(x - 7, y - 70, 14, 30, "hsd") + E.linea(x - 7, y - 62, x + 7, y - 62, E.C.tinta, 1.2) + E.linea(x - 7, y - 54, x + 7, y - 54, E.C.tinta, 1.2) +
      E.linea(x - 7, y - 46, x + 7, y - 46, E.C.tinta, 1.2) + E.rect(x - 8, y - 104, 16, 8, "hs", 2);
  }
  /* Martillo con la cara de abajo de la cabeza en (0, 0) y el mango hacia la derecha */
  function martillo(){
    return E.path("M8-30H150Q156-24 150-18H8Z", "hw") + E.rect(-12, -50, 24, 44, "hs") + E.rect(-14, -8, 28, 8, "hs", 2);
  }
  /* Mordaza de taladro vista de lado. jm: cara de la mordaza móvil · giro: palanca */
  function mordaza(jm, giro){
    var s = E.rect(X - 100, BANCO - 20, 232, 20, "hsd", 2);                                   // base
    s += E.rect(X - 80, PIEZA + 8, 35, BANCO - 20 - PIEZA - 8, "hsd") + E.rect(X - 51, PIEZA + 8, 6, 26, "hs");  // fija
    s += E.rect(X + 118, PIEZA + 16, 12, BANCO - 36 - PIEZA, "hsd");                            // soporte del husillo
    s += E.rect(jm + 35, PIEZA + 27, X + 142 - jm - 35, 10, "hs");                               // husillo
    s += E.rect(jm, PIEZA + 8, 35, BANCO - 20 - PIEZA - 8, "hsd") + E.rect(jm, PIEZA + 8, 6, 26, "hs");          // móvil
    s += E.rect(X - 44, PIEZA + GR, 20, BANCO - 20 - PIEZA - GR, "hsl") + E.rect(X + 24, PIEZA + GR, 20, BANCO - 20 - PIEZA - GR, "hsl"); // calzos
    var hx = X + 142, hy = PIEZA + 32, l = 30 * Math.cos(giro * Math.PI / 180);
    s += E.linea(hx, hy - l, hx, hy + l, E.C.tinta, 9) + E.linea(hx, hy - l, hx, hy + l, E.C.acero, 5);
    s += E.circ(hx, hy - l, 6, "hsd") + E.circ(hx, hy + l, 6, "hsd") + E.circ(hx, hy, 7, "hs");
    return { svg: s, palanca: [hx, hy - l] };
  }
  function pieza(x, y, media){ return E.rect(x - media, y, media * 2, GR, "hs"); }
  /* Taladro apuntando hacia abajo, con la punta del portabrocas en (X, yc) y la empuñadura a la derecha */
  var BROCA = 40;
  function taladro(yc, fase, gatillo){
    return E.g(E.T(X, yc) + " rotate(90) scale(1,-1)",
      ELE.pistola({ broca: BROCA, fase: fase, gatillo: gatillo }) + E.mano(ELE.MANO[0], ELE.MANO[1], -85, { brazo: 195, largo: 170 }));
  }

  ESCENA({
    pasos: [2.6, 2.4, 2.8, 2.4],
    mal: [4],
    usa: ["_ele-maquinas"],
    pintar: function(t, p, u){
      var s = E.banco(BANCO, 200, 530), top = BANCO - GR;
      if (p === 1){
        // pieza sobre el banco, granete en el cruce y dos golpes de martillo
        s += pieza(X, top, MEDIA) + granete(X, top);
        s += E.mano(X, top - 46, -90, { brazo: 250, largo: 200 });
        var v = (u * 2) % 1, golpes = u < 0.5 ? 0 : 1, k;
        if (v < 0.4) k = E.suave(v / 0.4); else if (v < 0.55){ var q = (v - 0.4) / 0.15; k = 1 - q * q; } else k = 0;
        if (u >= 0.5 || v >= 0.55) golpes += v >= 0.55 ? 1 : 0;
        var hx = X + 128, hy = top - 104;
        s += E.g(E.R(34 * k, hx, hy - 24), E.g(E.T(X, hy), martillo()) + E.mano(hx, hy - 24, 0, { brazo: 62, largo: 170 }));
        if (v >= 0.55 && v < 0.7) s += E.golpe(X, top - 104, 0.9, 0) + E.golpe(X, top - 104, 0.9, 180);
        // lupa: la pieza vista desde arriba, con las dos líneas y el punto del granete
        var L = E.rect(40, 80, 160, 160, "hs") + E.linea(70, 160, 170, 160, E.C.tinta, 2) + E.linea(120, 110, 120, 210, E.C.tinta, 2);
        if (golpes > 0) L += '<circle cx="120" cy="160" r="' + (golpes > 1 ? 7 : 5) + '" fill="#2d3340"/><circle cx="118" cy="158" r="2" fill="#8d99a6"/>';
        s += E.lupa(120, 160, 58, L);
        if (golpes > 1) s += E.ok(168, 112);
      } else if (p === 2){
        // la pieza baja entre las mordazas y la palanca cierra la mordaza móvil
        var baja = E.tramo(u, 0, 0.28), cierra = E.tramo(u, 0.32, 0.82);
        var jm = E.lerp(X + 78, X + MEDIA, cierra), m = mordaza(jm, cierra * 540);
        s += m.svg + pieza(X, PIEZA - (1 - baja) * 120, MEDIA);
        s += E.mano(m.palanca[0], m.palanca[1], -90, { brazo: 160, largo: 120 });
        if (u > 0.3 && u < 0.85) s += E.flecha(jm + 10, PIEZA - 14, jm - 22, PIEZA - 14);
        if (u > 0.86) s += E.ok(X + 130, PIEZA - 60);
      } else if (p === 3){
        // el taladro baja recto, toca y taladra despacio
        var m3 = mordaza(X + MEDIA, 0), toca = PIEZA - BROCA - 4;
        var yc = E.lerp(toca - 30, toca, E.tramo(u, 0, 0.22)) + E.lerp(0, GR + 4, E.tramo(u, 0.28, 0.92));
        var gira = u > 0.22;
        s += m3.svg + taladro(yc, gira ? t * 700 : 0, gira ? 0.4 : 0) + pieza(X, PIEZA, MEDIA);
        if (u < 0.24) s += E.discontinua(X, yc + BROCA + 8, X, PIEZA - 2, E.C.verde, 2);
        if (gira){
          s += ELE.giroEje(X, yc + 22, 24, 8, 20, 160);
          if (u > 0.3) s += E.virutas(X, PIEZA - 4, t, 4);
        }
        if (u > 0.82) s += E.ok(X - 110, 120);
      } else {
        // la pieza sobre el banco, sujeta con la mano: la broca la agarra y la hace girar
        var yc4 = E.lerp(top - BROCA - 34, top - BROCA - 2, E.tramo(u, 0, 0.3));
        var gira4 = E.lin(u, 0.4, 1), th = gira4 * gira4 * 1000 * Math.PI / 180;
        var media = Math.max(80 * Math.abs(Math.cos(th)), 18 * Math.abs(Math.sin(th)));
        s += taladro(yc4, u > 0.3 ? t * 700 : 0, u > 0.3 ? 0.4 : 0) + pieza(X, top, media);
        var suelta = E.tramo(u, 0.44, 0.6);
        s += E.mano(X - 62 - suelta * 70, top - 10 - suelta * 50, 0, { brazo: 165, largo: 200 });
        if (u > 0.42 && u < 0.6) s += E.golpe(X - 80, top - 10, 1.1, 180);
        if (gira4 > 0) s += ELE.giroEje(X, top + 8, 92, 18, 20, 300);
        if (u > 0.5) s += E.mal(X - 140, 110, 1.4);
      }
      return s;
    }
  });
})();
