/* Dibujos que comparten varias escenas de herramientas manuales
   (marcar, medir, tijeras-chapa, sierra-arco, limas, cinceles, roscar).
   Se carga con  usa: ["_man2-dib"]  y deja el objeto M2.
   OJO: se carga DESPUÉS del archivo de la escena, así que M2 solo se puede usar dentro de pintar(). */
var M2 = (function(){

  /* Martillo de bola: centro de la cabeza en (0, 0), mango hacia la izquierda, cara de golpe abajo (y = 30) */
  function martillo(){
    return E.path("M-170-7Q-176 0-170 7H-8V-5Z", "hw") + E.linea(-150, 0, -40, -1, E.C.maderaD, 1.4) +
      E.rect(-7, -30, 14, 12, "hs") + E.circ(0, -40, 11, "hs") + E.rect(-11, -19, 22, 42, "hs") + E.rect(-13, 22, 26, 8, "hs", 2);
  }

  /* Brazo (desde abajo a la izquierda) que golpea con el martillo el punto (X, yp) desde arriba.
     k: 0 = golpeando, 1 = arriba del todo · op.esc: tamaño del martillo y del brazo (1) */
  function brazoMartillo(X, yp, k, op){
    op = op || {};
    var e = op.esc || 1, ag = -150 * e;
    var hx = X, hy = yp - 30 * e, mx = hx + ag, my = hy;
    var cx = mx - 50 * e, cy = my + 118 * e, A = -15 * k, B = -25 * k;
    var hombro = E.poly([[cx - 19 * e, cy - 8 * e], [cx + 19 * e, cy + 8 * e], [cx - 50 * e, cy + 130 * e], [cx - 92 * e, cy + 110 * e]], "hx") + E.circ(cx, cy, 19 * e, "hx");
    var cabeza = E.g(E.R(B, mx, my), E.g(E.T(hx, hy) + " scale(" + e + ")", martillo()));
    var m = E.mano(mx, my, B, { brazo: 113 - B, largo: 128 * e });
    return hombro + E.g(E.R(A, cx, cy), cabeza + m);
  }

  /* E.mano más grande (esc: 1.2 = un 20 % mayor) */
  function mano(x, y, ang, op, esc){
    return E.g(E.T(x, y) + " scale(" + (esc || 1.2) + ")", E.mano(0, 0, ang, op));
  }
  /* Golpe que empieza con el martillo ya arriba (v: 0 → 1): espera arriba, baja acelerando y se queda abajo.
     baja: cuándo empieza a bajar (0,45) */
  function golpeArriba(v, baja){
    baja = baja === undefined ? 0.45 : baja;
    var fin = baja + 0.14;
    if (v < baja) return { k: 1, hecho: false };
    if (v < fin){ var q = (v - baja) / (fin - baja); return { k: 1 - q * q, hecho: false }; }
    return { k: 0, hecho: true, choque: v < fin + 0.12 };
  }

  /* Un golpe completo (v: 0 → 1): sube, baja acelerando y se queda abajo */
  function golpe(v){
    if (v < 0.42) return { k: E.suave(v / 0.42), hecho: false };
    if (v < 0.6){ var q = (v - 0.42) / 0.18; return { k: 1 - q * q, hecho: false }; }
    return { k: 0, hecho: true, choque: v < 0.74 };
  }

  /* Lima plana: el hombro (donde empieza el picado) en (0, 0), la punta hacia +x y el mango hacia -x.
     L: largo del cuerpo · op.w: ancho junto al mango (14) · op.sinMango: true = espiga al aire, sin mango */
  function lima(L, op){
    op = op || {};
    var w = op.w || 14, h = w / 2, ht = h * 0.62, s = "";
    var dx = op.mangoLejos || 0;   // op.mangoLejos: el mango se separa tantos px (para animar cómo se pone)
    if (op.sinMango || dx) s += E.poly([[2, -h * 0.55], [-44, -1.6], [-44, 1.6], [2, h * 0.55]], "hsd");
    if (!op.sinMango) s += (dx ? '<g transform="translate(' + E.n(-dx) + ' 0)">' : '<g>') + E.path("M-12 " + E.n(-h * 0.7) + "C-30 " + E.n(-h * 1.15) + " -62 " + E.n(-h * 1.25) + " -76 " + E.n(-h * 0.9) +
      "Q-84 0 -76 " + E.n(h * 0.9) + "C-62 " + E.n(h * 1.25) + " -30 " + E.n(h * 1.15) + " -12 " + E.n(h * 0.7) + "Z", "hw") +
      E.rect(-13, -h * 0.75, 14, h * 1.5, "hs", 2) + '</g>';
    s += E.poly([[0, -h], [L * 0.62, -h], [L, -ht], [L, ht], [L * 0.62, h], [0, h]], "hs");
    for (var x = 5; x < L - 5; x += 4.5){
      var hh = x < L * 0.62 ? h : h - (h - ht) * (x - L * 0.62) / (L * 0.38);
      s += E.linea(x, -hh + 1.5, x + 3, hh - 1.5, E.C.aceroD, 1.1);
    }
    return s;
  }

  /* Flecha curva sobre una elipse (para giros vistos un poco desde arriba). Ángulos en grados */
  function arcoE(cx, cy, rx, ry, a0, a1, color, w){
    color = color || E.C.naranja; w = w || 4;
    var pts = [], N = 30, c = 5 + w * 2.2 + 2;
    for (var i = 0; i <= N; i++){
      var a = (a0 + (a1 - a0) * i / N) * Math.PI / 180;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    var k = pts.length - 1, l = 0;
    while (k > 1 && l < c){ l += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); k--; }
    var d = "M" + pts.slice(0, k + 1).map(function(p){ return E.n(p[0]) + " " + E.n(p[1]); }).join("L");
    var fin = pts[pts.length - 1];
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      E.flecha(pts[k][0], pts[k][1], fin[0], fin[1], color, w);
  }

  /* Plano visto un poco desde arriba (perspectiva caballera).
     x → derecha · y → hacia el fondo · z → hacia arriba. (ox, oy): dónde cae el punto (0, 0, 0) */
  function plano(ox, oy, sx, sy, k){
    k = k || 1;
    function P(x, y, z){ return [ox + (x + y * sx) * k, oy - (y * sy + (z || 0)) * k]; }
    function pts(lista, z){ return lista.map(function(p){ return P(p[0], p[1], p[2] === undefined ? z : p[2]); }); }
    function trazo(lista, color, w, extra){
      return '<path d="M' + lista.map(function(p){ return E.n(p[0]) + " " + E.n(p[1]); }).join("L") + '" fill="none" stroke="' + color +
        '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
    }
    return {
      P: P,
      /* polígono en el plano a la altura z */
      poly: function(lista, cls, z){ return E.poly(pts(lista, z), cls); },
      /* caja (x0..x1, y0..y1, z0..z1): se ven la cara de arriba, la de delante y la de la derecha */
      caja: function(x0, y0, x1, y1, z0, z1, cls, clsLado){
        clsLado = clsLado || cls;
        return E.poly(pts([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]), clsLado) +
          E.poly(pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]), clsLado) +
          E.poly(pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]), cls);
      },
      /* prisma de base cualquiera (esquinas [x, y] en el plano) entre z0 y z1: caras de atrás a delante y la de arriba */
      prisma: function(esq, z0, z1, cls, clsLado){
        clsLado = clsLado || cls;
        var caras = esq.map(function(a, i){ var b = esq[(i + 1) % esq.length]; return { a: a, b: b, y: (a[1] + b[1]) / 2 }; });
        caras.sort(function(p, q){ return q.y - p.y; });
        return caras.map(function(c){ return E.poly(pts([[c.a[0], c.a[1], z0], [c.b[0], c.b[1], z0], [c.b[0], c.b[1], z1], [c.a[0], c.a[1], z1]]), clsLado); }).join("") +
          E.poly(pts(esq, z1), cls);
      },
      linea: function(x1, y1, x2, y2, color, w, z){ return trazo(pts([[x1, y1], [x2, y2]], z || 0), color, w); },
      trazo: function(lista, color, w, z, extra){ return trazo(pts(lista, z || 0), color, w, extra); },
      /* puntos de un arco de círculo en el plano (centro cx, cy; radio r; de a0 a a1 grados) */
      circulo: function(cx, cy, r, a0, a1, z){
        var l = [], N = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 6));
        for (var i = 0; i <= N; i++){ var a = (a0 + (a1 - a0) * i / N) * Math.PI / 180; l.push(P(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z || 0)); }
        return l;
      },
      camino: trazo
    };
  }

  return { martillo: martillo, brazoMartillo: brazoMartillo, golpe: golpe, golpeArriba: golpeArriba, mano: mano, lima: lima, arcoE: arcoE, plano: plano };
})();
