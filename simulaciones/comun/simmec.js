/* Simuladores de mecánica · un solo script para todas las fichas de mecánica.
   Uso en la ficha:
     <section class="card simmec" data-sim="engranajes"></section>
     <script src="../comun/simmec.js"></script>
   Tipos (data-sim): engranajes · interior · conicos · sinfin · cremallera · biela · levas
                     poleas · cadenas · cardan · oldham · embrague-disco · embrague-dientes
   Idioma: el mismo de la app (localStorage "electromecanica:idioma").
   Todo (dibujo + barras) está pensado para caber a la vez en la pantalla. */
(function(){
  "use strict";
  var EU = false;
  try { EU = localStorage.getItem("electromecanica:idioma") === "eu"; } catch (e) {}
  function L(es, eu){ return EU ? eu : es; }
  var NS = "http://www.w3.org/2000/svg";
  var PI = Math.PI;

  /* ---------- estilos (usan los colores de la ficha si existen) ---------- */
  var css = ""
    + ".simmec{display:grid;gap:10px}"
    + ".simmec h2 small{font-weight:400;color:var(--muted);font-size:12.5px;margin-left:auto}"
    + ".sm-cuerpo{display:grid;gap:12px;align-items:start}"
    + "@media (min-width:760px){.sm-cuerpo{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)}}"
    + ".sm-dibujo{background:#fff;border-radius:16px;padding:6px;border:1px solid rgba(0,0,0,.08)}"
    + ".sm-dibujo svg{display:block;width:100%;height:auto;max-height:min(58dvh,520px)}"
    + "@media (max-width:759px){.sm-dibujo svg{max-height:40dvh}}"
    + ".sm-mandos{display:grid;gap:9px}"
    + ".sm-bar label{display:flex;justify-content:space-between;gap:8px;font-size:13.5px;font-weight:600}"
    + ".sm-bar label b{color:var(--naranja-osc,#b45f00);font-variant-numeric:tabular-nums}"
    + ".sm-bar input{width:100%;accent-color:var(--naranja,#f39200);height:26px;margin:0}"
    + ".sm-chips{display:flex;flex-wrap:wrap;gap:6px}"
    + ".sm-chips button{font:inherit;font-size:13px;border:1.5px solid var(--naranja,#f39200);background:transparent;color:inherit;border-radius:999px;padding:4px 12px;cursor:pointer}"
    + ".sm-chips button[aria-pressed=true]{background:var(--naranja,#f39200);color:#fff}"
    + ".sm-lect{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:6px}"
    + ".sm-lect div{background:var(--naranja-soft,#fff0dc);border-radius:10px;padding:5px 9px;font-size:11.5px;line-height:1.3}"
    + ".sm-lect b{display:block;font-size:17px;color:var(--titulo,#242d5f);font-variant-numeric:tabular-nums}"
    + ".sm-nota{font-size:13px;color:var(--muted,#5d6382);margin:0}"
    + ".sm-estado{font-weight:600;font-size:14px;margin:0}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- ayudas para dibujar ---------- */
  function el(tag, at, padre){
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (padre) padre.appendChild(e);
    return e;
  }
  function f(n, d){ return (+n).toFixed(d == null ? 0 : d).replace(".", EU ? "," : ","); }

  /* Perfil de una rueda dentada (dientes trapeciales sencillos).
     z = dientes, m = módulo (tamaño del diente). interior=true → dientes hacia dentro. */
  function ruedaPath(z, m, interior){
    var r = m * z / 2, ra = interior ? r - m : r + m, rf = interior ? r + 1.25 * m : r - 1.25 * m;
    var paso = 2 * PI / z, wr = 0.62 * PI / z, wt = 0.32 * PI / z, d = "";
    for (var k = 0; k < z; k++){
      var c = k * paso;
      var pts = [[rf, c - paso / 2], [rf, c - wr], [ra, c - wt], [ra, c + wt], [rf, c + wr]];
      pts.forEach(function(p, i){
        d += (k === 0 && i === 0 ? "M" : "L") + (p[0] * Math.cos(p[1])).toFixed(2) + " " + (p[0] * Math.sin(p[1])).toFixed(2);
      });
    }
    d += "Z";
    if (interior){ // aro exterior de la corona
      var R = r + 3 * m;
      d += "M" + R + " 0A" + R + " " + R + " 0 1 0 " + (-R) + " 0A" + R + " " + R + " 0 1 0 " + R + " 0Z";
    }
    return d;
  }
  /* Radios (marcas) para que se note el giro */
  function radios(g, r, n, color){
    for (var k = 0; k < n; k++){
      var a = k * 2 * PI / n;
      el("line", { x1: 0, y1: 0, x2: (r * Math.cos(a)).toFixed(1), y2: (r * Math.sin(a)).toFixed(1), stroke: color, "stroke-width": 3, "stroke-linecap": "round" }, g);
    }
    el("circle", { r: Math.max(5, r * 0.14), fill: "#fff", stroke: color, "stroke-width": 3 }, g);
  }

  /* ---------- montaje común de la tarjeta ---------- */
  function tarjeta(caja, titulo){
    caja.innerHTML = "";
    var h = document.createElement("h2");
    h.innerHTML = L("Pruébalo", "Probatu") + "<small>" + L("simulación ralentizada", "simulazio motelduta") + "</small>";
    caja.appendChild(h);
    if (titulo){ var p = document.createElement("p"); p.className = "sm-nota"; p.textContent = titulo; caja.appendChild(p); }
    var cuerpo = document.createElement("div"); cuerpo.className = "sm-cuerpo"; caja.appendChild(cuerpo);
    var dib = document.createElement("div"); dib.className = "sm-dibujo"; cuerpo.appendChild(dib);
    var svg = el("svg", { viewBox: "0 0 400 300", role: "img" }, dib);
    var man = document.createElement("div"); man.className = "sm-mandos"; cuerpo.appendChild(man);
    return { svg: svg, man: man };
  }
  /* Barra deslizante: devuelve un objeto con .v (valor actual) */
  function barra(man, texto, min, max, paso, val, unidad, alCambiar){
    var d = document.createElement("div"); d.className = "sm-bar";
    var lab = document.createElement("label"); var t = document.createElement("span"); t.textContent = texto;
    var b = document.createElement("b"); lab.appendChild(t); lab.appendChild(b);
    var i = document.createElement("input"); i.type = "range"; i.min = min; i.max = max; i.step = paso; i.value = val;
    d.appendChild(lab); d.appendChild(i); man.appendChild(d);
    var o = { v: +val, input: i };
    function pon(){ o.v = +i.value; b.textContent = f(o.v, paso < 1 ? 1 : 0) + (unidad ? " " + unidad : ""); }
    i.addEventListener("input", function(){ pon(); alCambiar && alCambiar(); aLaVista(i); });
    pon();
    return o;
  }
  /* Si la tarjeta del simulador no se ve entera, la página baja sola hasta ella */
  function aLaVista(elem){
    var caja = elem.closest(".simmec"); if (!caja) return;
    var r = caja.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) window.scrollBy({ top: r.top - 8, behavior: "smooth" });
  }
  function chips(man, opciones, val, alCambiar){
    var d = document.createElement("div"); d.className = "sm-chips"; man.appendChild(d);
    var o = { v: val };
    opciones.forEach(function(op){
      var b = document.createElement("button"); b.type = "button"; b.textContent = op[1];
      b.setAttribute("aria-pressed", op[0] === val ? "true" : "false");
      b.addEventListener("click", function(){
        o.v = op[0];
        [].forEach.call(d.children, function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        alCambiar && alCambiar();
      });
      d.appendChild(b);
    });
    return o;
  }
  /* Recuadros de lectura: lect(man, ["i","n2"]) → objeto para poner textos */
  function lecturas(man, nombres){
    var d = document.createElement("div"); d.className = "sm-lect"; man.appendChild(d);
    var o = {};
    nombres.forEach(function(n){
      var c = document.createElement("div"); c.innerHTML = n[1] + "<b>–</b>"; d.appendChild(c);
      o[n[0]] = c.querySelector("b");
    });
    return o;
  }
  function nota(man, texto, clase){
    var p = document.createElement("p"); p.className = clase || "sm-nota"; p.textContent = texto; man.appendChild(p); return p;
  }
  /* Bucle de animación: fn(dt en segundos). Se para si la ficha no se ve. */
  function bucle(fn){
    var t0 = null;
    function paso(t){
      if (t0 !== null && !document.hidden) fn(Math.min(0.05, (t - t0) / 1000));
      t0 = t; requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }
  /* rpm reales → vueltas por segundo en la animación (ralentizada) */
  function vis(rpm){ return rpm / 900; }

  var COL = { a: "#f39200", b: "#242d5f", c: "#1d7a63", gris: "#9aa0b4", linea: "#5d6382" };

  /* ======================================================================
     1. Par de engranajes exteriores (rectos y helicoidales)
     ====================================================================== */
  function engranajes(caja, o){
    var t = tarjeta(caja, L("Cambia los dientes de cada rueda y la velocidad del piñón.", "Aldatu gurpil bakoitzaren hortz kopurua eta pinoiaren abiadura."));
    var z1 = barra(t.man, L("Dientes del piñón z₁", "Pinoiaren hortzak z₁"), 8, 30, 1, 10, "", dibuja);
    var z2 = barra(t.man, L("Dientes de la rueda z₂", "Gurpilaren hortzak z₂"), 10, 60, 1, 20, "", dibuja);
    var n1 = barra(t.man, L("Velocidad del piñón n₁", "Pinoiaren abiadura n₁"), 0, 1500, 50, 700, "rpm");
    var lt = lecturas(t.man, [["i", L("Relación i", "Erlazioa i")], ["n2", L("Rueda n₂ (rpm)", "Gurpila n₂ (rpm)")], ["s", L("Sentido", "Noranzkoa")]]);
    nota(t.man, L("i = z₂ / z₁ = n₁ / n₂. Si la rueda es más grande, gira más despacio.", "i = z₂ / z₁ = n₁ / n₂. Gurpila handiagoa bada, motelago biratzen du."));
    var m = 6, g1, g2, a1 = 0;
    function dibuja(){
      var Z1 = z1.v, Z2 = z2.v, r1 = m * Z1 / 2, r2 = m * Z2 / 2;
      t.svg.innerHTML = "";
      var W = 2 * (r1 + r2) + 4 * m + 20, H = 2 * Math.max(r1, r2) + 4 * m + 30;
      t.svg.setAttribute("viewBox", [-(r1 + 2 * m + 10), -H / 2, W, H].join(" "));
      g1 = el("g", {}, t.svg); g2 = el("g", {}, t.svg);
      el("path", { d: ruedaPath(Z1, m), fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2, "stroke-linejoin": "round" }, g1);
      radios(g1, r1 * 0.7, 4, COL.a);
      el("path", { d: ruedaPath(Z2, m), fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2, "stroke-linejoin": "round" }, g2);
      radios(g2, r2 * 0.75, 6, COL.b);
      g2.dataset.x = r1 + r2;
      // circunferencias primitivas (trazo y punto)
      el("circle", { r: r1, fill: "none", stroke: COL.linea, "stroke-dasharray": "10 4 2 4", "stroke-width": 1 }, t.svg);
      el("circle", { cx: r1 + r2, r: r2, fill: "none", stroke: COL.linea, "stroke-dasharray": "10 4 2 4", "stroke-width": 1 }, t.svg);
      lt.i.textContent = f(Z2 / Z1, 2);
      mueve();
    }
    function mueve(){
      var Z1 = z1.v, Z2 = z2.v;
      var a2 = -a1 * Z1 / Z2 + 180 + 180 / Z2;
      g1.setAttribute("transform", "rotate(" + a1.toFixed(2) + ")");
      g2.setAttribute("transform", "translate(" + g2.dataset.x + " 0) rotate(" + a2.toFixed(2) + ")");
      lt.n2.textContent = f(n1.v * Z1 / Z2);
      lt.s.textContent = L("contrario", "aurkakoa");
    }
    dibuja();
    bucle(function(dt){ a1 += 360 * vis(n1.v) * dt; mueve(); });
  }

  /* ======================================================================
     2. Dentado interior (piñón dentro de una corona)
     ====================================================================== */
  function interior(caja){
    var t = tarjeta(caja, L("El piñón gira dentro de la corona: los dos giran en el mismo sentido.", "Pinoiak koroaren barruan biratzen du: biek noranzko berean biratzen dute."));
    var z1 = barra(t.man, L("Dientes del piñón z₁", "Pinoiaren hortzak z₁"), 8, 24, 1, 12, "", dibuja);
    var z2 = barra(t.man, L("Dientes de la corona z₂", "Koroaren hortzak z₂"), 30, 60, 1, 40, "", dibuja);
    var n1 = barra(t.man, L("Velocidad del piñón n₁", "Pinoiaren abiadura n₁"), 0, 1500, 50, 700, "rpm");
    var lt = lecturas(t.man, [["i", L("Relación i", "Erlazioa i")], ["n2", L("Corona n₂ (rpm)", "Koroa n₂ (rpm)")], ["s", L("Sentido", "Noranzkoa")]]);
    var m = 6, g1, g2, a1 = 0, dx = 0;
    function dibuja(){
      var Z1 = z1.v, Z2 = z2.v, r1 = m * Z1 / 2, r2 = m * Z2 / 2, R = r2 + 3 * m + 6;
      dx = r2 - r1;
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", [-R, -R, 2 * R, 2 * R].join(" "));
      g2 = el("g", {}, t.svg); g1 = el("g", {}, t.svg);
      el("path", { d: ruedaPath(Z2, m, true), fill: "#dfe3f3", "fill-rule": "evenodd", stroke: COL.b, "stroke-width": 2 }, g2);
      for (var k = 0; k < 6; k++){ var a = k * PI / 3, rr = r2 + 2 * m; el("circle", { cx: rr * Math.cos(a), cy: rr * Math.sin(a), r: 3, fill: COL.b }, g2); }
      el("path", { d: ruedaPath(Z1, m), fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, g1);
      radios(g1, r1 * 0.7, 4, COL.a);
      el("circle", { r: 4, fill: COL.b }, t.svg);
      lt.i.textContent = f(Z2 / Z1, 2);
      mueve();
    }
    function mueve(){
      var a2 = a1 * z1.v / z2.v + 180 / z2.v;
      g1.setAttribute("transform", "translate(" + dx + " 0) rotate(" + a1.toFixed(2) + ")");
      g2.setAttribute("transform", "rotate(" + a2.toFixed(2) + ")");
      lt.n2.textContent = f(n1.v * z1.v / z2.v);
      lt.s.textContent = L("el mismo", "berbera");
    }
    dibuja();
    bucle(function(dt){ a1 += 360 * vis(n1.v) * dt; mueve(); });
  }

  /* ======================================================================
     3. Engranajes cónicos (vista lateral simplificada, ejes a 90°)
     ====================================================================== */
  function conicos(caja){
    var t = tarjeta(caja, L("Vista de lado: el piñón (eje horizontal) mueve la rueda (eje vertical). Los ejes forman 90°.", "Alboko ikuspegia: pinoiak (ardatz horizontala) gurpila (ardatz bertikala) mugitzen du. Ardatzek 90° osatzen dute."));
    var z1 = barra(t.man, L("Dientes del piñón z₁", "Pinoiaren hortzak z₁"), 10, 30, 1, 15, "", dibuja);
    var z2 = barra(t.man, L("Dientes de la rueda z₂", "Gurpilaren hortzak z₂"), 15, 60, 1, 30, "", dibuja);
    var n1 = barra(t.man, L("Velocidad del piñón n₁", "Pinoiaren abiadura n₁"), 0, 1500, 50, 700, "rpm");
    var lt = lecturas(t.man, [["i", L("Relación i", "Erlazioa i")], ["n2", L("Rueda n₂ (rpm)", "Gurpila n₂ (rpm)")]]);
    var c1, c2, d1 = 0, d2 = 0, dial1, dial2;
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "0 0 400 300");
      var r1 = 2.6 * z1.v, r2 = 2.6 * z2.v; // radios en el dibujo
      var X = 230, Y = 120;                // punto de encuentro de los dos conos (vértice común)
      // rueda (eje vertical): cono visto de lado, base abajo-derecha
      el("line", { x1: X, y1: 20, x2: X, y2: 290, stroke: COL.gris, "stroke-dasharray": "10 4 2 4" }, t.svg);
      el("line", { x1: 10, y1: Y, x2: 390, y2: Y, stroke: COL.gris, "stroke-dasharray": "10 4 2 4" }, t.svg);
      var w = 22;
      // rueda: trapecio desde (X - r2, Y + r1) a (X + r2, Y + r1) con espesor
      var p2 = [[X - r2, Y + r1], [X + r2, Y + r1], [X + r2 * (1 - w / r1 * 0.0) - r2 * 0.25, Y + r1 + w], [X - r2 + r2 * 0.25, Y + r1 + w]];
      el("polygon", { points: p2.map(String).join(" "), fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, t.svg);
      c2 = el("line", { x1: X - r2, y1: Y + r1, x2: X + r2, y2: Y + r1, stroke: COL.b, "stroke-width": 7, "stroke-dasharray": "6 6" }, t.svg);
      el("rect", { x: X - 7, y: Y + r1 + w, width: 14, height: 300 - (Y + r1 + w), fill: COL.b }, t.svg);
      // piñón (eje horizontal): trapecio a la izquierda del vértice
      var p1 = [[X - r2, Y - r1], [X - r2, Y + r1], [X - r2 - w, Y + r1 - r1 * 0.25], [X - r2 - w, Y - r1 + r1 * 0.25]];
      el("polygon", { points: p1.map(String).join(" "), fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, t.svg);
      c1 = el("line", { x1: X - r2, y1: Y - r1, x2: X - r2, y2: Y + r1, stroke: COL.a, "stroke-width": 7, "stroke-dasharray": "6 6" }, t.svg);
      el("rect", { x: 0, y: Y - 7, width: X - r2 - w, height: 14, fill: COL.a }, t.svg);
      // esferas para ver el giro
      dial1 = dial(t.svg, 40, 40, COL.a, L("piñón", "pinoia"));
      dial2 = dial(t.svg, 360, 260, COL.b, L("rueda", "gurpila"));
      lt.i.textContent = f(z2.v / z1.v, 2);
    }
    dibuja();
    bucle(function(dt){
      var v1 = vis(n1.v), v2 = v1 * z1.v / z2.v;
      d1 += v1 * dt; d2 += v2 * dt;
      c1.setAttribute("stroke-dashoffset", (-d1 * 120).toFixed(1));
      c2.setAttribute("stroke-dashoffset", (d2 * 240).toFixed(1));
      dial1(d1 * 360); dial2(d2 * 360);
      lt.n2.textContent = f(n1.v * z1.v / z2.v);
    });
  }
  /* Esfera pequeña con aguja: devuelve una función para girar la aguja (grados) */
  function dial(svg, x, y, color, texto){
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, svg);
    el("circle", { r: 22, fill: "#fff", stroke: color, "stroke-width": 2.5 }, g);
    var a = el("line", { x1: 0, y1: 0, x2: 0, y2: -17, stroke: color, "stroke-width": 4, "stroke-linecap": "round" }, g);
    el("circle", { r: 3.5, fill: color }, g);
    if (texto){ var tx = el("text", { y: 36, "text-anchor": "middle", "font-size": 12, fill: color, "font-weight": 600 }, g); tx.textContent = texto; }
    return function(gr){ a.setAttribute("transform", "rotate(" + gr.toFixed(1) + ")"); };
  }

  /* ======================================================================
     4. Tornillo sin fin y rueda
     ====================================================================== */
  function sinfin(caja){
    var t = tarjeta(caja, L("Por cada vuelta del tornillo, la rueda avanza tantos dientes como entradas tenga el tornillo.", "Torlojuaren bira bakoitzean, gurpilak torlojuaren sarrera adina hortz aurreratzen du."));
    var e = barra(t.man, L("Entradas del tornillo", "Torlojuaren sarrerak"), 1, 3, 1, 1, "", dibuja);
    var z = barra(t.man, L("Dientes de la rueda z", "Gurpilaren hortzak z"), 20, 60, 1, 30, "", dibuja);
    var n1 = barra(t.man, L("Velocidad del tornillo n₁", "Torlojuaren abiadura n₁"), 0, 1500, 50, 900, "rpm");
    var lt = lecturas(t.man, [["i", L("Relación i = z / e", "Erlazioa i = z / e")], ["n2", L("Rueda n₂ (rpm)", "Gurpila n₂ (rpm)")]]);
    nota(t.man, L("Reduce mucho la velocidad en poco espacio y la rueda no puede mover al tornillo (irreversible).", "Leku txikian abiadura asko murrizten du, eta gurpilak ezin du torlojua mugitu (itzulezina)."));
    var m = 5, gW, hilos, giro = 0, pW;
    function dibuja(){
      var r = m * z.v / 2, R = r + m + 4;
      t.svg.innerHTML = "";
      var H = 2 * R + 60;
      t.svg.setAttribute("viewBox", [-R - 40, -R - 6, 2 * R + 80, H].join(" "));
      gW = el("g", {}, t.svg);
      el("path", { d: ruedaPath(z.v, m), fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, gW);
      radios(gW, r * 0.75, 6, COL.b);
      // tornillo: cilindro bajo la rueda, tangente a su primitiva
      var y0 = r - 2 * m, alto = 4 * m, L0 = -R - 30, L1 = R + 30;
      el("rect", { x: L0, y: y0, width: L1 - L0, height: alto, rx: 6, fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, t.svg);
      el("rect", { x: L0 - 10, y: y0 + alto / 2 - 4, width: 10, height: 8, fill: COL.a }, t.svg);
      el("rect", { x: L1, y: y0 + alto / 2 - 4, width: 10, height: 8, fill: COL.a }, t.svg);
      // hilos inclinados: separación = paso axial · entradas / entradas (se dibujan todos los filetes)
      pW = PI * m; // paso entre filetes
      var clip = el("clipPath", { id: "sm-clip-sf" }, t.svg);
      el("rect", { x: L0, y: y0, width: L1 - L0, height: alto, rx: 6 }, clip);
      hilos = el("g", { "clip-path": "url(#sm-clip-sf)" }, t.svg);
      var gh = el("g", {}, hilos); hilos.g = gh;
      for (var x = L0 - 2 * pW; x < L1 + 2 * pW; x += pW){
        el("line", { x1: x, y1: y0 + alto, x2: x + pW * 0.6, y2: y0, stroke: COL.a, "stroke-width": 3 }, gh);
      }
      el("circle", { r: 4, fill: COL.b }, t.svg);
      lt.i.textContent = f(z.v / e.v);
    }
    dibuja();
    bucle(function(dt){
      giro += vis(n1.v) * dt;                       // vueltas del tornillo
      var avance = (giro * e.v * pW) % pW;          // los filetes avanzan e pasos por vuelta
      hilos.g.setAttribute("transform", "translate(" + (-avance).toFixed(2) + " 0)");
      var a2 = giro * 360 * e.v / z.v;              // giro de la rueda
      gW.setAttribute("transform", "rotate(" + a2.toFixed(2) + ")");
      lt.n2.textContent = f(n1.v * e.v / z.v, 1);
    });
  }

  /* ======================================================================
     5. Piñón y cremallera
     ====================================================================== */
  function cremallera(caja){
    var t = tarjeta(caja, L("Gira el piñón con la barra y mira cuánto avanza la cremallera.", "Biratu pinoia barrarekin eta begiratu zenbat aurreratzen duen kremailerak."));
    var giro = barra(t.man, L("Giro del piñón", "Pinoiaren biraketa"), -360, 360, 5, 0, "°", mueve);
    var z = barra(t.man, L("Dientes del piñón z", "Pinoiaren hortzak z"), 10, 30, 1, 16, "", dibuja);
    var mod = barra(t.man, L("Módulo m", "Modulua m"), 1, 4, 0.5, 2, "mm", dibuja);
    var lt = lecturas(t.man, [["x", L("Avance (mm)", "Aurrerapena (mm)")], ["v", L("Avance por vuelta (mm)", "Bira bakoitzeko (mm)")]]);
    nota(t.man, L("Avance por vuelta = π · m · z", "Bira bakoitzeko aurrerapena = π · m · z"));
    var gP, gR, M = 7, r;
    function dibuja(){
      r = M * z.v / 2;
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", [-200, -r - M - 10, 400, 2 * r + 4 * M + 72].join(" "));
      gR = el("g", {}, t.svg);
      // cremallera: dientes trapeciales, paso π·M, línea primitiva en y = r
      var p = PI * M, d = "M-700 " + (r + 3 * M);
      for (var x = -700; x < 700; x += p){
        d += "L" + x.toFixed(1) + " " + (r + 1.25 * M) + "L" + (x + p * 0.18).toFixed(1) + " " + (r - M) + "L" + (x + p * 0.5).toFixed(1) + " " + (r - M) + "L" + (x + p * 0.68).toFixed(1) + " " + (r + 1.25 * M);
      }
      d += "L700 " + (r + 1.25 * M) + "L700 " + (r + 3 * M) + "Z";
      el("path", { d: d, fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, gR);
      el("line", { x1: 0, y1: r + 3 * M + 12, x2: 0, y2: r + 3 * M + 26, stroke: COL.b, "stroke-width": 2 }, gR);
      var tx = el("text", { x: 4, y: r + 3 * M + 40, "font-size": 12, fill: COL.b, "font-weight": 600 }, gR); tx.textContent = "▲";
      el("line", { x1: 0, y1: r + 3 * M + 12, x2: 0, y2: r + 3 * M + 52, stroke: COL.gris, "stroke-dasharray": "3 3" }, t.svg);
      gP = el("g", {}, t.svg);
      el("path", { d: ruedaPath(z.v, M), fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, gP);
      radios(gP, r * 0.7, 4, COL.a);
      lt.v.textContent = f(PI * mod.v * z.v, 1);
      mueve();
    }
    function mueve(){
      var a = giro.v;
      // un diente del piñón mira hacia abajo cuando a = 0 (encaja en un hueco de la cremallera)
      gP.setAttribute("transform", "rotate(" + (a + 90 + 0).toFixed(1) + ")");
      var x = -r * a * PI / 180;               // en el dibujo
      gR.setAttribute("transform", "translate(" + (x - PI * M * 0.84).toFixed(2) + " 0)");
      lt.x.textContent = f(Math.abs(PI * mod.v * z.v * a / 360), 1) + (a > 0 ? " ←" : a < 0 ? " →" : "");
    }
    dibuja();
  }

  /* ======================================================================
     6. Biela-manivela
     ====================================================================== */
  function biela(caja){
    var t = tarjeta(caja, L("La manivela gira y la biela empuja el pistón adelante y atrás.", "Birabarkiak biratzen du eta bielak pistoia aurrera eta atzera bultzatzen du."));
    var r = barra(t.man, L("Radio de la manivela r", "Birabarkiaren erradioa r"), 20, 60, 1, 40, "mm", dibuja);
    var lb = barra(t.man, L("Longitud de la biela L", "Bielaren luzera L"), 120, 220, 5, 160, "mm", dibuja);
    var n = barra(t.man, L("Velocidad", "Abiadura"), 0, 120, 5, 40, "rpm");
    var lt = lecturas(t.man, [["c", L("Carrera = 2·r (mm)", "Ibilbidea = 2·r (mm)")], ["x", L("Posición (mm)", "Posizioa (mm)")], ["p", L("Punto", "Puntua")]]);
    var th = 0, man, bie, pis, pin, gx;
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "-80 -90 420 180");
      // cilindro
      var R = r.v, Lb = lb.v, xmin = Lb - R, xmax = Lb + R, pw = 50;
      el("rect", { x: xmin - 6, y: -34, width: xmax - xmin + pw + 30, height: 68, fill: "none", stroke: COL.linea, "stroke-width": 3 }, t.svg);
      el("rect", { x: xmin - 6, y: -36, width: 6, height: 72, fill: "#fff" }, t.svg);
      // marcas PMS / PMI
      [[xmin, "PMI"], [xmax, "PMS"]].forEach(function(q){
        el("line", { x1: q[0] + pw, y1: 40, x2: q[0] + pw, y2: 52, stroke: COL.gris, "stroke-width": 2 }, t.svg);
        var tx = el("text", { x: q[0] + pw, y: 66, "text-anchor": "middle", "font-size": 11, fill: COL.linea }, t.svg); tx.textContent = q[1];
      });
      el("circle", { r: R + 14, fill: "#f2f3f8", stroke: COL.gris, "stroke-dasharray": "4 4" }, t.svg);
      el("circle", { r: R, fill: "none", stroke: COL.gris, "stroke-dasharray": "2 4" }, t.svg);
      pis = el("rect", { y: -30, width: pw, height: 60, rx: 4, fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, t.svg);
      bie = el("line", { stroke: COL.c, "stroke-width": 9, "stroke-linecap": "round" }, t.svg);
      man = el("line", { x1: 0, y1: 0, stroke: COL.a, "stroke-width": 12, "stroke-linecap": "round" }, t.svg);
      el("circle", { r: 7, fill: "#fff", stroke: COL.a, "stroke-width": 3 }, t.svg);
      pin = el("circle", { r: 5, fill: "#fff", stroke: COL.c, "stroke-width": 3 }, t.svg);
      gx = el("circle", { r: 5, fill: "#fff", stroke: COL.c, "stroke-width": 3 }, t.svg);
      lt.c.textContent = f(2 * R);
      mueve();
    }
    function mueve(){
      var R = r.v, Lb = lb.v;
      var ax = R * Math.cos(th), ay = -R * Math.sin(th);
      var x = ax + Math.sqrt(Lb * Lb - ay * ay);   // posición del bulón del pistón
      man.setAttribute("x2", ax.toFixed(1)); man.setAttribute("y2", ay.toFixed(1));
      bie.setAttribute("x1", ax.toFixed(1)); bie.setAttribute("y1", ay.toFixed(1));
      bie.setAttribute("x2", x.toFixed(1)); bie.setAttribute("y2", 0);
      pin.setAttribute("cx", ax.toFixed(1)); pin.setAttribute("cy", ay.toFixed(1));
      gx.setAttribute("cx", x.toFixed(1)); gx.setAttribute("cy", 0);
      pis.setAttribute("x", (x - 10).toFixed(1));
      lt.x.textContent = f(x - (Lb - R));
      var c = Math.cos(th);
      lt.p.textContent = c > 0.995 ? "PMS" : c < -0.995 ? "PMI" : (Math.sin(th) > 0 ? L("vuelve", "itzultzen") : L("avanza", "aurrera"));
    }
    dibuja();
    bucle(function(dt){ th += 2 * PI * n.v / 60 * dt * 0.5; mueve(); });
  }

  /* ======================================================================
     7. Levas: perfil, seguidor y gráfica de elevación
     ====================================================================== */
  function levas(caja){
    var t = tarjeta(caja, L("Elige la leva y mira cómo sube y baja el seguidor. Abajo se dibuja su gráfica.", "Aukeratu espeka eta begiratu nola igotzen eta jaisten den jarraitzailea. Behean grafikoa marrazten da."));
    var tipo = chips(t.man, [["exc", L("Excéntrica", "Eszentrikoa")], ["oval", L("Ovalada", "Obalatua")], ["cor", L("Corazón", "Bihotza")], ["car", L("Caracol", "Barraskiloa")]], "exc", dibuja);
    var n = barra(t.man, L("Velocidad", "Abiadura"), 0, 60, 2, 20, "rpm");
    var lt = lecturas(t.man, [["h", L("Elevación (mm)", "Igoera (mm)")], ["a", L("Giro (°)", "Biraketa (°)")]]);
    var tx = nota(t.man, "");
    var th = 0, gC, seg, punto, R0 = 45, H = 30;
    // radio del perfil para el ángulo φ (en radianes, 0..2π)
    function radio(phi){
      phi = ((phi % (2 * PI)) + 2 * PI) % (2 * PI);
      switch (tipo.v){
        case "exc": { var e = H / 2, Rc = R0 + e; return e * Math.cos(phi) + Math.sqrt(Rc * Rc - e * e * Math.sin(phi) * Math.sin(phi)); }
        case "oval": { var a = R0 + H, b = R0; return a * b / Math.sqrt(Math.pow(b * Math.cos(phi), 2) + Math.pow(a * Math.sin(phi), 2)); }
        case "cor": return R0 + H * (phi <= PI ? phi / PI : (2 * PI - phi) / PI);
        default: return R0 + H * phi / (2 * PI);
      }
    }
    var textos = {
      exc: L("Excéntrica: sube y baja suave, de forma continua.", "Eszentrikoa: leun igo eta jaisten da, etenik gabe."),
      oval: L("Ovalada: sube y baja dos veces en cada vuelta.", "Obalatua: bira bakoitzean bi aldiz igo eta jaisten da."),
      cor: L("Corazón: sube y baja a velocidad constante (gráfica en triángulo).", "Bihotza: abiadura konstantean igo eta jaisten da (grafiko triangeluarra)."),
      car: L("Caracol: sube despacio y cae de golpe al final de la vuelta.", "Barraskiloa: poliki igotzen da eta bat-batean erortzen da biraren amaieran.")
    };
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "-90 -170 390 270");
      var d = "";
      for (var i = 0; i <= 180; i++){ var p = i / 180 * 2 * PI, rr = radio(p); d += (i ? "L" : "M") + (rr * Math.cos(p)).toFixed(1) + " " + (rr * Math.sin(p)).toFixed(1); }
      gC = el("g", {}, t.svg);
      el("path", { d: d + "Z", fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2.5 }, gC);
      el("line", { x1: 0, y1: 0, x2: 30, y2: 0, stroke: COL.a, "stroke-width": 3 }, gC);
      el("circle", { r: 6, fill: "#fff", stroke: COL.a, "stroke-width": 3 }, t.svg);
      // guía del seguidor
      el("rect", { x: -16, y: -165, width: 6, height: 70, fill: COL.gris }, t.svg);
      el("rect", { x: 10, y: -165, width: 6, height: 70, fill: COL.gris }, t.svg);
      seg = el("g", {}, t.svg);
      el("rect", { x: -9, y: -150, width: 18, height: 150, rx: 3, fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, seg);
      el("circle", { cy: 0, r: 9, fill: "#fff", stroke: COL.b, "stroke-width": 2.5 }, seg);
      // gráfica elevación-giro
      var gx0 = 100, gw = 190, gy0 = 70, gh = 80;
      el("line", { x1: gx0, y1: gy0, x2: gx0 + gw, y2: gy0, stroke: COL.linea }, t.svg);
      el("line", { x1: gx0, y1: gy0, x2: gx0, y2: gy0 - gh, stroke: COL.linea }, t.svg);
      var t1 = el("text", { x: gx0 + gw, y: gy0 + 14, "text-anchor": "end", "font-size": 10, fill: COL.linea }, t.svg); t1.textContent = "360°";
      var t2 = el("text", { x: gx0 + 4, y: gy0 - gh + 4, "font-size": 10, fill: COL.linea }, t.svg); t2.textContent = L("elevación", "igoera");
      var dg = "";
      for (var k = 0; k <= 180; k++){ var a = k / 180 * 2 * PI; dg += (k ? "L" : "M") + (gx0 + gw * k / 180).toFixed(1) + " " + (gy0 - (elev(a) / H) * (gh - 14)).toFixed(1); }
      el("path", { d: dg, fill: "none", stroke: COL.b, "stroke-width": 2.5 }, t.svg);
      punto = el("circle", { r: 5, fill: COL.a }, t.svg);
      punto.g = { x0: gx0, w: gw, y0: gy0, h: gh };
      tx.textContent = textos[tipo.v];
      mueve();
    }
    // elevación del seguidor (por encima del radio mínimo) cuando la leva ha girado a
    function elev(a){ return radio(-PI / 2 - a) - R0; }
    function mueve(){
      var a = th % (2 * PI);
      gC.setAttribute("transform", "rotate(" + (a * 180 / PI).toFixed(2) + ")");
      var h = elev(a);
      seg.setAttribute("transform", "translate(0 " + (-(R0 + h) - 9).toFixed(2) + ")");
      var g = punto.g;
      punto.setAttribute("cx", (g.x0 + g.w * a / (2 * PI)).toFixed(1));
      punto.setAttribute("cy", (g.y0 - (h / H) * (g.h - 14)).toFixed(1));
      lt.h.textContent = f(h, 1);
      lt.a.textContent = f(a * 180 / PI);
    }
    dibuja();
    bucle(function(dt){ th += 2 * PI * n.v / 60 * dt; mueve(); });
  }

  /* ======================================================================
     8. Poleas con correa  /  9. Cadena con piñones
     ====================================================================== */
  function transmision(caja, cadena){
    var t = tarjeta(caja, cadena
      ? L("La cadena une dos piñones dentados: no patina.", "Kateak hortzdun bi pinoi lotzen ditu: ez du irristatzen.")
      : L("La correa une dos poleas. La polea pequeña gira más deprisa.", "Uhalak bi polea lotzen ditu. Polea txikiak azkarrago biratzen du."));
    var a1, a2, n1, cruz;
    if (cadena){
      a1 = barra(t.man, L("Dientes del piñón motor z₁", "Pinoi eragilearen hortzak z₁"), 10, 40, 1, 15, "", dibuja);
      a2 = barra(t.man, L("Dientes del piñón conducido z₂", "Pinoi eragindakoaren hortzak z₂"), 10, 60, 1, 30, "", dibuja);
    } else {
      a1 = barra(t.man, L("Diámetro polea motriz d₁", "Polea eragilearen diametroa d₁"), 40, 200, 10, 80, "mm", dibuja);
      a2 = barra(t.man, L("Diámetro polea conducida d₂", "Polea eragindakoaren diametroa d₂"), 40, 300, 10, 160, "mm", dibuja);
    }
    n1 = barra(t.man, L("Velocidad motriz n₁", "Abiadura eragilea n₁"), 0, 1500, 50, 900, "rpm");
    if (!cadena) cruz = chips(t.man, [["abierta", L("Correa abierta", "Uhal irekia")], ["cruzada", L("Correa cruzada", "Uhal gurutzatua")]], "abierta", dibuja);
    var lt = lecturas(t.man, [["i", L("Relación i", "Erlazioa i")], ["n2", L("Conducida n₂ (rpm)", "Eragindakoa n₂ (rpm)")], ["s", L("Sentido", "Noranzkoa")]]);
    nota(t.man, cadena ? "n₁ · z₁ = n₂ · z₂" : "n₁ · d₁ = n₂ · d₂");
    var g1, g2, banda, r1, r2, giro = 0, largo = 0;
    function dibuja(){
      t.svg.innerHTML = "";
      // radios en el dibujo
      if (cadena){ r1 = a1.v * 2.2; r2 = a2.v * 2.2; } else { r1 = a1.v * 0.55; r2 = a2.v * 0.55; }
      var D = r1 + r2 + 70, X2 = D;
      var R = Math.max(r1, r2);
      t.svg.setAttribute("viewBox", [-r1 - 16, -R - 16, D + r1 + r2 + 32, 2 * R + 32].join(" "));
      var cruzada = !cadena && cruz.v === "cruzada";
      // tramos rectos de la correa (tangentes)
      var d;
      if (!cruzada){
        var al = Math.acos((r1 - r2) / D);
        var ax = Math.cos(al), ay = Math.sin(al);
        d = "M" + (r1 * ax) + " " + (-r1 * ay) + "L" + (X2 + r2 * ax) + " " + (-r2 * ay)
          + "A" + r2 + " " + r2 + " 0 " + (r2 >= r1 ? 1 : 0) + " 1 " + (X2 + r2 * ax) + " " + (r2 * ay)
          + "L" + (r1 * ax) + " " + (r1 * ay)
          + "A" + r1 + " " + r1 + " 0 " + (r1 > r2 ? 1 : 0) + " 1 " + (r1 * ax) + " " + (-r1 * ay) + "Z";
      } else {
        var be = Math.acos((r1 + r2) / D), bx = Math.cos(be), by = Math.sin(be);
        d = "M" + (r1 * bx) + " " + (-r1 * by) + "L" + (X2 - r2 * bx) + " " + (r2 * by)
          + "A" + r2 + " " + r2 + " 0 1 0 " + (X2 - r2 * bx) + " " + (-r2 * by)
          + "L" + (r1 * bx) + " " + (r1 * by)
          + "A" + r1 + " " + r1 + " 0 1 1 " + (r1 * bx) + " " + (-r1 * by) + "Z";
      }
      g1 = el("g", {}, t.svg); g2 = el("g", {}, t.svg);
      if (cadena){
        var mm = 2 * PI * r1 / a1.v / PI; // módulo equivalente para que el paso coincida
        el("path", { d: ruedaPath(a1.v, 2 * r1 / a1.v), fill: "#ffe2b8", stroke: COL.a, "stroke-width": 1.5 }, g1);
        el("path", { d: ruedaPath(a2.v, 2 * r2 / a2.v), fill: "#dfe3f3", stroke: COL.b, "stroke-width": 1.5 }, g2);
      } else {
        el("circle", { r: r1, fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, g1);
        el("circle", { r: r2, fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, g2);
      }
      radios(g1, r1 * 0.75, 4, COL.a);
      radios(g2, r2 * 0.8, 5, COL.b);
      banda = el("path", { d: d, fill: "none", stroke: cadena ? "#3a3f55" : "#2b2b29", "stroke-width": cadena ? 6 : 5, "stroke-linejoin": "round",
        "stroke-dasharray": cadena ? "7 3" : "14 6" }, t.svg);
      lt.i.textContent = f(a2.v / a1.v, 2);
      lt.s.textContent = cruzada ? L("contrario", "aurkakoa") : L("el mismo", "berbera");
      g2.dataset.x = X2;
      mueve();
    }
    function mueve(){
      var cruzada = !cadena && cruz.v === "cruzada";
      var ang1 = giro * 360, ang2 = (cruzada ? -1 : 1) * giro * 360 * a1.v / a2.v;
      g1.setAttribute("transform", "rotate(" + ang1.toFixed(2) + ")");
      g2.setAttribute("transform", "translate(" + g2.dataset.x + " 0) rotate(" + ang2.toFixed(2) + ")");
      banda.setAttribute("stroke-dashoffset", (-giro * 2 * PI * r1).toFixed(1));
      lt.n2.textContent = f(n1.v * a1.v / a2.v);
    }
    dibuja();
    bucle(function(dt){ giro += vis(n1.v) * dt; mueve(); });
  }

  /* ======================================================================
     10. Junta cardán: la salida no gira a velocidad constante
     ====================================================================== */
  function cardan(caja){
    var t = tarjeta(caja, L("Con los ejes en ángulo, la salida se adelanta y se retrasa en cada vuelta. Con doble cardán se compensa.", "Ardatzak angeluan daudenean, irteera aurreratu eta atzeratu egiten da bira bakoitzean. Kardan bikoitzarekin konpentsatzen da."));
    var b = barra(t.man, L("Ángulo entre ejes β", "Ardatzen arteko angelua β"), 0, 45, 1, 30, "°", dibuja);
    var n = barra(t.man, L("Velocidad de entrada", "Sarrerako abiadura"), 0, 60, 2, 20, "rpm");
    var tipo = chips(t.man, [["simple", L("Cardán simple", "Kardan sinplea")], ["doble", L("Doble cardán", "Kardan bikoitza")]], "simple", dibuja);
    var lt = lecturas(t.man, [["max", L("ω salida máx.", "Irteerako ω max.")], ["min", L("ω salida mín.", "Irteerako ω min.")], ["d", L("Desfase (°)", "Desfasea (°)")]]);
    var th = 0, d1, d2, punto, eje2, gr = {};
    function salida(a){ // ángulo de salida para el de entrada a (cardán simple)
      var be = b.v * PI / 180;
      return Math.atan2(Math.sin(a), Math.cos(a) * Math.cos(be)) ;
    }
    function relVel(a){
      var be = b.v * PI / 180, s = Math.sin(a);
      if (tipo.v === "doble") return 1;
      return Math.cos(be) / (1 - s * s * Math.sin(be) * Math.sin(be));
    }
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "0 0 400 290");
      var be = b.v * PI / 180, cx = 150, cy = 112;
      // eje de entrada y de salida (vista lateral)
      el("rect", { x: 20, y: cy - 7, width: cx - 30, height: 14, fill: COL.a }, t.svg);
      el("path", { d: "M" + (cx - 14) + " " + (cy - 20) + "h14v40h-14", fill: "none", stroke: COL.a, "stroke-width": 6 }, t.svg);
      var dob = tipo.v === "doble";
      eje2 = el("g", { transform: "translate(" + cx + " " + cy + ") rotate(" + (-b.v) + ")" }, t.svg);
      el("path", { d: "M14 -20h-14v40h14", fill: "none", stroke: dob ? COL.c : COL.b, "stroke-width": 6 }, eje2);
      el("rect", { x: 10, y: -7, width: dob ? 90 : 140, height: 14, fill: dob ? COL.c : COL.b }, eje2);
      el("circle", { r: 7, fill: "#fff", stroke: COL.linea, "stroke-width": 3 }, t.svg);
      if (dob){ // segundo cardán: la salida vuelve a ser paralela a la entrada
        var x2 = cx + 100 * Math.cos(be), y2 = cy - 100 * Math.sin(be);
        el("circle", { cx: x2, cy: y2, r: 7, fill: "#fff", stroke: COL.linea, "stroke-width": 3 }, t.svg);
        el("rect", { x: x2 + 8, y: y2 - 7, width: 380 - x2, height: 14, fill: COL.b }, t.svg);
      }
      var tb = el("text", { x: cx + 26, y: cy + 4, "font-size": 12, fill: COL.linea }, t.svg); tb.textContent = "β = " + b.v + "°";
      d1 = dial(t.svg, 40, 150, COL.a, L("entrada", "sarrera"));
      d2 = dial(t.svg, 110, 150, COL.b, L("salida", "irteera"));
      // gráfica velocidad de salida / entrada durante una vuelta
      var x0 = 160, w = 225, y0 = 245, h = 110;
      gr = { x0: x0, w: w, y0: y0, h: h };
      el("rect", { x: x0, y: y0 - h, width: w, height: h, fill: "#f6f7fb", stroke: "#e2e4ee" }, t.svg);
      function Y(v){ return y0 - h / 2 - (v - 1) * h / 0.9; }
      el("line", { x1: x0, x2: x0 + w, y1: Y(1), y2: Y(1), stroke: COL.gris, "stroke-dasharray": "4 4" }, t.svg);
      var dd = "";
      for (var k = 0; k <= 120; k++){ var a = k / 120 * 2 * PI; dd += (k ? "L" : "M") + (x0 + w * k / 120).toFixed(1) + " " + Y(relVel(a)).toFixed(1); }
      el("path", { d: dd, fill: "none", stroke: COL.b, "stroke-width": 2.5 }, t.svg);
      var tt = el("text", { x: x0 + 4, y: y0 - h + 13, "font-size": 11, fill: COL.linea }, t.svg); tt.textContent = L("velocidad salida / entrada", "irteera / sarrera abiadura");
      var t1 = el("text", { x: x0 - 4, y: Y(1) + 4, "text-anchor": "end", "font-size": 11, fill: COL.linea }, t.svg); t1.textContent = "1";
      var t3 = el("text", { x: x0 + w, y: y0 + 14, "text-anchor": "end", "font-size": 10, fill: COL.linea }, t.svg); t3.textContent = L("1 vuelta", "bira 1");
      punto = el("circle", { r: 5, fill: COL.a }, t.svg); punto.Y = Y;
      var be2 = b.v * PI / 180;
      lt.max.textContent = dob ? "1,00" : f(1 / Math.cos(be2), 2);
      lt.min.textContent = dob ? "1,00" : f(Math.cos(be2), 2);
      mueve();
    }
    function mueve(){
      var a = th % (2 * PI);
      var s = tipo.v === "doble" ? a : salida(a);
      d1(a * 180 / PI); d2(s * 180 / PI);
      var dif = ((a - s) * 180 / PI);
      dif = ((dif + 540) % 360) - 180;
      lt.d.textContent = f(Math.abs(dif), 1);
      punto.setAttribute("cx", (gr.x0 + gr.w * a / (2 * PI)).toFixed(1));
      punto.setAttribute("cy", punto.Y(relVel(a)).toFixed(1));
      // el eje de salida gira: se nota por la sombra de la horquilla
    }
    dibuja();
    bucle(function(dt){ th += 2 * PI * n.v / 60 * dt; mueve(); });
  }

  /* ======================================================================
     11. Acoplamiento Oldham: el disco central se desliza y compensa el desplazamiento
     ====================================================================== */
  function oldham(caja){
    var t = tarjeta(caja, L("Vista de frente. Mueve la desalineación: el disco central se desliza en las ranuras y la salida gira igual que la entrada.", "Aurreko ikuspegia. Mugitu lerrokatze-desbideratzea: erdiko diskoa arteketan irristatzen da eta irteerak sarrerak bezala biratzen du."));
    var e = barra(t.man, L("Desalineación de los ejes e", "Ardatzen desbideratzea e"), 0, 30, 1, 16, "mm", dibuja);
    var n = barra(t.man, L("Velocidad", "Abiadura"), 0, 60, 2, 15, "rpm");
    var lt = lecturas(t.man, [["s", L("Velocidad salida", "Irteerako abiadura")], ["c", L("Recorrido del disco", "Diskoaren ibilbidea")]]);
    nota(t.man, L("El centro del disco da vueltas en un círculo de diámetro e, al doble de velocidad.", "Diskoaren erdiguneak e diametroko zirkulu batean biratzen du, abiadura bikoitzean."));
    var th = 0, h1, h2, disco, traza, E;
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "-92 -92 236 184");
      E = e.v * 1.6;
      var c2x = E;
      // cubo de entrada (naranja) y de salida (azul, a trazos): sus centros están desplazados e
      el("circle", { cx: 0, r: 80, fill: "#fff3e0", stroke: COL.a, "stroke-width": 2 }, t.svg);
      el("circle", { cx: c2x, r: 80, fill: "none", stroke: COL.b, "stroke-width": 2, "stroke-dasharray": "6 4" }, t.svg);
      h1 = el("rect", { x: -80, y: -11, width: 160, height: 22, fill: "rgba(243,146,0,.25)" }, t.svg);
      h2 = el("rect", { x: -11, y: -80, width: 22, height: 160, fill: "rgba(36,45,95,.18)" }, t.svg);
      traza = el("circle", { cx: E / 2, cy: 0, r: E / 2, fill: "none", stroke: COL.c, "stroke-dasharray": "3 3", "stroke-width": 2 }, t.svg);
      disco = el("g", {}, t.svg);
      el("circle", { r: 56, fill: "#e5f2ee", stroke: COL.c, "stroke-width": 2.5 }, disco);
      el("rect", { x: -56, y: -9, width: 112, height: 18, rx: 3, fill: COL.a, opacity: .85 }, disco);
      el("rect", { x: -9, y: -56, width: 18, height: 112, rx: 3, fill: COL.b, opacity: .8 }, disco);
      el("circle", { r: 4, fill: COL.c }, disco);
      el("circle", { r: 4, fill: COL.a }, t.svg);
      el("circle", { cx: c2x, r: 4, fill: COL.b }, t.svg);
      lt.c.textContent = e.v + " mm";
      lt.s.textContent = L("= entrada", "= sarrera");
      mueve();
    }
    function mueve(){
      var a = th, u = [Math.cos(a), Math.sin(a)];
      var k = E * Math.cos(a);              // posición del centro del disco a lo largo de la ranura de entrada
      var px = k * u[0], py = k * u[1];
      var g = a * 180 / PI;
      h1.setAttribute("transform", "rotate(" + g.toFixed(2) + ")");
      h2.setAttribute("transform", "translate(" + E + " 0) rotate(" + g.toFixed(2) + ")");
      disco.setAttribute("transform", "translate(" + px.toFixed(2) + " " + py.toFixed(2) + ") rotate(" + g.toFixed(2) + ")");
    }
    dibuja();
    bucle(function(dt){ th += 2 * PI * n.v / 60 * dt; mueve(); });
  }

  /* ======================================================================
     12. Embrague de disco (pedal)
     ====================================================================== */
  function embragueDisco(caja){
    var t = tarjeta(caja, L("Pisa el pedal con la barra. Al pisar, el plato se separa y el disco deja de transmitir el giro.", "Zapaldu pedala barrarekin. Zapaltzean, platera bereizi egiten da eta diskoak biraketa transmititzeari uzten dio."));
    var p = barra(t.man, L("Pedal pisado", "Pedala zapalduta"), 0, 100, 1, 0, "%", dibuja);
    var n = barra(t.man, L("Velocidad del motor", "Motorraren abiadura"), 0, 3000, 100, 1500, "rpm");
    var lt = lecturas(t.man, [["e", L("Motor (rpm)", "Motorra (rpm)")], ["s", L("Caja de cambios (rpm)", "Abiadura-kutxa (rpm)")]]);
    var est = nota(t.man, "", "sm-estado");
    var a1 = 0, a2 = 0, d1, d2, rel = 1;
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "0 0 400 260");
      var sep = p.v / 100 * 16;     // separación del plato
      var cy = 110;
      el("line", { x1: 0, y1: cy, x2: 400, y2: cy, stroke: COL.gris, "stroke-dasharray": "10 4 2 4" }, t.svg);
      // volante motor (izquierda)
      el("rect", { x: 30, y: cy - 90, width: 40, height: 180, rx: 6, fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, t.svg);
      el("rect", { x: 0, y: cy - 10, width: 30, height: 20, fill: COL.a }, t.svg);
      var t0 = el("text", { x: 50, y: cy + 110, "text-anchor": "middle", "font-size": 12, fill: COL.a, "font-weight": 600 }, t.svg); t0.textContent = L("volante", "bolantea");
      // disco con forros (se mueve un poco con el plato)
      var xd = 72 + sep * 0.4;
      el("rect", { x: xd, y: cy - 75, width: 6, height: 150, fill: "#8c6a3f" }, t.svg);
      el("rect", { x: xd + 6, y: cy - 75, width: 4, height: 150, fill: COL.c }, t.svg);
      el("rect", { x: xd + 10, y: cy - 75, width: 6, height: 150, fill: "#8c6a3f" }, t.svg);
      var t1 = el("text", { x: xd + 8, y: cy - 82, "text-anchor": "middle", "font-size": 12, fill: COL.c, "font-weight": 600 }, t.svg); t1.textContent = L("disco", "diskoa");
      // plato de presión
      var xp = 90 + sep;
      el("rect", { x: xp, y: cy - 80, width: 22, height: 160, rx: 4, fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, t.svg);
      var t2 = el("text", { x: xp + 11, y: cy + 100, "text-anchor": "middle", "font-size": 12, fill: COL.b, "font-weight": 600 }, t.svg); t2.textContent = L("plato", "platera");
      // muelles (diafragma) que empujan el plato
      for (var k = -1; k <= 1; k += 2){
        var y = cy + k * 50, x0 = xp + 22, x1 = 190, dd = "M" + x0 + " " + y;
        for (var i = 1; i <= 8; i++) dd += "L" + (x0 + (x1 - x0) * i / 8).toFixed(1) + " " + (y + (i % 2 ? -8 : 8));
        el("path", { d: dd, fill: "none", stroke: COL.linea, "stroke-width": 2.5 }, t.svg);
      }
      el("rect", { x: 190, y: cy - 90, width: 10, height: 180, fill: COL.gris }, t.svg);
      // eje de salida (hacia la caja de cambios)
      el("rect", { x: xd + 6, y: cy - 6, width: 330 - xd, height: 12, fill: COL.c }, t.svg);
      d1 = dial(t.svg, 260, 50, COL.a, L("motor", "motorra"));
      d2 = dial(t.svg, 345, 50, COL.c, L("salida", "irteera"));
      // pedal
      var ang = -20 + p.v * 0.45;
      var gp = el("g", { transform: "translate(300 200) rotate(" + ang + ")" }, t.svg);
      el("line", { x1: 0, y1: 0, x2: 0, y2: -50, stroke: COL.linea, "stroke-width": 6, "stroke-linecap": "round" }, gp);
      el("rect", { x: -16, y: -58, width: 32, height: 10, rx: 3, fill: COL.linea }, gp);
      el("circle", { cx: 300, cy: 200, r: 5, fill: COL.linea }, t.svg);
      // estado
      if (p.v < 40){ rel = 1; est.textContent = L("Embragado: el disco aprieta y la salida gira con el motor.", "Enbragatuta: diskoak estutu egiten du eta irteerak motorrarekin biratzen du."); est.style.color = COL.c; }
      else if (p.v < 70){ rel = 1 - (p.v - 40) / 30; est.textContent = L("Patinando: transmite solo parte del giro (y el disco se desgasta).", "Irristatzen: biraketaren zati bat bakarrik transmititzen du (eta diskoa higatu egiten da)."); est.style.color = COL.a; }
      else { rel = 0; est.textContent = L("Desembragado: el disco queda libre y la salida se para.", "Desenbragatuta: diskoa aske geratzen da eta irteera gelditu egiten da."); est.style.color = "#c0392b"; }
    }
    dibuja();
    bucle(function(dt){
      var v1 = vis(n.v) * 0.5;
      a1 += v1 * dt * 360; a2 += v1 * rel * dt * 360;
      d1(a1); d2(a2);
      lt.e.textContent = f(n.v); lt.s.textContent = f(n.v * rel);
    });
  }

  /* ======================================================================
     13. Embrague de dientes (frontales)
     ====================================================================== */
  function embragueDientes(caja){
    var t = tarjeta(caja, L("Desliza la mitad derecha: cuando los dientes encajan, el eje de salida gira con el de entrada.", "Irristatu eskuineko erdia: hortzak txertatzen direnean, irteerako ardatzak sarrerakoarekin biratzen du."));
    var p = barra(t.man, L("Posición de la mitad móvil", "Erdi mugikorraren posizioa"), 0, 100, 1, 0, "%", dibuja);
    var n = barra(t.man, L("Velocidad de entrada", "Sarrerako abiadura"), 0, 60, 2, 20, "rpm");
    var est = nota(t.man, "", "sm-estado");
    nota(t.man, L("Solo se debe embragar parado o muy despacio: si no, los dientes chocan.", "Geldirik edo oso poliki bakarrik enbragatu behar da: bestela, hortzek talka egiten dute."));
    var a1 = 0, a2 = 0, d1, d2, une = false, f1, f2;
    function dientes(x, cara, color, despl){ // cara: +1 dientes hacia la derecha, -1 hacia la izquierda
      var g = el("g", {}, t.svg), h = 22, ancho = 26, y0 = 50, y1 = 170, d = "";
      var base = x;
      d = "M" + base + " " + y0;
      for (var y = y0; y < y1; y += 2 * ancho){
        d += "L" + base + " " + y + "L" + (base + cara * h) + " " + (y) + "L" + (base + cara * h) + " " + (y + ancho) + "L" + base + " " + (y + ancho);
      }
      d += "L" + base + " " + y1;
      el("path", { d: d, fill: "none", stroke: color, "stroke-width": 3 }, g);
      return g;
    }
    function dibuja(){
      t.svg.innerHTML = "";
      t.svg.setAttribute("viewBox", "0 0 400 240");
      var gap = 40 * (1 - p.v / 100);        // separación entre las caras
      var xl = 170, xr = xl + gap;             // caras de los dientes
      el("line", { x1: 0, y1: 110, x2: 400, y2: 110, stroke: COL.gris, "stroke-dasharray": "10 4 2 4" }, t.svg);
      el("rect", { x: 0, y: 100, width: 100, height: 20, fill: COL.a }, t.svg);
      el("rect", { x: 100, y: 50, width: xl - 100, height: 120, fill: "#ffe2b8", stroke: COL.a, "stroke-width": 2 }, t.svg);
      f1 = dientes(xl, 1, COL.a);
      el("rect", { x: xr + 22, y: 50, width: 90, height: 120, fill: "#dfe3f3", stroke: COL.b, "stroke-width": 2 }, t.svg);
      f2 = dientes(xr + 22, -1, COL.b);
      f2.setAttribute("transform", "translate(0 26)");
      el("rect", { x: xr + 112, y: 100, width: 400 - xr - 112, height: 20, fill: COL.b }, t.svg);
      // horquilla de mando
      el("rect", { x: xr + 60, y: 30, width: 14, height: 20, fill: COL.linea }, t.svg);
      el("line", { x1: xr + 67, y1: 30, x2: xr + 67, y2: 8, stroke: COL.linea, "stroke-width": 5 }, t.svg);
      d1 = dial(t.svg, 50, 200, COL.a, L("entrada", "sarrera"));
      d2 = dial(t.svg, 350, 200, COL.b, L("salida", "irteera"));
      une = p.v > 55;
      est.textContent = une ? L("Embragado: los dientes encajan y transmiten el giro sin patinar.", "Enbragatuta: hortzak txertatzen dira eta biraketa irristatu gabe transmititzen dute.")
                            : L("Desembragado: la salida está parada.", "Desenbragatuta: irteera geldirik dago.");
      est.style.color = une ? COL.c : "#c0392b";
    }
    dibuja();
    bucle(function(dt){
      var v = n.v / 60 * dt * 360;
      a1 += v; if (une) a2 += v;
      d1(a1); d2(a2);
    });
  }

  /* ---------- arranque ---------- */
  var TIPOS = { engranajes: engranajes, interior: interior, conicos: conicos, sinfin: sinfin, cremallera: cremallera,
    biela: biela, levas: levas, poleas: function(c){ transmision(c, false); }, cadenas: function(c){ transmision(c, true); },
    cardan: cardan, oldham: oldham, "embrague-disco": embragueDisco, "embrague-dientes": embragueDientes };
  function iniciar(){
    [].forEach.call(document.querySelectorAll(".simmec[data-sim]"), function(c){
      var fn = TIPOS[c.getAttribute("data-sim")];
      if (fn) { try { fn(c); } catch (e) { console.error(e); } }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
