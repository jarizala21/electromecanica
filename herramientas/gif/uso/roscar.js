/* Machos y terrajas: hacer una rosca interior con machos y una exterior con terraja (pieza cortada, vista de lado).
   1 taladra con la broca correcta · 2 macho recto, con aceite de corte
   3 media vuelta adelante, un cuarto de vuelta atrás · 4 la terraja rosca ejes por fuera */
(function(){
  var X = 260, BANCO = 304, PZ = 220;     // eje del agujero, encimera y cara de arriba de la pieza
  var RB = 14, RR = 18, PASO = 6;          // radio de la broca (fondo de la rosca), radio de la rosca y paso
  var PROF = 56;                           // profundidad del agujero

  /* Dientes de sierra a lo largo de un lado vertical: de y0 a y1, entre x = xa (fondo) y x = xb (cresta) */
  function zig(xa, xb, y0, y1){
    var p = [];
    for (var y = y0; y < y1; y += PASO) p.push([xa, y], [xb, Math.min(y1, y + PASO / 2)]);
    p.push([xa, y1]);
    return p;
  }
  /* Pieza cortada por la mitad (rayada). prof: hondo del agujero (0 = sin agujero) · rosca: hasta qué y está roscado */
  function pieza(prof, rosca){
    var s = E.banco(BANCO) + E.rect(140, PZ, 240, BANCO - PZ, "hsl") +
      '<rect x="140" y="' + PZ + '" width="240" height="' + (BANCO - PZ) + '" fill="url(#ray)" stroke="#242d5f" stroke-width="2"/>';
    if (prof > 0){
      var yb = PZ + prof, izq = [[X - RB, PZ - 1]], der = [];
      if (rosca > PZ){ izq = izq.concat(zig(X - RB, X - RR, PZ, Math.min(rosca, yb))); }
      izq.push([X - RB, yb], [X, yb + 8], [X + RB, yb]);
      if (rosca > PZ) der = zig(X + RB, X + RR, PZ, Math.min(rosca, yb)).reverse();
      der.push([X + RB, PZ - 1]);
      s += E.poly(izq.concat(der), "hb");
    }
    return s;
  }
  /* Macho con la punta en y (la cabeza cuadrada queda 150 px más arriba) */
  function macho(y){
    var izq = [[X - RB + 4, y]].concat(zig(X - RB, X - RR, y - 62, y - 8).reverse()), der = zig(X + RB, X + RR, y - 62, y - 8);
    var s = E.poly([[X - RB + 4, y]].concat(zig(X - RB, X - RR + 1, y - 64, y - 6).reverse().map(function(p){ return p; }), [[X - 11, y - 64], [X - 11, y - 136], [X + 11, y - 136], [X + 11, y - 64]], zig(X + RB, X + RR - 1, y - 64, y - 6), [[X + RB - 4, y]]), "hs");
    s += E.linea(X - 4, y - 8, X - 4, y - 60, E.C.aceroD, 3) + E.rect(X - 10, y - 152, 20, 18, "hsd", 2);
    return s;
  }
  /* Giramachos (o portaterrajas) visto de lado, girado «a» grados alrededor del eje, centro en (X, y).
     detras: true = dibuja solo lo que queda detrás del eje; false = lo de delante */
  var L = 108;
  function brazos(y, a, detras, centro){
    var s = "";
    [a, a + 180].forEach(function(b){
      var r = b * Math.PI / 180, ex = X + Math.cos(r) * L, ey = y + Math.sin(r) * L * 0.22;
      if ((Math.sin(r) < 0) !== detras) return;
      s += E.linea(X, y, ex, ey, E.C.tinta, 11) + E.linea(X, y, ex, ey, E.C.aceroD, 7);
      var gx = X + Math.cos(r) * (L - 26), gy = y + Math.sin(r) * (L - 26) * 0.22;
      s += E.linea(gx, gy, ex, ey, E.C.tinta, 17) + E.linea(gx, gy, ex, ey, E.C.negro, 13);
      var dcha = Math.cos(r) >= 0;
      s += E.mano(X + Math.cos(r) * (L - 13), y + Math.sin(r) * (L - 13) * 0.22, 0, { brazo: dcha ? 62 : 118, largo: 120 });
    });
    return s;
  }
  function giramachos(y, a){ return brazos(y, a, true) + E.rect(X - 18, y - 12, 36, 24, "hsd", 4) + brazos(y, a, false); }
  /* Flecha de giro: hacia delante (adelante = true, naranja) o hacia atrás (azul) */
  function giro(y, a0, a1){ return M2.arcoE(X, y, 150, 34, a0, a1, a1 > a0 ? E.C.naranja : E.C.azul, 4); }

  ESCENA({
    pasos: [2.4, 2.4, 3.0, 2.6],
    colores: 48,
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      if (p === 1){
        /* la broca entra girando y sale: queda el agujero */
        var v = E.tramo(u, 0.08, 0.6), sale = E.tramo(u, 0.66, 0.84), punta = PZ - 30 + (PROF + 30) * v - (PROF + 70) * sale;
        var s = pieza(PROF * v, 0);
        var gb = (t * 9) % 1;
        var broca = E.rect(X - RB, punta - 150, 2 * RB, 150, "hs") + E.poly([[X - RB, punta - 1], [X, punta + 8], [X + RB, punta - 1]], "hs");
        for (var k = 0; k < 9; k++){ var yy = punta - 10 - (k + gb) * 15; if (yy > punta - 140) broca += E.linea(X - RB, yy + 8, X + RB, yy - 6, E.C.tinta, 1.6); }
        s += broca;
        s += E.rect(X - 26, punta - 196, 52, 50, "hsd", 4) + E.rect(X - 46, -10, 92, Math.max(1, punta - 186), "ha");
        if (v > 0.05 && v < 1 && sale === 0) s += E.virutas(X + 34, PZ - 6, t, 6) + giro(punta - 120, -60, 110);
        if (u > 0.8) s += E.ok(440, 150);
        return s;
      }
      if (p === 2){
        /* el macho baja recto; gotas de aceite; escuadra al lado */
        var s2 = pieza(PROF, 0), yt = PZ + 8 - 60 * (1 - E.tramo(u, 0.05, 0.35));
        s2 += macho(yt);
        var ac = E.tramo(u, 0.4, 0.55);
        if (ac > 0){
          s2 += E.g(E.T(372, 84) + " " + E.R(-30 * ac), E.path("M-30 -24h46l6 46h-58z", "hr") + E.path("M-24 -24l6-10h26l6 10", "hr") + E.path("M-30 -6l-56 30 4 6 54-20", "hs"));
          if (u > 0.55 && u < 0.85) for (var d = 0; d < 3; d++){ var f = (t * 1.8 + d / 3) % 1; s2 += E.path("M0 0c-4 6-4 10 0 10s4-4 0-10z", "hy", ' transform="' + E.T(X + 10, 120 + f * 90) + '"'); }
        }
        if (u > 0.62) s2 += E.path("M" + (X + 44) + " " + PZ + "V" + (PZ - 96) + "h12V" + (PZ - 12) + "h60V" + PZ + "z", "hsl") +
          E.discontinua(X, PZ - 172, X, PZ + 70, E.C.naranjaD, 2);
        if (u > 0.78) s2 += E.ok(440, 120);
        return s2;
      }
      if (p === 3){
        /* media vuelta adelante (el macho baja), un cuarto atrás (rompe la viruta) */
        var fw = E.tramo(u, 0.05, 0.45), bk = E.tramo(u, 0.55, 0.75);
        var a = -60 + 180 * fw - 90 * bk, yp = PZ + 14 + 10 * fw - 2 * bk;
        var s3 = pieza(PROF, yp - 4) + macho(yp) + giramachos(yp - 152, a);
        if (u < 0.5) s3 += giro(yp - 152, -50, 125);
        else if (u < 0.8) s3 += giro(yp - 152, 125, 35);
        if (u > 0.82) s3 += E.ok(440, 230);
        return s3;
      }
      /* 4: terraja: barra sujeta en el tornillo de banco, la terraja baja girando y deja la rosca */
      var VX = X, top = 96, ab = 30;
      var bajo = E.tramo(u, 0.05, 0.8), yd = top + 26 + 46 * bajo, a4 = -20 + 360 * bajo;
      var s4 = E.banco(BANCO) + E.tornilloBanco(VX, BANCO, ab, 90);
      var barra = [[VX - 15, BANCO - 96]].concat(zig(VX - 15, VX - 12, top + 8, yd).reverse().map(function(q){ return q; }));
      s4 += E.poly([[VX - 15, BANCO - 96], [VX - 15, yd]].concat(zig(VX - 15, VX - 12, top + 8, yd).reverse(), [[VX - 12, top + 2], [VX - 9, top], [VX + 9, top], [VX + 12, top + 2]], zig(VX + 15, VX + 12, top + 8, yd), [[VX + 15, yd], [VX + 15, BANCO - 96]]), "hsl");
      s4 += brazos(yd, a4, true) + E.rect(VX - 40, yd - 10, 80, 20, "hsd", 4) + E.rect(VX - 26, yd - 7, 52, 14, "hs", 2) + brazos(yd, a4, false);
      if (bajo > 0 && bajo < 1) s4 += M2.arcoE(X, yd, 150, 34, -10, 160, E.C.naranja, 4);
      if (u > 0.84) s4 += E.ok(440, 120);
      return s4;
    }
  });
})();
