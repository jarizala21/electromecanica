/* Tijeras de chapa: cortar siguiendo la raya (vista desde arriba).
   1 la tijera sigue la raya marcada · 2 no cierres del todo cada corte y avanza (lupa en las puntas)
   3 en curva, la tijera de ese lado (curva a la izquierda: mango rojo) · 4 lima las rebabas del borde */
(function(){
  var Y = 200, X0 = 40, X1 = 490, YA = 66, YB = 300;   // raya del corte recto y chapa
  var K = 1.6;                                         // tamaño de la tijera
  var AMIN = 8, AMAX = 30, MORD = 62;                   // apertura mínima y máxima (grados) y lo que avanza cada corte (px)

  /* Mano que aprieta los dos mangos: puño en x (dibujo de la tijera), mangos separados ±off */
  function manoTijera(x, off){
    var h = off + 10, s = "";
    s += E.poly([[x - 8, -12], [x - 70, 4], [x - 64, 34], [x - 4, 12]], "hp") + E.poly([[x - 62, -2], [x - 140, 14], [x - 132, 58], [x - 56, 38]], "hx");
    s += E.rect(x - 17, -h, 34, 2 * h, "hp", 12);
    s += E.linea(x - 8, -h + 2, x - 8, -h + 14, E.C.tinta, 1.4) + E.linea(x, -h + 2, x, -h + 15, E.C.tinta, 1.4) + E.linea(x + 8, -h + 2, x + 8, -h + 14, E.C.tinta, 1.4);
    s += '<ellipse cx="' + E.n(x + 2) + '" cy="' + E.n(h - 4) + '" rx="13" ry="6" class="hp"/>';
    return s;
  }
  /* Tijera de aviación vista de plano: eje en (0, 0), bocas hacia +x. a: apertura (grados) · col: color del mango */
  function tijera(a, col){
    var h = a / 2, m = a * 0.22, s = "";
    function mango(sg, giro){
      return E.g(E.R(giro), E.poly([[-6, sg * 2], [-6, sg * 9], [-50, sg * 18], [-50, sg * 8]], "hs") +
        E.g(E.T(-48, sg * 13) + " " + E.R(sg * 4), E.rect(-86, -7.5, 86, 15, col, 7.5)));
    }
    s += mango(1, m) + mango(-1, -m);
    s += E.g(E.R(h), E.poly([[-12, 10], [14, 11], [50, 4], [58, 0], [-12, 0]], "hsd"));
    s += E.g(E.R(-h), E.poly([[-12, -10], [14, -11], [50, -4], [58, 0], [-12, 0]], "hs"));
    s += E.rect(-36, -9, 20, 18, "hsd", 3) + E.circ(-31, 0, 2.6, "hs") + E.circ(-21, 0, 2.6, "hs") + E.circ(0, 0, 5, "hsd");
    var off = 13 + 100 * Math.tan(m * Math.PI / 180);
    return s + manoTijera(-100, off);
  }
  /* Ciclo de corte (v: 0 → n ciclos): abre y empuja, luego cierra cortando */
  function ciclo(v, n){
    if (v >= n) return { a: AMIN, piv: n, cierre: 1 };
    var i = Math.floor(v), q = v - i;
    if (q < 0.35){ var o = E.suave(q / 0.35); return { a: AMIN + (AMAX - AMIN) * o, piv: i + o, cierre: 1 - o }; }
    var c = E.suave((q - 0.35) / 0.65);
    return { a: AMAX - (AMAX - AMIN) * c, piv: i + 1, cierre: c };
  }
  /* Chapa con el corte recto hasta x = f */
  function chapaRecta(f){
    return E.rect(X0, YA, X1 - X0, YB - YA, "hsl") + E.linea(f, Y, X1 - 6, Y, E.C.tinta, 2.5) +
      E.linea(X0, Y, f, Y, E.C.tinta, 5) + E.linea(X0 + 2, Y, f, Y, "#ffffff", 1.8);
  }
  function tijeraEn(x, y, ang, c, col, k){ return E.g(E.T(x, y) + " " + E.R(ang) + " scale(" + (k || K) + ")", tijera(c.a, col)); }
  function frente(piv0, c){ return piv0 + MORD * c.piv + 10 * K + MORD * c.cierre; }

  /* Camino de la curva a la izquierda: recto y luego un arco de radio R que sube */
  var CR = { x0: X0, y0: 205, xr: 200, R: 170 }, SFIN = 160 + 170 * 1.29;
  function curva(s){
    var l = CR.xr - CR.x0;
    if (s <= l) return { x: CR.x0 + s, y: CR.y0, ang: 0 };
    var th = (s - l) / CR.R;
    return { x: CR.xr + CR.R * Math.sin(th), y: CR.y0 - CR.R + CR.R * Math.cos(th), ang: -th * 180 / Math.PI };
  }
  function trazoCurva(s0, s1, color, w){
    var d = "";
    for (var s = s0; s <= s1 + 0.1; s += 6){ var p = curva(Math.min(s, s1)); d += (d ? "L" : "M") + E.n(p.x) + " " + E.n(p.y); }
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  ESCENA({
    pasos: [2.5, 2.2, 2.5, 2.1],
    colores: 40,
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      var s = "", c, f, P0 = 190;
      if (p === 1 || p === 2){
        var v = p === 1 ? 2 * E.lin(u, 0.04, 0.9) : 2 + E.lin(u, 0.05, 0.7);
        c = ciclo(v, 3); f = frente(P0, c);
        var piv = P0 + MORD * c.piv;
        s += chapaRecta(f) + tijeraEn(piv, Y, 0, c, "hy");
        if (p === 1 && u > 0.9) s += E.ok(f + 40, Y - 80);
        if (p === 2){
          /* lupa en las puntas: no se cierran del todo */
          var px = piv + 50 * K, LX = 436, LY = 100, Z = 2;
          var dentro = E.g("translate(" + LX + " " + LY + ") scale(" + Z + ") translate(" + E.n(-px) + " " + (-Y) + ")", chapaRecta(f) + tijeraEn(piv, Y, 0, c, "hy"));
          if (u > 0.7){
            s += E.lupa(LX, LY, 64, dentro, [px, Y]);
            var tx = LX + (piv + 57 * K * Math.cos(AMIN * Math.PI / 360) - px) * Z - 4, gy = 57 * K * Math.sin(AMIN * Math.PI / 360) * Z;
            s += E.flecha(tx, LY, tx, LY - gy + 2, E.C.naranja, 3) + E.flecha(tx, LY, tx, LY + gy - 2, E.C.naranja, 3);
            s += E.ok(LX + 48, LY + 46, 0.9);
          } else s += E.flecha(piv + 40, Y + 52, piv + 100, Y + 52);
        }
        return s;
      }
      if (p === 3){
        /* corte en curva a la izquierda con la tijera roja */
        var v3 = 3 * E.lin(u, 0.04, 0.88);
        c = ciclo(v3, 3);
        var K3 = 1.25, M3 = 39 * K3;      // en la curva, la tijera un poco más pequeña
        var sp = 140 + M3 * c.piv, fr = sp + 10 * K3 + M3 * c.cierre, q = curva(sp), qf = curva(fr);
        var ang = Math.atan2(qf.y - q.y, qf.x - q.x) * 180 / Math.PI;
        s += E.rect(X0, YA, X1 - X0, YB - YA, "hsl");
        s += trazoCurva(fr, SFIN, E.C.tinta, 2.5);
        s += trazoCurva(0, fr, E.C.tinta, 5) + trazoCurva(0, fr, "#ffffff", 1.8);
        s += tijeraEn(q.x, q.y, ang, c, "hr", K3);
        if (u > 0.9) s += E.ok(100, 110);
        return s;
      }
      /* 4: limar las rebabas del borde cortado */
      var f4 = E.lin(u, 0.05, 0.85), ida = Math.sin(f4 * Math.PI * 4);
      s += E.poly([[X0, YA], [X1, YA], [X1, Y], [X0, Y]], "hsl");
      var b = 1 - Math.ceil(f4 * 4) / 4, dientes = "";
      for (var x = X0 + 4; x < X1 - 4; x += 9) dientes += "L" + E.n(x + 2) + " " + E.n(Y + 3 * b) + "L" + E.n(x + 5) + " " + Y;
      if (b > 0.02) s += '<path d="M' + X0 + ' ' + Y + dientes + 'L' + X1 + ' ' + Y + '" fill="none" stroke="#242d5f" stroke-width="1.2"/>';
      var lx = 280 + ida * 45, ang = 188;
      s += E.g(E.T(lx, Y + 2) + " " + E.R(ang), M2.lima(190, { w: 16 }));
      var hx = lx + Math.cos(ang * Math.PI / 180) * -45, hy = Y + 2 + Math.sin(ang * Math.PI / 180) * -45;
      s += M2.mano(hx, hy, ang, { brazo: -128, largo: 130 });
      /* lupa: el borde con rebabas que desaparecen */
      var LX = 130, LY = 262, zz = "";
      zz += E.rect(LX - 70, LY - 70, 140, 62, "hsl");
      var dd = "M" + (LX - 70) + " " + (LY - 8);
      for (var k = -70; k < 70; k += 14) dd += "L" + (LX + k + 4) + " " + E.n(LY - 8 + 14 * b) + "L" + (LX + k + 8) + " " + E.n(LY - 8 + 3 * b) + "L" + (LX + k + 14) + " " + (LY - 8);
      zz += '<path d="' + dd + 'L' + (LX + 70) + ' ' + (LY - 8) + 'V' + (LY - 70) + 'H' + (LX - 70) + 'Z" class="hsl"/>';
      s += E.lupa(LX, LY, 58, zz, [190, Y]);
      if (u > 0.86) s += E.ok(LX + 46, LY + 40, 0.9);
      return s;
    }
  });
})();
