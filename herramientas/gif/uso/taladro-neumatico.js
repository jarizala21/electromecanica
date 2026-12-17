/* Taladro neumático: cómo se taladra.
   1 granetea el centro · 2 pieza sujeta en la mordaza · 3 broca recta y empieza despacio
   4 (mal) nunca sujetes la pieza con la mano: la broca la arrastra y gira */
(function(){
  var B = 316, X = 320;           // encimera y eje de la broca
  var PZ = 44, PH = 46;            // pieza: ancho y alto
  var TOP = B - 14 - PH;           // cara de arriba de la pieza dentro de la mordaza
  var SC = 0.8;                    // escala del taladro

  function pieza(x, y, w){ return E.rect(x - w / 2, y, w, PH, "hs") + E.path("M" + E.n(x - w / 2 + 5) + " " + (y + 6) + "h" + E.n(w - 10), "hf"); }

  /* Mordaza de taladro (vista de lado). abre: separación de las bocas · giro: palanca */
  function mordaza(abre, giro){
    var a = abre / 2, s = "";
    s += E.rect(X - 104, B - 14, 232, 14, "hsd", 2);
    s += E.path("M" + (X - a - 32) + " " + (B - 14) + "V" + (B - 52) + "H" + (X - a) + "V" + (B - 14) + "Z", "ha");
    s += E.rect(X - a - 5, B - 50, 5, 28, "hs");
    s += E.rect(X + 98, B - 48, 16, 34, "ha", 2);
    s += E.rect(X + a + 30, B - 39, 120 - a - 30, 10, "hs") + E.path("M" + (X + a + 36) + " " + (B - 37) + "h" + Math.max(0, 56 - a) , "hf", ' stroke-dasharray="2 3"');
    s += E.rect(X + a, B - 52, 30, 38, "ha", 2) + E.rect(X + a, B - 50, 5, 28, "hs");
    var hx = X + 122, hy = B - 34, l = 28 * Math.cos(giro * Math.PI / 180);
    s += E.linea(hx, hy - l, hx, hy + l, E.C.tinta, 9) + E.linea(hx, hy - l, hx, hy + l, E.C.acero, 5) + E.circ(hx, hy, 7, "hs");
    return s;
  }

  /* Taladro vertical con la punta en (X, ty), mano y manguera (dibujo común en _neu-maquina.js) */
  function taladroV(ty, gat, fase, manoArriba){ return N.taladroV(X, ty, { sc: SC, gat: gat, fase: fase, arriba: manoArriba }); }

  /* Indicador de velocidad (sin números): v 0 → 1 */
  function velocidad(x, y, v){
    function arc(a0, a1, col){
      var p0 = [x + Math.cos(a0) * 26, y + Math.sin(a0) * 26], p1 = [x + Math.cos(a1) * 26, y + Math.sin(a1) * 26];
      return '<path d="M' + E.n(p0[0]) + ' ' + E.n(p0[1]) + 'A26 26 0 0 1 ' + E.n(p1[0]) + ' ' + E.n(p1[1]) + '" fill="none" stroke="' + col + '" stroke-width="8"/>';
    }
    var a = Math.PI * (1 + v), s = '<path d="M' + (x - 38) + ' ' + (y + 8) + 'A38 38 0 0 1 ' + (x + 38) + ' ' + (y + 8) + 'Z" fill="#fff" stroke="' + E.C.tinta + '" stroke-width="2"/>';
    s += arc(Math.PI, Math.PI * 1.4, E.C.verde) + arc(Math.PI * 1.4, Math.PI * 1.7, E.C.naranja) + arc(Math.PI * 1.7, Math.PI * 2, E.C.rojo);
    s += E.linea(x, y, x + Math.cos(a) * 24, y + Math.sin(a) * 24, E.C.tinta, 3.5) + E.circ(x, y, 4, "hn");
    return s;
  }

  /* Granete y martillo pequeño */
  function granete(gy){
    return E.rect(X - 5, gy, 10, 46, "hs") + E.path("M" + (X - 4) + " " + (gy + 8) + "h8M" + (X - 4) + " " + (gy + 14) + "h8M" + (X - 4) + " " + (gy + 20) + "h8", "hf") +
      E.poly([[X - 5, gy + 46], [X + 5, gy + 46], [X + 1.2, gy + 63], [X - 1.2, gy + 63]], "hs");
  }
  function martillo(cx, cy, k){   // cara abajo en (cx, cy + 24) · k: 0 golpeando → 1 arriba
    var s = E.path("M8 -6H140Q146 0 140 6H8Z", "hw") + E.rect(-11, -22, 22, 40, "hs") + E.rect(-13, 16, 26, 8, "hs", 2);
    s += E.mano(126, 0, 0, { brazo: 75, largo: 110 });
    return E.g(E.R(19 * k, cx + 170, cy + 110), E.g(E.T(cx, cy), s));
  }
  function golpe(v){
    if (v < 0.45) return { k: E.suave(v / 0.45), choque: false };
    if (v < 0.62){ var q = (v - 0.45) / 0.17; return { k: 1 - q * q, choque: false }; }
    return { k: 0, choque: v < 0.78 };
  }

  ESCENA({
    pasos: [2.8, 2.2, 3.0, 2.2],
    mal: [4],
    colores: 64,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = E.banco(B), gy;
      if (p === 1){
        var top1 = B - PH; gy = top1 - 63;
        var v = Math.min(1, u * 1.6), i = Math.min(1, Math.floor(v * 2)), gp = golpe(v * 2 - i);
        if (u > 0.62) gp = { k: 0.15, choque: false };
        // paso 1 ampliado (1,45) y corrido a la izquierda: el granete se ve mejor
        var Z1 = 1.45, X1 = 250, s1 = pieza(X, top1, PZ + 20) + granete(gy);
        s1 += E.mano(X, gy + 24, -90, { brazo: 255, largo: 120 });
        s1 += martillo(X, gy - 24, gp.k);
        if (gp.choque) s1 += E.golpe(X, gy, 1, -90);
        s += E.g("translate(" + X1 + " " + B + ") scale(" + Z1 + ") translate(" + (-X) + " " + (-B) + ")", s1);
        if (u > 0.62){
          var LX = 112, LY = 118;
          var d = '<rect x="0" y="0" width="300" height="300" fill="' + E.C.acero + '"/>' +
            E.linea(LX - 50, LY, LX + 50, LY, E.C.gris, 2) + E.linea(LX, LY - 50, LX, LY + 50, E.C.gris, 2) +
            '<circle cx="' + LX + '" cy="' + LY + '" r="10" fill="' + E.C.aceroD + '" stroke="' + E.C.tinta + '" stroke-width="2"/><circle cx="' + LX + '" cy="' + LY + '" r="3.5" fill="' + E.C.tinta + '"/>';
          s += E.lupa(LX, LY, 48, d, [X1, B - PH * Z1]);
          if (u > 0.72) s += E.ok(LX + 44, LY + 40);
        }
      } else if (p === 2){
        // paso 2 ampliado (1,3)
        var baja = E.tramo(u, 0, 0.3), cierra = E.tramo(u, 0.35, 0.8), s2 = "";
        s2 += mordaza(E.lerp(84, PZ, cierra), cierra * 300);
        s2 += pieza(X, TOP - 70 * (1 - baja), PZ);
        if (u > 0.33 && u < 0.85) s2 += E.arco(X + 122, B - 34, 36, -50, 50, E.C.naranja, 4);
        s += E.g("translate(" + (X - 60) + " " + B + ") scale(1.3) translate(" + (-X) + " " + (-B) + ")", s2);
        if (u > 0.84) s += E.ok(X + 30, TOP - 110, 1.3);
      } else if (p === 3){
        var baja3 = E.tramo(u, 0, 0.28), entra = E.tramo(u, 0.35, 1);
        var ty = E.lerp(TOP - 50, TOP, baja3) + 12 * entra;
        var vel = u < 0.35 ? 0 : (u < 0.65 ? (u - 0.35) * 30 : 9 + (u - 0.65) * 120);
        var fase = u < 0.35 ? 0 : (u < 0.65 ? (u - 0.35) * (u - 0.35) * 150 : 13.5 + (u - 0.65) * 230);
        s += mordaza(PZ, 300);
        s += taladroV(ty, u < 0.35 ? 0 : (u < 0.65 ? 0.4 : 1), fase, true);
        s += pieza(X, TOP, PZ);
        if (u > 0.4) s += E.virutas(X + 6, TOP - 6, t, u < 0.65 ? 3 : 8);
        if (u > 0.36){
          var a0 = (fase * 12) % 360;
          s += N.giro(X, TOP - 26, 22, 7, a0, a0 + 230, E.C.naranja, 3.5);
        }
        if (u < 0.34){
          s += E.discontinua(X, TOP + 4, X, TOP - 110, E.C.verde, 2);
          s += E.path("M" + (X + 2) + " " + (TOP - 14) + "h12v14", "", ' fill="none" stroke="' + E.C.verde + '" stroke-width="2.5"');
        }
        if (u > 0.2 && u < 0.34) s += E.ok(X + 60, TOP - 70, 1.1);
        if (u > 0.86) s += E.ok(X + 60, TOP - 70, 1.1);
        if (u > 0.36) s += velocidad(X + 120, 120, u < 0.65 ? 0.18 + 0.05 * Math.sin(t * 9) : E.lerp(0.2, 0.88, E.tramo(u, 0.65, 0.8)));
      } else {
        var top4 = B - PH, ty4 = E.lerp(top4 - 46, top4 + 4, E.tramo(u, 0, 0.35));
        var gira = E.lin(u, 0.4, 1), th = gira * gira * 9, w = Math.abs(Math.cos(th)) * (PZ + 20) + Math.abs(Math.sin(th)) * 30;
        var fase4 = u * 200;
        s += taladroV(ty4, u > 0.3 ? 1 : 0, fase4, false);
        s += pieza(X, top4, w);
        var hx = X - 42 - 36 * E.tramo(u, 0.45, 0.7), hy = B - 26 - 20 * E.tramo(u, 0.45, 0.7);
        s += E.mano(hx, hy, -90 - 25 * E.tramo(u, 0.45, 0.7), { brazo: 250, largo: 120 });
        if (u > 0.4) s += N.giro(X, top4 + 20, 44, 12, th * 57, th * 57 + 220, E.C.rojo, 3.5);
        if (u > 0.45 && u < 0.7) s += E.golpe(X - 40, B - 30, 1, 180);
        if (u > 0.5) s += E.mal(X + 110, 120, 1.4);
      }
      return s;
    }
  });
})();
