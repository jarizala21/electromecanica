/* Remachadoras: dibujo común de las tres escenas (manual, neumática y a batería).
   La cabeza de la remachadora sale cortada por la mitad para ver por dentro cómo las MORDAZAS
   muerden el clavo del remache y tiran de él. Eje de la remachadora y del remache: y = 165.

   REM.dibujar(st) con st = {
     tipo: "manual" | "neumatica" | "bateria",
     dx: desplazamiento de la remachadora (px) · giro: inclinación (grados)
     P: cuánto ha retrocedido el cabezal de las mordazas (0 … 30)
     cierre: mordazas abiertas (0) o mordiendo el clavo (1)
     S: cuánto ha avanzado la cabeza del clavo dentro del remache (0 … 30). Forma el bulbo del remache
     roto: el clavo ya se ha roto · Sc: cuánto ha retrocedido el trozo roto (si roto)
     remache: [x, y] desplazamiento del remache con su clavo (antes de meterlo en la chapa)
     clavoDentro: el trozo roto sigue dentro de la remachadora · clavoSuelto: { x, y, a } trozo roto fuera
     deposito: clavos que hay en el depósito · gatillo: 0 … 1 · mangos: 0 (abiertos) … 1 (cerrados) } */
var REM = (function(){
  var Y = 165;
  var n = E.n;
  function ray(pts){ return E.poly(pts, "hl") .replace('class="hl"', 'fill="url(#ray)" stroke="none"'); }
  function corte(pts, cls){ return E.poly(pts, cls) + ray(pts) + E.poly(pts, "hl"); }
  function espejo(pts){ return pts.map(function(p){ return [p[0], 2 * Y - p[1]]; }); }
  function par(pts, cls){ return corte(pts, cls) + corte(espejo(pts), cls); }

  /* Chapas cortadas, con el agujero en el eje */
  function chapas(){
    var s = "";
    [[380, 396], [396, 412]].forEach(function(c){
      s += corte([[c[0], 92], [c[1], 92], [c[1], Y - 12], [c[0], Y - 12]], "hs");
      s += corte([[c[0], Y + 12], [c[1], Y + 12], [c[1], 238], [c[0], 238]], "hs");
    });
    return s;
  }
  /* Remache (aluminio, cortado) con el bulbo que forma la cabeza del clavo. S: 0 … 30 */
  function remache(S){
    var m = E.clamp(S / 30, 0, 1), Lt = E.lerp(34, 12, m), A = 9 * m, s = "";
    s += E.rect(372, Y - 22, 8, 17, "hsl") + E.rect(372, Y + 5, 8, 17, "hsl");          // cabeza (valona)
    s += E.rect(380, Y - 11, 32, 6, "hsl") + E.rect(380, Y + 5, 32, 6, "hsl");          // cuerpo dentro de las chapas
    var arriba = [], abajo = [];
    for (var k = 0; k <= 12; k++){
      var x = 412 + Lt * k / 12, b = A * Math.sin(Math.PI * k / 12);
      arriba.push([x, Y - 11 - b]); abajo.push([x, Y - 5 - b * 0.9]);
    }
    var cola = arriba.concat(abajo.reverse());
    s += E.poly(cola, "hsl") + E.poly(espejo(cola), "hsl");
    return s;
  }
  /* Cabeza del clavo (con un trocito de vástago): se queda dentro del remache */
  function cabezaClavo(S){
    var m = E.clamp(S / 30, 0, 1), hx = 446 - S;
    return E.rect(hx - 8, Y - 4, 10, 8, "hsd") + E.path("M" + n(hx) + " " + (Y - 10) + "h10q4 0 4 4v12q0 4-4 4h-10z", "hsd");
  }
  /* Vástago del clavo: de x0 (izquierda) a x1 */
  function vastago(x0, x1){ return E.rect(x0, Y - 4, x1 - x0, 8, "hsd"); }

  /* Cabeza de la remachadora, cortada: carcasa, boquilla, cabezal cónico, mordazas y muelle */
  function cabeza(P, cierre, color){
    var s = "", cx1 = 322 - P, cx0 = cx1 - 84;
    // varilla hueca que tira del cabezal
    s += par([[150, Y - 10], [cx0 + 1, Y - 10], [cx0 + 1, Y - 6], [150, Y - 6]], "hs");
    // carcasa (del color de la máquina) y tapa delantera
    s += par([[196, Y - 42], [334, Y - 42], [334, Y - 5.5], [326, Y - 5.5], [326, Y - 32], [196, Y - 32]], color);
    // boquilla
    s += par([[334, Y - 24], [370, Y - 14], [370, Y - 5.5], [334, Y - 5.5]], "hs");
    // cabezal con el hueco cónico
    s += par([[cx0, Y - 30], [cx1, Y - 30], [cx1, Y - 6], [cx1 - 4, Y - 7], [cx0 + 20, Y - 22], [cx0 + 20, Y - 6], [cx0, Y - 6]], "hsd");
    // mordazas (latón) con dientes
    var d = E.lerp(34, 20, cierre), rj = E.lerp(7.5, 4, cierre), xf = cx1 - 4 - d;
    function rc(dd){ return 7 + 15 * dd / 60; }
    var mord = [[xf, Y - rj], [xf - 24, Y - rj], [xf - 24, Y - rc(d + 24)], [xf, Y - rc(d)]];
    s += E.poly(mord, "hy") + E.poly(espejo(mord), "hy");
    var dientes = "", dientes2 = "";
    for (var k = 0; k <= 12; k++){
      var x = xf - 24 + 2 * k, yy = (k % 2 ? 0 : 1.6);
      dientes += (k ? "L" : "M") + n(x) + " " + n(Y - rj + yy);
      dientes2 += (k ? "L" : "M") + n(x) + " " + n(Y + rj - yy);
    }
    s += E.path(dientes, "hf") + E.path(dientes2, "hf");
    // muelle que empuja las mordazas
    var m0 = cx0 + 20, m1 = xf - 24, z = "", z2 = "";
    for (k = 0; k <= 8; k++){
      var xm = m0 + (m1 - m0) * k / 8, r = k % 2 ? 17 : 9;
      z += (k ? "L" : "M") + n(xm) + " " + n(Y - r); z2 += (k ? "L" : "M") + n(xm) + " " + n(Y + r);
    }
    s += '<path d="' + z + '" fill="none" stroke="#242d5f" stroke-width="2.2"/><path d="' + z2 + '" fill="none" stroke="#242d5f" stroke-width="2.2"/>';
    return s;
  }

  /* Depósito transparente de los clavos rotos (detrás de la neumática y de la de batería) */
  function deposito(num){
    var s = E.rect(72, Y - 26, 40, 52, "hb", 10) + E.rect(108, Y - 14, 12, 28, "hs");
    for (var k = 0; k < num; k++) s += E.g(E.R(-20 + k * 17, 92, Y + 12), E.rect(78, Y + 6 - k * 6, 28, 5, "hsd", 2));
    return s;
  }
  /* Dedos sobre la empuñadura; el índice en el gatillo */
  function dedos(x, y, g){
    var s = E.poly([[x - 60, y + 4], [x - 40, y - 4], [x - 40, y + 96], [x - 90, y + 170], [x - 150, y + 170]], "hp");
    s += E.poly([[x - 72, y + 66], [x - 52, y + 60], [x - 104, y + 170], [x - 150, y + 170]], "hx");
    s += E.rect(x - 8 * g - 26, y, 40, 17, "hp", 8);
    for (var k = 1; k <= 3; k++) s += E.rect(x - 32, y + 4 + k * 21, 40, 18, "hp", 8);
    return s;
  }
  function gatillo(x, y, g){ return E.path("M" + n(x - 7 * g) + " " + y + "q14 5 12 30l-8 2q-2-18-10-22z", "hn"); }

  function cuerpo(st){
    var s = "", g = st.gatillo || 0;
    if (st.tipo === "neumatica"){
      s += deposito(st.deposito || 0);
      s += E.path("M130 " + (Y - 40) + "H198V" + (Y + 40) + "H130Q118 " + (Y + 40) + " 118 " + (Y + 26) + "V" + (Y - 26) + "Q118 " + (Y - 40) + " 130 " + (Y - 40) + "Z", "ha");
      s += E.path("M122 " + (Y + 30) + "H186V300Q186 316 170 316H138Q122 316 122 300Z", "ha");
      s += E.rect(122, 258, 64, 12, "hn") + E.rect(142, 314, 24, 10, "hs") + E.rect(148, 322, 12, 20, "hn");
      s += gatillo(192, 207, g) + dedos(196, 206, g);
    } else if (st.tipo === "bateria"){
      s += deposito(st.deposito || 0);
      s += E.path("M130 " + (Y - 40) + "H198V" + (Y + 40) + "H130Q118 " + (Y + 40) + " 118 " + (Y + 26) + "V" + (Y - 26) + "Q118 " + (Y - 40) + " 130 " + (Y - 40) + "Z", "ha");
      s += E.linea(140, Y - 22, 140, Y + 22, "#1d5ea8", 3) + E.linea(152, Y - 22, 152, Y + 22, "#1d5ea8", 3) + E.linea(164, Y - 22, 164, Y + 22, "#1d5ea8", 3);
      s += E.path("M128 " + (Y + 36) + "H184L176 284H136Z", "hn");
      s += E.rect(104, 282, 108, 36, "hn", 6) + E.rect(110, 287, 96, 9, "ha", 3) + E.circ(122, 306, 3, "hv") + E.circ(132, 306, 3, "hv");
      s += gatillo(188, 207, g) + dedos(192, 206, g);
    } else {   // manual: dos mangos
      var am = E.lerp(108, 128, st.mangos || 0);
      s += E.rect(150, Y - 30, 50, 60, "hs", 8);
      s += E.g(E.T(186, Y + 26) + " " + E.R(134), E.rect(0, -9, 175, 18, "hs", 6) + E.rect(105, -11, 75, 22, "hn", 9));
      s += E.g(E.T(206, Y + 40) + " " + E.R(am), E.rect(-14, -8, 185, 16, "hs", 6) + E.rect(110, -10, 76, 20, "hm", 9)) + E.circ(206, Y + 40, 7, "hsd");
    }
    return s;
  }

  function dibujar(st){
    var s = chapas(), rx = st.remache ? st.remache[0] : 0, ry = st.remache ? st.remache[1] : 0;
    var color = st.tipo === "manual" ? "hs" : "ha";
    var dentro = "";
    // remache y clavo (si no está roto, el vástago sigue hasta dentro de las mordazas)
    var rem = remache(st.S || 0) + cabezaClavo(st.S || 0);
    if (!st.roto) rem = vastago(250 - (st.S || 0), 446 - (st.S || 0) - 7) + rem;
    s += E.g(E.T(rx, ry), rem);
    // trozo roto dentro de la remachadora
    if (st.roto && st.clavoDentro !== false) dentro += vastago(250 - (st.S || 0) - (st.Sc || 0), 436 - (st.S || 0) - (st.Sc || 0));
    var her = cabeza(st.P || 0, st.cierre || 0, color);
    s += E.g(E.T(st.dx || 0, 0) + " " + E.R(st.giro || 0, 200, Y), dentro + her + cuerpo(st));
    if (st.clavoSuelto) s += E.g(E.T(st.clavoSuelto.x, st.clavoSuelto.y) + " " + E.R(st.clavoSuelto.a), vastago(-93, 93));
    return s;
  }
  /* Pasa un punto del eje de la remachadora (x, y = 165) a coordenadas de la pantalla */
  function mundo(x, dx, giro){
    var a = giro * Math.PI / 180;
    return [200 + (x - 200) * Math.cos(a) + dx, Y + (x - 200) * Math.sin(a)];
  }
  /* Paso 1 (común): el clavo entra en la boquilla y la remachadora lleva el remache al agujero */
  function meter(st, u){
    st.dx = -200 + 200 * E.tramo(u, 0.5, 0.95);
    st.remache = [u < 0.5 ? -80 - 120 * E.tramo(u, 0.12, 0.45) : st.dx, 0];
    return st;
  }

  /* Neumática y a batería: un solo tirón; el clavo roto va al depósito por detrás */
  var ZOOM = "translate(12 175) scale(1.35) translate(-80 -165)";
  function maquina(tipo, t, p, u){
    var st = { tipo: tipo, deposito: 2 }, fija = "", marca = "";
    if (p === 1){
      meter(st, u);
    } else if (p === 2){
      st.gatillo = E.tramo(u, 0, 0.12); st.cierre = E.tramo(u, 0.1, 0.3);
      st.P = st.S = 30 * E.tramo(u, 0.32, 0.92);
      if (u > 0.3) marca += E.flecha(312 - st.P, 104, 236 - st.P, 104, E.C.naranja, 5);
      if (u > 0.6) marca += E.flecha(440, 120, 440, 96, E.C.naranja, 3) + E.flecha(440, 210, 440, 234, E.C.naranja, 3);
    } else if (p === 3){
      st.gatillo = 1; st.cierre = 1; st.S = 30;
      st.roto = u > 0.15; st.Sc = 10 * E.tramo(u, 0.15, 0.35); st.P = 30 + st.Sc;
      if (u > 0.15 && u < 0.5) marca += E.golpe(406, 165, 1, -90) + E.golpe(406, 165, 1, 90);
    } else {
      st.gatillo = 1 - E.tramo(u, 0, 0.1); st.cierre = 1 - E.tramo(u, 0, 0.1); st.S = 30; st.roto = true;
      st.P = 40 * (1 - E.tramo(u, 0.1, 0.35));
      var vuela = E.lin(u, 0.38, 0.55);
      st.Sc = 10 + vuela * vuela * 260;
      st.clavoDentro = vuela < 1;
      st.deposito = vuela < 1 ? 2 : 3;
      if (u > 0.38 && u < 0.6) marca += E.aire(150, 165, 180, t, 5, 60);
      st.dx = -70 * E.tramo(u, 0.62, 0.9);
      if (u > 0.85) fija += E.ok(484, 56, 1.2);
    }
    return E.g(ZOOM, dibujar(st) + marca) + fija;
  }

  /* Manual: dos apretones de mangos; al final se inclina y el clavo roto cae por la boquilla */
  function manual(t, p, u){
    var st = { tipo: "manual" }, fija = "", marca = "";
    if (p === 1){
      meter(st, u);
    } else if (p === 2){
      if (u < 0.45){ st.mangos = E.tramo(u, 0, 0.4); st.cierre = E.tramo(u, 0, 0.08); st.P = st.S = 14 * E.tramo(u, 0.08, 0.4); }
      else if (u < 0.6){ st.mangos = 1 - E.tramo(u, 0.45, 0.6); st.cierre = 1 - E.tramo(u, 0.45, 0.5); st.S = 14; st.P = 14 * (1 - E.tramo(u, 0.48, 0.6)); }
      else { st.mangos = E.tramo(u, 0.6, 0.95); st.cierre = E.tramo(u, 0.6, 0.66); st.S = 14 + 14 * E.tramo(u, 0.66, 0.95); st.P = st.S - 14; }
      var cierra = (u < 0.42) || (u > 0.6 && u < 0.95);
      if (cierra) marca += E.arco(206, 205, 62, 100, 126, E.C.naranja, 5);
      if (st.P > 1 && st.cierre > 0.9) marca += E.flecha(312 - st.P, 104, 250 - st.P, 104, E.C.naranja, 5);
    } else if (p === 3){
      st.mangos = 1; st.cierre = 1; st.S = 28 + 2 * E.tramo(u, 0, 0.15);
      st.roto = u > 0.15; st.Sc = 8 * E.tramo(u, 0.15, 0.35); st.P = st.S - 14 + st.Sc;
      if (u > 0.15 && u < 0.5) marca += E.golpe(406, 165, 1, -90) + E.golpe(406, 165, 1, 90);
    } else {
      st.mangos = 1 - E.tramo(u, 0, 0.2); st.cierre = 1 - E.tramo(u, 0, 0.08); st.S = 30; st.roto = true;
      st.P = 24 * (1 - E.tramo(u, 0.05, 0.25));
      st.dx = -90 * E.tramo(u, 0.28, 0.5);
      st.giro = 32 * E.tramo(u, 0.52, 0.66);
      var sale = E.tramo(u, 0.68, 0.8);
      st.Sc = 8 - 150 * sale;
      if (u < 0.8){ st.clavoDentro = true; }
      else {
        st.clavoDentro = false;
        var c = 343 - st.S - st.Sc, w = mundo(c, st.dx, st.giro), f = E.lin(u, 0.8, 1);
        st.clavoSuelto = { x: w[0] + 40 * f, y: w[1] + 70 * f + 260 * f * f, a: st.giro + 160 * f };
      }
      if (u > 0.85) fija += E.ok(484, 56, 1.2);
    }
    return E.g(ZOOM, dibujar(st) + marca) + fija;
  }

  return { Y: Y, dibujar: dibujar, mundo: mundo, maquina: maquina, manual: manual };
})();
