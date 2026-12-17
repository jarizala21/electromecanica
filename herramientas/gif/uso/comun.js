/* Ayudas para dibujar las escenas de los GIF de uso de herramientas (SVG de 520 × 330 px).

   Cada escena es un archivo herramientas/gif/uso/<id>.js que llama a:
     ESCENA({
       pasos: [2.4, 3, 2],    // duración en segundos de cada paso. El GIF los numera 1, 2, 3… arriba a la izquierda
       mal: [3],              // pasos que enseñan lo que NO hay que hacer: su número sale en rojo
       fin: 0.8,              // pausa al final, en segundos (por defecto 0,8)
       fps: 10,               // fotogramas por segundo (por defecto 10)
       usa: ["_taladrar"],    // opcional: archivos de esta carpeta con dibujos que comparten varias escenas
       pintar: function(t, p, u){ return "…SVG…"; }
         // t: segundos desde el principio · p: paso actual (1, 2…) · u: avance dentro del paso (0 → 1)
     });
   El motor pone el fondo y los números de los pasos: deja libre la esquina de arriba a la izquierda
   (x < 30 + 34 · número de pasos, y < 48). El GIF no lleva texto: los pasos se explican en la ficha.

   Clases de relleno (contorno azul marino, igual que los dibujos de las fichas):
     hs acero · hsl acero claro · hsd acero oscuro · hn negro (goma) · hm naranja · ha azul · hr rojo
     hv verde · hy latón/amarillo · hc cobre · hw madera · hwd madera oscura · hb blanco · hp piel
     hg guante · hx tela (ropa de trabajo) · hl solo línea · hf línea fina */
var E = (function(){
  var W = 520, H = 330;
  var C = {
    fondo: "#f0f2f4", tinta: "#242d5f", acero: "#c9cfd8", aceroL: "#e6e9ee", aceroD: "#8d99a6", negro: "#2d3340",
    naranja: "#f39200", naranjaD: "#b45f00", azul: "#2f7fd0", rojo: "#c62f2f", verde: "#1f8a4c",
    madera: "#d9a066", maderaD: "#b9844f", piel: "#f2c39b", guante: "#5f86b8", tela: "#3d4f7a",
    cobre: "#c87a3e", laton: "#e0b13a", blanco: "#ffffff", chispa: "#ffb938", gris: "#8d99a6", aire: "#7fb3e6"
  };

  /* ---------- números y tiempos ---------- */
  function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, t){ return a + (b - a) * t; }
  function suave(t){ t = clamp(t, 0, 1); return 0.5 - 0.5 * Math.cos(Math.PI * t); }
  function tramo(u, a, b){ return suave((u - a) / (b - a)); }    // 0 antes de a · 1 después de b · suave entre medias
  function lin(u, a, b){ return clamp((u - a) / (b - a), 0, 1); }  // igual, pero a velocidad constante
  function azar(i, s){ var h = Math.sin(i * 12.9898 + (s || 0) * 78.233) * 43758.5453; return h - Math.floor(h); }  // 0…1, siempre igual para el mismo i
  function n(x){ return Math.round(x * 10) / 10; }

  /* ---------- piezas de SVG ---------- */
  function g(tr, s){ return '<g transform="' + tr + '">' + s + '</g>'; }
  function T(x, y){ return "translate(" + n(x) + " " + n(y) + ")"; }
  function R(a, x, y){ return "rotate(" + n(a) + (x !== undefined ? " " + n(x) + " " + n(y) : "") + ")"; }
  function rect(x, y, w, h, cls, r){ return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (r ? ' rx="' + r + '"' : '') + ' class="' + cls + '"/>'; }
  function circ(x, y, r, cls){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" class="' + cls + '"/>'; }
  function path(d, cls, extra){ return '<path d="' + d + '" class="' + cls + '"' + (extra || '') + '/>'; }
  function poly(pts, cls){ return '<polygon points="' + pts.map(function(p){ return n(p[0]) + "," + n(p[1]); }).join(" ") + '" class="' + cls + '"/>'; }
  function linea(x1, y1, x2, y2, color, w, extra){
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + (color || C.tinta) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function discontinua(x1, y1, x2, y2, color, w){ return linea(x1, y1, x2, y2, color || C.naranjaD, w || 2, ' stroke-dasharray="7 5"'); }

  /* Flecha recta de (x1, y1) a (x2, y2) */
  function flecha(x1, y1, x2, y2, color, w){
    color = color || C.naranja; w = w || 4;
    var a = Math.atan2(y2 - y1, x2 - x1), c = 5 + w * 2.2;
    var bx = x2 - Math.cos(a) * c, by = y2 - Math.sin(a) * c;
    return linea(x1, y1, bx, by, color, w) +
      '<polygon points="' + n(x2) + ',' + n(y2) + ' ' + n(bx + Math.sin(a) * c * 0.6) + ',' + n(by - Math.cos(a) * c * 0.6) + ' ' + n(bx - Math.sin(a) * c * 0.6) + ',' + n(by + Math.cos(a) * c * 0.6) + '" fill="' + color + '"/>';
  }
  /* Flecha curva alrededor de (cx, cy): de a0 a a1 grados (0 = derecha, 90 = abajo). Sirve para giros. */
  function arco(cx, cy, r, a0, a1, color, w){
    color = color || C.naranja; w = w || 4;
    var s = a1 > a0 ? 1 : -1, c = 5 + w * 2.2, fin = a1 - s * (c / r) * 180 / Math.PI;
    function P(a){ a = a * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
    var p0 = P(a0), p1 = P(fin), pt = P(a1), grande = Math.abs(fin - a0) > 180 ? 1 : 0;
    var tg = (a1 * Math.PI / 180) + s * Math.PI / 2, bx = p1[0], by = p1[1];
    return '<path d="M' + n(p0[0]) + ' ' + n(p0[1]) + ' A' + r + ' ' + r + ' 0 ' + grande + ' ' + (s > 0 ? 1 : 0) + ' ' + n(bx) + ' ' + n(by) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
      '<polygon points="' + n(pt[0]) + ',' + n(pt[1]) + ' ' + n(bx + Math.cos(tg - Math.PI / 2) * c * 0.6) + ',' + n(by + Math.sin(tg - Math.PI / 2) * c * 0.6) + ' ' + n(bx - Math.cos(tg - Math.PI / 2) * c * 0.6) + ',' + n(by - Math.sin(tg - Math.PI / 2) * c * 0.6) + '" fill="' + color + '"/>';
  }

  /* Marcas: bien (círculo verde con ✓) y mal (círculo rojo con ✗). s: escala */
  function ok(x, y, s){
    return g(T(x, y) + " scale(" + (s || 1) + ")", '<circle r="17" fill="' + C.verde + '" stroke="#fff" stroke-width="3"/><path d="M-8 0l5.5 6 10-12" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>');
  }
  function mal(x, y, s){
    return g(T(x, y) + " scale(" + (s || 1) + ")", '<circle r="17" fill="' + C.rojo + '" stroke="#fff" stroke-width="3"/><path d="M-7-7l14 14M7-7l-14 14" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>');
  }

  /* Mano que agarra un mango. (x, y): centro del puño · ang: dirección del mango (grados).
     op.brazo: hacia dónde sale el antebrazo, en grados respecto al mango (por defecto 100: hacia abajo)
     op.largo: largo del antebrazo (110) · op.guante: true = con guante · op.pulgar: false = sin pulgar
     op.manga: false = sin manga de la ropa de trabajo */
  function mano(x, y, ang, op){
    op = op || {};
    var piel = op.guante ? "hg" : "hp";
    var ba = (op.brazo === undefined ? 100 : op.brazo) * Math.PI / 180, lb = op.largo || 110;
    var ex = Math.cos(ba) * lb, ey = Math.sin(ba) * lb, nx = -Math.sin(ba), ny = Math.cos(ba);
    var k = op.manga === false ? 1 : 0.5, mx = ex * k, my = ey * k;
    var brazo = poly([[nx * 12, ny * 12], [mx + nx * 14, my + ny * 14], [mx - nx * 14, my - ny * 14], [-nx * 12, -ny * 12]], piel);
    if (op.manga !== false) brazo += poly([[mx + nx * 17, my + ny * 17], [ex + nx * 20, ey + ny * 20], [ex - nx * 20, ey - ny * 20], [mx - nx * 17, my - ny * 17]], "hx");
    var puno = '<rect x="-15" y="-16" width="30" height="32" rx="11" class="' + piel + '"/>' +
      linea(-7.5, 1, -7.5, 14, C.tinta, 1.4) + linea(0, 1, 0, 15, C.tinta, 1.4) + linea(7.5, 1, 7.5, 14, C.tinta, 1.4) +
      (op.pulgar === false ? '' : '<ellipse cx="1" cy="-13" rx="12.5" ry="5.5" class="' + piel + '"/>');
    return g(T(x, y) + " " + R(ang), brazo + puno);
  }

  /* Chispas que salen de (x, y) hacia «ang» grados, abiertas «abre» grados. t: segundos (para que se muevan) */
  function chispas(x, y, ang, abre, t, num, largo){
    var s = ""; num = num || 16; largo = largo || 80;
    for (var i = 0; i < num; i++){
      var h = azar(i, 1), h2 = azar(i, 2), f = (t * 2.4 + h) % 1;
      var a = (ang + (h2 - 0.5) * abre) * Math.PI / 180, d0 = f * largo, d1 = d0 + 7 + 9 * h, cae = f * f * 22;
      s += linea(x + Math.cos(a) * d0, y + Math.sin(a) * d0 + cae, x + Math.cos(a) * d1, y + Math.sin(a) * d1 + cae, i % 3 ? C.chispa : C.naranja, 2.4);
    }
    return s;
  }
  /* Virutas o trocitos que caen desde (x, y). color opcional */
  function virutas(x, y, t, num, color){
    var s = ""; num = num || 8;
    for (var i = 0; i < num; i++){
      var h = azar(i, 3), f = (t * 1.6 + h) % 1;
      var px = x + (azar(i, 4) - 0.5) * 40 + (azar(i, 5) - 0.5) * 30 * f, py = y + f * 70;
      s += '<path d="M' + n(px) + ' ' + n(py) + 'q4-5 8 0" fill="none" stroke="' + (color || C.aceroD) + '" stroke-width="2.2" stroke-linecap="round" transform="' + R(f * 400 + h * 90, px + 4, py) + '"/>';
    }
    return s;
  }
  /* Rayas de golpe alrededor de (x, y). ang: hacia dónde se abren (por defecto -90, hacia arriba) */
  function golpe(x, y, s, ang){
    s = s || 1; ang = ang === undefined ? -90 : ang;
    var r = "";
    for (var k = 0; k < 5; k++){
      var a = (ang - 60 + k * 30) * Math.PI / 180;
      r += linea(x + Math.cos(a) * 14 * s, y + Math.sin(a) * 14 * s, x + Math.cos(a) * 28 * s, y + Math.sin(a) * 28 * s, C.naranja, 3.4);
    }
    return r;
  }
  /* Vibración: desplazamiento pequeño que cambia muy deprisa */
  function vibra(t, a){ return Math.sin(t * 97) * a + Math.sin(t * 61) * a * 0.5; }
  /* Soplo de aire: rayas azules que salen de (x, y) hacia «ang» */
  function aire(x, y, ang, t, num, largo){
    var s = ""; num = num || 6; largo = largo || 70;
    for (var i = 0; i < num; i++){
      var f = (t * 2 + azar(i, 6)) % 1, a = (ang + (azar(i, 7) - 0.5) * 24) * Math.PI / 180, d0 = f * largo;
      s += linea(x + Math.cos(a) * d0, y + Math.sin(a) * d0, x + Math.cos(a) * (d0 + 14), y + Math.sin(a) * (d0 + 14), C.aire, 3, ' opacity="' + n(1 - f * 0.7) + '"');
    }
    return s;
  }

  /* Círculo de detalle (lupa): «dentro» se dibuja recortado en el círculo. desde: [x, y] de lo que se amplía */
  var nLupa = 0;
  function lupa(cx, cy, r, dentro, desde){
    var id = "lupa" + (nLupa++), s = "";
    if (desde){
      var a = Math.atan2(desde[1] - cy, desde[0] - cx);
      s += '<circle cx="' + n(desde[0]) + '" cy="' + n(desde[1]) + '" r="13" fill="none" stroke="' + C.tinta + '" stroke-width="2" stroke-dasharray="4 3"/>' +
        linea(cx + Math.cos(a) * r, cy + Math.sin(a) * r, desde[0] - Math.cos(a) * 13, desde[1] - Math.sin(a) * 13, C.tinta, 2, ' stroke-dasharray="4 3"');
    }
    return s + '<clipPath id="' + id + '"><circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '"/></clipPath>' +
      '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="#fff"/>' +
      '<g clip-path="url(#' + id + ')">' + dentro + '</g>' +
      '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="none" stroke="' + C.tinta + '" stroke-width="3"/>';
  }

  /* Banco de trabajo: encimera en y, de x0 a x1 */
  function banco(y, x0, x1){
    x0 = x0 === undefined ? -10 : x0; x1 = x1 === undefined ? W + 10 : x1;
    return rect(x0, y + 16, x1 - x0, H - y, "hwd") + rect(x0, y, x1 - x0, 16, "hw");
  }
  /* Tornillo de banco visto de lado, sobre la encimera (y). x: centro entre las mordazas.
     abre: separación entre mordazas · giro: ángulo de la palanca (grados, para animarla) · blandas: mordazas blandas */
  function tornilloBanco(x, y, abre, giro, blandas){
    var a = abre / 2, top = y - 96, s = "";
    s += rect(x - a - 40, y - 50, (x + a + 40) - (x - a - 40), 14, "hsd");           // guía
    s += rect(x - 92, y - 12, 150, 12, "hsd", 2);                                       // base
    s += path("M" + (x - a - 34) + " " + (y - 12) + "V" + top + "H" + (x - a) + "V" + (y - 44) + "H" + (x - a - 8) + "V" + (y - 12) + "Z", "ha");  // mordaza fija
    s += rect(x - a - 76, y - 62, 42, 20, "ha", 3);                                     // yunque
    s += path("M" + (x + a) + " " + top + "H" + (x + a + 34) + "V" + (y - 36) + "H" + (x + a) + "Z", "ha");   // mordaza móvil
    s += rect(x + a + 34, y - 64, 40, 10, "hs");                                        // husillo
    var hx = x + a + 78, hy = y - 59, l = 34 * Math.cos(giro * Math.PI / 180);
    s += linea(hx, hy - l, hx, hy + l, C.tinta, 9) + linea(hx, hy - l, hx, hy + l, C.acero, 5);
    s += circ(hx, hy - l, 6, "hsd") + circ(hx, hy + l, 6, "hsd") + circ(hx, hy, 8, "hs");
    if (blandas){
      s += path("M" + (x - a - 36) + " " + (top - 5) + "H" + (x - a) + "V" + (top + 28) + "H" + (x - a - 5) + "V" + top + "H" + (x - a - 36) + "Z", "hsl");
      s += path("M" + (x + a + 36) + " " + (top - 5) + "H" + (x + a) + "V" + (top + 28) + "H" + (x + a + 5) + "V" + top + "H" + (x + a + 36) + "Z", "hsl");
    } else {
      s += rect(x - a - 6, top, 6, 22, "hs") + rect(x + a, top, 6, 22, "hs");
    }
    return s;
  }

  /* ---------- motor ---------- */
  var DEFS = '<defs><pattern id="ray" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#7d8a96" stroke-width="1.3"/></pattern></defs>';
  function insignias(num, p, malos){
    var s = "";
    for (var k = 1; k <= num; k++){
      var x = 26 + 34 * (k - 1), y = 26, act = k === p, m = malos.indexOf(k) >= 0;
      var fill = act ? (m ? C.rojo : C.naranja) : "#fff";
      var borde = act ? (m ? "#8f1f1f" : C.naranjaD) : (m ? C.rojo : "#c4ccd4");
      var letra = act ? (m ? "#fff" : C.tinta) : (m ? C.rojo : C.gris);
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (act ? 15 : 13) + '" fill="' + fill + '" stroke="' + borde + '" stroke-width="2"/>' +
        '<text x="' + x + '" y="' + (y + (act ? 6 : 5)) + '" text-anchor="middle" font-size="' + (act ? 17 : 15) + '" fill="' + letra + '">' + k + '</text>';
    }
    return s;
  }
  function info(esc){
    return { dur: esc.pasos.reduce(function(a, b){ return a + b; }, 0), fps: esc.fps || 10,
             fin: esc.fin === undefined ? 0.8 : esc.fin, w: W, h: H, colores: esc.colores || 80 };
  }
  function cuadro(esc, t){
    var acc = 0, p = esc.pasos.length, u = 1;
    for (var i = 0; i < esc.pasos.length; i++){
      if (t < acc + esc.pasos[i]){ p = i + 1; u = (t - acc) / esc.pasos[i]; break; }
      acc += esc.pasos[i];
    }
    nLupa = 0;
    return DEFS + '<rect width="' + W + '" height="' + H + '" fill="' + C.fondo + '"/>' + esc.pintar(t, p, u) + insignias(esc.pasos.length, p, esc.mal || []);
  }

  return { W: W, H: H, C: C, clamp: clamp, lerp: lerp, suave: suave, tramo: tramo, lin: lin, azar: azar, n: n,
    g: g, T: T, R: R, rect: rect, circ: circ, path: path, poly: poly, linea: linea, discontinua: discontinua,
    flecha: flecha, arco: arco, ok: ok, mal: mal, mano: mano, chispas: chispas, virutas: virutas, golpe: golpe,
    vibra: vibra, aire: aire, lupa: lupa, banco: banco, tornilloBanco: tornilloBanco, info: info, cuadro: cuadro };
})();
