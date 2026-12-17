/* Destornilladores: elegir la punta, empujar y girar, y qué pasa con una punta pequeña.
   1 la punta tiene que llenar la huella (lupa: pequeña mal, justa bien) · 2 empujar y girar a derechas: el tornillo entra
   3 (mal) punta pequeña o torcida: se sale y redondea la huella */
(function(){
  var X0 = 285, BANCO = 302, S = 1.22;    // la pieza, el tornillo y el destornillador van ampliados S veces desde (X0, BANCO)
  var SUP = -40;                          // cara de arriba de la pieza (medida local: 0 = encimera, 0 = eje del tornillo)
  var LX = 100, LY = 178, LR = 62;        // lupa (vista desde arriba de la cabeza del tornillo)

  /* Destornillador de estrella con la punta en (0, 0) y el mango hacia arriba.
     fino: punta pequeña · fase: giro del mango (para mover sus estrías) */
  var L = 62;
  function destornillador(fino, fase){
    var w = fino ? 5 : 8, s = "";
    s += E.rect(-w / 2, -L, w, L - 13, "hs");
    s += E.path("M" + (-w / 2) + " -14L" + (-w / 2) + " -7L-1.5 0H1.5L" + (w / 2) + " -7L" + (w / 2) + " -14Z", "hs");
    s += E.linea(0, -12, 0, -3, E.C.tinta, 1.2);
    s += E.rect(-7, -L - 8, 14, 10, "hsd", 2);                                         // casquillo
    s += E.rect(-15, -L - 90, 30, 84, "hm", 12);                                      // mango
    s += E.rect(-15, -L - 66, 30, 36, "hn", 6);                                       // zona de agarre de goma
    for (var k = 0; k < 6; k++){                                                      // estrías que se mueven al girar
      var a = (fase || 0) + k * Math.PI / 3;
      if (Math.cos(a) > 0.15) s += E.linea(Math.sin(a) * 12, -L - 84, Math.sin(a) * 12, -L - 72, E.C.naranjaD, 2.2) +
                                   E.linea(Math.sin(a) * 12, -L - 24, Math.sin(a) * 12, -L - 12, E.C.naranjaD, 2.2);
    }
    return s;
  }
  /* Tornillo de cabeza alomada visto de lado: cara de abajo de la cabeza en yb */
  function tornillo(yb){
    var s = "", fuera = SUP - yb;                                                     // rosca que aún se ve
    if (fuera > 1){
      s += E.rect(-7, yb, 14, fuera, "hs");
      for (var y = yb + 3; y < SUP - 2; y += 4.5) s += E.linea(-7, y, 7, y + 2.5, E.C.tinta, 1.1);
    }
    s += E.path("M-18 " + yb + "V" + (yb - 5) + "Q-17 " + (yb - 12) + " 0 " + (yb - 12) + "Q17 " + (yb - 12) + " 18 " + (yb - 5) + "V" + yb + "Z", "hs");
    s += E.path("M-5 " + (yb - 12) + "L0 " + (yb - 6) + "L5 " + (yb - 12), "hl");
    return s;
  }
  /* Cabeza vista desde arriba dentro de la lupa: «tipo»: "peq" (punta pequeña), "ok" (llena la huella), "rota" (huella comida) */
  function cabeza(tipo, ang){
    var s = E.circ(LX, LY, 46, "hs") + E.circ(LX, LY, 40, "hf");
    function cruz(l, w, cls){
      return E.g(E.R(ang, LX, LY), E.rect(LX - l, LY - w / 2, 2 * l, w, cls) + E.rect(LX - w / 2, LY - l, w, 2 * l, cls));
    }
    if (tipo === "rota"){
      s += cruz(26, 13, "hn") + E.circ(LX, LY, 15, "hn");
      for (var k = 0; k < 4; k++){       // bordes comidos y brillantes
        s += E.g(E.R(ang + k * 90, LX, LY), E.path("M" + (LX + 10) + " " + (LY - 13) + "Q" + (LX + 15) + " " + (LY - 15) + " " + (LX + 17) + " " + (LY - 9), "", ' fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"') +
          E.linea(LX + 19, LY - 9, LX + 26, LY - 9, "#fff", 2.2));
      }
      return s;
    }
    s += cruz(25, 12, "hn");
    s += tipo === "ok" ? cruz(23, 9, "hsl") : cruz(13, 5, "hsl");
    return s;
  }

  ESCENA({
    pasos: [3.0, 3.4, 3.0],
    mal: [3],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var loc = E.rect(-130, SUP, 250, -SUP + 2, "hs") + E.linea(-120, SUP + 7, 110, SUP + 7, "#e6e9ee", 2);
      var yb = SUP - 20, fino = false, fase = 0, ytip, inc = 0, dx = 0, lupa, marca = "", flechas = "";
      if (p === 1){
        fino = u < 0.5;
        var baja = fino ? E.tramo(u, 0, 0.2) : E.tramo(u, 0.55, 0.8);
        ytip = yb - 8 - (1 - baja) * 16;
        lupa = cabeza(fino ? "peq" : "ok", 45);
        if (u > 0.22 && u < 0.48) marca = E.mal(LX + 50, LY - 50, 1);
        if (u > 0.82) marca = E.ok(LX + 50, LY - 50, 1);
      } else if (p === 2){
        var k = E.tramo(u, 0.08, 0.9);
        yb = SUP - 20 + 20 * k; fase = k * 9;
        ytip = yb - 8;
        lupa = cabeza("ok", 45 + k * 240) + (u < 0.9 ? E.arco(LX, LY, 54, -60, 40, E.C.naranja, 4) : "");
        flechas = E.flecha(-42, ytip - 150, -42, ytip - 104, E.C.naranja, 3.4) + M1.arcoE(0, ytip - 40, 30, 9, 15, 165, E.C.naranja, 3.4);
        if (u > 0.92) marca = E.ok(LX + 50, LY - 50, 1);
      } else {
        fino = true; yb = SUP - 8;
        var q = (u * 2.2) % 1, n = Math.floor(u * 2.2);
        inc = 13;
        var salta = n < 2 && q > 0.55 ? E.suave((q - 0.55) / 0.2) * (1 - E.tramo(q, 0.8, 1)) : 0;
        ytip = yb - 8 - salta * 14; dx = -salta * 9; fase = q * 2;
        lupa = cabeza("rota", 45);
        if (salta > 0.3) flechas = E.golpe(5, yb - 12, 0.7, -60);
        marca = E.mal(LX + 50, LY - 50, 1);
      }
      loc += tornillo(yb);
      // destornillador + mano (la mano agarra el mango; el brazo sale hacia la derecha)
      loc += E.g(E.T(dx, ytip) + " " + E.R(inc), destornillador(fino, fase) + E.mano(0, -L - 47, 90, { brazo: -92, largo: 230 }));
      loc += flechas;
      var s = E.banco(BANCO) + M1.esc(X0, BANCO, S, loc);
      s += E.lupa(LX, LY, LR, lupa, [X0, BANCO + S * (yb - 7)]) + marca;
      return s;
    }
  });
})();
