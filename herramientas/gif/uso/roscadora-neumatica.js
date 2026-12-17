/* Roscadora neumática: cómo se hace una rosca con macho.
   1 agujero con la broca correcta (lupa: broca = fondo de la rosca del macho) · 2 aceite de corte
   3 baja recto: el brazo articulado mantiene el macho perpendicular · 4 invierte el giro para sacar el macho */
(function(){
  var B = 312, X = 340;                // encimera y eje del agujero
  var TOP = B - 56, PROF = 40;          // cara de arriba de la pieza y fondo del agujero
  var RI = 8, RE = 12, PASO = 6;       // radio de la broca (= fondo de rosca) y radio exterior del macho
  var FONDO = "#f0f2f4";
  /* Rayado de pieza cortada: pocas rayas, rectas a 45° (el rayado fino pesa mucho en el GIF) */
  var RAYAS = (function(){
    var r = "";
    for (var k = -2; k < 14; k++){
      var x0 = 240 + k * 16;
      r += '<line x1="' + x0 + '" y1="' + (B - 1) + '" x2="' + (x0 + 56) + '" y2="' + (B - 57) + '" stroke="#8d99a6" stroke-width="2"/>';
    }
    return '<g clip-path="url(#cortePz)"><clipPath id="cortePz"><rect x="240" y="' + (B - 56) + '" width="200" height="56"/></clipPath>' + r + '</g>';
  })();

  /* Pieza cortada (rayada) con el agujero hasta «hondo» y la rosca hecha hasta «rosca» */
  function pieza(hondo, rosca, aceite){
    var s = E.rect(240, TOP, 200, B - TOP, "hs") + RAYAS;
    if (hondo > 0){
      var h = Math.min(hondo, PROF);
      s += '<path d="M' + (X - RI) + ' ' + (TOP - 1) + 'V' + E.n(TOP + h) + 'L' + X + ' ' + E.n(TOP + h + RI * 0.6) + 'L' + (X + RI) + ' ' + E.n(TOP + h) + 'V' + (TOP - 1) + 'Z" fill="' + FONDO + '" stroke="' + E.C.tinta + '" stroke-width="2" stroke-linejoin="round"/>';
      for (var y = TOP + 2; y + PASO <= TOP + Math.min(rosca, PROF - 2); y += PASO){   // dientes de la rosca (vista cortada)
        s += '<path d="M' + (X - RI) + ' ' + y + 'L' + (X - RE) + ' ' + (y + PASO / 2) + 'L' + (X - RI) + ' ' + (y + PASO) + 'Z" fill="' + FONDO + '" stroke="' + E.C.tinta + '" stroke-width="1.5" stroke-linejoin="round"/>';
        s += '<path d="M' + (X + RI) + ' ' + (y + PASO / 2) + 'L' + (X + RE) + ' ' + (y + PASO) + 'L' + (X + RI) + ' ' + (y + PASO * 1.5) + 'Z" fill="' + FONDO + '" stroke="' + E.C.tinta + '" stroke-width="1.5" stroke-linejoin="round"/>';
      }
      if (aceite) s += E.path("M" + (X - RI + 1) + " " + E.n(TOP + PROF - 3 * aceite) + "H" + (X + RI - 1) + "V" + (TOP + PROF) + "L" + X + " " + E.n(TOP + PROF + RI * 0.6) + "L" + (X - RI + 1) + " " + (TOP + PROF) + "Z", "hy");
    }
    return s + E.rect(240, TOP, 200, B - TOP, "hl");
  }

  /* Macho de roscar con la punta en (0, 0), hacia arriba. f: fase del giro (mueve los filetes) */
  function macho(f){
    var s = E.rect(-6, -86, 12, 40, "hs") + E.rect(-5, -94, 10, 10, "hsd");
    function r(y, k){ var c = y > -12 ? (12 + y) / 12 : 0; return (k % 2 ? RE : RI) - c * 3; }   // la punta es cónica
    var izq = [], der = [];
    for (var j = 1; j <= 16; j++){
      var yi = -j * PASO / 2, yd = yi + PASO / 4;
      izq.push([-r(yi, j), yi]); der.push([r(yd, j + 1), yd]);
    }
    var pts = [[-RI + 3, 0]].concat(izq).concat([[-6, -50], [6, -50]]).concat(der.reverse()).concat([[RI - 3, 0]]);
    s += E.poly(pts, "hsl");
    var fx = Math.sin(f * 0.9) * 5;
    s += E.linea(fx, -6, fx, -46, E.C.aceroD, 3.5);
    return s;
  }
  /* Cabezal de roscar con el macho: punta en (X, ty). Devuelve el SVG y el punto donde se une el brazo */
  function cabezal(ty, f){
    var s = "";
    s += N.manguera(X, ty - 176, -90, null, { sube: true, k1: 10 });
    s += E.g(E.T(X, ty), macho(f));
    s += E.rect(X - 15, ty - 112, 30, 22, "hsd", 3) + E.path("M" + (X - 15) + " " + (ty - 101) + "h30", "hf");   // portamachos
    s += E.rect(X - 26, ty - 176, 52, 66, "ha", 8) + E.path("M" + (X - 12) + " " + (ty - 160) + "v34M" + (X - 4) + " " + (ty - 160) + "v34", "hf");
    s += E.rect(X + 24, ty - 150, 52, 15, "hn", 6);                    // empuñadura
    s += E.rect(X - 46, ty - 152, 22, 18, "hsd", 2);                   // unión con el brazo
    return { svg: s, une: [X - 40, ty - 143], mano: [X + 56, ty - 142] };
  }
  /* Brazo articulado: columna en la encimera y dos tramos (paralelogramo) hasta el cabezal */
  function brazo(H){
    var P = [176, 126], L = 82, s = "";
    var dx = H[0] - P[0], dy = H[1] - P[1], d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, L * L - d * d / 4));
    var M = [(P[0] + H[0]) / 2, (P[1] + H[1]) / 2], C = [M[0] + dy / d * h, M[1] - dx / d * h];
    if (C[1] > M[1]) C = [M[0] - dy / d * h, M[1] + dx / d * h];
    function tramo(A, Bp){
      var a = Math.atan2(Bp[1] - A[1], Bp[0] - A[0]), nx = -Math.sin(a) * 7, ny = Math.cos(a) * 7, r = "";
      [-1, 1].forEach(function(k){
        r += E.linea(A[0] + nx * k, A[1] + ny * k, Bp[0] + nx * k, Bp[1] + ny * k, E.C.tinta, 8) + E.linea(A[0] + nx * k, A[1] + ny * k, Bp[0] + nx * k, Bp[1] + ny * k, E.C.acero, 4);
      });
      return r;
    }
    s += E.rect(128, B - 12, 96, 12, "hsd", 2) + E.rect(168, 120, 16, B - 132, "hs") + E.rect(164, 112, 24, 14, "hsd", 2);
    s += tramo(P, C) + tramo(C, H) + E.circ(P[0], P[1], 8, "hsd") + E.circ(C[0], C[1], 8, "hsd") + E.circ(H[0], H[1], 7, "hsd");
    return s;
  }
  /* Aceitera con el pico hacia abajo a la izquierda (punta del pico en px, py) */
  function aceitera(px, py, inc){
    var a = -37 + inc;
    var r = a * Math.PI / 180, cx = px - (-112 * Math.cos(r) - (-8) * Math.sin(r)), cy = py - (-112 * Math.sin(r) + (-8) * Math.cos(r));
    var s = E.path("M22 -10C48 -14 50 20 24 16", "", ' fill="none" stroke="' + E.C.tinta + '" stroke-width="9"/><path d="M22 -10C48 -14 50 20 24 16" fill="none" stroke="' + E.C.aceroD + '" stroke-width="5"');
    s += E.poly([[-4, -24], [-112, -10], [-112, -6], [-2, -16]], "hs");
    s += '<ellipse cx="0" cy="0" rx="27" ry="21" class="hy"/>' + E.rect(-31, 14, 62, 10, "hy", 3) + E.rect(-7, -28, 14, 9, "hsd", 2) + E.circ(0, -31, 5, "hn");
    s += E.mano(44, 4, -84, { brazo: 150, largo: 110 });
    return E.g(E.T(cx, cy) + " " + E.R(a), s);
  }
  function gota(x, y){ return E.path("M" + E.n(x) + " " + E.n(y - 7) + "Q" + E.n(x + 5) + " " + E.n(y) + " " + E.n(x) + " " + E.n(y + 3) + "Q" + E.n(x - 5) + " " + E.n(y) + " " + E.n(x) + " " + E.n(y - 7) + "Z", "hy"); }

  ESCENA({
    pasos: [2.8, 2.2, 2.8, 2.2],
    colores: 48,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = E.banco(B);
      if (p === 1){
        var baja = E.tramo(u, 0, 0.25), entra = E.tramo(u, 0.28, 0.75), ty = E.lerp(TOP - 20, TOP, baja) + PROF * entra;
        s += pieza(ty - TOP, 0);
        s += N.taladroV(X, ty + RI * 0.6, { gat: u > 0.26 && u < 0.8 ? 1 : 0, fase: u * 160, broca: 2 * RI / 0.8 });
        if (u > 0.3 && u < 0.8) s += E.virutas(X + 10, TOP - 6, t, 6);
        if (u > 0.55){   // lupa: la broca tiene el mismo diámetro que el fondo de la rosca del macho
          var LX = 440, LY = 118, Z = 2, R = RI * Z, d = E.g(E.T(LX, LY - 8) + " scale(" + Z + ")", macho(0));
          d += E.rect(LX - R, LY + 4, 2 * R, 44, "hsl") + E.poly([[LX - R, LY + 48], [LX, LY + 60], [LX + R, LY + 48]], "hsl");
          d += E.linea(LX - R + 4, LY + 6, LX + R - 4, LY + 22, E.C.tinta, 1.6) + E.linea(LX - R + 4, LY + 26, LX + R - 4, LY + 42, E.C.tinta, 1.6);
          d += E.discontinua(LX - R, LY - 90, LX - R, LY + 70, E.C.verde, 2.5) + E.discontinua(LX + R, LY - 90, LX + R, LY + 70, E.C.verde, 2.5);
          s += E.lupa(LX, LY, 68, d);
          if (u > 0.7) s += E.ok(LX + 58, LY + 56);
        }
      } else if (p === 2){
        var n = Math.floor(u * 9), cae = E.tramo(u, 0, 0.12);
        s += pieza(PROF, 0, Math.min(1, u * 1.6));
        s += aceitera(X + 4, 176, -12 * (1 - cae));
        for (var k = 0; k < 3; k++){
          var f = (u * 3.2 + k / 3) % 1;
          if (u > 0.12 && u < 0.85) s += gota(X + 4, 184 + f * (TOP + PROF - 184));
        }
        if (u > 0.85) s += E.ok(X + 80, TOP - 40, 1.2);
      } else if (p === 3){
        // el cabezal baja a saltos de 2 fotogramas (una vuelta, un paso de rosca): el GIF pesa la mitad
        var uq = Math.floor(u * 14) / 14;
        var baja3 = E.tramo(uq, 0, 0.25), rosca = E.lin(uq, 0.3, 0.95), ty3 = E.lerp(TOP - 14, TOP, baja3) + (PROF - 4) * rosca;
        var c = cabezal(ty3, u * 60);
        s += brazo(c.une) + pieza(PROF, ty3 - TOP + 2, 1) + c.svg + E.mano(c.mano[0], c.mano[1], 0, { brazo: 45, largo: 115 });
        if (u > 0.28) s += N.giro(X, Math.min(ty3, TOP) - 30, 26, 8, (u * 900) % 360, (u * 900) % 360 + 240, E.C.naranja, 3.5);
        if (u < 0.3){
          s += E.discontinua(X, B - 4, X, TOP - 60, E.C.verde, 2);
          s += E.path("M" + (X + 2) + " " + (TOP - 14) + "h12v14", "", ' fill="none" stroke="' + E.C.verde + '" stroke-width="2.5"');
        }
        if (u > 0.12 && u < 0.3) s += E.ok(X + 120, TOP - 30, 1.1);
        if (u > 0.9) s += E.ok(X + 120, TOP - 30, 1.1);
      } else {
        var sube = E.tramo(Math.floor(u * 11) / 11, 0.15, 0.85), ty4 = TOP + PROF - 4 - (PROF + 14) * sube;
        var c4 = cabezal(ty4, -u * 60);
        s += brazo(c4.une) + pieza(PROF, PROF, 1) + c4.svg + E.mano(c4.mano[0], c4.mano[1], 0, { brazo: 45, largo: 115 });
        var a = (-u * 900) % 360;
        s += N.giro(X, Math.min(ty4, TOP) - 30, 26, 8, a + 240, a, E.C.naranja, 3.5);
        if (u > 0.1 && u < 0.85) s += E.flecha(X - 48, TOP - 10, X - 48, TOP - 70, E.C.naranja, 4);
        if (u > 0.86) s += E.ok(X + 120, TOP - 30, 1.1);
      }
      return s;
    }
  });
})();
