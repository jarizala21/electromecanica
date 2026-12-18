/* Textos de una ficha que el profesor cambia sin tocar el HTML.
   · Se escriben en textos/<área>/<ficha>.js, en «contenido».
   · Al publicar (o con  python herramientas/textos.py) se crea simulaciones/<área>/contenido/<ficha>.js
     con  self.CONTENIDO = { es: {…}, eu: {…} }.
   · La ficha carga, por este orden:  contenido/<ficha>.js  →  ../comun/textos.js  →  ../comun/ficha.js
   Uso:
     · en el HTML:  <p data-texto="pestaña.clave"></p>   se rellena con el texto del idioma
                    <button data-texto-tit="clave">        pone el aria-label
     · en JS:       C("clave")                   texto en el idioma actual
                    C("clave", { n: 3 })         con huecos: «Tienes {n} puntos» → «Tienes 3 puntos»
                    C.es("clave"), C.eu("clave") texto en un idioma concreto
                    ponerTextos(elemento)        rellena los data-texto de un trozo creado después
   Marcas en los textos:  *negrita*   [palabra clave]   _cursiva_ */
(function(){
  var CONT = self.CONTENIDO || null;

  // Idioma actual: el de ficha.js si está; si no, el guardado en la app
  function lengua(){
    if (typeof window.idioma === "function") return window.idioma();
    try { return localStorage.getItem("electromecanica:idioma") === "eu" ? "eu" : "es"; } catch (e) { return "es"; }
  }
  // Texto de una clave en un idioma; si falta en euskera sale el castellano
  function texto(clave, idi){
    idi = idi || lengua();
    var v = CONT && CONT[idi] && CONT[idi][clave];
    if (v == null && CONT && CONT.es) v = CONT.es[clave];
    if (v == null) {
      console.error("Falta el texto «" + clave + "» (textos/…/" + location.pathname.split("/").pop().replace(".html", ".js") + ")");
      v = "";
    }
    return v;
  }
  // *negrita*  [palabra clave]  _cursiva_  →  HTML
  function marcas(s){
    return s.replace(/\*([^*\n]+)\*/g, "<b>$1</b>")
            .replace(/\[([^\]\n]+)\]/g, '<span class="clave">$1</span>')
            .replace(/(^|[\s(«¡¿])_([^_\n]+)_/g, "$1<i>$2</i>");
  }
  function sinMarcas(s){
    return s.replace(/\*([^*\n]+)\*/g, "$1").replace(/\[([^\]\n]+)\]/g, "$1").replace(/(^|[\s(«¡¿])_([^_\n]+)_/g, "$1$2");
  }
  // Huecos {nombre}: los rellena la ficha con valores (números, otro texto…)
  function huecos(s, datos){
    return datos ? s.replace(/\{(\w+)\}/g, function(m, k){ return k in datos ? datos[k] : m; }) : s;
  }

  window.C = function(clave, datos){ return huecos(texto(clave), datos); };
  window.C.es = function(clave, datos){ return huecos(texto(clave, "es"), datos); };
  window.C.eu = function(clave, datos){ return huecos(texto(clave, "eu"), datos); };
  window.C.plano = function(clave){ return sinMarcas(texto(clave)); };   // sin marcas (nombres de pestañas…)

  // Rellena los data-texto / data-texto-tit dentro de «raiz» (toda la página si no se da)
  window.ponerTextos = function(raiz){
    raiz = raiz || document;
    [].forEach.call(raiz.querySelectorAll("[data-texto]"), function(el){
      if (el.classList.contains("panel")) return;            // el nombre de la pestaña lo pone ficha.js
      var k = el.getAttribute("data-texto");
      if (el instanceof SVGElement || /^(OPTION|TITLE)$/.test(el.tagName)) el.textContent = sinMarcas(texto(k));
      else el.innerHTML = marcas(texto(k));
    });
    [].forEach.call(raiz.querySelectorAll("[data-texto-tit]"), function(el){
      el.setAttribute("aria-label", sinMarcas(texto(el.getAttribute("data-texto-tit"))));
    });
  };
})();
