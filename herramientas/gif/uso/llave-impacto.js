/* Llave de impacto: cómo se aprieta una tuerca de rueda.
   1 vaso de impacto (negro), no el cromado · 2 elige el sentido de giro (lupa en el selector)
   3 aprieta: la llave da golpes de giro y la tuerca avanza · 4 apriete final con la llave dinamométrica (vista de frente) */
(function(){
  var YE = 178;                        // altura del eje de la rueda (vista de lado)
  var CARA = 392;                      // cara de la llanta donde apoya la tuerca
  var SUELO = 314;

  /* Suelo del taller y rueda vista de lado: neumático, cara de la llanta y espárrago */
  function rueda(){
    var s = E.rect(-10, SUELO, 540, 30, "hsl") + E.rect(404, 40, 74, SUELO - 38, "hn", 30);
    for (var y = 58; y < SUELO - 10; y += 18) s += E.linea(414, y, 468, y, "#59606e", 3);
    s += E.rect(388, YE - 72, 18, 144, "hs", 3) + E.rect(366, YE - 4, 24, 8, "hs") + E.path("M370 " + (YE - 4) + "v8M375 " + (YE - 4) + "v8M380 " + (YE - 4) + "v8M385 " + (YE - 4) + "v8", "hf");
    return s;
  }
  function tuerca(x){ return E.rect(x, YE - 13, 17, 26, "hsd", 2) + E.path("M" + x + " " + (YE - 4) + "h17M" + x + " " + (YE + 4) + "h17", "hf"); }
  /* Vasos (en horizontal, boca a la derecha, de x = 0 a 36) */
  function vasoNegro(){ return E.rect(0, -15, 36, 30, "hn", 3) + E.path("M14 -15v30", "", ' stroke="#59606e" stroke-width="2"'); }
  function vasoCromo(){ return E.rect(0, -13, 36, 26, "hsl", 3) + E.path("M14 -13v26", "hf") + E.linea(4, -7, 32, -7, "#ffffff", 3); }
  /* Llave de impacto con la salida en (0,0) mirando a la derecha. sel: posición del selector (0 aflojar → 1 apretar) */
  function llave(op){
    var s = N.pistola({ gatillo: op.gat || 0 });
    s += E.circ(-128, -8, 6, "hsd") + E.linea(-128, -8, -128 + Math.cos((op.sel ? 30 : 150) * Math.PI / 180) * 5, -8 - Math.sin((op.sel ? 30 : 150) * Math.PI / 180) * 5, "#fff", 2);
    s += E.rect(-1, -6, 9, 12, "hsd", 1);                       // cuadradillo
    if (op.vaso) s += E.g(E.T(6, 0), vasoNegro());
    return s;
  }
  /* Llave en (x, YE) con mano(s) y manguera hacia abajo */
  function maquina(x, y, op){
    var s = "", e = N.punto(x, y, 0, N.ENTRADA);
    s += N.manguera(e[0], e[1], N.ANG_ENTRADA, null, { baja: true, k1: 14 });
    s += E.g(E.T(x, y), llave(op));
    var m = N.punto(x, y, 0, N.PUNO);
    s += E.mano(m[0], m[1], N.ANG_PUNO, { brazo: 220, largo: 120 });
    if (op.dos) s += E.mano(x - 58, y + 18, 0, { brazo: 105, largo: 120 });
    return s;
  }
  /* Selector visto de cerca (para la lupa): mando con flechas de aflojar (izquierda) y apretar (derecha) */
  function selector(cx, cy, k){
    var a = (150 - 120 * k) * Math.PI / 180;
    var s = '<rect x="' + (cx - 90) + '" y="' + (cy - 90) + '" width="180" height="180" fill="#2f7fd0"/>';
    s += E.arco(cx - 38, cy - 22, 15, 330, 60, E.C.naranja, 4) .replace(/#f39200/g, k < 0.5 ? E.C.naranja : "#9aa6b4");
    s += E.arco(cx + 38, cy - 22, 15, 210, 120, E.C.naranja, 4).replace(/#f39200/g, k >= 0.5 ? E.C.naranja : "#9aa6b4");
    s += E.circ(cx, cy + 6, 24, "hn") + E.linea(cx, cy + 6, cx + Math.cos(a) * 20, cy + 6 - Math.sin(a) * 20, "#fff", 5);
    return s;
  }
  /* Rueda de frente con 5 tuercas y llave dinamométrica en la de arriba */
  function ruedaFrente(cx, cy){
    var s = E.circ(cx, cy, 122, "hn") + E.circ(cx, cy, 84, "hs") + E.circ(cx, cy, 70, "hsl") + E.circ(cx, cy, 28, "hsd");
    for (var k = 0; k < 5; k++){
      var a = (-90 + k * 72) * Math.PI / 180, x = cx + Math.cos(a) * 48, y = cy + Math.sin(a) * 48, h = [];
      for (var j = 0; j < 6; j++) h.push([x + Math.cos(j * Math.PI / 3) * 10, y + Math.sin(j * Math.PI / 3) * 10]);
      s += E.poly(h, "hsd") + E.circ(x, y, 4, "hs");
    }
    return s;
  }
  function dinamometrica(cx, cy, ang, clic){
    var s = E.circ(0, 0, 17, "hs") + E.circ(0, 0, 9, "hsd");
    s += E.g(E.R(clic ? 4 : 0, 22, 0), E.rect(14, -7, 150, 14, "hs", 4) + E.rect(70, -5, 24, 10, "hb", 2) + E.path("M74 -5v4M79 -5v6M84 -5v4M89 -5v6", "hf") + E.rect(150, -10, 56, 20, "hn", 8));
    return E.g(E.T(cx, cy) + " " + E.R(ang), s);
  }

  ESCENA({
    pasos: [2.6, 2.4, 2.8, 2.6],
    colores: 64,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = "";
      if (p === 1){
        var X1 = 300, sube = E.tramo(u, 0.45, 0.85);
        s += rueda() + tuerca(356) + maquina(X1, YE, {});
        // vaso cromado (mal) y vaso negro (bien), de pie en el suelo
        s += E.g(E.T(262, SUELO) + " rotate(-90)", vasoCromo());
        var vx = E.lerp(334, X1 + 6, sube), vy = E.lerp(SUELO, YE, sube), va = -90 * (1 - sube);
        s += E.g(E.T(vx, vy) + " " + E.R(va), vasoNegro());
        if (u > 0.12 && u < 0.5) s += E.mal(262, SUELO - 62, 0.9) + E.ok(334, SUELO - 62, 0.9);
        if (u > 0.85) s += E.ok(X1 + 24, YE - 60, 1.1);
      } else if (p === 2){
        var k = E.tramo(u, 0.3, 0.55), X2 = 330;
        s += rueda() + tuerca(356) + maquina(X2, YE, { vaso: true, sel: k > 0.5 });
        s += E.lupa(236, 78, 56, selector(236, 78, k), [X2 - 128, YE - 8]);
        if (u > 0.6){
          var a0 = ((u - 0.6) * 1200) % 360;
          s += N.giro(X2 + 24, YE, 9, 28, a0, a0 + 230, E.C.naranja, 3.5);
        }
      } else if (p === 3){
        var av = E.lin(u, 0.1, 0.85), xn = E.lerp(356, CARA - 17, av), X3 = xn + 17 - 42;
        var vib = u > 0.08 && u < 0.92 ? E.vibra(t, 1.6) : 0, golpe = u > 0.08 && u < 0.92 && Math.floor(t * 10) % 2 === 0;
        s += rueda() + tuerca(xn) + maquina(X3 + vib, YE + vib * 0.6, { vaso: true, sel: true, gat: 1, dos: true });
        if (golpe) s += E.golpe(X3 + 26, YE - 18, 0.8, -90) + E.golpe(X3 + 26, YE + 18, 0.8, 90);
        if (u > 0.08 && u < 0.92){
          var a3 = Math.floor(t * 5) * 70 % 360;
          s += N.giro(X3 + 24, YE, 9, 28, a3, a3 + 230, E.C.naranja, 3.5);
        }
        if (u > 0.9) s += E.ok(X3 - 20, YE - 70, 1.1);
      } else {
        var CX = 270, CY = 186, tir = E.tramo(u, 0.15, 0.7), clic = u > 0.7 && u < 0.85;
        s += ruedaFrente(CX, CY);
        var ang = 14 * tir;
        s += dinamometrica(CX, CY - 48, ang, clic);
        var g = N.punto(CX, CY - 48, ang, [182, 0]);
        s += E.mano(g[0], g[1], ang, { brazo: 80, largo: 110 });
        if (u > 0.1 && u < 0.7) s += E.arco(CX, CY - 48, 205, -8 + ang, 18 + ang, E.C.naranja, 4);
        if (clic) s += E.golpe(CX + 22, CY - 48, 0.9, -90);
        if (u > 0.78) s += E.ok(CX + 150, CY - 120, 1.2);
      }
      return s;
    }
  });
})();
