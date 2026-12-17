/* Martillos: cómo se coge y cómo se golpea.
   1 coger por el final del mango · 2 golpear con la cara plana (3 golpes al pasador)
   3 (mal) golpe con el canto: resbala y salta un trozo · 4 martillo blando para una pieza acabada */
(function(){
  var X = 340;                  // eje del pasador / del eje
  var BANCO = 282, PIEZA = 242; // encimera y cara de arriba de la pieza

  /* Martillo con el centro de la cabeza en (0, 0) y el mango hacia la izquierda.
     cara: distancia del centro a la cara que golpea (abajo) */
  function martillo(tipo){
    var s = "";
    if (tipo === "nailon"){
      s += E.path("M-168 -6H-8V6H-168Q-174 0-168-6Z", "hm") + E.rect(-172, -8, 46, 16, "hn", 6);
      s += E.rect(-11, -20, 22, 40, "hs") + E.rect(-14, -36, 28, 17, "hb", 4) + E.rect(-14, 19, 28, 17, "hr", 4);
    } else {
      s += E.path("M-170-7Q-176 0-170 7H-8V-5Z", "hw") + E.linea(-150, 0, -40, -1, "#b9844f", 1.4);
      s += E.rect(-7, -30, 14, 12, "hs") + E.circ(0, -40, 11, "hs") + E.rect(-11, -19, 22, 42, "hs") + E.rect(-13, 22, 26, 8, "hs", 2);
    }
    return s;
  }
  var CARA = { bola: 30, nailon: 36 };

  /* Brazo + martillo. yp: altura de lo que se golpea · k: cuánto está levantado (0 = golpeando, 1 = arriba)
     incl: inclinación de la cabeza (grados) · agarre: dónde está la mano en el mango (negativo, desde la cabeza) */
  function brazo(yp, tipo, k, incl, agarre){
    var c = CARA[tipo], r = incl * Math.PI / 180, hx, hy;
    if (incl){   // golpea con la esquina de la cara
      var px = -13 * Math.cos(r) - c * Math.sin(r), py = -13 * Math.sin(r) + c * Math.cos(r);
      hx = X - px; hy = yp - py;
    } else { hx = X; hy = yp - c; }
    var mx = hx + Math.cos(r) * agarre, my = hy + Math.sin(r) * agarre;   // mano
    var cx = mx - 50, cy = my + 118;                                        // codo
    var A = -15 * k, B = -25 * k;
    var hombro = E.poly([[cx - 19, cy - 8], [cx + 19, cy + 8], [cx - 50, cy + 110], [cx - 92, cy + 90]], "hx") + E.circ(cx, cy, 19, "hx");
    var cabeza = E.g(E.R(B, mx, my), E.g(E.T(hx, hy) + " " + E.R(incl), martillo(tipo)));
    var m = E.mano(mx, my, incl + B, { brazo: 113 - incl - B, largo: 128 });
    return { svg: hombro + E.g(E.R(A, cx, cy), cabeza + m), mano: [mx, my] };
  }
  /* Un golpe completo (v: 0 → 1): sube, baja acelerando y se queda abajo */
  function golpe(v){
    if (v < 0.42) return { k: E.suave(v / 0.42), hecho: false };
    if (v < 0.6){ var q = (v - 0.42) / 0.18; return { k: 1 - q * q, hecho: false }; }
    return { k: 0, hecho: true, choque: v < 0.74 };
  }
  function fondo(){ return E.banco(BANCO, 236, 530) + E.rect(290, PIEZA, 120, BANCO - PIEZA, "hs") + E.rect(290, PIEZA, 120, BANCO - PIEZA, "hl"); }
  function pasador(yp){ return E.rect(X - 6, yp, 12, PIEZA - yp + 1, "hsl"); }
  function eje(yp){ return E.rect(X - 12, yp, 24, PIEZA - yp + 1, "hsl") + E.linea(X - 5, yp + 6, X - 5, PIEZA - 4, "#fff", 3); }

  ESCENA({
    pasos: [2.6, 3.0, 2.2, 2.6],
    mal: [3],
    pintar: function(t, p, u){
      var s = fondo(), b, yp = 200;
      if (p === 1){
        var agarre = E.lerp(-40, -150, E.tramo(u, 0.32, 0.66));
        b = brazo(yp, "bola", 0, 0, agarre);
        s += pasador(yp) + b.svg;
        if (u < 0.3) s += E.mal(b.mano[0], b.mano[1] - 50);
        if (u > 0.7) s += E.ok(b.mano[0], b.mano[1] - 50);
        if (u > 0.3 && u < 0.7) s += E.flecha(b.mano[0] + 10, b.mano[1] - 34, b.mano[0] - 30, b.mano[1] - 34, E.C.naranja, 4);
      } else if (p === 2){
        var i = Math.min(2, Math.floor(u * 3)), g = golpe(u * 3 - i), hechos = i + (g.hecho ? 1 : 0);
        yp = 200 + 8 * hechos;
        b = brazo(yp, "bola", g.k, 0, -150);
        s += pasador(yp) + b.svg;
        if (g.choque) s += E.golpe(X, yp, 1, 0) + E.golpe(X, yp, 1, 180);
        if (g.k > 0.6) s += E.ok(X + 95, 110, 0.9);
      } else if (p === 3){
        yp = 224;
        var g3 = golpe(Math.min(1, u * 1.25));
        b = brazo(yp, "bola", g3.k, -22, -150);
        s += pasador(yp) + b.svg;
        if (g3.hecho){
          var f = E.lin(u * 1.25, 0.6, 1);
          s += E.g(E.T(X + 10 + f * 70, yp - 4 - f * 60 + f * f * 40) + " " + E.R(f * 500), E.poly([[-5, -3], [5, -4], [3, 4], [-4, 3]], "hsd"));
          if (g3.choque) s += E.golpe(X - 6, yp, 1.1, 0);
          s += E.mal(X + 100, 105, 1.4);
        }
      } else {
        var j = Math.min(1, Math.floor(u * 2.2)), g4 = golpe(u * 2.2 - j), h4 = j + (g4.hecho ? 1 : 0);
        yp = 212 + 6 * h4;
        b = brazo(yp, "nailon", g4.k, 0, -150);
        s += eje(yp) + b.svg;
        if (g4.choque) s += E.golpe(X, yp, 1, 0) + E.golpe(X, yp, 1, 180);
        if (u > 0.8) s += E.ok(X + 100, 105, 1.4);
      }
      return s;
    }
  });
})();
