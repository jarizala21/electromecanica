/* Cizalla de chapa y punzonadora (nibbler), vistas DESDE ARRIBA.
   La chapa está sujeta con dos sargentos en el banco (arriba) y sobresale hacia la persona (abajo):
   se corta en la parte que vuela.
   1 marcar la línea con la regla · 2 espesor máximo (lupa: la chapa gruesa no entra en la ranura, la fina sí)
   3 la cizalla avanza por la línea sin forzar (sale una tira enrollada) · 4 el nibbler va mordiendo y sigue una curva */
(function(){
  var BORDE = 170;                          // borde del banco (debajo, el suelo)
  var CX0 = 214, CX1 = 486, CY0 = 74, CY1 = 296;   // chapa
  var LY = 248, LX0 = 222, LX1 = 468;       // línea de corte

  function fondo(chapa){
    var s = E.rect(0, 54, 520, BORDE - 54, "hw") + E.path("M0 90q120-6 240 0t280 0M0 136q140-6 260 0t260 0", "hf") +
      '<rect x="0" y="' + BORDE + '" width="520" height="' + (330 - BORDE) + '" fill="#e2e6ea"/>' + E.linea(0, BORDE, 520, BORDE, E.C.tinta, 2);
    s += chapa || (E.rect(CX0, CY0, CX1 - CX0, CY1 - CY0, "hs") + E.linea(CX0 + 8, CY0 + 10, CX1 - 30, CY0 + 10, "#fff", 2, ' opacity=".6"'));
    s += sargento(262) + sargento(440);
    return s;
  }
  /* Sargento visto desde arriba, apretando el borde de atrás de la chapa */
  function sargento(x){
    return E.rect(x - 4, 54, 8, 52, "hs") + E.rect(x - 14, 60, 28, 10, "hsd", 2) + E.rect(x - 14, 92, 28, 10, "hsd", 2) +
      E.rect(x - 5, 102, 10, 18, "hs") + E.rect(x - 10, 118, 20, 18, "hm", 6);
  }
  function cable(x0, y0, x1, y1){
    var d = "M" + E.n(x0) + " " + E.n(y0) + "C" + E.n(x0 - 40) + " " + E.n(y0) + " " + E.n(x1 + 10) + " " + E.n(y1 - 60) + " " + E.n(x1) + " " + E.n(y1);
    return '<path d="' + d + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="9" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + E.C.negro + '" stroke-width="5.5" stroke-linecap="round"/>';
  }
  /* Cizalla vista desde arriba: origen en las cuchillas, cuerpo hacia -x */
  function cizalla(tira){
    var s = cable(-196, 0, -230, 140);
    s += E.rect(-198, -15, 36, 30, "hn", 12) + E.rect(-166, -19, 112, 38, "ha", 15) + E.path("M-150-8h22M-150 0h22M-150 8h22", "hf") + E.rect(-112, -6, 20, 12, "hsd", 3);
    s += E.rect(-60, -18, 32, 36, "hsd", 6) + E.poly([[-30, -12], [0, -4], [5, 0], [0, 4], [-30, 12]], "hs") + E.linea(-24, 0, 3, 0, E.C.tinta, 1.4);
    if (tira > 0){   // tira que sale de la cuchilla y se enrolla a un lado
      var r = 5 + tira * 9, d = "M-6 -3Q-8 -14 -16 -16";
      for (var k = 0; k < 2 + tira * 2; k++) d += "A" + E.n(r - k * 2) + " " + E.n(r - k * 2) + " 0 1 0 " + E.n(-16 - 0.5) + " " + E.n(-16 + 0.5);
      s += '<path d="' + d + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="6" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + E.C.aceroL + '" stroke-width="3" stroke-linecap="round"/>';
    }
    return s;
  }
  /* Nibbler visto desde arriba: origen en el punzón, cuerpo hacia -x */
  function nibbler(){
    var s = cable(-186, 0, -220, 140);
    s += E.rect(-188, -15, 34, 30, "hn", 12) + E.rect(-158, -19, 110, 38, "ha", 15) + E.path("M-142-8h22M-142 0h22M-142 8h22", "hf") + E.rect(-104, -6, 20, 12, "hsd", 3);
    s += E.rect(-52, -18, 30, 36, "hsd", 6) + E.poly([[-24, -10], [6, -9], [9, 0], [6, 9], [-24, 10]], "hs") + E.circ(0, 0, 5.5, "hsd");
    return s;
  }
  /* Ranura de medir el espesor (lupa del paso 2), vista de lado */
  function ranura(cx, cy, grueso, x){
    var s = E.rect(cx - 70, cy - 70, 140, 140, "hsl");
    s += E.rect(cx + 4, cy - 50, 70, 40, "hsd") + E.rect(cx + 4, cy + 10, 70, 40, "hsd") + E.rect(cx + 4, cy - 10, 70, 20, "hsl");
    s += E.rect(x - 90, cy - grueso / 2, 90, grueso, "hs");
    return s;
  }
  /* Curva que sigue el nibbler (paso 4): s de 0 a 1 */
  function curva(s){ var x = E.lerp(LX0, LX1 - 10, s); return [x, 236 + 30 * Math.sin((x - LX0) / 74)]; }

  ESCENA({
    pasos: [2.4, 2.4, 2.8, 2.8],
    pintar: function(t, p, u){
      var s, a;
      if (p === 1){
        // la línea se marca con un rotulador apoyado en la regla
        s = fondo();
        var xp = E.lerp(LX0, LX1, E.tramo(u, 0.08, 0.85));
        s += E.rect(LX0 - 14, LY - 30, LX1 - LX0 + 26, 22, "hsl", 2);
        for (var k = 0; k < 18; k++) s += E.linea(LX0 - 6 + k * 15, LY - 30, LX0 - 6 + k * 15, LY - 30 + (k % 2 ? 6 : 10), E.C.tinta, 1.2);
        s += E.linea(LX0, LY, xp, LY, E.C.tinta, 3);
        s += E.g(E.T(xp, LY) + " " + E.R(55), E.rect(6, -5, 58, 10, "hn", 4) + E.poly([[6, -5], [-2, 0], [6, 5]], "hs")) +
          E.mano(xp + 24, LY + 34, 55, { brazo: 30, largo: 130 });
        if (u > 0.86) s += E.ok(LX1 - 60, LY - 60);
      } else if (p === 2){
        // en la lupa: la chapa gruesa choca con la ranura; la fina entra
        s = fondo() + E.linea(LX0, LY, LX1, LY, E.C.tinta, 3);
        s += E.g(E.T(LX0 - 6, LY), cizalla(0)) + E.mano(LX0 - 116, LY, 0, { brazo: 92, largo: 130 });
        var gruesa = u < 0.48, v = gruesa ? E.tramo(u, 0.05, 0.3) : E.tramo(u, 0.55, 0.85);
        var x = gruesa ? E.lerp(150, 176, v) : E.lerp(150, 230, v);
        s += E.lupa(160, 150, 62, ranura(160, 150, gruesa ? 30 : 12, x), [LX0 - 2, LY]);
        if (gruesa && u > 0.3) s += E.mal(216, 104);
        if (!gruesa && u > 0.85) s += E.ok(216, 104);
      } else if (p === 3){
        // la cizalla avanza por la línea: la chapa queda cortada detrás y sale una tira enrollada
        var hx = E.lerp(LX0 - 6, LX1 - 70, E.tramo(u, 0.06, 0.92));
        s = fondo() + E.linea(LX0, LY, LX1, LY, E.C.tinta, 3);
        if (hx > LX0) s += E.linea(CX0, LY, hx, LY, E.C.tinta, 6) + E.linea(CX0, LY, hx, LY, "#e2e6ea", 2.5);
        s += E.g(E.T(hx, LY), cizalla(E.clamp((hx - LX0) / 200, 0, 1))) + E.mano(hx - 110, LY, 0, { brazo: 92, largo: 130 });
        if (u > 0.1 && u < 0.92) s += E.flecha(hx + 18, LY + 34, hx + 58, LY + 34);
        if (u > 0.9) s += E.ok(LX1 - 30, LY - 70);
      } else {
        // chapa nueva: el nibbler va mordiendo (saltan trocitos) y sigue la curva marcada
        s = fondo();
        var pts = [], N = 40;
        for (var i = 0; i <= N; i++){ var q = curva(i / N); pts.push(E.n(q[0]) + " " + E.n(q[1])); }
        s += '<path d="M' + pts.join("L") + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="2.5" stroke-dasharray="7 5"/>';
        var sv = E.tramo(u, 0.06, 0.9), c = curva(sv), c2 = curva(Math.min(1, sv + 0.01)), ang = Math.atan2(c2[1] - c[1], c2[0] - c[0]) * 180 / Math.PI;
        var hecho = [];
        for (var j = 0; j <= Math.round(sv * N); j++){ var r = curva(j / N); hecho.push(E.n(r[0]) + " " + E.n(r[1])); }
        hecho.push(E.n(c[0]) + " " + E.n(c[1]));
        s += '<path d="M' + E.n(CX0) + " " + E.n(curva(0)[1]) + "L" + hecho.join("L") + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="10" stroke-linejoin="round"/>' +
          '<path d="M' + E.n(CX0) + " " + E.n(curva(0)[1]) + "L" + hecho.join("L") + '" fill="none" stroke="#e2e6ea" stroke-width="6" stroke-linejoin="round"/>';
        s += E.g(E.T(c[0], c[1]) + " " + E.R(ang), nibbler() + E.mano(-104, 0, 0, { brazo: 92 - ang, largo: 130 }));
        if (u > 0.06 && u < 0.9){
          for (var m = 0; m < 6; m++){
            var f = (t * 2.2 + E.azar(m, 8)) % 1, bx = c[0] - 10 - f * 40 + E.azar(m, 9) * 10, by = c[1] + 14 + f * 50;
            s += '<path d="M' + E.n(bx) + ' ' + E.n(by) + 'a5 5 0 0 1 9 0" fill="none" stroke="' + E.C.aceroD + '" stroke-width="2.6" stroke-linecap="round" transform="' + E.R(f * 300 + m * 40, bx + 4, by) + '"/>';
          }
        }
        if (u > 0.9) s += E.ok(LX1 - 20, LY - 90);
      }
      return s;
    }
  });
})();
