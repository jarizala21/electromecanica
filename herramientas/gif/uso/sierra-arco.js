/* Sierra de arco: cortar una barra sujeta en el tornillo de banco (vista un poco desde arriba).
   1 hoja con los dientes hacia delante y bien tensa (lupa) · 2 corta cerca de la mordaza (lejos, la barra vibra)
   3 corta al empujar, con toda la hoja · 4 al volver, sin apretar */
(function(){
  var V = null, K = 1.3, S = 0.92;          // plano (se crea al pintar), escala del plano y de la sierra
  var CERCA = -14, LEJOS = -92, FIN = -112; // dónde corta (delante de las mordazas) y punta de la barra
  var TOP = 82, BAJO = 58, AN = 12;         // barra: cara de arriba, de abajo y medio ancho

  function tornillo(){
    var s = V.poly([[-400, -230], [900, -230], [900, 260], [-400, 260]], "hw", 0) +
      V.linea(-400, 150, 900, 150, E.C.maderaD, 1.4, 0) + V.linea(-400, 215, 900, 215, E.C.maderaD, 1.4, 0);
    s += V.caja(-58, 4, 58, 40, 0, 10, "hsd") + V.caja(-45, 6, 45, 38, 10, 44, "ha");
    s += V.caja(-62, 0, -AN, 36, 44, 80, "ha") + V.caja(-AN - 5, 0, -AN, 36, 60, 80, "hsd");
    s += V.caja(AN, 0, 62, 36, 44, 80, "ha") + V.caja(AN, 0, AN + 5, 36, 60, 80, "hsd");
    s += V.caja(62, 15, 90, 21, 48, 54, "hs");
    var a = V.P(94, 18, 26), b = V.P(94, 18, 76);
    s += E.linea(a[0], a[1], b[0], b[1], E.C.tinta, 9) + E.linea(a[0], a[1], b[0], b[1], E.C.acero, 5) + E.circ(a[0], a[1], 6, "hsd") + E.circ(b[0], b[1], 6, "hsd");
    return s;
  }
  function barra(){ return V.caja(-AN, FIN, AN, 36, BAJO, TOP, "hsl", "hs"); }
  /* Trozo de delante de la barra (tapa la hoja dentro del corte) y la raya del corte, de profundidad d */
  function delante(y0, d){
    var s = V.caja(-AN, FIN, AN, y0, BAJO, TOP, "hsl", "hs");
    if (d > 0){
      s += V.linea(-AN, y0, AN, y0, E.C.tinta, 2.4, TOP);
      var a = V.P(AN, y0, TOP), b = V.P(AN, y0, TOP - d);
      s += E.linea(a[0], a[1], b[0], b[1], E.C.tinta, 2.4);
    }
    return s;
  }
  /* Sierra: origen en el extremo delantero de la hoja, en la línea de los dientes. Hacia +x va el mango */
  var SIERRA = (function(){
    var s = E.rect(-8, -92, 12, 90, "hm", 3) + E.rect(-8, -92, 306, 12, "hm", 3) + E.rect(288, -92, 12, 90, "hm", 3);
    s += E.path("M290-74h30l30 84-24 8-30-56z", "hn");
    var d = "M0 0";
    for (var x = 0; x < 300; x += 6) d += "L" + x + " 4.5L" + (x + 6) + " 0";
    s += '<path d="' + d + 'V-12H0Z" class="hsl"/>';
    s += E.circ(-1, -6, 3, "hsd") + E.circ(294, -6, 3, "hsd");
    s += E.path("M-12-6l-8-9 4-3 9 8zM-12-6l-8 9 4 3 9-8z", "hs") + E.circ(-12, -6, 4, "hs");
    return s;
  })();
  /* Sierra con las dos manos: la línea de dientes empieza en (x, y) de pantalla */
  function sierra(x, y){
    function L(px, py){ return [x + px * S, y + py * S]; }
    var m1 = L(330, -24), m2 = L(-2, -84);
    return E.g(E.T(x, y) + " scale(" + S + ")", SIERRA) +
      M2.mano(m1[0], m1[1], 70, { brazo: -48, largo: 110 }, 1.15) +
      M2.mano(m2[0], m2[1], -90, { brazo: 248, largo: 110 }, 1.15);
  }
  function dientes(y0, d){ return V.P(0, y0, TOP - d)[1]; }
  function xBarra(y0){ return V.P(0, y0, TOP)[0]; }

  ESCENA({
    pasos: [2.4, 2.6, 2.4, 2.2],
    colores: 48,
    usa: ["_man2-dib"],
    pintar: function(t, p, u){
      if (!V) V = M2.plano(250, 300, 0.42, 0.5, K);
      var s = tornillo() + barra(), cx, yd, bx;
      if (p === 1){
        /* sierra quieta encima de la barra; lupa en los dientes y palomilla que tensa la hoja */
        cx = xBarra(CERCA); yd = dientes(CERCA, 0) - 14;
        bx = cx - 150;
        s += delante(CERCA, 0) + sierra(bx, yd);
        var px = bx + 40 * S, LX = 86, LY = 254;
        var dentro = E.g("translate(" + LX + " " + LY + ") scale(3) translate(" + E.n(-px) + " " + E.n(-yd) + ")", E.g(E.T(bx, yd) + " scale(" + S + ")", SIERRA));
        s += E.lupa(LX, LY, 62, dentro, [px, yd]);
        if (u > 0.15) s += E.flecha(LX + 30, LY + 36, LX - 30, LY + 36, E.C.naranja, 4);
        var wx = bx - 12 * S, wy = yd - 6 * S;
        if (u > 0.4 && u < 0.85) s += E.arco(wx, wy, 20, -150, 120);
        if (u > 0.85) s += E.ok(LX + 46, LY - 50, 0.9);
        return s;
      }
      if (p === 2){
        /* primero lejos de la mordaza (la barra vibra), luego cerca */
        var lejos = u < 0.4, ir = E.tramo(u, 0.4, 0.56), y0 = E.lerp(LEJOS, CERCA, ir);
        cx = xBarra(y0); yd = dientes(y0, 3) - Math.sin(ir * Math.PI) * 18;
        bx = cx + E.lerp(-100, -150, ir) + (lejos ? Math.sin(E.lin(u, 0.04, 0.38) * Math.PI * 2) * 32 : 0);
        if (lejos){
          var vb = E.vibra(t, 3);
          s += E.g(E.T(vb, vb * 0.6), delante(y0, 3));
          var f = V.P(-AN, FIN, BAJO), g = V.P(AN, FIN, TOP);
          s += E.linea(f[0] - 10, f[1] + 2, f[0] - 24, f[1] + 2, E.C.naranja, 3.4) + E.linea(f[0] - 8, f[1] + 12, f[0] - 20, f[1] + 20, E.C.naranja, 3.4) +
            E.linea(g[0] + 12, g[1] + 8, g[0] + 26, g[1] + 8, E.C.naranja, 3.4) + E.linea(g[0] + 10, g[1] + 20, g[0] + 22, g[1] + 28, E.C.naranja, 3.4);
        } else s += delante(y0, 3);
        s += sierra(bx, yd);
        if (lejos && u > 0.15) s += E.mal(70, 240, 1.2);
        if (u > 0.62) s += E.ok(70, 240, 1.2);
        return s;
      }
      cx = xBarra(CERCA);
      var ida = p === 3, v = E.tramo(u, 0.06, 0.62);
      var dd = ida ? 3 + 6 * v : 9;
      yd = dientes(CERCA, dd) - (ida ? 0 : 4);
      bx = ida ? E.lerp(cx - 100, cx - 200, v) : E.lerp(cx - 200, cx - 100, v);
      s += delante(CERCA, dd) + sierra(bx, yd);
      var fy = yd - 116;
      if (ida){
        if (v > 0 && v < 1) s += E.virutas(cx - 4, yd + 12, t, 7) + E.flecha(cx + 80, fy, cx - 10, fy) + E.flecha(bx + 2, yd - 146, bx + 2, yd - 110, E.C.naranja, 5);
      } else if (v > 0 && v < 1) s += E.flecha(cx - 10, fy, cx + 80, fy) + E.flecha(bx + 2, yd - 104, bx + 2, yd - 128, E.C.naranja, 3);
      if (u > 0.7) s += E.ok(460, 80);
      return s;
    }
  });
})();
