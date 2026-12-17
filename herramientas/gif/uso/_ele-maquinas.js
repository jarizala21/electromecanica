/* Dibujos comunes de las escenas de herramientas ELÉCTRICAS (los cargan con usa: ["_ele-maquinas"]).
   OJO: este archivo se carga DESPUÉS de la escena; usa ELE solo dentro de pintar() o de funciones.
   Máquinas en azul (ha) con empuñaduras negras (hn). Todo en coordenadas propias de cada máquina:
   colócala con E.g(E.T(x, y) + " " + E.R(giro), ELE.pistola({...}) + E.mano(...)).

   ELE.pistola(op)   taladro / atornillador con empuñadura de pistola. Origen (0, 0) = punta del portabrocas,
                     apunta hacia +x y la empuñadura queda abajo (+y).
       op.tipo: "taladro" (portabrocas + anillo de embrague) · "impacto" (porta-puntas corto)
       op.cable: true = con cable (si no, con batería) · op.cableA: [x, y] punto final del cable (coordenadas propias)
       op.gatillo: 0…1 (apretado) · op.fase: giro del portabrocas (grados) · op.broca: largo de la broca
       op.punta: largo de una punta de atornillar · op.anillo: giro del anillo de embrague (grados)
       Mano en la empuñadura: E.mano(ELE.MANO[0], ELE.MANO[1], -85, { brazo: … })
   ELE.amoladora(op) amoladora vista de lado, disco en el plano del dibujo. Origen = centro del disco,
                     cuerpo hacia -x, empuñadura lateral hacia arriba (-y).
       op.fase: giro del disco · op.borroso: true = gira muy deprisa (sin marcas) · op.lateral: 0…1 (cuánto está roscada la empuñadura lateral; 1 = puesta)
       op.protector: giro del protector (0 = en su sitio) · op.cable / op.cableA como en la pistola · op.bateria
       Manos: cuerpo en ELE.AM_CUERPO (ang 0) · empuñadura lateral en ELE.AM_LATERAL (ang -90)
   ELE.giroEje(cx, cy, rx, ry, a0, a1, color, w)   flecha de giro en elipse (giro alrededor de un eje vertical)
   ELE.giroDisco(cx, cy, r, fase, n)                flechas de giro alrededor de un disco
   ELE.calor(x, y, ang, t, largo, num)               ondas de aire caliente que salen de (x, y) hacia «ang» */
var ELE = (function(){
  var C = E.C;
  function n(x){ return E.n(x); }

  /* Ribetes de un cilindro que gira alrededor del eje x (portabrocas): parecen moverse al cambiar la fase */
  function ribetes(x0, x1, r, fase, color){
    var s = "";
    for (var k = 0; k < 6; k++){
      var a = (fase + k * 60) * Math.PI / 180;
      if (Math.cos(a) > 0.15) s += E.linea(x0, Math.sin(a) * r, x1, Math.sin(a) * r, color || "#6b7383", 1.6);
    }
    return s;
  }
  /* Broca helicoidal de 0 a L (diámetro d): las estrías se desplazan con la fase */
  function broca(L, d, fase, widia){
    var h = d / 2, s = E.rect(-4, -h, L - 2, d, "hs");
    var paso = 11, off = ((fase || 0) / 360 * paso) % paso;
    if (off < 0) off += paso;
    for (var x = 4 + off - paso; x < L - 10; x += paso){
      if (x < 2) continue;
      s += E.linea(x, -h + 1, x + 6, h - 1, C.tinta, 1.4);
    }
    if (widia) s += E.poly([[L - 6, -h - 2], [L + 2, -h - 2], [L + 7, 0], [L + 2, h + 2], [L - 6, h + 2]], "hy");
    else s += E.poly([[L - 6, -h], [L + 4, 0], [L - 6, h]], "hs");
    return s;
  }
  /* Punta de atornillar (estrella) de 0 a L */
  function punta(L){
    return E.rect(-4, -4, L - 6, 8, "hs") + E.linea(4, 0, L - 12, 0, C.aceroD, 1.4) +
      E.poly([[L - 10, -4], [L, -2.2], [L, 2.2], [L - 10, 4]], "hs") + E.linea(L - 9, 0, L, 0, C.tinta, 1.2);
  }
  /* Cable: sale de (x0, y0) y llega a (x1, y1) con una curva */
  function cable(x0, y0, x1, y1, curva){
    var c = curva === undefined ? 40 : curva;
    var d = "M" + n(x0) + " " + n(y0) + "C" + n(x0 - c * 0.3) + " " + n(y0 + c) + " " + n(x1 + c) + " " + n(y1 - c * 0.2) + " " + n(x1) + " " + n(y1);
    return '<path d="' + d + '" fill="none" stroke="' + C.tinta + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + C.negro + '" stroke-width="5.5" stroke-linecap="round"/>';
  }
  /* Batería con la parte de arriba en (x, y), ancho w */
  function bateria(x, y, w){
    return E.rect(x, y, w, 24, "hn", 4) + E.rect(x + w - 12, y + 6, 8, 10, "hsd", 2) +
      E.rect(x + 8, y + 9, 4, 4, "hv") + E.rect(x + 15, y + 9, 4, 4, "hv") + E.rect(x + 22, y + 9, 4, 4, "hv");
  }

  /* ---------- taladro / atornillador de pistola ---------- */
  var MANO = [-92, 52];
  function pistola(op){
    op = op || {};
    var s = "", imp = op.tipo === "impacto", fase = op.fase || 0, g = (op.gatillo || 0) * 5;
    // lo que va en el portabrocas (detrás del portabrocas, para que entre en él)
    if (op.broca) s += broca(op.broca, 8, fase * 1, op.widia);
    if (op.punta) s += punta(op.punta);
    // empuñadura y gatillo (debajo del cuerpo)
    s += E.rect(-74 - g, 24, 10, 22, "hn", 4);
    if (op.cable){
      s += E.path("M-104 16H-74L-80 82Q-82 92-92 92H-100Q-110 92-110 82Z", "hn");
      s += cable(-100, 100, op.cableA ? op.cableA[0] : -160, op.cableA ? op.cableA[1] : 190, op.curva);
      s += E.path("M-106 86L-94 86L-96 104H-104Z", "hn");
    } else {
      s += E.path("M-104 16H-74L-80 84H-110Z", "hn");
      s += E.rect(-124, 82, 60, 11, "ha", 3) + bateria(-126, 93, 64);
    }
    // cuerpo (motor)
    if (imp){
      s += E.path("M-30-16V16L-52 22H-112Q-126 22-126 8V-10Q-126-26-110-26H-52Z", "ha");
      s += E.rect(-30, -11, 18, 22, "hn", 3) + E.rect(-12, -6, 12, 12, "hs", 2);
      s += ribetes(-28, -14, 8, fase, "#6b7383");
    } else {
      s += E.path("M-42-20V18L-60 23H-116Q-130 23-130 8V-10Q-130-27-114-27H-60Z", "ha");
      // anillo de embrague con marcas
      s += E.rect(-44, -17, 14, 34, "hsd", 3);
      var a0 = op.anillo || 0;
      for (var k = 0; k < 7; k++){
        var a = (a0 + k * 26) * Math.PI / 180;
        if (Math.cos(a) > 0.2) s += E.linea(-41, Math.sin(a) * 14, -33, Math.sin(a) * 14, "#fff", 1.6);
      }
      s += E.rect(-30, -13, 20, 26, "hn", 3) + ribetes(-28, -12, 10, fase);
      s += E.poly([[-10, -11], [0, -6], [0, 6], [-10, 11]], "hs");
    }
    // rejillas de ventilación y selector
    s += E.linea(-120, -12, -116, 6, C.tinta, 1.6) + E.linea(-113, -12, -109, 6, C.tinta, 1.6) + E.linea(-106, -12, -102, 6, C.tinta, 1.6);
    s += E.rect(-90, -31, 18, 6, "hsd", 2);
    s += E.circ(-70, 14, 4, "hsd");
    return s;
  }

  /* ---------- amoladora ---------- */
  var AM_CUERPO = [-104, 0], AM_LATERAL = [0, -64];
  function amoladora(op){
    op = op || {};
    var s = "", fase = op.fase || 0, lat = op.lateral === undefined ? 1 : op.lateral, prot = op.protector || 0;
    // cable o batería por detrás
    if (op.bateria) s += E.rect(-186, -14, 34, 28, "hn", 4) + E.rect(-160, -10, 6, 20, "hsd", 2);
    else if (op.cable !== false){
      s += cable(-160, 2, op.cableA ? op.cableA[0] : -230, op.cableA ? op.cableA[1] : 150, op.curva);
      s += E.path("M-150-6L-168-4V8L-150 10Z", "hn");
    }
    // cuerpo: motor azul y empuñadura de atrás negra
    s += E.path("M-14-15H-96L-104-13V13L-96 15H-14Z", "ha");
    s += E.path("M-104-13Q-110-15-120-14H-146Q-154-14-154-6V6Q-154 14-146 14H-120Q-110 15-104 13Z", "hn");
    s += E.linea(-80, -9, -80, 9, C.tinta, 1.4) + E.linea(-73, -9, -73, 9, C.tinta, 1.4) + E.linea(-66, -9, -66, 9, C.tinta, 1.4);
    s += E.rect(-60, -19, 22, 6, "hsd", 2);   // interruptor
    // empuñadura lateral (detrás del disco): sube roscándose
    var ly = (1 - lat) * -46;
    s += E.g(E.T(0, ly), E.rect(-4, -26, 8, 12, "hs") + E.path("M-9-26V-80Q-9-88 0-88Q9-88 9-80V-26Z", "hn") +
      E.linea(-4, -36, 4, -36, "#6b7383", 1.6) + E.linea(-4, -46, 4, -46, "#6b7383", 1.6) + E.linea(-4, -56, 4, -56, "#6b7383", 1.6));
    // cabezal
    s += E.path("M-22-17H10Q18-17 18-9V9Q18 17 10 17H-22Z", "hsd");
    // disco con marcas que giran
    s += E.circ(0, 0, 38, "hn");
    s += '<circle r="31" fill="none" stroke="#59606e" stroke-width="1.4"/>';
    if (op.borroso) s += '<circle r="22" fill="none" stroke="#59606e" stroke-width="12"/>';   // gira tan deprisa que no se ven las marcas
    else for (var k = 0; k < 3; k++){
      var a = (fase + k * 120) * Math.PI / 180;
      s += E.linea(Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 30, Math.sin(a) * 30, "#8d99a6", 3);
    }
    s += E.circ(0, 0, 10, "hs") + E.circ(0, 0, 4, "hsd");
    // protector: media corona en la mitad de atrás y de arriba
    s += E.g(E.R(prot), '<path d="M' + n(-44 * Math.cos(Math.PI / 4)) + ' ' + n(44 * Math.sin(Math.PI / 4)) +
      ' A44 44 0 0 1 ' + n(44 * Math.cos(Math.PI / 4)) + ' ' + n(-44 * Math.sin(Math.PI / 4)) +
      ' L' + n(29 * Math.cos(Math.PI / 4)) + ' ' + n(-29 * Math.sin(Math.PI / 4)) +
      ' A29 29 0 0 0 ' + n(-29 * Math.cos(Math.PI / 4)) + ' ' + n(29 * Math.sin(Math.PI / 4)) + 'Z" class="hsl"/>');
    return s;
  }

  /* ---------- flechas de giro y calor ---------- */
  function giroEje(cx, cy, rx, ry, a0, a1, color, w){
    color = color || C.naranja; w = w || 4;
    var pts = [], N = 18;
    for (var i = 0; i <= N; i++){
      var a = (a0 + (a1 - a0) * i / N) * Math.PI / 180;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    var fin = pts[N], ant = pts[N - 2], ang = Math.atan2(fin[1] - ant[1], fin[0] - ant[0]), c = 5 + w * 2.2;
    var bx = fin[0] - Math.cos(ang) * c * 0.7, by = fin[1] - Math.sin(ang) * c * 0.7;
    var d = "M" + pts.slice(0, N - 1).map(function(p){ return n(p[0]) + " " + n(p[1]); }).join("L");
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      E.poly([[fin[0] + Math.cos(ang) * c * 0.4, fin[1] + Math.sin(ang) * c * 0.4],
              [bx + Math.sin(ang) * c * 0.6, by - Math.cos(ang) * c * 0.6],
              [bx - Math.sin(ang) * c * 0.6, by + Math.cos(ang) * c * 0.6]], "").replace('class=""', 'fill="' + color + '"');
  }
  function giroDisco(cx, cy, r, fase, num){
    var s = ""; num = num || 2;
    for (var k = 0; k < num; k++){
      var a = fase + k * 360 / num;
      s += E.arco(cx, cy, r, a, a + 70, C.naranja, 4);
    }
    return s;
  }
  function calor(x, y, ang, t, largo, num){
    var s = ""; largo = largo || 90; num = num || 5;
    var a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux;
    for (var i = 0; i < num; i++){
      var f = (t * 1.4 + i / num) % 1, d0 = f * largo, lado = (i - (num - 1) / 2) * 9 * (0.6 + f);
      var pts = [];
      for (var k = 0; k <= 6; k++){
        var d = d0 + k * 4, o = Math.sin(k * 1.4 + t * 9 + i) * 4 + lado;
        pts.push(n(x + ux * d + vx * o) + " " + n(y + uy * d + vy * o));
      }
      s += '<path d="M' + pts.join("L") + '" fill="none" stroke="' + (i % 2 ? "#e8590c" : C.naranja) + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="' + n(1 - f * 0.8) + '"/>';
    }
    return s;
  }

  return { pistola: pistola, MANO: MANO, amoladora: amoladora, AM_CUERPO: AM_CUERPO, AM_LATERAL: AM_LATERAL,
    broca: broca, punta: punta, cable: cable, bateria: bateria, ribetes: ribetes,
    giroEje: giroEje, giroDisco: giroDisco, calor: calor };
})();
