/* Herramientas para marcar: el centro de un agujero en una chapa (vista un poco desde arriba).
   1 pinta la zona con tinta · 2 traza dos rayas con la punta de trazar apoyada en la escuadra
   3 granetea el cruce con un golpe seco · 4 traza el círculo con el compás de puntas */
(function(){
  var CX = 125, CY = 75, RAD = 40;         // centro y radio del agujero, en el plano de la chapa
  var TINTA = "#3a6fc2", RAYA = "#ffffff";
  var TS = 1.15;                            // tamaño de las herramientas
  var V = null;                             // plano de la chapa (se crea al pintar: M2 se carga después)

  function fondo(){
    return V.poly([[-400, -90], [900, -90], [900, 295], [-400, 295]], "hw", -8) +
      V.linea(-400, 170, 900, 170, E.C.maderaD, 1.4, -8) + V.linea(-400, 240, 900, 240, E.C.maderaD, 1.4, -8) +
      V.caja(0, 0, 250, 150, -8, 0, "hsl", "hs");
  }
  function relleno(lista){ return V.poly(lista, "", 0).replace('class=""', 'fill="' + TINTA + '"'); }
  /* Zona pintada: entera hasta x1 y, en la tira siguiente, de y0 a y1 */
  function tinta(x1, tira){
    var s = x1 > 28 ? relleno([[28, 18], [x1, 18], [x1, 132], [28, 132]]) : "";
    if (tira) s += relleno([[tira[0], tira[1]], [tira[0] + 22, tira[1]], [tira[0] + 22, tira[2]], [tira[0], tira[2]]]);
    return s;
  }
  /* Herramienta que se coge como un lápiz: punta en (x, y), hacia «a» grados, mano a «m» px de la punta */
  function lapiz(x, y, a, dib, m){
    var r = a * Math.PI / 180;
    return E.g(E.T(x, y) + " " + E.R(a) + " scale(" + TS + ")", dib) +
      M2.mano(x + Math.cos(r) * m * TS, y + Math.sin(r) * m * TS, a, { brazo: 100, largo: 120 });
  }
  var ROTU = E.path("M0 0L11-6V6Z", "", ' fill="' + TINTA + '" stroke="#242d5f" stroke-width="2" stroke-linejoin="round"') +
    E.rect(10, -8, 92, 16, "hb", 4) + E.rect(70, -9, 46, 18, "ha", 5) + E.rect(36, -8, 22, 16, "hsl");
  var PUNTA = E.path("M0 0L20-3.5V3.5Z", "hs") + E.rect(19, -3.5, 112, 7, "hs", 2) + E.rect(50, -5, 48, 10, "hsd", 2) +
    [56, 63, 70, 77, 84, 91].map(function(x){ return E.linea(x, -5, x + 4, 5, E.C.tinta, 1); }).join("");
  /* Granete de pie, con la punta en (0, 0) */
  var GRANETE = (function(){
    var s = E.path("M0 0l-6-15h12z", "hs") + E.rect(-7, -98, 14, 84, "hs", 2) + E.rect(-8, -75, 16, 40, "hsd", 2);
    for (var k = 0; k < 6; k++) s += E.linea(-8, -71 + k * 6.5, 8, -67 + k * 6.5, E.C.tinta, 1);
    return s + E.rect(-6, -104, 12, 7, "hs", 2);
  })();
  var LG = 104 * TS;                        // largo del granete en pantalla

  /* Escuadra de tacón: esquina en (ex, ey) del plano, girada «g» grados, levantada «z» */
  function escuadra(ex, ey, g, z){
    var r = g * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    function W(u, v){ return [ex + u * c - v * s, ey + u * s + v * c]; }
    return V.prisma([W(-75, -13), W(0, -13), W(0, 0), W(-75, 0)], z - 10, z + 5, "hsd") +
      V.prisma([W(-20, 0), W(0, 0), W(0, 150), W(-20, 150)], z, z + 2, "hs", "hsd");
  }
  /* Compás de puntas: punta fija en A, la otra en B (pantalla). Devuelve el dibujo y la bisagra H */
  function compas(A, B){
    var H = [A[0], A[1] - 128];             // gira sobre la punta fija: la bisagra no se mueve
    function pata(P){
      var a = Math.atan2(P[1] - H[1], P[0] - H[0]), nx = -Math.sin(a), ny = Math.cos(a);
      return E.poly([[H[0] + nx * 5.5, H[1] + ny * 5.5], [P[0] + nx * 1, P[1] + ny * 1], [P[0] - nx * 1, P[1] - ny * 1], [H[0] - nx * 5.5, H[1] - ny * 5.5]], "hs");
    }
    var q = 0.55, s1 = [H[0] + (A[0] - H[0]) * q, H[1] + (A[1] - H[1]) * q], s2 = [H[0] + (B[0] - H[0]) * q, H[1] + (B[1] - H[1]) * q];
    var s = pata(A) + pata(B) + E.linea(s1[0], s1[1], s2[0], s2[1], E.C.tinta, 5) + E.linea(s1[0], s1[1], s2[0], s2[1], E.C.acero, 2.6) +
      E.circ((s1[0] + s2[0]) / 2, (s1[1] + s2[1]) / 2, 5.5, "hsd") +
      '<circle cx="' + E.n(H[0]) + '" cy="' + E.n(H[1] - 7) + '" r="10" fill="none" stroke="#242d5f" stroke-width="6"/>' +
      '<circle cx="' + E.n(H[0]) + '" cy="' + E.n(H[1] - 7) + '" r="10" fill="none" stroke="#c9cfd8" stroke-width="3"/>' +
      E.rect(H[0] - 6, H[1] - 44, 12, 28, "hn", 3);
    return { svg: s, H: H };
  }
  function punto(P){ return '<ellipse cx="' + E.n(P[0]) + '" cy="' + E.n(P[1]) + '" rx="5" ry="3.2" fill="#242d5f"/>'; }

  ESCENA({
    pasos: [2.2, 3.4, 2.6, 2.4],
    colores: 48,
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      if (!V) V = M2.plano(40, 312, 0.42, 0.5, 1.3);
      var s = fondo(), PC = V.P(CX, CY, 0);
      /* 1: tinta */
      if (p === 1){
        var f = E.lin(u, 0.08, 0.88), N = 9, i = Math.min(N - 1, Math.floor(f * N)), q = f * N - i;
        if (f >= 1){ i = N; q = 0; }
        var xa = 28 + 22 * i, ya = i % 2 ? 132 - 114 * q : 18 + 114 * q;
        s += tinta(28 + 22 * i, i < N ? [xa, i % 2 ? ya : 18, i % 2 ? 132 : ya] : null);
        if (i < N){ var T = V.P(xa + 11, ya, 0); s += lapiz(T[0], T[1], -58, ROTU, 76); }
        else s += E.ok(450, 80);
        return s;
      }
      s += tinta(226);
      /* 2: dos rayas con la escuadra */
      if (p === 2){
        var l1 = E.lin(u, 0.1, 0.42), cambio = E.tramo(u, 0.47, 0.6), l2 = E.lin(u, 0.64, 0.94);
        s += escuadra(E.lerp(CX - 1.5, 0, cambio), E.lerp(0, CY + 1.5, cambio), -90 * cambio, Math.sin(cambio * Math.PI) * 18);
        s += V.linea(CX, 12, CX, 12 + 128 * l1, RAYA, 2.6);
        if (l2 > 0) s += V.linea(10, CY, 10 + 135 * l2, CY, RAYA, 2.6);
        if (u < 0.45){ var T1 = V.P(CX, 12 + 128 * l1, 0); s += lapiz(T1[0], T1[1], -56, PUNTA, 95); }
        else if (u > 0.6){ var T2 = V.P(10 + 135 * l2, CY, 0); s += lapiz(T2[0], T2[1], -66, PUNTA, 95); }
        if (u > 0.95) s += E.ok(450, 80);
        return s;
      }
      s += V.linea(CX, 140, CX, 12, RAYA, 2.6) + V.linea(10, CY, 145, CY, RAYA, 2.6);
      /* 3: granete y martillo */
      if (p === 3){
        var baja = 1 - E.tramo(u, 0, 0.16), g = M2.golpeArriba(u, 0.4);
        if (g.hecho) s += punto(PC);
        if (u < 0.74){
          var gy = PC[1] - 30 * baja, top = gy - LG;
          s += E.g(E.T(PC[0], gy) + " scale(" + TS + ")", GRANETE) + M2.mano(PC[0] - 2, gy - 58, -90, { brazo: 228, largo: 130 });
          /* el martillo viene por la derecha (brazoMartillo en espejo) */
          s += E.g("translate(" + E.n(2 * PC[0]) + " 0) scale(-1 1)", M2.brazoMartillo(PC[0], PC[1] - LG, g.k * 0.6, { esc: 0.85 }));
          if (g.choque) s += E.golpe(PC[0], top, 1, -90);
        } else {
          /* lupa: el granetazo en el cruce de las rayas */
          var Z = [PC[0] + 120, 150];
          s += E.lupa(Z[0], Z[1], 70,
            E.rect(Z[0] - 80, Z[1] - 80, 160, 160, "", 0).replace('class=""', 'fill="' + TINTA + '"') +
            E.linea(Z[0] - 80, Z[1], Z[0] + 80, Z[1], RAYA, 5) + E.linea(Z[0] - 64, Z[1] + 77, Z[0] + 64, Z[1] - 77, RAYA, 5) +
            E.circ(Z[0], Z[1], 13, "hsd") + E.circ(Z[0] + 2, Z[1] + 2, 6, "hn"), PC);
          s += E.ok(Z[0] + 62, Z[1] + 56);
        }
        return s;
      }
      s += punto(PC);
      /* 4: círculo con el compás */
      var a0 = 160, f4 = E.lin(u, 0.12, 0.86), a = a0 + 360 * f4;
      if (f4 > 0) s += V.camino(V.circulo(CX, CY, RAD, a0, a), RAYA, 2.6);
      var B = V.P(CX + Math.cos(a * Math.PI / 180) * RAD, CY + Math.sin(a * Math.PI / 180) * RAD, 0), c = compas(PC, B);
      s += c.svg + M2.mano(c.H[0], c.H[1] - 34, -90, { brazo: 70, largo: 120 });
      if (f4 > 0 && f4 < 1) s += M2.arcoE(c.H[0], c.H[1] - 30, 40, 13, -20, 200);
      if (u > 0.9) s += E.ok(450, 80);
      return s;
    }
  });
})();
