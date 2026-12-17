/* Pistola de soplado: cómo se limpia una pieza.
   1 ponte las gafas · 2 sopla la pieza apuntando hacia donde no hay nadie (las virutas salen hacia allí)
   3 (mal) nunca contra la piel ni la ropa puesta */
(function(){
  var B = 300, VX = 330;                 // encimera y centro del tornillo de banco
  var PZ = [VX - 22, B - 116, 44, 36];   // pieza sujeta (sale por encima de las mordazas)

  /* Pistola de soplado con la boquilla en (0, 0) mirando a +x. pal: palanca 0 suelta → 1 apretada */
  var PUNO = [-68, 40], ENT = [-75, 70];
  function pistola(pal){
    var s = "";
    s += E.g(E.R(-12 * pal, -48, 10), E.path("M-50 10L-44 10L-48 52L-55 50Z", "hsd"));            // palanca
    s += E.path("M-80 4H-58L-62 64Q-63 70-69 70H-74Q-81 70-81 64Z", "hn");                           // empuñadura
    s += E.rect(-86, -12, 62, 24, "ha", 8) + E.path("M-70 -4h28M-70 4h28", "hf");                    // cuerpo
    s += E.rect(-26, -4, 22, 8, "hs") + E.rect(-6, -5.5, 7, 11, "hsd", 2);                            // boquilla
    return s;
  }
  function maquina(x, y, a, pal, brazo){
    var e = N.punto(x, y, a, ENT), m = N.punto(x, y, a, PUNO);
    return N.manguera(e[0], e[1], 100 + a, null, { baja: true, k1: 12 }) + E.g(E.T(x, y) + " " + E.R(a), pistola(pal)) +
      E.mano(m[0], m[1], -84 + a, { brazo: brazo === undefined ? 210 : brazo, largo: 120 });
  }
  function virutas(px, py, f, sopla){
    var s = "";
    for (var k = 0; k < 7; k++){
      var x0 = px + 6 + k * 5, y0 = py - 2 - (k % 2) * 3, h = E.azar(k, 9);
      var vuela = sopla ? Math.max(0, f * 1.6 - h * 0.6) : 0;
      if (vuela > 1) continue;
      var x = x0 + vuela * (180 + h * 60), y = y0 - vuela * 60 + vuela * vuela * 90;
      s += '<path d="M' + E.n(x) + ' ' + E.n(y) + 'q4-6 8 0" fill="none" stroke="' + E.C.aceroD + '" stroke-width="2.4" stroke-linecap="round" transform="' + E.R(vuela * 500, x + 4, y) + '"/>';
    }
    return s;
  }

  ESCENA({
    pasos: [2.4, 3.0, 2.6],
    mal: [3],
    colores: 64,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = "";
      if (p === 1){
        var k = E.tramo(u, 0.15, 0.6);
        s += E.g("translate(250 128) scale(1.45)", N.cabeza(0, 0, { gafas: k }).replace(/^<g transform="translate\(0 0\)">/, "<g>"));
        if (u > 0.15 && u < 0.6) s += E.flecha(372, 40, 372, 100, E.C.naranja, 4);
        if (u > 0.66) s += E.ok(390, 70, 1.3);
      } else if (p === 2){
        var sopla = u > 0.25, f = E.lin(u, 0.25, 1);
        s += E.banco(B) + E.tornilloBanco(VX, B, 44, 0) + E.rect(PZ[0], PZ[1], PZ[2], PZ[3], "hs");
        s += virutas(PZ[0], PZ[1], f, sopla);
        var a = 26, tip = [PZ[0] - 8, PZ[1] - 16];
        s += maquina(tip[0], tip[1], a, sopla ? 1 : 0);
        if (sopla) s += E.aire(tip[0] + 2, tip[1] + 1, a, t, 7, 110);
        if (u > 0.55) s += E.flecha(VX + 70, PZ[1] - 40, VX + 160, PZ[1] - 40, E.C.verde, 4) + E.ok(VX + 120, PZ[1] - 82, 1.2);
      } else {
        var s3 = u > 0.2, fl = s3 ? Math.sin(t * 40) * 3 : 0;
        // el otro brazo, delante, con la manga: el aire le da en la manga y en la piel
        s += E.mano(400, 200, 0, { brazo: 180, largo: 200 });
        s += '<path d="M290 182q8 ' + E.n(-4 + fl) + ' 16 0q8 ' + E.n(4 - fl) + ' 16 0" fill="none" stroke="' + E.C.tinta + '" stroke-width="2"/>';
        var tip3 = [210, 140], a3 = 22;
        s += maquina(tip3[0], tip3[1], a3, s3 ? 1 : 0, 230);
        if (s3) s += E.aire(tip3[0] + 2, tip3[1] + 1, a3, t, 7, 90);
        if (u > 0.4) s += E.mal(440, 110, 1.5);
      }
      return s;
    }
  });
})();
