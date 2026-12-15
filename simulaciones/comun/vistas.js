/* Motor de las fichas de VISTAS (Dibujo técnico).

   Una pieza es un montón de cubos iguales colocados en una cuadrícula:
     x → hacia la derecha, y → hacia el fondo (0 = la cara de delante), z → hacia arriba.
   Con eso:
     · se dibuja la pieza en perspectiva (isométrica u otra cámara),
     · se calculan sus tres vistas (alzado, planta y perfil izquierdo, método europeo)
       con las aristas vistas (línea continua) y las ocultas (línea de trazos),
     · se sabe qué cara de la pieza es cada zona de una vista (para «relacionar»).

   Las piezas se escriben por capas de abajo arriba. Cada capa son las filas de delante
   hacia el fondo separadas por «/»; «#» es un cubo y «.» un hueco:
     Vistas.pieza(["###/###", "#../#.."])   → una L de 3 × 2 × 2 */
(function(){
  var V = window.Vistas = {};

  /* ---------- estilos comunes de los dibujos ---------- */
  var css = '.v-gr{fill:none;stroke:#242d5f;stroke-width:2.2;stroke-linecap:square}' +
    '.v-oc{fill:none;stroke:#242d5f;stroke-width:1.3;stroke-dasharray:4 3}' +
    '.v-fi{fill:none;stroke:#8f97b8;stroke-width:.8}' +
    '.v-45{fill:none;stroke:#b45f00;stroke-width:1.2;stroke-dasharray:7 3 2 3}' +
    '.v-ar{fill:none;stroke:#242d5f;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}' +
    '.v-ar.fantasma{stroke:#b45f00;stroke-width:1.1;stroke-dasharray:3 2}' +
    '.v-rot{font:600 11px Poppins,system-ui,sans-serif;fill:#242d5f}' +
    '.v-res{fill:none;stroke:#f39200;stroke-width:4.5;stroke-linecap:round}' +
    '.v-cara,.v-celda{cursor:pointer}' +
    '.v-hoja{fill:#fff;stroke:#e7e2d9;stroke-width:1}';
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- piezas ---------- */
  // cubos: lista de [x, y, z]; dims (opcional): [nx, ny, nz] de la caja que la envuelve
  function crear(cubos, dims){
    var mapa = {}, nx = 0, ny = 0, nz = 0;
    cubos.forEach(function(c){ mapa[c.join(",")] = 1; nx = Math.max(nx, c[0] + 1); ny = Math.max(ny, c[1] + 1); nz = Math.max(nz, c[2] + 1); });
    if (dims) { nx = dims[0]; ny = dims[1]; nz = dims[2]; }
    return { cubos: cubos, nx: nx, ny: ny, nz: nz,
             occ: function(x, y, z){ return mapa[x + "," + y + "," + z] === 1; } };
  }
  V.crear = crear;
  V.pieza = function(capas){
    var c = [];
    capas.forEach(function(capa, z){
      capa.split("/").forEach(function(fila, y){
        for (var x = 0; x < fila.length; x++) if (fila.charAt(x) === "#") c.push([x, y, z]);
      });
    });
    return crear(c);
  };

  /* ---------- las tres vistas ----------
     Cada vista es una cuadrícula de celdas (u hacia la derecha, v hacia arriba)
     y una profundidad d (0 = lo más cerca del que mira). */
  var DEF = {
    alzado: { t: function(p){ return [p.nx, p.nz, p.ny]; }, c: function(p, u, v, d){ return [u, d, v]; } },               // de frente
    planta: { t: function(p){ return [p.nx, p.ny, p.nz]; }, c: function(p, u, v, d){ return [u, v, p.nz - 1 - d]; } },      // desde arriba (delante abajo)
    perfil: { t: function(p){ return [p.ny, p.nz, p.nx]; }, c: function(p, u, v, d){ return [d, p.ny - 1 - u, v]; } }       // desde la izquierda (delante a la derecha)
  };
  V.NOMBRES = ["alzado", "planta", "perfil"];
  V.nombre = function(n){ return { alzado: T("Alzado", "Altxaera"), planta: T("Planta", "Oinplanoa"), perfil: T("Perfil izquierdo", "Ezkerreko profila") }[n]; };

  V.vista = function(p, n){
    var D = DEF[n], t = D.t(p), nu = t[0], nv = t[1], nd = t[2];
    function oc(u, v, d){
      if (u < 0 || v < 0 || u >= nu || v >= nv) return false;
      var c = D.c(p, u, v, d); return p.occ(c[0], c[1], c[2]);
    }
    // Línea entre dos celdas vecinas: se recorre en profundidad.
    // Si antes de encontrar material en las dos aparece un cambio → arista vista (1).
    // Si las dos están tapadas y después hay un cambio → arista oculta (2). Si no → nada (0).
    function tipo(a0, a1, b0, b1){
      var tapado = false;
      for (var d = 0; d < nd; d++) {
        var a = oc(a0, a1, d), b = oc(b0, b1, d);
        if (a !== b) return tapado ? 2 : 1;
        if (a) tapado = true;
      }
      return 0;
    }
    var seg = { 1: [], 2: [] }, u, v, k, ini, act;
    for (u = 0; u <= nu; u++) {               // líneas verticales (se juntan los trozos seguidos)
      act = 0; ini = 0;
      for (v = 0; v <= nv; v++) {
        k = v < nv ? tipo(u - 1, v, u, v) : 0;
        if (k !== act) { if (act) seg[act].push([u, ini, u, v]); act = k; ini = v; }
      }
    }
    for (v = 0; v <= nv; v++) {               // líneas horizontales
      act = 0; ini = 0;
      for (u = 0; u <= nu; u++) {
        k = u < nu ? tipo(u, v - 1, u, v) : 0;
        if (k !== act) { if (act) seg[act].push([ini, v, u, v]); act = k; ini = u; }
      }
    }
    var cel = [];                               // profundidad de lo que se ve en cada celda (-1 = nada)
    for (u = 0; u < nu; u++) {
      cel[u] = [];
      for (v = 0; v < nv; v++) { cel[u][v] = -1; for (var d = 0; d < nd; d++) if (oc(u, v, d)) { cel[u][v] = d; break; } }
    }
    return { n: n, nu: nu, nv: nv, vis: seg[1], ocu: seg[2], cel: cel };
  };

  // Huella de una vista: dos vistas son iguales si su huella es igual
  V.firmaVista = function(r){
    function f(l){ return l.map(function(s){ return s.join(","); }).sort().join(";"); }
    return r.nu + "x" + r.nv + "|" + f(r.vis) + "|" + f(r.ocu);
  };
  V.firma = function(p){ return V.NOMBRES.map(function(n){ return V.firmaVista(V.vista(p, n)); }).join("#"); };
  V.espejo = function(r){        // la misma vista dada la vuelta (como si se mirara desde el otro lado)
    function m(s){ return [r.nu - s[2], s[1], r.nu - s[0], s[3]]; }
    var cel = []; for (var u = 0; u < r.nu; u++) cel[u] = r.cel[r.nu - 1 - u].slice();
    return { n: r.n, nu: r.nu, nv: r.nv, vis: r.vis.map(m), ocu: r.ocu.map(m), cel: cel };
  };
  V.sinOcultas = function(r){ return { n: r.n, nu: r.nu, nv: r.nv, vis: r.vis, ocu: [], cel: r.cel }; };

  /* Dibujo de una vista. o = { x, y: esquina de abajo a la izquierda; k: lado de un cubo;
     relleno: color o función(u, v, d) → color; celdas: true para poder tocarlas; rotulo } */
  V.svgVista = function(r, o){
    var k = o.k, s = "", u, v;
    function X(a){ return (o.x + a * k).toFixed(1); }
    function Y(b){ return (o.y - b * k).toFixed(1); }
    if (o.relleno || o.celdas) for (u = 0; u < r.nu; u++) for (v = 0; v < r.nv; v++) {
      var d = r.cel[u][v]; if (d < 0) continue;
      var f = typeof o.relleno === "function" ? o.relleno(u, v, d) : o.relleno;
      s += '<rect x="' + X(u) + '" y="' + Y(v + 1) + '" width="' + k.toFixed(1) + '" height="' + k.toFixed(1) + '" fill="' + (f || "transparent") + '"' +
           (f ? ' stroke="' + f + '" stroke-width=".6"' : '') +
           (o.celdas ? ' class="v-celda" data-vista="' + r.n + '" data-u="' + u + '" data-v="' + v + '"' : '') + '/>';
    }
    function camino(l){ return l.map(function(g){ return "M" + X(g[0]) + " " + Y(g[1]) + "L" + X(g[2]) + " " + Y(g[3]); }).join(""); }
    if (r.ocu.length) s += '<path class="v-oc" d="' + camino(r.ocu) + '"/>';
    s += '<path class="v-gr" d="' + camino(r.vis) + '"/>';
    if (o.rotulo) s += '<text class="v-rot" x="' + X(0) + '" y="' + (o.y - r.nv * k - 7).toFixed(1) + '">' + o.rotulo + '</text>';
    return s;
  };
  // Encaja una vista sola en un recuadro w × h
  V.encajarVista = function(r, w, h, m, kmax){
    var k = Math.min((w - 2 * m) / r.nu, (h - 2 * m) / r.nv, kmax || 99);
    return { k: k, x: (w - r.nu * k) / 2, y: (h + r.nv * k) / 2 };
  };

  /* Las tres vistas colocadas por el método europeo:
     alzado arriba a la izquierda, planta DEBAJO y perfil izquierdo a la DERECHA.
     Devuelve las posiciones para poder dibujar encima (líneas de referencia, resaltes...). */
  V.colocar = function(p, w, h, o){
    o = o || {};
    var g = o.hueco || 1.2, m = o.margen || 14, top = o.arriba || 16;
    var k = Math.min((w - 2 * m) / (p.nx + g + p.ny), (h - m - top) / (p.nz + g + p.ny), o.kmax || 99);
    var anchoT = (p.nx + g + p.ny) * k, altoT = (p.nz + g + p.ny) * k;
    var x0 = (w - anchoT) / 2, y0 = top + (h - m - top - altoT) / 2;
    var L = {
      k: k, g: g * k,
      alzado: { x: x0, y: y0 + p.nz * k },
      planta: { x: x0, y: y0 + (p.nz + g + p.ny) * k },
      perfil: { x: x0 + (p.nx + g) * k, y: y0 + p.nz * k }
    };
    if (o.metodo === "americano") {           // planta ARRIBA y perfil izquierdo a la IZQUIERDA
      L.planta = { x: x0 + (p.ny + g) * k, y: y0 + p.ny * k };
      L.alzado = { x: x0 + (p.ny + g) * k, y: y0 + (p.ny + g + p.nz) * k };
      L.perfil = { x: x0, y: y0 + (p.ny + g + p.nz) * k };
    }
    return L;
  };
  V.svgTres = function(p, L, o){
    o = o || {};
    return V.NOMBRES.map(function(n){
      if (o.solo && o.solo.indexOf(n) < 0) return "";
      var r = V.vista(p, n);
      return V.svgVista(r, { x: L[n].x, y: L[n].y, k: L.k, relleno: o.relleno ? o.relleno(n) : null, celdas: o.celdas,
                              rotulo: o.rotulos === false ? null : V.nombre(n) });
    }).join("");
  };

  /* ---------- la pieza en perspectiva ----------
     Cámara: a = giro alrededor del eje vertical (0 = de frente), e = elevación.
     La isométrica mira desde delante, desde la izquierda y desde arriba. */
  V.ISO = { a: Math.PI / 4, e: Math.atan(1 / Math.SQRT2) };
  V.FRENTE = { a: 0, e: 0 };
  function camara(c){
    var sa = Math.sin(c.a), ca = Math.cos(c.a), se = Math.sin(c.e), ce = Math.cos(c.e);
    return { r: [ca, -sa, 0], u: [sa * se, ca * se, ce], c: [-sa * ce, -ca * ce, se] };
  }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  V.proyectar = function(o, q){
    var cm = o._cm || (o._cm = camara(o.cam || V.ISO));
    return [o.x + o.k * dot(cm.r, q), o.y - o.k * dot(cm.u, q)];
  };
  function xy(q){ return q[0].toFixed(1) + " " + q[1].toFixed(1); }
  V.xy = xy;

  // Las tres caras que ve la cámara. bordes: [esquina, esquina, dirección hacia la cara vecina]
  var CARAS = [
    { id: "arriba", n: [0, 0, 1], pts: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
      bordes: [[0, 1, [0, -1, 0]], [1, 2, [1, 0, 0]], [2, 3, [0, 1, 0]], [3, 0, [-1, 0, 0]]],
      plano: function(c){ return "arriba:" + (c[2] + 1); } },
    { id: "frente", n: [0, -1, 0], pts: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]],
      bordes: [[0, 1, [0, 0, -1]], [1, 2, [1, 0, 0]], [2, 3, [0, 0, 1]], [3, 0, [-1, 0, 0]]],
      plano: function(c){ return "frente:" + c[1]; } },
    { id: "izq", n: [-1, 0, 0], pts: [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]],
      bordes: [[0, 1, [0, 0, -1]], [1, 2, [0, 1, 0]], [2, 3, [0, 0, 1]], [3, 0, [0, -1, 0]]],
      plano: function(c){ return "izq:" + c[0]; } }
  ];
  V.COLORES = { arriba: "#eef2f7", frente: "#dfe6f0", izq: "#c6d0de" };            // gris azulado
  V.COLORES_CARAS = { arriba: "#bcd8f5", frente: "#ffd29a", izq: "#bfe6c6" };      // truco: cada lado de un color

  /* o = { x, y, k, cam, color: función(cara, plano, cubo) → color, estilo: función(cubo) → "fantasma" | null,
           datos: true para poder tocar las caras, opacidad } */
  V.svgPieza = function(p, o){
    var cm = o._cm = camara(o.cam || V.ISO), s = "";
    var lista = p.cubos.slice().sort(function(a, b){                 // de lo más lejano a lo más cercano
      return dot(cm.c, [a[0] + .5, a[1] + .5, a[2] + .5]) - dot(cm.c, [b[0] + .5, b[1] + .5, b[2] + .5]);
    });
    lista.forEach(function(q){
      var est = o.estilo ? o.estilo(q) : null;
      CARAS.forEach(function(F){
        if (dot(F.n, cm.c) <= 1e-6) return;                         // la cámara no ve esa cara
        if (p.occ(q[0] + F.n[0], q[1] + F.n[1], q[2] + F.n[2])) return;   // tapada por otro cubo
        var pts = F.pts.map(function(d){ return V.proyectar(o, [q[0] + d[0], q[1] + d[1], q[2] + d[2]]); });
        var pl = F.plano(q), fill = o.color ? o.color(F.id, pl, q) : V.COLORES[F.id];
        s += '<path d="M' + pts.map(xy).join("L") + 'Z" fill="' + fill + '" stroke="' + fill + '" stroke-width=".8"' +
             (est === "fantasma" ? ' opacity=".3"' : "") + (o.datos ? ' class="v-cara" data-plano="' + pl + '"' : "") + '/>';
        // arista: donde la cara no sigue plana con la del cubo vecino
        var b = "";
        F.bordes.forEach(function(e){
          var m = e[2], vx = q[0] + m[0], vy = q[1] + m[1], vz = q[2] + m[2];
          var sigue = p.occ(vx, vy, vz) && !p.occ(vx + F.n[0], vy + F.n[1], vz + F.n[2]);
          if (sigue && o.estilo && o.estilo([vx, vy, vz]) !== est) sigue = false;
          if (!sigue) b += "M" + xy(pts[e[0]]) + "L" + xy(pts[e[1]]);
        });
        if (b) s += '<path class="v-ar' + (est === "fantasma" ? " fantasma" : "") + '" d="' + b + '"/>';
      });
    });
    return o.opacidad != null && o.opacidad < 1 ? '<g opacity="' + o.opacidad.toFixed(2) + '">' + s + '</g>' : s;
  };
  // Esquinas de la caja que envuelve la pieza (para encajar el dibujo)
  V.caja = function(p, g){
    g = g || 0; var r = [];
    [-g, p.nx + g].forEach(function(x){ [-g, p.ny + g].forEach(function(y){ [-g, p.nz + g].forEach(function(z){ r.push([x, y, z]); }); }); });
    return r;
  };
  // Escala y posición para que unos puntos 3D quepan en w × h
  V.encajar = function(pts, cam, w, h, m){
    var o = { x: 0, y: 0, k: 1, cam: cam }, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    pts.forEach(function(q){ var s = V.proyectar(o, q); x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); });
    var k = Math.min((w - 2 * m) / Math.max(x1 - x0, .01), (h - 2 * m) / Math.max(y1 - y0, .01));
    return { cam: cam, k: k, x: w / 2 - k * (x0 + x1) / 2, y: h / 2 - k * (y0 + y1) / 2 };
  };
  // Puntos de la pieza y de las tres flechas (para encajar el dibujo con las flechas dentro)
  V.conFlechas = function(p){
    var cx = p.nx / 2, cy = p.ny / 2, cz = p.nz / 2;
    return V.caja(p).concat([[cx, -2.1, cz], [cx, cy, p.nz + 2.1], [-2.1, cy, cz]]);
  };
  // Flecha que indica desde dónde se mira para cada vista
  V.flecha = function(p, o, n, color){
    var cx = p.nx / 2, cy = p.ny / 2, cz = p.nz / 2, a, b, L = 1.8;
    if (n === "alzado") { a = [cx, -L - .3, cz]; b = [cx, -.3, cz]; }
    if (n === "planta") { a = [cx, cy, p.nz + L + .3]; b = [cx, cy, p.nz + .3]; }
    if (n === "perfil") { a = [-L - .3, cy, cz]; b = [-.3, cy, cz]; }
    var A = V.proyectar(o, a), B = V.proyectar(o, b), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1;
    var ux = dx / l, uy = dy / l, h = 9;
    return '<path d="M' + xy(A) + 'L' + xy([B[0] - ux * h * .8, B[1] - uy * h * .8]) + '" stroke="' + (color || "#f39200") + '" stroke-width="4" stroke-linecap="round"/>' +
           '<path d="M' + xy(B) + 'L' + xy([B[0] - ux * h - uy * h * .6, B[1] - uy * h + ux * h * .6]) + 'L' + xy([B[0] - ux * h + uy * h * .6, B[1] - uy * h - ux * h * .6]) + 'Z" fill="' + (color || "#f39200") + '"/>';
  };

  /* ---------- relacionar: una cara plana de la pieza en las tres vistas ----------
     plano: "frente:y", "arriba:z" o "izq:x" (como lo dan las caras de svgPieza).
     Se ve con su forma en una vista (celdas) y como una línea en las otras dos. */
  V.cara = function(p, pl){
    var t = pl.split(":"), tipo = t[0], L = +t[1], r = { alzado: { cel: [], lin: [] }, planta: { cel: [], lin: [] }, perfil: { cel: [], lin: [] } };
    var va = V.vista(p, "alzado"), vp = V.vista(p, "planta"), vf = V.vista(p, "perfil"), ya = {}, yb = {};
    p.cubos.forEach(function(c){
      var x = c[0], y = c[1], z = c[2];
      if (tipo === "frente" && y === L && !p.occ(x, y - 1, z)) {
        r.alzado.cel.push([x, z, va.cel[x][z] === L]);
        if (!ya[x]) { ya[x] = 1; r.planta.lin.push([x, L, x + 1, L]); }
        if (!yb[z]) { yb[z] = 1; r.perfil.lin.push([p.ny - L, z, p.ny - L, z + 1]); }
      }
      if (tipo === "arriba" && z === L - 1 && !p.occ(x, y, z + 1)) {
        r.planta.cel.push([x, y, vp.cel[x][y] === p.nz - L]);
        if (!ya[x]) { ya[x] = 1; r.alzado.lin.push([x, L, x + 1, L]); }
        if (!yb[y]) { yb[y] = 1; r.perfil.lin.push([p.ny - 1 - y, L, p.ny - y, L]); }
      }
      if (tipo === "izq" && x === L && !p.occ(x - 1, y, z)) {
        r.perfil.cel.push([p.ny - 1 - y, z, vf.cel[p.ny - 1 - y][z] === L]);
        if (!ya[z]) { ya[z] = 1; r.alzado.lin.push([L, z, L, z + 1]); }
        if (!yb[y]) { yb[y] = 1; r.planta.lin.push([L, y, L, y + 1]); }
      }
    });
    return r;
  };
  // Qué cara de la pieza se ve en una celda de una vista
  V.planoDeCelda = function(p, n, u, v){
    var d = V.vista(p, n).cel[u][v];
    if (d < 0) return null;
    if (n === "alzado") return "frente:" + d;
    if (n === "planta") return "arriba:" + (p.nz - d);
    return "izq:" + d;
  };
  // Dibuja el resalte de una cara sobre una vista ya colocada en (x, y) con lado k
  V.svgResalte = function(info, o){
    var k = o.k, s = "";
    function X(a){ return (o.x + a * k).toFixed(1); }
    function Y(b){ return (o.y - b * k).toFixed(1); }
    info.cel.forEach(function(c){
      s += '<rect x="' + X(c[0]) + '" y="' + Y(c[1] + 1) + '" width="' + k.toFixed(1) + '" height="' + k.toFixed(1) + '" fill="#f39200" opacity="' + (c[2] ? .75 : .25) + '"/>';
    });
    if (info.lin.length) s += '<path class="v-res" d="' + info.lin.map(function(g){ return "M" + X(g[0]) + " " + Y(g[1]) + "L" + X(g[2]) + " " + Y(g[3]); }).join("") + '"/>';
    return s;
  };

  /* ---------- piezas parecidas (para las respuestas falsas) ----------
     Se quita o se pone un cubo, sin que la pieza se rompa ni cambie de tamaño. */
  function conexa(c){
    if (!c.length) return false;
    var m = {}, vis = {}, pila = [c[0]], n = 0;
    c.forEach(function(q){ m[q.join(",")] = 1; });
    vis[c[0].join(",")] = 1;
    while (pila.length) {
      var q = pila.pop(); n++;
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function(d){
        var k = (q[0] + d[0]) + "," + (q[1] + d[1]) + "," + (q[2] + d[2]);
        if (m[k] && !vis[k]) { vis[k] = 1; pila.push([q[0] + d[0], q[1] + d[1], q[2] + d[2]]); }
      });
    }
    return n === c.length;
  }
  function mismaCaja(c, p){
    var mx = [1e9, 1e9, 1e9], Mx = [-1, -1, -1];
    c.forEach(function(q){ for (var i = 0; i < 3; i++) { mx[i] = Math.min(mx[i], q[i]); Mx[i] = Math.max(Mx[i], q[i]); } });
    return mx[0] === 0 && mx[1] === 0 && mx[2] === 0 && Mx[0] === p.nx - 1 && Mx[1] === p.ny - 1 && Mx[2] === p.nz - 1;
  }
  V.parecidas = function(p){
    var base = V.firma(p), vistos = {}, out = [], dims = [p.nx, p.ny, p.nz];
    function poner(c){
      if (!conexa(c) || !mismaCaja(c, p)) return;
      var q = crear(c, dims), f = V.firma(q);
      if (f === base || vistos[f]) return;
      vistos[f] = 1; out.push(q);
    }
    p.cubos.forEach(function(c, i){
      if (p.occ(c[0], c[1], c[2] + 1)) return;            // no quitar un cubo que sujeta a otro
      poner(p.cubos.filter(function(_, j){ return j !== i; }));
    });
    for (var x = 0; x < p.nx; x++) for (var y = 0; y < p.ny; y++) for (var z = 0; z < p.nz; z++) {
      if (p.occ(x, y, z)) continue;
      if (z > 0 && !p.occ(x, y, z - 1)) continue;          // que no quede en el aire
      poner(p.cubos.concat([[x, y, z]]));
    }
    return out;
  };

  /* ---------- colección de piezas ----------
     nivel 1 (fácil): como mucho una arista oculta en sus vistas; nivel 2 (difícil): más. */
  var CAPAS = [
    ["###/###", "#../#.."],                                   // L
    ["###/###/###", "##./##./##.", "#../#../#.."],            // escalera
    ["###/###/###", "#.#/#.#/#.#"],                           // U (ranura de delante atrás)
    ["###/###/###", ".../.../#..", ".../.../#.."],            // torre detrás a la izquierda
    ["###/###", ".#./.#."],                                   // T invertida
    ["###/###", "###/..."],                                   // escalón detrás (oculto)
    ["#.#/#.#", "###/###"],                                   // puente
    ["###/###/###", ".../.#./..."],                           // dado en el centro
    ["###/###/###", "###/#.#/###"],                           // cajeado arriba en el centro
    ["####/####", "#..#/#..#"],                               // U ancha
    ["###/###/###", "#../##./###"],                           // escalones en diagonal
    ["###/###/###", "#.#/###/###", "###/###/###"],            // cajeado de frente
    ["###/###", ".##/.##"],                                   // escalón a la izquierda
    ["##/##/##", "#./#./#.", "#./#./#."],                     // L alta
    ["####/####", "###./###.", "#.../#..."],                  // escalera ancha
    ["#..#/#..#", "####/####"],                               // puente ancho
    [".#./###/.#.", ".../.#./..."],                           // cruz con dado
    ["###/###/###", "###/.../...", "#../.../..."],            // muro delante con pilar
    ["###/###", "#.#/###"],                                   // muesca delante en el centro
    ["####/####/####", "##../##../##..", "#.../#.../...."]     // escalera con hueco detrás
  ];
  V.PIEZAS = CAPAS.map(function(c, i){
    var p = V.pieza(c);
    p.id = i;
    var ocultas = 0; V.NOMBRES.forEach(function(n){ ocultas += V.vista(p, n).ocu.length; });
    p.nivel = ocultas <= 1 ? 1 : 2;
    return p;
  });

  // Desordenar una lista (para las preguntas)
  V.barajar = function(a){
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
})();
