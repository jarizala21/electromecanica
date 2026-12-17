/* Amoladora neumática: cómo se corta con disco.
   1 sin aire: disco correcto, protector bien puesto y luego se enchufa · 2 con las dos manos
   3 chispas hacia el suelo, lejos de las personas · 4 suelta la palanca y espera a que el disco pare antes de dejarla */
(function(){
  var B = 276, X = 318, R = 46;        // encimera, eje del disco y radio del disco
  var RT = 26;                        // radio del tubo que se corta (visto de frente, cortado)
  var Y = B - 2 * RT - R + 14;        // centro del disco cuando corta
  var CORTE = [X + 8, B - 2 * RT + 2]; // por donde salen las chispas

  /* Amoladora con el centro del disco en (0, 0), cuerpo hacia la izquierda.
     op.disco: desplazamiento del disco (0 = puesto) · op.prot: giro del protector (0 = bien puesto)
     op.palanca: 0 suelta → 1 apretada · op.giro: ángulo de las marcas del disco · op.tuerca: giro de la tuerca */
  function amoladora(op){
    var s = "", pal = op.palanca || 0;
    s += E.g(E.R(14 * (1 - pal), -200, 15), E.path("M-200 13H-146Q-142 13-142 17V21H-200Z", "hsd"));       // palanca
    s += E.path("M-205 -14Q-210 -14-210 -8V8Q-210 14-205 14H-140V-14Z", "hn");                              // empuñadura de atrás
    s += E.path("M-141 -18H-40Q-26 -18-26 -4V8Q-26 18-40 18H-141Z", "ha") + E.path("M-120 -8h40M-120 0h40M-120 8h40", "hf");
    s += E.rect(-16, -104, 16, 82, "hn", 7);                                                                    // empuñadura lateral
    s += E.path("M-34 -24H8Q20 -24 20 -12V14Q20 24 8 24H-34Z", "hs");                                           // cabeza
    s += E.g(E.R(op.prot || 0), '<path d="M' + E.n(-(R + 8) * Math.cos(Math.PI / 4)) + ' ' + E.n((R + 8) * Math.sin(Math.PI / 4)) +
      'A' + (R + 8) + ' ' + (R + 8) + ' 0 0 1 ' + E.n((R + 8) * Math.cos(Math.PI / 4)) + ' ' + E.n(-(R + 8) * Math.sin(Math.PI / 4)) + 'Z" class="hsl"/>');   // protector
    if (op.disco !== null){
      var d = op.disco || 0;
      var mk = "";
      for (var k = 0; k < 3; k++){
        var a = ((op.giro || 0) + k * 120) * Math.PI / 180;
        mk += E.linea(d + Math.cos(a) * 27, Math.sin(a) * 27, d + Math.cos(a) * 40, Math.sin(a) * 40, "#5b6470", 3);
      }
      s += E.circ(d, 0, R, "hsd") + mk + E.circ(d, 0, 20, "hsl");
    }
    if (!op.disco){
      var tr = E.R(op.tuerca || 0);
      s += E.g(tr, E.circ(0, 0, 9, "hs") + E.circ(-4, 0, 1.8, "hn") + E.circ(4, 0, 1.8, "hn"));
    } else s += E.circ(0, 0, 5, "hs");
    return s;
  }
  var ENT = [-210, 0];      // toma de aire (atrás)
  /* Amoladora en (x, y) girada «ang», con manguera y (si manos) las dos manos */
  function maquina(x, y, ang, op, manos){
    var s = "", e = N.punto(x, y, ang, ENT);
    s += N.manguera(e[0], e[1], 180 + ang, [-20, y + 120], { fin: 150, k1: 30, k2: 60, suelto: op.suelto || 0 });
    s += E.g(E.T(x, y) + " " + E.R(ang), amoladora(op));
    if (manos){
      var m1 = N.punto(x, y, ang, [-172, 0]), m2 = N.punto(x, y, ang, [-8, -84]);
      s += E.mano(m1[0], m1[1], ang, { brazo: 120, largo: 120 });
      s += E.mano(m2[0], m2[1], ang - 90, { brazo: -70, largo: 120 });
    }
    return s;
  }
  /* Tubo cuadrado visto de frente (por su boca), con la ranura del corte */
  function perfil(){
    return E.rect(X - 36, B - 2 * RT, 72, 2 * RT, "hs", 3) + '<rect x="' + (X - 27) + '" y="' + (B - 2 * RT + 9) + '" width="54" height="' + (2 * RT - 18) + '" fill="#5b6470" stroke="' + E.C.tinta + '" stroke-width="2"/>' +
      '<rect x="' + (X - 3) + '" y="' + (B - 2 * RT - 1) + '" width="6" height="11" fill="#3a414d"/>';
  }
  function persona(x){
    var s = E.path("M" + (x - 22) + " 330V232H" + (x + 22) + "V330Z", "hx") + E.linea(x, 240, x, 330, E.C.tinta, 2);
    s += E.path("M" + (x - 28) + " 236V150Q" + (x - 28) + " 132 " + (x - 10) + " 132H" + (x + 10) + "Q" + (x + 28) + " 132 " + (x + 28) + " 150V236Z", "hx");
    s += E.circ(x, 108, 20, "hp") + E.path("M" + (x - 20) + " 104Q" + (x - 18) + " 84 " + x + " 86Q" + (x + 20) + " 86 " + (x + 20) + " 102Q" + (x + 4) + " 94 " + (x - 20) + " 104Z", "hwd");
    return s;
  }
  function reloj(x, y, f){
    var a = (f * 360 - 90) * Math.PI / 180;
    return E.circ(x, y, 22, "hb") + E.rect(x - 5, y - 30, 10, 6, "hs", 2) + E.linea(x, y, x + Math.cos(a) * 15, y + Math.sin(a) * 15, E.C.tinta, 3) + E.circ(x, y, 3, "hn") +
      '<path d="M' + x + ' ' + (y - 18) + 'A18 18 0 ' + (f > 0.5 ? 1 : 0) + ' 1 ' + E.n(x + Math.cos(a) * 18) + ' ' + E.n(y + Math.sin(a) * 18) + 'L' + x + ' ' + y + 'Z" fill="' + E.C.naranja + '" opacity="0.45"/>';
  }

  ESCENA({
    pasos: [3.0, 2.2, 2.8, 2.8],
    mal: [],
    colores: 64,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = E.banco(B), giro;
      if (p === 1){
        var X1 = 350, Y1 = 150;
        var dsc = 100 * (1 - E.tramo(u, 0, 0.28)), tu = E.tramo(u, 0.3, 0.48) * 300, pr = 140 * (1 - E.tramo(u, 0.5, 0.7)), su = 26 * (1 - E.tramo(u, 0.74, 0.86));
        s += maquina(X1, Y1, 0, { disco: dsc, prot: pr, tuerca: tu, palanca: 0, suelto: su }, false);
        if (u < 0.28) s += E.flecha(X1 + dsc + 30, Y1 - 70, X1 + dsc - 20, Y1 - 70, E.C.naranja, 4);
        if (u > 0.3 && u < 0.5) s += E.arco(X1, Y1, 22, -60, 200, E.C.naranja, 4);
        if (u > 0.5 && u < 0.72) s += E.arco(X1, Y1, R + 22, 60, -20, E.C.naranja, 4);
        if (u > 0.72 && u < 0.88){ var e = N.punto(X1, Y1, 0, ENT); s += E.flecha(e[0] - 30 - su - 40, e[1] - 26, e[0] - 30, e[1] - 26, E.C.naranja, 4); }
        if (u > 0.88) s += E.ok(X1 + 30, Y1 - 92, 1.2);
      } else if (p === 2){
        giro = -t * 410;
        s += maquina(X, Y, 0, { palanca: 1, giro: giro }, true);
        s += perfil() + E.chispas(CORTE[0], CORTE[1], 12, 40, t, 16, 120);
        if (u > 0.5) s += E.ok(X + 120, 70, 1.2);
      } else if (p === 3){
        var gira = E.tramo(u, 0.42, 0.62), ang = 22 * gira;
        giro = -t * 410;
        s += persona(478);
        var cx = CORTE[0] - 16, cy = CORTE[1] - 4;   // la máquina gira alrededor del punto de corte
        var pc = N.punto(cx, cy, ang, [X - cx, Y - cy]);
        s += maquina(pc[0], pc[1], ang, { palanca: 1, giro: giro }, true);
        s += perfil() + E.chispas(cx + 6, cy + 2, E.lerp(-6, 72, gira), 30, t, 18, 130);
        if (u < 0.4) s += E.mal(478, 60, 1.1);
        if (u > 0.7) s += E.ok(408, 108, 1.2);
      } else {
        // suelta la palanca: el disco frena poco a poco (velocidad que baja en línea recta hasta parar en u = 0,6)
        var um = Math.min(u, 0.6), para = um / 0.6, baja = E.tramo(u, 0.68, 0.9);
        giro = -410 * 2.8 * (um - um * um / 1.2);
        var y4 = Y - 10 + (B - R - Y + 10) * baja;
        s += maquina(X, y4, 0, { palanca: u < 0.05 ? 1 : 0, giro: giro }, true);
        if (u < 0.55) s += E.arco(X, y4, R + 14, 130 - 30 * para, 30 - 30 * para, E.C.naranja, 4);
        if (u < 0.66) s += reloj(X + 130, 104, E.lin(u, 0.05, 0.6));
        if (u > 0.9) s += E.ok(X + 130, 104, 1.3);
      }
      return s;
    }
  });
})();
