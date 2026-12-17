/* Llave inglesa y llave grifa (vista desde arriba, mirando la tuerca o el tubo de frente).
   1 ajustar la boca con el tornillo sin fin hasta que no baile · 2 fuerza hacia la mandíbula fija (tirar hacia ti)
   3 (mal) boca floja: resbala y redondea la tuerca · 4 la grifa muerde el tubo al girar */
(function(){
  var NX = 175, NY = 160, RN = 22, H = RN * 0.866;    // tuerca: radio a las esquinas y media entrecaras

  /* Llave inglesa en medidas propias: centro de la tuerca en (0, 0), mango hacia +x.
     Mandíbula fija abajo (y > 0), móvil arriba. holgura: separación de más de la móvil · fase: giro del tornillo sin fin */
  function inglesa(holgura, fase){
    var R = 46, h = H, x0 = -Math.sqrt(R * R - h * h), s = "", n = E.n;
    s += E.path("M30 -13L232 -14Q244 -14 244 0Q244 14 232 14L30 13Z", "hs") + E.circ(228, 0, 5, "hsl");
    // mitad de abajo de la cabeza: mandíbula fija y cuerpo
    s += E.path("M" + n(x0) + " " + h + "A" + R + " " + R + " 0 0 0 " + R + " 0H" + n(h * 0.9) + "Q" + n(h * 0.9) + " " + h + " " + n(h * 0.1) + " " + h + "Z", "hs");
    if (holgura > 0.5) s += E.rect(-2, -holgura - 1, 30, holgura + 2, "hn");                        // cremallera que se ve al abrir
    // mitad de arriba: mandíbula móvil (más clara), subida «holgura»
    s += E.g(E.T(0, -holgura), E.path("M" + n(x0) + " " + (-h) + "A" + R + " " + R + " 0 0 1 " + n(R * 0.7) + " " + n(-R * 0.71) + "L" + n(R * 0.62) + " 0H" + n(h * 0.9) + "Q" + n(h * 0.9) + " " + (-h) + " " + n(h * 0.1) + " " + (-h) + "Z", "hsl"));
    s += E.rect(14, 4, 22, 16, "hn", 3) + E.rect(16, 6, 18, 12, "hsd", 5);                         // tornillo sin fin
    for (var k = 0; k < 5; k++){ var x = 16 + ((k * 4 + (fase || 0) * 4) % 20); if (x < 33) s += E.linea(x, 6, x + 2, 18, E.C.tinta, 1.4); }
    return s;
  }
  /* Llave grifa: mango rojo hacia +x; el tubo (radio 26) en (0, 0) */
  function grifa(){
    var s = E.path("M34 -11L250 -12Q262 -12 262 0Q262 12 250 12L34 11Z", "hr");
    s += E.path("M-20 26H44V40H-14Z", "hs");                                                       // mandíbula de abajo
    for (var x = -12; x < 26; x += 7) s += E.path("M" + x + " 26l3-5 3 5", "hf");
    s += E.rect(24, -46, 14, 80, "hs");                                                             // espiga
    s += E.rect(18, 0, 26, 18, "hsd", 3) + E.path("M22 0v18M27 0v18M32 0v18M37 0v18M42 0v18", "hf");   // tuerca de ajuste
    s += E.path("M-36 -40H38V-28H-30Z", "hs");                                                     // gancho de arriba
    for (x = -28; x < 22; x += 7) s += E.path("M" + x + " -28l3 5 3-5", "hf");
    return s;
  }
  function mano(x, rot){ return E.mano(x, 0, 180, { brazo: -90 - rot, largo: 190 }); }

  ESCENA({
    pasos: [2.8, 2.6, 2.6, 2.8],
    fps: 8,
    colores: 40,
    mal: [3],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var s = E.rect(30, 62, 470, 260, "hsl", 14), dentro = "", rot = 0, gT = 0, extra = "", redonda = 0;
      if (p === 1){
        var k = E.tramo(u, 0.3, 0.75), hol = 12 * (1 - k);
        rot = hol * 0.8 * (Math.floor(u * 9) % 2 ? 1 : -1);      // baila (posturas fijas: GIF más ligero)
        dentro = inglesa(hol, k * 8) + mano(224, rot);
        if (u < 0.28) extra = E.mal(NX - 85, 100, 1.1);
        if (u > 0.3 && u < 0.75) extra = M1.arcoE(NX + 33, NY - 26, 14, 6, 200, -20, E.C.naranja, 3.4);
        if (u > 0.8) extra = E.ok(NX - 85, 100, 1.1);
      } else if (p === 2){
        rot = 28 * E.tramo(u, 0.1, 0.8); gT = rot;
        dentro = inglesa(0, 8) + mano(224, rot);
        if (u < 0.82) extra = E.arco(NX, NY, 255, -4, 25, E.C.naranja, 5);
        // la fuerza va hacia la mandíbula fija (abajo)
        extra += E.flecha(NX - 70, NY + 10, NX - 70, NY + 56, E.C.verde, 5);
        if (u > 0.84) extra += E.ok(NX - 85, 100, 1.1);
      } else if (p === 3){
        var q = (u * 2.2) % 1, n = Math.floor(u * 2.2);
        rot = n < 2 ? 22 * E.suave(Math.min(1, q / 0.6)) - (q > 0.6 ? 22 * E.suave((q - 0.6) / 0.4) : 0) : 0;
        gT = 5;
        redonda = Math.min(1, n * 0.5 + (q > 0.35 ? 0.5 : 0));
        dentro = inglesa(7, 3) + mano(224, rot);
        if (n < 2 && q > 0.3 && q < 0.5) extra = E.golpe(NX - 10, NY - H - 14, 0.7, -90);
        extra += E.mal(NX - 85, 100, 1.1);
      } else {
        rot = 28 * E.tramo(u, 0.12, 0.8); gT = rot;
        s += E.g(E.T(NX, NY) + " " + E.R(gT), E.circ(0, 0, 26, "hs") + E.circ(0, 0, 18, "hsd") + E.linea(19, 0, 26, 0, E.C.naranja, 6));
        s += E.g(E.T(NX, NY) + " " + E.R(rot), grifa() + mano(240, rot));
        if (u < 0.82) s += E.arco(NX, NY, 270, -4, 25, E.C.naranja, 5);
        if (u > 0.84) s += E.ok(NX - 85, 100, 1.1);
        return s;
      }
      s += E.g(E.T(NX, NY), E.g(E.R(rot), dentro) + E.g(E.R(gT), M1.tuerca(0, 0, RN, -30, redonda)));
      return s + extra;
    }
  });
})();
