/* Fichas didácticas bilingües · idioma, pestañas y partes resaltables.
   Idioma: el mismo que se eligió en la portada de la app (localStorage "electromecanica:idioma").
   Texto bilingüe (forma nueva): los textos vienen de textos/<área>/<ficha>.js; ver comun/textos.js.
   Texto bilingüe (forma antigua, la de las fichas que aún no se han pasado):
     · bloques:   <p class="es">…</p><p class="eu">…</p>
     · etiquetas: <text data-es="Bobina" data-eu="Bobina"></text>
     · en JS:     T("castellano", "euskara")
   Pestañas: <nav class="pestanas"></nav> + <section class="panel" data-tab="id" data-es="…" data-eu="…">
   Partes: <ul class="partes" data-svg="idSvg"><li><button data-parte="x">…</button></li></ul>
           y en el SVG elementos con class="resaltable" data-parte="x". */
(function(){
  var CLAVE = "electromecanica:idioma";
  var idioma = "es";
  try { idioma = localStorage.getItem(CLAVE) === "eu" ? "eu" : "es"; } catch (e) {}
  var avisos = [];
  window.T = function(es, eu){ return idioma === "eu" ? eu : es; };
  window.idioma = function(){ return idioma; };
  window.alCambiarIdioma = function(fn){ avisos.push(fn); };

  // nombre de una pestaña: data-texto (con textos.js) o, en las fichas antiguas, data-es / data-eu
  function nombrePestana(p){
    if (p.hasAttribute("data-texto") && window.C) return C.plano(p.getAttribute("data-texto"));
    return p.getAttribute("data-" + idioma) || p.getAttribute("data-es");
  }
  function aplicar(){
    document.documentElement.lang = idioma;
    if (window.ponerTextos) ponerTextos();   // textos de «contenido» (comun/textos.js)
    [].forEach.call(document.querySelectorAll("[data-es]"), function(el){
      if (el.classList.contains("panel")) return;
      el.textContent = el.getAttribute("data-" + idioma) || el.getAttribute("data-es");
    });
    [].forEach.call(document.querySelectorAll("[data-tit-es]"), function(el){
      el.setAttribute("aria-label", el.getAttribute("data-tit-" + idioma));
    });
    var t = document.querySelector("h1");
    if (t) document.title = t.textContent;
    var b = document.querySelector(".idioma");
    if (b) b.innerHTML = idioma === "eu" ? "EU · <b>ES</b>" : "<b>EU</b> · ES";
    if (b) b.setAttribute("aria-label", idioma === "eu" ? "Cambiar a castellano" : "Euskarara aldatu");
    pestanas();
    avisos.forEach(function(fn){ try { fn(idioma); } catch (e) { console.error(e); } });
  }

  /* pestañas */
  var nav, paneles, actual = null;
  function pestanas(){
    if (!nav) return;
    nav.innerHTML = "";
    paneles.forEach(function(p, i){
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab");
      b.innerHTML = '<span class="n">' + (i + 1) + '</span>' + nombrePestana(p);
      b.setAttribute("aria-selected", p.getAttribute("data-tab") === actual ? "true" : "false");
      b.addEventListener("click", function(){ abrir(p.getAttribute("data-tab"), true); });
      nav.appendChild(b);
    });
  }
  function abrir(id, mover){
    actual = id;
    paneles.forEach(function(p){ p.hidden = p.getAttribute("data-tab") !== id; });
    [].forEach.call(nav.children, function(b, i){
      b.setAttribute("aria-selected", paneles[i].getAttribute("data-tab") === id ? "true" : "false");
      if (paneles[i].getAttribute("data-tab") === id && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "center" });
    });
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    if (mover) window.scrollTo({ top: 0 });
    var ev; try { ev = new CustomEvent("pestana", { detail: id }); document.dispatchEvent(ev); } catch (e) {}
  }
  window.abrirPestana = function(id){ abrir(id, true); };

  /* partes resaltables */
  function partes(){
    [].forEach.call(document.querySelectorAll(".partes"), function(lista){
      var svg = document.getElementById(lista.getAttribute("data-svg"));
      function marcar(id){
        [].forEach.call(lista.querySelectorAll("button"), function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-parte") === id ? "true" : "false"); });
        if (!svg) return;
        svg.classList.toggle("enfoque", !!id);
        [].forEach.call(svg.querySelectorAll(".resaltable"), function(el){
          el.classList.toggle("activo", (" " + el.getAttribute("data-parte") + " ").indexOf(" " + id + " ") >= 0);
        });
      }
      lista.addEventListener("click", function(ev){
        var b = ev.target.closest("button"); if (!b) return;
        marcar(b.getAttribute("aria-pressed") === "true" ? null : b.getAttribute("data-parte"));
      });
      if (svg) svg.addEventListener("click", function(ev){
        var el = ev.target.closest(".resaltable"); if (!el) return;
        var id = el.getAttribute("data-parte").split(" ")[0];
        var b = lista.querySelector('[data-parte="' + id + '"]');
        marcar(b && b.getAttribute("aria-pressed") === "true" ? null : id);
      });
    });
  }

  /* Arrastrar a izquierda o derecha para pasar a la pestaña de al lado.
     Con el dedo (móvil/tablet) y también con el ratón (PC).
     No cuenta si el gesto empieza en una barra, un campo, la fila de pestañas,
     un pulsador que se mantiene apretado o algo que se desplaza de lado (tablas anchas). */
  function arrastre(){
    var MIN = 60;          // píxeles mínimos en horizontal
    var TIEMPO = 800;      // el gesto tiene que ser rápido (ms)
    var ini = null;
    function vale(el){
      if (!el || !el.closest) return false;
      if (el.closest("input, select, textarea, .pestanas, .pulsador, #cabeza, [data-sin-arrastre]")) return false;
      for (var e = el; e && e !== document.body; e = e.parentElement) {   // ¿se desplaza de lado?
        if (e.scrollWidth > e.clientWidth + 2) {
          var ox = getComputedStyle(e).overflowX;
          if (ox === "auto" || ox === "scroll") return false;
        }
      }
      return true;
    }
    function empieza(x, y, el){ ini = vale(el) ? { x: x, y: y, t: Date.now() } : null; }
    function acaba(x, y, tiempo){
      if (!ini) return false;
      var dx = x - ini.x, dy = y - ini.y, dt = Date.now() - ini.t;
      ini = null;
      if (dt > tiempo || Math.abs(dx) < MIN || Math.abs(dx) < 2 * Math.abs(dy)) return false;
      var i = paneles.findIndex(function(p){ return p.getAttribute("data-tab") === actual; });
      var j = dx < 0 ? i + 1 : i - 1;              // hacia la izquierda → siguiente
      if (j < 0 || j >= paneles.length) return false;
      var p = paneles[j];
      abrir(p.getAttribute("data-tab"), true);
      p.classList.remove("desde-der", "desde-izq");
      void p.offsetWidth;                           // reinicia la animación
      p.classList.add(dx < 0 ? "desde-der" : "desde-izq");
      return true;
    }
    paneles.forEach(function(p){
      p.addEventListener("animationend", function(){ p.classList.remove("desde-der", "desde-izq"); });
    });
    // dedo
    document.addEventListener("touchstart", function(e){
      if (e.touches.length !== 1) { ini = null; return; }
      empieza(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });
    document.addEventListener("touchend", function(e){
      var t = e.changedTouches[0]; if (t) acaba(t.clientX, t.clientY, TIEMPO);
    }, { passive: true });
    document.addEventListener("touchcancel", function(){ ini = null; }, { passive: true });
    // ratón: un arrastre rápido de lado cambia de pestaña (y quita el texto que se haya seleccionado al pasar)
    document.addEventListener("pointerdown", function(e){
      if (e.pointerType === "mouse" && e.button === 0) empieza(e.clientX, e.clientY, e.target);
    });
    document.addEventListener("pointerup", function(e){
      if (e.pointerType !== "mouse") return;
      if (acaba(e.clientX, e.clientY, 500) && window.getSelection) window.getSelection().removeAllRanges();
    });
    // que las imágenes no se «cojan» al arrastrar con el ratón
    document.addEventListener("dragstart", function(e){ if (e.target.tagName === "IMG" && e.target.closest(".panel")) e.preventDefault(); });
  }

  document.addEventListener("DOMContentLoaded", function(){
    nav = document.querySelector(".pestanas");
    paneles = [].slice.call(document.querySelectorAll(".panel"));
    if (nav && paneles.length) {
      var h = location.hash.slice(1);
      var ok = paneles.some(function(p){ return p.getAttribute("data-tab") === h; });
      actual = ok ? h : paneles[0].getAttribute("data-tab");
      nav.setAttribute("role", "tablist");
    }
    var b = document.querySelector(".idioma");
    if (b) b.addEventListener("click", function(){
      idioma = idioma === "eu" ? "es" : "eu";
      try { localStorage.setItem(CLAVE, idioma); } catch (e) {}
      aplicar();
    });
    aplicar();
    if (nav && paneles.length) abrir(actual, false);
    window.addEventListener("hashchange", function(){
      var h = location.hash.slice(1);
      if (paneles.some(function(p){ return p.getAttribute("data-tab") === h; }) && h !== actual) abrir(h, true);
    });
    partes();
    if (nav && paneles.length > 1) arrastre();
    /* Mide la barra de mandos fija de la pestaña abierta (--mando-h) para que el
       dibujo se encoja lo justo y quepan los dos a la vez en pantalla. */
    function medirMandos(){
      var alto = 0;
      [].forEach.call(document.querySelectorAll(".mando-fijo, .panel > .deslizador, .panel > .mandos"), function(m){
        if (m.offsetParent && m.querySelector("input[type=range]") || m.classList.contains("mando-fijo") && m.offsetParent) alto = Math.max(alto, m.offsetHeight);
      });
      if (alto) document.documentElement.style.setProperty("--mando-h", alto + "px");
    }
    /* Al mover una barra de la barra fija: si el dibujo de la pestaña no se ve entero,
       la página baja sola hasta él (dibujo arriba, barras abajo, todo a la vista). */
    document.addEventListener("input", function(ev){
      var r = ev.target;
      if (!r.matches || !r.matches("input[type=range]")) return;
      var panel = r.closest(".panel"); if (!panel || !r.closest(".mando-fijo, .deslizador, .mandos")) return;
      var figs = panel.querySelectorAll(".fig"), fig = figs[figs.length - 1]; if (!fig) return;   // el último dibujo, el más cercano a las barras
      var c = fig.getBoundingClientRect();
      var mando = r.closest(".mando-fijo, .deslizador, .mandos").getBoundingClientRect();
      if (c.top < 50 || c.bottom > mando.top + 4) {
        window.scrollBy({ top: c.top - 56, behavior: "smooth" });
      }
    });
    document.addEventListener("pestana", function(){ setTimeout(medirMandos, 30); });
    window.addEventListener("resize", medirMandos);
    setTimeout(medirMandos, 60);
  });
})();
