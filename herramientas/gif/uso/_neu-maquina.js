/* Dibujos que comparten las escenas de las herramientas neumáticas. Se cargan con usa: ["_neu-maquina"].
   Ojo: este archivo se carga DESPUÉS de la escena, así que N solo se puede usar dentro de pintar().

   N.pistola(op)       cuerpo de máquina de pistola (azul, empuñadura negra) con la salida en (0, 0) mirando a la derecha.
                       op.gatillo: 0 suelto → 1 apretado
                       N.PUNO: centro de la empuñadura · N.ANG_PUNO: ángulo para E.mano · N.ENTRADA / N.ANG_ENTRADA: toma de aire
   N.taladro(gat, fase)        taladro de pistola con portabrocas y broca (punta en x = N.PUNTA)
   N.taladroV(x, ty, op)       taladro vertical con la punta en (x, ty), mano, manguera (op.sc, op.gat, op.fase, op.arriba)
   N.punto(x, y, ang, p, esc)   pasa el punto p = [px, py] de una máquina dibujada en translate(x y) rotate(ang) scale(esc) a la escena
   N.manguera(x, y, ang, hasta, op)   enchufe rápido en (x, y) que sale hacia «ang» grados + manguera amarilla hasta «hasta» = [x, y]
                       op.fin: dirección en la que llega la manguera a «hasta» (90 = hacia abajo) · op.k1, op.k2: curvatura
                       op.suelto: distancia a la que está desenchufado (0 = enchufado)
                       op.sube: true = curva corta y recta hacia arriba hasta salir por el borde («hasta» no se usa)
                       op.baja: true = lo mismo hacia abajo
   N.giro(cx, cy, rx, ry, a0, a1, color, w)   flecha de giro en elipse (un giro visto de lado). 90 = la parte de delante
   N.cabeza(x, y, op)  cabeza de perfil mirando a la derecha, centro en (x, y). op.gafas: 0 (en la frente) → 1 (puestas)
                       op.mascarilla: true · op.cuerpo: false = sin hombros */
var N = (function(){
  var C = E.C;

  function punto(x, y, ang, p, esc){
    var a = ang * Math.PI / 180, k = esc || 1;
    return [x + (p[0] * Math.cos(a) - p[1] * Math.sin(a)) * k, y + (p[0] * Math.sin(a) + p[1] * Math.cos(a)) * k];
  }

  /* Enchufe rápido (en local, sale hacia +x desde 0): racor macho de la máquina + acoplamiento con su casquillo */
  function enchufe(d){
    d = d || 0;
    var s = E.rect(0, -6, 8, 12, "hsd", 1) + E.rect(7, -4, 10 + Math.min(d, 6), 8, "hs");   // racor macho
    s += E.g(E.T(d, 0),
      E.rect(14, -8.5, 21, 17, "hsl", 3) + E.path("M18.5 -6.5v13M23 -6.5v13M27.5 -6.5v13", "hf") +   // casquillo moleteado
      E.rect(34, -6.5, 8, 13, "hs", 1) + E.rect(41, -4.5, 6, 9, "hs", 1));                     // cuerpo y espiga
    return s;
  }
  function manguera(x, y, ang, hasta, op){
    op = op || {};
    var a = ang * Math.PI / 180, d = op.suelto || 0, L = 45 + d;
    var sx = x + Math.cos(a) * L, sy = y + Math.sin(a) * L;
    var k1 = op.k1 || 60, k2 = op.k2 || 70, f = (op.fin === undefined ? 90 : op.fin) * Math.PI / 180;
    hasta = hasta || [0, 0];
    var d1 = "M" + E.n(sx) + " " + E.n(sy) + "C" + E.n(sx + Math.cos(a) * k1) + " " + E.n(sy + Math.sin(a) * k1) + " " +
      E.n(hasta[0] - Math.cos(f) * k2) + " " + E.n(hasta[1] - Math.sin(f) * k2) + " " + E.n(hasta[0]) + " " + E.n(hasta[1]);
    if (op.sube){   // curva corta y luego recta hacia arriba hasta salir: si la máquina se mueve, el GIF pesa mucho menos
      var qx = sx + Math.cos(a) * k1, qy = sy + Math.sin(a) * k1;
      d1 = "M" + E.n(sx) + " " + E.n(sy) + "Q" + E.n(qx) + " " + E.n(qy) + " " + E.n(qx) + " " + E.n(qy - k1) + "V-30";
    }
    if (op.baja){   // lo mismo, pero hacia abajo
      var bx = sx + Math.cos(a) * k1, by = sy + Math.sin(a) * k1;
      d1 = "M" + E.n(sx) + " " + E.n(sy) + "Q" + E.n(bx) + " " + E.n(by) + " " + E.n(bx) + " " + E.n(by + k1) + "V370";
    }
    return '<path d="' + d1 + '" fill="none" stroke="' + C.tinta + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="' + d1 + '" fill="none" stroke="' + C.laton + '" stroke-width="8.5" stroke-linecap="round"/>' +
      E.g(E.T(x, y) + " " + E.R(ang), enchufe(d));
  }

  /* Máquina de pistola: carcasa azul de x = -150 a 0, empuñadura negra hacia abajo */
  var PUNO = [-117, 60], ANG_PUNO = -82, ENTRADA = [-125, 108], ANG_ENTRADA = 98;
  function pistola(op){
    op = op || {};
    var g = op.gatillo || 0, s = "";
    s += E.rect(-97 - 7 * g, 25, 11, 22, "hsd", 4);                                              // gatillo
    s += E.path("M-130 16L-93 16L-106 98Q-108 108-118 108L-132 108Q-144 108-142 98Z", "hn");   // empuñadura
    s += E.path("M-120 30l-4 58", "hf", ' stroke="#59606e"');
    s += E.path("M-142 -16Q-142 -22-136 -22H-30Q-12 -22-12 -8V8Q-12 22-30 22H-136Q-142 22-142 16Z", "ha");   // carcasa
    s += E.rect(-151, -17, 11, 34, "hn", 4);                                                     // tapa de atrás (escape)
    s += E.path("M-70 -11h26M-70 -3h26M-70 5h26", "hf");                                        // rejilla
    s += E.rect(-17, -13, 17, 26, "hsd", 2);                                                     // nariz
    return s;
  }

  /* Taladro de pistola (salida en 0,0 mirando a +x). gat: gatillo · fase: hace correr las espirales de la broca */
  var PUNTA = 94;
  function taladro(gat, fase, ancho){
    var w = (ancho || 8) / 2, s = pistola({ gatillo: gat });
    s += E.path("M0 -15H13L36 -10V10L13 15H0Z", "hs") + E.path("M5 -14v28M9 -14v28", "hf") + E.rect(35, -w - 2, 5, 2 * w + 4, "hsd", 1);
    var pc = PUNTA - 7 - (w - 4) * 0.6;   // donde empieza el cono de la punta
    s += E.rect(39, -w, pc - 39, 2 * w, "hsl") + E.poly([[pc, -w], [PUNTA, 0], [pc, w]], "hsl");
    for (var k = 0; k < 6; k++){
      var x = 41 + ((k * 8 + fase) % 48 + 48) % 48;
      if (x + w < pc) s += E.linea(x, -w + 0.5, x + w, w - 0.5, C.tinta, 1.3);
    }
    return s;
  }
  /* Taladro vertical (broca hacia abajo) con la punta en (x, ty) + mano en la empuñadura + manguera que sube.
     op.sc: escala (0.8) · op.gat · op.fase · op.arriba: otra mano empujando por arriba */
  function taladroV(x, ty, op){
    op = op || {};
    var sc = op.sc || 0.8, oy = ty - PUNTA * sc, s = "";
    var ent = punto(x, oy, 90, ENTRADA, sc);
    s += manguera(ent[0], ent[1], ANG_ENTRADA + 90, null, { sube: true, k1: 24 });
    s += E.g(E.T(x, oy) + " rotate(90) scale(" + sc + ")", taladro(op.gat || 0, op.fase || 0, op.broca));
    var pu = punto(x, oy, 90, PUNO, sc);
    s += E.mano(pu[0], pu[1], ANG_PUNO + 90, { brazo: 117, largo: 120 });
    if (op.arriba) s += E.mano(x, oy - 151 * sc - 12, 0, { brazo: -70, largo: 110 });
    return s;
  }

  /* Flecha de giro en elipse */
  function giro(cx, cy, rx, ry, a0, a1, color, w){
    color = color || C.naranja; w = w || 3.5;
    var m = 30, pts = [], k;
    for (k = 0; k <= m; k++){
      var a = (a0 + (a1 - a0) * k / m) * Math.PI / 180;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    var fin = pts[m], c = 5 + w * 2.2, j = m - 1;
    while (j > 0 && Math.hypot(pts[j][0] - fin[0], pts[j][1] - fin[1]) < c) j--;
    var an = Math.atan2(fin[1] - pts[j][1], fin[0] - pts[j][0]);
    var bx = fin[0] - Math.cos(an) * c, by = fin[1] - Math.sin(an) * c;
    var lin = pts.slice(0, j + 1).concat([[bx, by]]).map(function(p){ return E.n(p[0]) + "," + E.n(p[1]); }).join(" ");
    return '<polyline points="' + lin + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polygon points="' + E.n(fin[0]) + ',' + E.n(fin[1]) + ' ' + E.n(bx + Math.sin(an) * c * 0.6) + ',' + E.n(by - Math.cos(an) * c * 0.6) + ' ' +
      E.n(bx - Math.sin(an) * c * 0.6) + ',' + E.n(by + Math.cos(an) * c * 0.6) + '" fill="' + color + '"/>';
  }

  /* Cabeza de perfil (mira a la derecha) */
  function cabeza(x, y, op){
    op = op || {};
    var s = "";
    if (op.cuerpo !== false) s += E.path("M-58 120C-56 74-34 62 0 60C34 62 54 74 58 120Z", "hx");    // hombros
    s += E.rect(-16, 26, 28, 40, "hp");                                                                  // cuello
    s += E.path("M-32 -4C-34 -38-6-50 14-46C30-42 36-30 36-16L46 2L36 6C38 14 36 20 32 24C28 34 18 40 4 40C-20 40-30 22-32-4Z", "hp");
    s += E.path("M-33 -2C-38-36-8-54 18-46C30-42 36-34 37-26C24-34 6-34-10-30C-14-18-20-8-33-2Z", "hwd");   // pelo
    s += '<ellipse cx="-12" cy="2" rx="8" ry="11" class="hp"/>' + E.path("M-13 -3q4 4 0 9", "hf");     // oreja
    s += E.path("M34 26q-6 2-10 0", "hf");                                                              // boca
    var gy = E.lerp(-30, 0, op.gafas === undefined ? 0 : op.gafas);
    s += E.circ(22, -2, 2.4, "hl") .replace('class="hl"', 'fill="' + C.tinta + '"');                     // ojo
    if (op.mascarilla){
      s += E.path("M-10 12L22 8", "hl") + E.path("M-10 20L20 26", "hl");                                  // gomas
      s += E.path("M18 4C30 2 44 6 46 10C50 20 42 34 28 36C20 36 16 30 16 22Z", "hb") + E.path("M24 12q8 8 2 20", "hf");
    }
    if (op.gafas !== undefined){
      s += E.path("M-8 " + E.n(gy - 2) + "L14 " + E.n(gy - 6), "", ' fill="none" stroke="' + C.tinta + '" stroke-width="3.5" stroke-linecap="round"');   // patilla
      s += '<rect x="12" y="' + E.n(gy - 12) + '" width="26" height="18" rx="6" fill="#bfe0f7" fill-opacity="0.75" stroke="' + C.azul + '" stroke-width="4"/>';
    }
    return E.g(E.T(x, y), s);
  }

  return { punto: punto, manguera: manguera, enchufe: enchufe, pistola: pistola, taladro: taladro, taladroV: taladroV, PUNTA: PUNTA,
    giro: giro, cabeza: cabeza,
    PUNO: PUNO, ANG_PUNO: ANG_PUNO, ENTRADA: ENTRADA, ANG_ENTRADA: ANG_ENTRADA };
})();
