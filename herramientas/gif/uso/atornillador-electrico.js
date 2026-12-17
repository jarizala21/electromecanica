/* Atornillador: cómo se pone un tornillo sin pasarse de apriete (escuadra de chapa sobre un tablón).
   1 punta adecuada a la huella (lupa: la plana no encaja, la de estrella sí) · 2 embrague bajo (lupa del anillo)
   3 empujar en línea con el tornillo · 4 al llegar al apriete, el embrague salta (clic) y el tornillo no se pasa */
(function(){
  var X = 300;                      // eje del tornillo
  var BANCO = 300, TABLA = 254, CHAPA = 246;
  var LARGO = 50, PUNTA = 34;       // largo del tornillo y de la punta de atornillar

  function fondo(){
    return E.banco(BANCO, 160, 530);
  }
  /* Tablón con la escuadra de chapa encima (se pinta después del tornillo, que queda tapado al entrar) */
  function escuadra(){
    return E.rect(180, TABLA, 300, BANCO - TABLA, "hw") + E.path("M196 270q40-4 80 0t90 0M230 286q50-4 100 0t110 0", "hf") +
      E.rect(222, CHAPA, 180, TABLA - CHAPA, "hs") + E.rect(394, 180, 8, CHAPA - 180 + 1, "hs");
  }
  /* Tornillo de cabeza redonda con la cabeza (arriba) en y */
  function tornillo(y){
    var s = E.poly([[X - 4, y + LARGO - 8], [X, y + LARGO], [X + 4, y + LARGO - 8]], "hsd") + E.rect(X - 4, y + 7, 8, LARGO - 15, "hsd");
    for (var k = y + 12; k < y + LARGO - 6; k += 6) s += E.linea(X - 4, k, X + 4, k + 3, E.C.tinta, 1.2);
    s += E.path("M" + (X - 12) + " " + (y + 9) + "V" + (y + 5) + "Q" + (X - 12) + " " + y + " " + X + " " + y + "Q" + (X + 12) + " " + y + " " + (X + 12) + " " + (y + 5) + "V" + (y + 9) + "Z", "hsd");
    return s;
  }
  /* Atornillador apuntando hacia abajo, con la punta en la cabeza del tornillo (yt = punta de la punta) */
  function atornillador(yt, fase, anillo, dx){
    var yc = yt - PUNTA - 4;
    return { svg: E.g(E.T(X + (dx || 0), yc) + " rotate(90) scale(1,-1)",
      ELE.pistola({ punta: PUNTA, fase: fase, anillo: anillo || 0 }) + E.mano(ELE.MANO[0], ELE.MANO[1], -85, { brazo: 195, largo: 170 })),
      yc: yc };
  }
  /* Lupa del anillo de embrague: marcas de menos a más apriete y la flecha fija del cuerpo */
  function lupaAnillo(cx, cy, off, desde){
    var L = E.rect(cx - 70, cy - 70, 140, 140, "hsl") + E.rect(cx - 70, cy - 70, 140, 52, "ha") + E.rect(cx - 70, cy - 18, 140, 56, "hsd");
    for (var k = 0; k < 12; k++){
      var x = cx - 6 + k * 14 - off, h = 6 + k * 2.6;
      L += E.rect(x - 2.5, cy + 30 - h, 5, h, "hb");
    }
    L += E.poly([[cx - 9, cy - 34], [cx + 9, cy - 34], [cx, cy - 20]], "hm") + E.rect(cx - 70, cy + 38, 140, 40, "hn");
    return E.lupa(cx, cy, 60, L, desde);
  }

  ESCENA({
    pasos: [2.6, 2.4, 2.8, 2.4],
    usa: ["_ele-maquinas"],
    pintar: function(t, p, u){
      var s = fondo(), yh = CHAPA - LARGO + 10, a;
      if (p === 1){
        // la punta baja hasta la cabeza; en la lupa, la plana no encaja y la de estrella sí
        a = atornillador(E.lerp(yh - 24, yh + 3, E.tramo(u, 0.55, 0.8)), 0, 0);
        s += tornillo(yh) + escuadra() + a.svg;
        var L = E.rect(50, 100, 140, 140, "hw") + E.circ(120, 170, 40, "hsd") +
          E.rect(116, 140, 8, 60, "hn") + E.rect(90, 166, 60, 8, "hn");
        if (u < 0.45) L += E.rect(78, 165, 84, 10, "hs", 2);
        else L += E.rect(116.5, 141, 7, 58, "hs", 1) + E.rect(91, 166.5, 58, 7, "hs", 1);
        s += E.lupa(120, 170, 60, L);
        s += u < 0.45 ? E.mal(170, 124) : E.ok(170, 124);
      } else if (p === 2){
        // el anillo de embrague gira hasta una marca baja
        var g = E.tramo(u, 0.15, 0.75);
        a = atornillador(yh + 3, 0, g * -120);
        s += tornillo(yh) + escuadra() + a.svg;
        if (u > 0.12 && u < 0.78) s += ELE.giroEje(X, a.yc - 37, 26, 8, 20, 160);
        s += lupaAnillo(120, 170, E.lerp(112, 0, g), [X - 16, a.yc - 37]);
        if (u > 0.8) s += E.ok(170, 116);
      } else if (p === 3){
        // empuja en línea con el tornillo: el tornillo entra girando
        var baja = E.tramo(u, 0.12, 0.95), y3 = E.lerp(yh, CHAPA - 14, baja);
        a = atornillador(y3 + 3, u > 0.1 ? t * 900 : 0, -120);
        s += tornillo(y3) + escuadra() + a.svg;
        if (u > 0.1) s += ELE.giroEje(X, a.yc + 20, 22, 7, 20, 160);
        s += E.flecha(X - 70, a.yc - 120, X - 70, a.yc - 70);
        if (u > 0.85) s += E.ok(X - 120, 120);
      } else {
        // llega al apriete: el embrague salta (clic), la punta deja de girar y el tornillo queda justo
        var y4 = E.lerp(CHAPA - 14, CHAPA - 9, E.tramo(u, 0, 0.25)), clic = u > 0.25 && u < 0.6;
        var dx = clic ? E.vibra(t, 2) : 0;
        a = atornillador(y4 + 3, u < 0.25 ? t * 900 : 0, -120, dx);
        s += tornillo(y4) + escuadra() + a.svg;
        if (u < 0.25) s += ELE.giroEje(X, a.yc + 20, 22, 7, 20, 160);
        if (clic) s += E.golpe(X - 24, a.yc - 37, 0.7, 180) + E.golpe(X + 24, a.yc - 37, 0.7, 0);
        var L4 = E.rect(50, 100, 140, 140, "hsl") + E.rect(50, 186, 140, 54, "hw") + E.rect(50, 176, 140, 10, "hs") +
          E.path("M86 176V166Q86 150 120 150Q154 150 154 166V176Z", "hsd") + E.rect(110, 186, 20, 60, "hsd");
        if (u > 0.3) s += E.lupa(120, 170, 60, L4, [X, CHAPA - 4]) + E.ok(170, 124);
      }
      return s;
    }
  });
})();
