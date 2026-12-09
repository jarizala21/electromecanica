/* =====================================================================
   valvulas.js — Dibujo de VÁLVULAS DISTRIBUIDORAS (símbolo normalizado
   simplificado) y de su cilindro. Lo usan las fichas de neumática
   «Válvulas distribuidoras» y «Construye tu válvula».

   Una válvula se describe con un objeto:
     { vias: 2|3|4|5,
       pos: 2|3,
       reposo: "NC"|"NA"            (2 posiciones, 2 o 3 vías)
               "cerrado"|"escape"|"presion"   (3 posiciones: tipo de centro),
       acc: "pulsador"|"palanca"|"pedal"|"rodillo"|"piloto"|"solenoide"|null,
       ret: "muelle"|"igual"|null }  (cómo vuelve; en 3 posiciones, muelles)
   ===================================================================== */
(function(){
  var B = 60;   // lado de cada casilla (cada casilla = una posición)
  var AZUL = "#3a7bd5", GRIS = "#9aa3b2", MARINO = "#242d5f";
  function r(v){ return Math.round(v * 10) / 10; }

  // Dónde está cada vía (número de la norma) dentro de una casilla: [x, y]
  // y = 0 → arriba (utilización: 2 y 4);  y = B → abajo (1 presión, 3 y 5 escapes)
  var PUERTOS = {
    2: { 1: [30, B], 2: [30, 0] },
    3: { 1: [20, B], 3: [40, B], 2: [20, 0] },
    4: { 1: [20, B], 3: [40, B], 4: [20, 0], 2: [40, 0] },
    5: { 5: [12, B], 1: [30, B], 3: [48, B], 4: [18, 0], 2: [42, 0] }
  };
  // Lo que hay dibujado dentro de cada tipo de casilla:
  // f = flechas (paso de aire de una vía a otra)   b = vías bloqueadas (la «T»)
  var CASILLAS = {
    abierta:  { f: [[1, 2]] },              cerrada: { b: [1, 2] },
    paso:     { f: [[1, 2]], b: [3] },      escape3: { f: [[2, 3]], b: [1] },
    a4: { f: [[1, 2], [4, 3]] },            b4: { f: [[1, 4], [2, 3]] },
    a5: { f: [[1, 2], [4, 5]], b: [3] },    b5: { f: [[1, 4], [2, 3]], b: [5] },
    c_cerrado:  { b: "todas" },
    c_escape4:  { f: [[4, 3], [2, 3]], b: [1] },
    c_escape5:  { f: [[4, 5], [2, 3]], b: [1] },
    c_presion4: { f: [[1, 4], [1, 2]], b: [3] },
    c_presion5: { f: [[1, 4], [1, 2]], b: [3, 5] }
  };

  // Lista de casillas de izquierda a derecha y cuál es la de reposo
  function posiciones(c){
    var v = c.vias;
    if (c.pos === 3) {
      var cen = c.reposo === "presion" ? "c_presion" : c.reposo === "escape" ? "c_escape" : "c_cerrado";
      if (cen !== "c_cerrado") cen += (v === 5 ? "5" : "4");
      return { cas: [v === 5 ? "b5" : "b4", cen, v === 5 ? "a5" : "a4"], reposo: 1 };
    }
    if (v === 2) return { cas: c.reposo === "NA" ? ["cerrada", "abierta"] : ["abierta", "cerrada"], reposo: 1 };
    if (v === 3) return { cas: c.reposo === "NA" ? ["escape3", "paso"] : ["paso", "escape3"], reposo: 1 };
    return { cas: v === 5 ? ["b5", "a5"] : ["b4", "a4"], reposo: 1 };   // en reposo: 1 → 2
  }

  // Flecha de (x1,y1) a (x2,y2)
  function flecha(x1, y1, x2, y2){
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    var ax = x1 + ux * 5, ay = y1 + uy * 5, bx = x2 - ux * 5, by = y2 - uy * 5, h = 8, w = 4;
    var cx = bx - ux * h, cy = by - uy * h;
    return '<path d="M' + r(ax) + ' ' + r(ay) + 'L' + r(cx) + ' ' + r(cy) + '" stroke="' + MARINO + '" stroke-width="2"/>' +
           '<path d="M' + r(bx) + ' ' + r(by) + 'L' + r(cx - uy * w) + ' ' + r(cy + ux * w) + 'L' + r(cx + uy * w) + ' ' + r(cy - ux * w) + 'z" fill="' + MARINO + '"/>';
  }
  // Dibujo de lo que va dentro de una casilla
  function contenido(nom, ports, bx, y){
    var c = CASILLAS[nom], s = "";
    (c.f || []).forEach(function(par){ var a = ports[par[0]], b = ports[par[1]]; s += flecha(bx + a[0], y + a[1], bx + b[0], y + b[1]); });
    var bl = c.b === "todas" ? Object.keys(ports).map(Number) : (c.b || []);
    bl.forEach(function(k){
      var p = ports[k], x = bx + p[0], yy = y + (p[1] === 0 ? 12 : B - 12);
      s += '<path d="M' + x + ' ' + (y + p[1]) + 'V' + yy + 'M' + (x - 6) + ' ' + yy + 'h12" stroke="' + MARINO + '" stroke-width="2"/>';
    });
    return s;
  }

  // Símbolos de los accionamientos, dibujados hacia la derecha desde (0,0)
  var ACC = {
    muelle:    '<path d="M0 0l4-8 6 16 6-16 6 16 6-16 4 8"/>',
    pulsador:  '<path d="M0 0h14M14-9v18"/><path d="M14-9a9 9 0 0 1 0 18"/>',
    palanca:   '<path d="M0 0h10l14-14"/><circle cx="26" cy="-16" r="3" fill="' + MARINO + '"/>',
    pedal:     '<path d="M0 0h8M4 10l24-16"/>',
    rodillo:   '<path d="M0 0h14"/><circle cx="20" cy="0" r="6" fill="#fff"/>',
    piloto:    '<path d="M10 0h18" stroke-dasharray="3 3"/><path d="M10-6L0 0l10 6z" fill="' + MARINO + '"/>',
    solenoide: '<path d="M0 0h4"/><rect x="4" y="-9" width="14" height="18" fill="#fff"/><path d="M6 7l10-14"/>'
  };
  function accion(tipo, x, y, lado){
    if (!tipo || !ACC[tipo]) return "";
    return '<g transform="translate(' + x + ' ' + y + ')' + (lado < 0 ? ' scale(-1 1)' : '') + '" stroke="' + MARINO + '" stroke-width="2" fill="none">' + ACC[tipo] + '</g>';
  }
  // Un accionamiento suelto sobre una casilla (para la tabla de accionamientos)
  function svgAccion(tipo){
    return '<svg viewBox="0 0 100 60"><rect x="50" y="10" width="40" height="40" fill="#fff" stroke="' + MARINO + '" stroke-width="2"/>' + accion(tipo, 50, 30, -1) + '</svg>';
  }

  /* ---------- Montar la válvula (y su cilindro) dentro de un <svg> ----------
     Devuelve un objeto para moverla: api.set(i) pone activa la casilla i
     (0 = la de la izquierda). Las vías se quedan quietas y las casillas
     se desplazan, como en el símbolo real. */
  function montar(svg, c, o){
    o = o || {};
    var cil = o.cilindro !== false;
    var P = posiciones(c), n = P.cas.length, ports = PUERTOS[c.vias];
    var H = cil ? 250 : 125, y0 = cil ? 160 : 32, x0 = 170 - n * B / 2, xr = x0 + P.reposo * B;
    var trasera = c.vias >= 4 ? 4 : 2, vastago = c.vias >= 4 ? 2 : 0;   // a qué vía va cada cámara del cilindro
    var s = '<style>.v-n{font:600 10px Poppins,sans-serif;fill:' + MARINO + '}</style>';

    // --- cilindro (o salida de aire si es 2/2) ---
    if (cil && c.vias === 2) {
      s += '<path d="M150 40h40l-6 16h-28z" fill="#c9cfd8" stroke="' + MARINO + '" stroke-width="2"/>';
      s += '<g class="soplo" opacity="0"><path d="M160 34v-14M170 34v-20M180 34v-14" stroke="' + AZUL + '" stroke-width="2.4" stroke-dasharray="4 4"/></g>';
      s += '<text class="v-n" x="200" y="50">' + T("salida de aire", "aire-irteera") + '</text>';
    } else if (cil) {
      s += '<rect x="100" y="30" width="140" height="40" fill="#f4f6f9" stroke="' + MARINO + '" stroke-width="2.4"/>';
      s += '<rect class="cam-t" x="102" y="32" width="0" height="36" fill="#bcd4f6"/><rect class="cam-v" x="102" y="32" width="0" height="36" fill="#bcd4f6"/>';
      if (c.vias === 3) s += '<path class="muelle-c" stroke="' + MARINO + '" stroke-width="1.6" fill="none"/>';
      s += '<g class="vast"><rect x="104" y="32" width="10" height="36" fill="' + GRIS + '" stroke="' + MARINO + '"/><rect x="114" y="45" width="140" height="10" fill="#c9cfd8" stroke="' + MARINO + '"/></g>';
      s += '<rect x="240" y="44" width="4" height="12" fill="' + MARINO + '"/>';
    }

    // --- vías fijas: tubos, números y escapes ---
    Object.keys(ports).forEach(function(k){
      var p = ports[k], x = xr + p[0], y = y0 + p[1], d;
      if (p[1] === 0) {
        if (!cil) d = 'M' + x + ' ' + y + 'v-16';
        else if (c.vias === 2) d = 'M' + x + ' ' + y + 'V56';
        else d = 'M' + x + ' ' + y + 'V' + (y0 - (+k === trasera ? 40 : 25)) + 'H' + (+k === trasera ? 110 : 230) + 'V70';
        s += '<path class="tubo" data-k="' + k + '" d="' + d + '" stroke="' + GRIS + '" stroke-width="3" fill="none"/>';
        s += '<text class="v-n" x="' + (x + 4) + '" y="' + (y - 5) + '">' + k + '</text>';
      } else {
        s += '<path d="M' + x + ' ' + y + 'v8" stroke="' + MARINO + '" stroke-width="2"/>';
        if (k == 3 || k == 5) s += '<path d="M' + (x - 4) + ' ' + (y + 8) + 'h8l-4 6z" fill="none" stroke="' + MARINO + '" stroke-width="1.5"/>';
        s += '<text class="v-n" x="' + x + '" y="' + (y + 26) + '" text-anchor="middle">' + k + '</text>';
      }
    });

    // --- cuerpo móvil: casillas + accionamientos ---
    s += '<g class="cuerpo" style="transition:transform .35s ease">';
    P.cas.forEach(function(nom, i){
      var bx = x0 + i * B;
      s += '<rect class="casilla" x="' + bx + '" y="' + y0 + '" width="' + B + '" height="' + B + '" fill="#fff" stroke="' + MARINO + '" stroke-width="2"/>';
      s += contenido(nom, ports, bx, y0);
    });
    var xd = x0 + n * B, ym = y0 + B / 2;
    if (c.pos === 3) {
      // 3 posiciones: accionamiento arriba y muelle de centrado abajo, a los dos lados
      s += accion(c.acc, x0, y0 + 18, -1) + accion("muelle", x0, y0 + 44, -1);
      s += accion(c.acc, xd, y0 + 18, 1) + accion("muelle", xd, y0 + 44, 1);
    } else {
      s += accion(c.acc, x0, ym, -1);
      s += accion(c.ret === "igual" ? c.acc : c.ret, xd, ym, 1);
    }
    s += '</g>';

    svg.setAttribute("viewBox", "0 0 340 " + H);
    svg.innerHTML = s;

    var g = svg.querySelector(".cuerpo"), rects = svg.querySelectorAll(".casilla"), tubos = svg.querySelectorAll(".tubo");
    var api = { c: c, P: P, i: P.reposo, pos: 0, obj: 0, pr: {} }, corriendo = false, ult = 0;

    // ¿Qué vías reciben presión (vienen de la 1) en la casilla activa?
    function presion(){
      var pr = {};
      (CASILLAS[P.cas[api.i]].f || []).forEach(function(f){ if (f[0] === 1) pr[f[1]] = true; });
      return pr;
    }
    // Pinta el cilindro según la posición del vástago (0 dentro, 1 fuera)
    function pintarCil(){
      if (!cil) return;
      if (c.vias === 2) { svg.querySelector(".soplo").setAttribute("opacity", api.pr[2] ? 1 : 0); return; }
      var px = 104 + api.pos * 96;
      svg.querySelector(".vast").setAttribute("transform", "translate(" + r(api.pos * 96) + " 0)");
      var ct = svg.querySelector(".cam-t"), cv = svg.querySelector(".cam-v");
      ct.setAttribute("width", r(px - 102)); ct.setAttribute("opacity", api.pr[trasera] ? 1 : 0.15);
      cv.setAttribute("x", r(px + 10)); cv.setAttribute("width", r(238 - px - 10)); cv.setAttribute("opacity", vastago && api.pr[vastago] ? 1 : 0.15);
      if (c.vias === 3) {   // muelle del cilindro de simple efecto: se comprime al salir
        var a = px + 10, b = 238, z = "M" + r(a) + " 50";
        for (var k = 1; k <= 8; k++) z += "L" + r(a + (b - a) * k / 8) + " " + (k % 2 ? 36 : 64);
        svg.querySelector(".muelle-c").setAttribute("d", z);
      }
    }
    function paso(t){
      var dt = ult ? Math.min((t - ult) / 1000, 0.1) : 0; ult = t;
      var d = api.obj - api.pos, v = 1.6 * dt;
      api.pos = Math.abs(d) <= v ? api.obj : api.pos + (d > 0 ? v : -v);
      pintarCil();
      if (api.pos !== api.obj) requestAnimationFrame(paso); else { corriendo = false; ult = 0; }
    }
    api.set = function(i){
      api.i = i;
      g.style.transform = "translateX(" + ((P.reposo - i) * B) + "px)";
      [].forEach.call(rects, function(re, k){ re.setAttribute("fill", k === i ? "#e3eefa" : "#fff"); });
      var pr = api.pr = presion();
      [].forEach.call(tubos, function(tb){ tb.setAttribute("stroke", pr[tb.getAttribute("data-k")] ? AZUL : GRIS); });
      if (c.vias <= 3) api.obj = pr[2] ? 1 : 0;                 // simple efecto: el muelle lo devuelve
      else if (pr[4] && !pr[2]) api.obj = 1;                    // doble efecto: presión detrás → sale
      else if (pr[2] && !pr[4]) api.obj = 0;                    // presión delante → entra
      // si no (centro cerrado, a escape…) se queda donde está
      if (!corriendo) { corriendo = true; requestAnimationFrame(paso); }
    };
    api.set(P.reposo);
    return api;
  }

  /* ---------- Textos ---------- */
  var NACC = {
    pulsador: ["pulsador", "sakagailua"], palanca: ["palanca", "palanka"], pedal: ["pedal", "pedala"],
    rodillo: ["rodillo", "arrabola"], piloto: ["pilotaje neumático", "pilotaje pneumatikoa"], solenoide: ["solenoide (electroválvula)", "solenoidea (elektrobalbula)"]
  };
  function nombre(c){
    var es = "Válvula " + c.vias + "/" + c.pos, eu = c.vias + "/" + c.pos + " balbula";
    if (c.pos === 3) {
      var C = { cerrado: ["de centro cerrado", "erdigune itxikoa"], escape: ["de centro a escape", "erdigunea ihesera"], presion: ["de centro a presión", "erdigunea presiora"] }[c.reposo || "cerrado"];
      es += " " + C[0]; eu += ", " + C[1];
    } else if (c.vias <= 3 && c.reposo) {
      es += c.reposo === "NA" ? " normalmente abierta (NA)" : " normalmente cerrada (NC)";
      eu += c.reposo === "NA" ? ", normalean irekia (NA)" : ", normalean itxia (NC)";
    }
    if (c.acc) { es += ", accionada por " + NACC[c.acc][0]; eu += ", " + NACC[c.acc][1] + " bidez eragina"; }
    if (c.pos === 3) { es += ", centrada por muelles"; eu += ", malgukiek zentratua"; }
    else if (c.ret === "muelle") { es += " y retorno por muelle (monoestable)"; eu += " eta malgukiz itzulia (monoegonkorra)"; }
    else if (c.ret === "igual") { es += " por los dos lados (biestable)"; eu += " bi aldeetatik (biegonkorra)"; }
    return T(es, eu);
  }
  function uso(c){
    if (c.vias === 2) return T("Abrir o cortar el paso de aire: soplado, alimentar una máquina…", "Airearen pasabidea ireki edo moztu: putz egitea, makina bat elikatzea…");
    if (c.vias === 3) return T("Mandar un cilindro de simple efecto, o dar una señal de aire a otra válvula.", "Efektu bakuneko zilindro bat agindu, edo beste balbula bati aire-seinale bat eman.");
    if (c.pos === 3) return T("Mandar un cilindro de doble efecto y poder pararlo a mitad de recorrido.", "Efektu bikoitzeko zilindro bat agindu eta ibilbidearen erdian gelditu ahal izatea.");
    return T("Mandar un cilindro de doble efecto: sale y entra con aire.", "Efektu bikoitzeko zilindro bat agindu: airearekin irten eta sartzen da.");
  }

  /* ---------- Botones para accionar la válvula ---------- */
  function controles(el, api, alCambiar){
    var c = api.c, n = api.P.cas.length, b;
    el.innerHTML = "";
    function boton(txt, fn){ b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.addEventListener("click", function(){ fn(this); if (alCambiar) alCambiar(); }); el.appendChild(b); return b; }
    if (c.pos === 3) {
      boton(T("◀ Accionar izquierda", "◀ Ezkerra eragin"), function(){ api.set(0); });
      boton(T("Soltar (centro)", "Askatu (erdigunea)"), function(){ api.set(1); });
      boton(T("Accionar derecha ▶", "Eskuina eragin ▶"), function(){ api.set(2); });
    } else if (c.ret === "igual") {
      boton(T("◀ Accionar izquierda", "◀ Ezkerra eragin"), function(){ api.set(0); });
      boton(T("Accionar derecha ▶", "Eskuina eragin ▶"), function(){ api.set(1); });
    } else {
      var t = boton(api.i === 0 ? T("Soltar", "Askatu") : T("Accionar", "Eragin"), function(bt){
        api.set(api.i === 0 ? n - 1 : 0);
        bt.textContent = api.i === 0 ? T("Soltar", "Askatu") : T("Accionar", "Eragin");
        bt.setAttribute("aria-pressed", api.i === 0 ? "true" : "false");
      });
      t.setAttribute("aria-pressed", api.i === 0 ? "true" : "false");
    }
  }

  window.VALV = { montar: montar, nombre: nombre, uso: uso, controles: controles, svgAccion: svgAccion, posiciones: posiciones };
})();
