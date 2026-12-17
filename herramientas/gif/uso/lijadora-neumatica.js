/* Lijadora neumática (roto-orbital): cómo se lija una pieza.
   1 elige el grano: del grueso al fino · 2 apoya la lija plana y después acciona
   3 muévela sin apretar, en pasadas cruzadas (vista desde arriba) · 4 con aspiración y mascarilla */
(function(){
  var B = 300, TAB = B - 24;                // encimera y cara de arriba del tablero

  /* Lijadora vista de lado con el centro de la lija en (0, 0). op.pal: palanca · op.asp: tubo de aspiración puesto */
  function lijadora(op){
    var s = "";
    s += E.rect(44, -40, 34, 14, "hsd", 3);                                              // salida del polvo
    s += E.path("M-50 -14L-42 -58Q0 -76 42 -58L50 -14Z", "ha") + E.path("M-24 -44h48M-26 -34h52", "hf");   // cuerpo
    s += E.rect(-38, -88, 76, 30, "hn", 14);                                             // pomo para la palma
    s += E.g(E.R(op.pal ? 8 : 0, -50, -60), E.path("M-50 -62L-24 -66L-24 -60L-48 -56Z", "hsd"));   // palanca
    s += E.rect(-62, -16, 124, 14, "hn", 3);                                             // plato
    s += E.rect(-62, -4, 124, 5, "hy");                                                  // lija
    return s;
  }
  /* Lijadora colocada en (x, y) con la mano encima y su manguera de aire (sale por detrás y baja) */
  function maquina(x, y, op){
    var s = N.manguera(x - 66, y - 30, 180, null, { baja: true, k1: 14 });
    s += E.g(E.T(x, y), lijadora(op));
    s += E.mano(x - 6, y - 92, 0, { brazo: -150, largo: 120 });
    return s;
  }
  /* Lija redonda vista de frente con el grano de tamaño «g» (puntos más grandes = grano más grueso) */
  function disco(x, y, g, sel){
    var s = (sel ? E.circ(x, y, 46, "hb") : "") + E.circ(x, y, 38, "hy"), k = 0;
    for (var yy = -32; yy <= 32; yy += g * 2.6) for (var xx = -32; xx <= 32; xx += g * 2.6){
      k++;
      var dx = xx + (E.azar(k, 3) - 0.5) * g, dy = yy + (E.azar(k, 7) - 0.5) * g;
      if (dx * dx + dy * dy < 31 * 31) s += '<circle cx="' + E.n(x + dx) + '" cy="' + E.n(y + dy) + '" r="' + g + '" fill="#8a6a2a"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="38" fill="none" stroke="' + E.C.tinta + '" stroke-width="3"/>';
  }
  function polvo(x, y, t){
    var s = "";
    for (var k = 0; k < 6; k++){
      var f = (t * 0.9 + k / 6) % 1, lado = k % 2 ? 1 : -1;
      s += '<circle cx="' + E.n(x + lado * (70 + f * 60)) + '" cy="' + E.n(y - 6 - f * 50 - (k % 3) * 6) + '" r="' + E.n(5 + f * 9) + '" fill="#c9a36a" opacity="' + E.n(0.6 * (1 - f)) + '"/>';
    }
    return s;
  }
  function tablero(){ return E.rect(120, TAB, 300, 24, "hw") + E.path("M140 " + (TAB + 8) + "h70M250 " + (TAB + 15) + "h90M360 " + (TAB + 9) + "h40", "hwd"); }
  /* Recorrido de las pasadas en la vista desde arriba: 3 a lo largo y luego 3 a lo ancho */
  var RUTA = [[170, 110], [370, 110], [370, 170], [170, 170], [170, 230], [370, 230],
              [370, 230], [370, 110], [270, 110], [270, 230], [170, 230], [170, 110]];
  function enRuta(f){
    var n = RUTA.length - 1, i = Math.min(n - 1, Math.floor(f * n)), r = f * n - i;
    return [E.lerp(RUTA[i][0], RUTA[i + 1][0], r), E.lerp(RUTA[i][1], RUTA[i + 1][1], r), i];
  }

  ESCENA({
    pasos: [2.6, 2.4, 3.2, 2.6],
    colores: 64,
    usa: ["_neu-maquina"],
    pintar: function(t, p, u){
      var s = "";
      if (p === 1){
        var G = [4.2, 2.8, 1.9, 1.1], X = [96, 206, 316, 426], cual = Math.min(3, Math.floor(E.lin(u, 0.1, 0.8) * 4));
        for (var i = 0; i < 4; i++) s += E.g("translate(" + X[i] + " 140) scale(1.28)", disco(0, 0, G[i], u > 0.1 && i === cual));
        var fx = E.lerp(X[0], X[3], E.lin(u, 0.1, 0.8));
        s += E.flecha(X[0] - 40, 244, fx + 14, 244, E.C.naranja, 5);
        if (u > 0.82) s += E.ok(482, 244, 1.1);
      } else if (p === 2){
        var baja = E.tramo(u, 0, 0.4), y2 = E.lerp(TAB - 70, TAB, baja), pal = u > 0.62;
        s += E.banco(B) + tablero();
        s += maquina(270, y2, { pal: pal });
        if (u > 0.42 && u < 0.62) s += E.ok(390, 130, 1.1) + E.linea(200, TAB, 340, TAB, E.C.verde, 4);
        if (pal){ s += N.giro(270, y2 - 9, 72, 10, 20, 160, E.C.naranja, 4) + polvo(270, y2, t); }
      } else if (p === 3){
        var uq = Math.floor(u * 16) / 16;   // se mueve a saltos cada 2 fotogramas: el GIF pesa menos
        var q = enRuta(E.lin(uq, 0.05, 0.92));
        s += E.rect(110, 70, 320, 200, "hw", 4) + E.path("M130 96h120M290 128h110M140 196h90M260 240h130", "hwd");
        // las pasadas ya hechas, en discontinuo
        var pts = RUTA.slice(0, q[2] + 1).concat([[q[0], q[1]]]).map(function(p){ return E.n(p[0]) + "," + E.n(p[1]); }).join(" ");
        s += '<polyline points="' + pts + '" fill="none" stroke="' + E.C.naranja + '" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>';
        s += E.circ(q[0], q[1], 46, "hn") + E.circ(q[0], q[1], 34, "ha") + E.circ(q[0], q[1], 20, "hn");
        s += E.mano(q[0], q[1] + 6, 180, { brazo: 220, largo: 120 });
        if (u > 0.93) s += E.ok(470, 82, 1.2);
      } else {
        var m = E.tramo(u, 0.1, 0.5);
        s += E.banco(B) + tablero();
        s += maquina(220, TAB, { pal: true });
        // tubo de aspiración corrugado: sale de la lijadora hacia la derecha y baja
        var tubo = "M298 " + (TAB - 33) + "C350 " + (TAB - 33) + " 352 " + (TAB - 10) + " 352 " + (B + 40);
        s += '<path d="' + tubo + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="22"/><path d="' + tubo + '" fill="none" stroke="#9aa3ae" stroke-width="16"/>' +
             '<path d="' + tubo + '" fill="none" stroke="#6f7884" stroke-width="16" stroke-dasharray="3 5"/>';
        s += N.giro(220, TAB - 9, 72, 10, 20, 160, E.C.naranja, 4);
        s += E.g("translate(440 150) scale(0.82)", N.cabeza(0, 0, { mascarilla: m > 0.5 }));
        if (u > 0.55) s += E.ok(470, 50, 1.1);
      }
      return s;
    }
  });
})();
