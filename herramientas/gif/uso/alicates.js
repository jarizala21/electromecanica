/* Alicates: cortar un cable con el alicate de corte y lo que no hay que hacer.
   1 el cable cerca del eje (parte de atrás del filo) · 2 cerrar los mangos: corta
   3 apuntando hacia abajo, el trozo cae · 4 (mal) aflojar una tuerca con alicates: redondea las esquinas (vista desde arriba) */
(function(){
  var S = 1.45, D = 4;                    // ampliación de los alicates · ángulo de los mangos cerrados
  var XC = 222, YC = 262, GC = 7;        // donde el cable cruza las bocas · grosor del cable (medida de los alicates)
  var ROT = 122;                         // los alicates apuntan hacia abajo y a la izquierda
  var S4 = 1.45;                         // ampliación en el paso 4

  /* Media pieza: boca de arriba + mango de abajo, cerrada, con el eje en (0, 0) y la boca hacia +x */
  function mitad(tipo){
    var s = E.g(E.R(-D), E.rect(-46, -5, 46, 10, "hs") + E.rect(-136, -8.5, 94, 17, "hm", 8) + E.linea(-128, -3, -56, -3, "#ffb938", 2));
    if (tipo === "corte"){
      s += E.path("M-8 -13C8 -18 26 -14 38 0L-8 0Z", "hs") + E.linea(5, -3, 32, -1.5, E.C.tinta, 1.2);
    } else {
      s += E.path("M-8 -12L30 -10L62 -5L62 0L33 0Q27 -7 21 0L-8 0Z", "hs");
      for (var x = 38; x <= 58; x += 4) s += E.linea(x, -0.5, x + 2, -4, E.C.tinta, 1.1);
      s += E.linea(4, -3, 16, -2, E.C.tinta, 1.1);
    }
    return s;
  }
  function alicate(tipo, phi){
    return E.g(E.R(phi) + " scale(1 -1)", mitad(tipo)) + E.g(E.R(-phi), mitad(tipo)) + E.circ(0, 0, 11, "hs") + E.circ(0, 0, 3.5, "hsd");
  }
  /* Alicates + mano, en las medidas de los alicates. brazo: hacia dónde sale el brazo (grados, respecto al alicate) */
  function conMano(tipo, phi, brazo){
    var h = 84 * Math.sin((D + phi) * Math.PI / 180) + 9;
    return alicate(tipo, phi) + M1.manoAlto(-84, 0, 0, { brazo: brazo, largo: 210 }, h);
  }
  /* Flechas de apretar los mangos */
  function aprieta(phi){
    var a = (D + phi) * Math.PI / 180, r = 112, y = r * Math.sin(a) + 14;
    return E.flecha(-r, y + 20, -r, y, E.C.naranja, 3.4) + E.flecha(-r, -y - 20, -r, -y, E.C.naranja, 3.4);
  }

  /* Cable: un trozo de (x1) a (x2) a la altura YC. punta: dibuja el cobre en x2 */
  function cable(x1, x2, cobreIzq, cobreDer){
    var r = GC * S / 2, s = E.rect(x1, YC - r, x2 - x1, 2 * r, "ha");
    if (cobreIzq) s += E.rect(x1 - 3, YC - r * 0.55, 5, r * 1.1, "hc");
    if (cobreDer) s += E.rect(x2 - 2, YC - r * 0.55, 5, r * 1.1, "hc");
    return s;
  }

  ESCENA({
    pasos: [2.6, 2.6, 2.2, 3.0],
    colores: 48,
    fps: 8,
    mal: [4],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var s = "";
      if (p <= 3){
        var d = 11, phi = 20, corte = false, cae = 0, marca = "", fl = "";
        if (p === 1){
          d = E.lerp(28, 11, E.tramo(u, 0.35, 0.7));
          if (u < 0.32) marca = E.mal(110, 130, 1.3);
          if (u > 0.74) marca = E.ok(110, 130, 1.3);
        } else if (p === 2){
          var fc = Math.asin(GC / (2 * d)) * 180 / Math.PI;           // ángulo al que la boca toca el cable
          phi = u < 0.3 ? E.lerp(20, fc, E.tramo(u, 0, 0.3)) : E.lerp(fc, 0, E.tramo(u, 0.42, 0.62));
          corte = u > 0.62;
          if (u < 0.62) fl = "aprieta";
          if (u > 0.72) marca = E.ok(110, 130, 1.3);
        } else {
          phi = E.lerp(0, 12, E.tramo(u, 0.05, 0.3)); corte = true;
          cae = E.tramo(u, 0.1, 0.75);
          if (u > 0.78) marca = E.ok(110, 130, 1.3);
        }
        var cr = ROT * Math.PI / 180;
        var px = XC - S * d * Math.cos(cr), py = YC - S * d * Math.sin(cr);
        // la parte derecha del cable pasa por detrás de la boca derecha; la izquierda, por delante de la izquierda
        var fin = XC + 70, der;
        if (!corte) der = cable(XC, fin, false, true);
        else {
          var dx = 4 + cae * 30, dy = cae * cae * 120;
          der = E.g(E.T(dx, dy) + " " + E.R(cae * 50, XC, YC), cable(XC + 2, fin, true, true));
          if (p === 3 && u < 0.8) fl = "cae";
        }
        s += der;
        s += M1.esc(px, py, S, E.g(E.R(ROT), conMano("corte", phi, -140) + (fl === "aprieta" ? aprieta(phi) : "")));
        s += cable(-10, corte ? XC - 2 : XC + 1, false, corte);
        if (fl === "cae") s += E.flecha(XC + 125, 236, XC + 125, 306, E.C.naranja, 4);
        s += marca;
      } else {
        // vista desde arriba: alicate universal sobre una tuerca
        var NX = 185, NY = 190, RN = 17 * S4;
        s += E.rect(40, 62, 440, 250, "hsl", 14);
        var q = u * 2.4, i = Math.floor(q), f = q - i, psi, giroT, redonda = Math.min(1, (i + (f > 0.45 ? 1 : 0)) * 0.5);
        // ida: el alicate gira 28°; la tuerca solo gira los primeros 8° y luego resbala · vuelta: el alicate vuelve
        if (f < 0.6){ psi = -22 * E.suave(f / 0.6); giroT = -Math.min(8, -psi); }
        else { psi = -22 * (1 - E.suave((f - 0.6) / 0.4)); giroT = -8; }
        if (i >= 2){ psi = -22 * (1 - E.suave(Math.min(1, (q - 2) / 0.4))); giroT = -8; }
        var nAng = -30 + 180 + (i > 0 ? -8 * Math.min(i, 2) : 0) + (i < 2 ? giroT : 0);
        s += M1.tuerca(NX, NY, RN, nAng, redonda);
        var th = (180 + psi) * Math.PI / 180;
        var ppx = NX - 47 * S4 * Math.cos(th), ppy = NY - 47 * S4 * Math.sin(th);
        s += M1.esc(ppx, ppy, S4, E.g(E.R(180 + psi), conMano("universal", 18.5, -130)));
        if (i < 2 && f > 0.25 && f < 0.5) s += E.golpe(NX, NY - RN - 4, 0.7, -90);
        if (i < 2 && f < 0.55) s += E.arco(NX, NY, RN + 30, -100, -150, E.C.naranja, 4);
        s += E.mal(95, 270, 1.3);
      }
      return s;
    }
  });
})();
