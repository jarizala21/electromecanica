/* Carraca y llave dinamométrica (vista desde arriba).
   1 elegir el sentido con la palanquita (lupa) · 2 ida: la carraca gira la tuerca (la marca del vaso gira)
   3 vuelta: la carraca hace clic y la tuerca no se mueve · 4 apriete final con la dinamométrica: parar en el clic */
(function(){
  var NX = 160, NY = 165;                 // centro del vaso (y de la tuerca)
  var LX = 410, LY = 84, LR = 58;         // lupa

  /* Vaso visto desde arriba: se ve su borde alrededor de la cabeza, con una marca naranja */
  function vaso(marca){
    var a = marca * Math.PI / 180;
    return E.circ(0, 0, 41, "hsd") + E.linea(Math.cos(a) * 30, Math.sin(a) * 30, Math.cos(a) * 41, Math.sin(a) * 41, E.C.naranja, 9);
  }
  /* Carraca en medidas propias (centro del vaso en 0, 0), mango hacia +x. pal: ángulo de la palanquita */
  function carraca(pal){
    var s = E.path("M24 -12L230 -13Q240 -13 240 0Q240 13 230 13L24 12Z", "hs");
    s += E.rect(130, -13, 110, 26, "hn", 12);
    s += E.circ(0, 0, 30, "hs") + E.circ(0, 0, 9, "hsd");
    s += E.g(E.R(pal, 18, 0), E.path("M18 -4L36 -6Q40 0 36 6L18 4Z", "hm") + E.circ(18, 0, 4, "hsd"));
    return s;
  }
  /* Llave dinamométrica: cabeza de carraca, tubo largo, ventana con la escala y mango. quiebra: el «clic» */
  function dinamo(quiebra){
    var s = E.path("M24 -11L120 -12V12L24 11Z", "hs");
    s += E.g(E.R(quiebra, 120, 0), E.rect(118, -14, 172, 28, "hs", 6) + E.rect(150, -8, 50, 16, "hb", 3) +
         E.path("M158 -8v6M166 -8v4M174 -8v6M182 -8v4M190 -8v6", "hf") + E.linea(176, -8, 176, 8, E.C.rojo, 2) +
         E.rect(210, -15, 84, 30, "hn", 13));
    s += E.circ(0, 0, 28, "hs") + E.circ(0, 0, 9, "hsd");
    return s;
  }
  function mano(x, rot){ return E.mano(x, 0, 180, { brazo: -90 - rot, largo: 240 }); }

  ESCENA({
    pasos: [2.8, 2.4, 2.6, 3.2],
    mal: [],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var s = E.rect(30, 70, 470, 250, "hsl", 14), rot = 0, marca = -60, pal = -32, extra = "", herr;
      if (p === 1){
        pal = E.lerp(-32, 32, E.tramo(u, 0.25, 0.55));
        herr = carraca(pal) + mano(222, 0);
        var lup = E.g(E.T(LX, LY) + " scale(1.9)", vaso(marca) + carraca(pal));
        if (u > 0.6) lup += E.arco(LX, LY, 46, -40, 40, E.C.naranja, 4.5);
        extra = E.lupa(LX, LY, LR, lup, [NX, NY]);
        if (u > 0.62) extra += E.ok(LX - 50, LY + 52, 1);
      } else if (p === 2){
        rot = 32 * E.tramo(u, 0.1, 0.8); marca = -60 + rot; pal = 32;
        herr = carraca(pal) + mano(222, rot);
        if (u < 0.85) extra = E.arco(NX, NY, 255, -4, 28, E.C.naranja, 5);
      } else if (p === 3){
        rot = 32 * (1 - E.tramo(u, 0.1, 0.85)); marca = -28; pal = 32;
        herr = carraca(pal) + mano(222, rot);
        if (u < 0.88) extra = E.arco(NX, NY, 255, 30, -2, E.C.naranja, 5);
        var c = (u * 8) % 1;
        if (u > 0.12 && u < 0.85 && c < 0.35) extra += E.golpe(NX + 28, NY - 30, 0.75, -60);
        if (u > 0.4) extra += E.ok(NX - 70, 110, 1.1);   // la marca del vaso no se ha movido
      } else {
        var k = E.tramo(u, 0.08, 0.6);
        rot = 22 * k; marca = -28 + rot;
        var clic = u > 0.6 && u < 0.72;
        herr = dinamo(clic ? 5 : 0) + mano(262, rot);
        if (u < 0.6) extra = E.arco(NX, NY, 300, -4, 20, E.C.naranja, 5);
        if (clic) extra += E.golpe(NX + 120 * Math.cos(rot * Math.PI / 180), NY + 120 * Math.sin(rot * Math.PI / 180) - 16, 0.9, -90);
        if (u > 0.74) extra += E.ok(NX - 70, 110, 1.1);
      }
      s += E.g(E.T(NX, NY), vaso(marca) + E.g(E.R(rot), herr));
      return s + extra;
    }
  });
})();
