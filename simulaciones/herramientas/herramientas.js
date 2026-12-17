/* Motor común de las fichas de herramientas (simulaciones/herramientas/).
   Cada ficha llama a fichaHerramienta({...}) con sus datos. Los textos van siempre como [castellano, euskera].

   fichaHerramienta({
     que:    [es, eu],                         // para qué sirve (una o dos frases)
     tipos:  [{ dib: '<svg viewBox="0 0 160 100">…</svg>', n: [es, eu], u: [es, eu] }, …],
     gif:    "martillos.gif",                  // GIF de uso: sin texto, con los números de los pasos
     alt:    [es, eu],                         // qué se ve en el GIF (para quien no lo ve)
     pasos:  [[es, eu], [es, eu, "mal"], …],   // "mal" = lo que NO hay que hacer (sale en rojo, como en el GIF)
     truco:  [es, eu],                         // opcional
     epis:   ["gafas", "guantes", …],          // ver EPIS; para otro nombre: { id: "guantes", n: [es, eu] }
     normas: [[es, eu], …],
     tarjetas: [{ tab: "erabilera", h: [es, eu], p: [es, eu] }],   // opcional: tarjetas de más (p admite HTML)
     test:   [{ s: [es, eu], ops: [[es, eu], …], ok: 0 }, …]       // opcional
   })

   Pestañas que puede tener el HTML (las que no estén, no se pintan):
     data-tab="motak" (tipos) · "erabilera" (cómo se usa) · "segurtasuna" (seguridad y EPIs) · "ariketa" (test) */
(function(){
  var css = document.createElement("style");
  css.textContent =
    /* Clases de los dibujos (además de .hs acero, .hm naranja, .hn negro y .hl línea, que están en ficha.css) */
    ".hsl,.hsd,.ha,.hr,.hv,.hy,.hc,.hw,.hwd,.hb,.hp,.hg,.hx{stroke:#242d5f;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}" +
    ".hsl{fill:#e6e9ee}.hsd{fill:#8d99a6}.ha{fill:#2f7fd0}.hr{fill:#d64541}.hv{fill:#3a9a5b}.hy{fill:#e0b13a}.hc{fill:#c87a3e}" +
    ".hw{fill:#d9a066}.hwd{fill:#b9844f}.hb{fill:#fff}.hp{fill:#f2c39b}.hg{fill:#5f86b8}.hx{fill:#3d4f7a}" +
    ".hf{fill:none;stroke:#242d5f;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}" +
    ".tipos{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:12px}" +
    ".tipo{padding:12px 14px}" +
    ".tipo .t-dib{background:#fff;border-radius:14px;margin:0 0 10px;overflow:hidden}" +
    ".tipo .t-dib svg{display:block;width:100%;height:auto}" +
    ".tipo h3{margin:0 0 4px}.tipo p{margin:0}" +
    "figure.anim{margin:0;background:#f0f2f4;border-radius:22px;overflow:hidden;box-shadow:var(--sombra)}" +
    "figure.anim img{display:block;width:100%;height:auto}" +
    ".pasos-h{list-style:none;margin:0;padding:0;display:grid;gap:12px}" +
    ".pasos-h li{display:grid;grid-template-columns:30px 1fr;gap:10px;align-items:start}" +
    ".pasos-h .num{width:30px;height:30px;border-radius:50%;background:var(--naranja);color:#242d5f;font-weight:700;display:grid;place-items:center}" +
    ".pasos-h li.mal .num{background:#c62f2f;color:#fff}" +
    ".pasos-h li.mal span:last-child{color:var(--rojo);font-weight:600}" +
    ".epis{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:14px 10px;text-align:center}" +
    ".epi svg{width:66px;height:66px;display:block;margin:0 auto 6px}" +
    ".epi span{font-size:.85rem;font-weight:600;line-height:1.25;display:block}" +
    ".normas-h{margin:0;padding-left:1.2em}.normas-h li{margin:0 0 6px}";
  document.head.appendChild(css);

  /* EPIs: señal azul de obligación (o roja de prohibición) con su nombre */
  var AZ = "#1f5fa8", B = "#fff";
  function disco(dentro){ return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="' + AZ + '"/><circle cx="32" cy="32" r="28" fill="none" stroke="#fff" stroke-width="1.5"/>' + dentro + '</svg>'; }
  var guante = '<rect x="21" y="29" width="22" height="19" rx="5" fill="' + B + '"/>' +
    '<rect x="21" y="15" width="5" height="18" rx="2.5" fill="' + B + '"/><rect x="26.8" y="12" width="5" height="21" rx="2.5" fill="' + B + '"/>' +
    '<rect x="32.6" y="13" width="5" height="20" rx="2.5" fill="' + B + '"/><rect x="38.2" y="17" width="4.8" height="16" rx="2.4" fill="' + B + '"/>' +
    '<rect x="41" y="31" width="5" height="13" rx="2.5" fill="' + B + '" transform="rotate(-38 43.5 37.5)"/>' +
    '<rect x="22" y="47" width="20" height="7" rx="1.5" fill="' + B + '"/>';
  var EPIS = {
    gafas: { n: ["Gafas de protección", "Babes-betaurrekoak"], svg: disco(
      '<path d="M9 31c8-9 38-9 46 0" fill="none" stroke="#fff" stroke-width="3"/>' +
      '<rect x="12" y="26" width="18" height="15" rx="6" fill="#fff"/><rect x="34" y="26" width="18" height="15" rx="6" fill="#fff"/>' +
      '<rect x="28" y="30" width="8" height="5" fill="#fff"/>') },
    guantes: { n: ["Guantes", "Eskularruak"], svg: disco(guante) },
    oidos: { n: ["Protección auditiva", "Entzumen-babesa"], svg: disco(
      '<path d="M19 36v-8a13 13 0 0 1 26 0v8" fill="none" stroke="#fff" stroke-width="4"/>' +
      '<rect x="12" y="31" width="12" height="19" rx="5" fill="#fff"/><rect x="40" y="31" width="12" height="19" rx="5" fill="#fff"/>') },
    calzado: { n: ["Calzado de seguridad", "Segurtasun-oinetakoak"], svg: disco(
      '<path d="M21 11h13v23c0 1.5 1 2.5 2.5 3l11 4.5c5 2 8 5 8 9.5V54H17c-2 0-3-1-3-3V41c0-3 2-4 4-5l3-2z" fill="#fff"/>' +
      '<path d="M14 49h41.5M38 39.5c-2 4-2 7 0 9.5" fill="none" stroke="' + AZ + '" stroke-width="2"/>') },
    pantalla: { n: ["Pantalla facial", "Aurpegiko pantaila"], svg: disco(
      '<circle cx="28" cy="28" r="11" fill="#fff"/><path d="M13 55c4-12 26-12 30 0z" fill="#fff"/>' +
      '<path d="M41 14h5c2 0 3 1 3 3v24c0 2-1 3-3 3h-5z" fill="#fff" stroke="' + AZ + '" stroke-width="1.5"/>' +
      '<path d="M18 20l24-5" stroke="#fff" stroke-width="3"/>') },
    mascarilla: { n: ["Mascarilla", "Maskara"], svg: disco(
      '<circle cx="32" cy="25" r="13" fill="#fff"/><path d="M14 56c4-14 32-14 36 0z" fill="#fff"/>' +
      '<path d="M21 26c7-3 15-3 22 0v6c-7 8-15 8-22 0z" fill="' + AZ + '" stroke="#fff" stroke-width="1.5"/>' +
      '<path d="M21 28l-4-3M43 28l4-3" stroke="' + AZ + '" stroke-width="1.5"/>') },
    ropa: { n: ["Ropa ajustada, sin nada suelto", "Arropa doitua, ezer aske gabe"], svg: disco(
      '<path d="M24 12l8 6 8-6 10 6 6 14-8 3-3-6v23H23V29l-3 6-8-3 6-14z" fill="#fff"/><path d="M32 18v32" stroke="' + AZ + '" stroke-width="1.5"/>') },
    singuantes: { n: ["Sin guantes cerca de lo que gira", "Eskularrurik ez biratzen denaren ondoan"], svg:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#fff"/>' +
      guante.replace(/fill="#fff"/g, 'fill="#1b2147"') +
      '<circle cx="32" cy="32" r="27" fill="none" stroke="#c62f2f" stroke-width="7"/><path d="M13 13l38 38" stroke="#c62f2f" stroke-width="7"/></svg>' }
  };

  function L(x){ return x ? T(x[0], x[1]) : ""; }
  function panel(tab){ return document.querySelector('.panel[data-tab="' + tab + '"]'); }
  function extra(D, tab){
    return (D.tarjetas || []).filter(function(c){ return c.tab === tab; }).map(function(c){
      return '<div class="card">' + (c.h ? '<h3>' + L(c.h) + '</h3>' : '') + '<p style="margin:0">' + L(c.p) + '</p></div>';
    }).join("");
  }

  window.fichaHerramienta = function(D){
    var R = {};   // respuestas del test
    function tipos(){
      var p = panel("motak"); if (!p) return;
      p.innerHTML = (D.que ? '<div class="card"><p style="margin:0">' + L(D.que) + '</p></div>' : '') +
        '<div class="tipos">' + (D.tipos || []).map(function(t){
          return '<div class="card tipo"><div class="t-dib">' + t.dib + '</div><h3>' + L(t.n) + '</h3><p>' + L(t.u) + '</p></div>';
        }).join("") + '</div>' + extra(D, "motak");
    }
    function uso(){
      var p = panel("erabilera"); if (!p) return;
      var lista = (D.pasos || []).map(function(s, i){
        return '<li' + (s[2] === "mal" ? ' class="mal"' : '') + '><span class="num">' + (i + 1) + '</span><span>' + L(s) + '</span></li>';
      }).join("");
      p.innerHTML = '<div class="dos">' +
          (D.gif ? '<figure class="anim"><img src="' + D.gif + '" alt="' + L(D.alt).replace(/"/g, "&quot;") + '" width="520" height="330"></figure>' : '') +
          '<div class="card"><h3>' + T("Paso a paso", "Urratsez urrats") + '</h3><ol class="pasos-h">' + lista + '</ol>' +
          '<p class="nota" style="margin:12px 0 0">' + T("Los números son los mismos que en la animación.", "Zenbakiak animazioko berberak dira.") + '</p></div>' +
        '</div>' +
        (D.truco ? '<div class="recuerda"><h2>' + T("Truco", "Trukoa") + '</h2><p style="margin:0">' + L(D.truco) + '</p></div>' : '') +
        extra(D, "erabilera");
    }
    function seguridad(){
      var p = panel("segurtasuna"); if (!p) return;
      var epis = (D.epis || []).map(function(e){
        var id = typeof e === "string" ? e : e.id, E = EPIS[id];
        if (!E) return "";
        return '<div class="epi">' + E.svg + '<span>' + L(typeof e === "string" ? E.n : (e.n || E.n)) + '</span></div>';
      }).join("");
      p.innerHTML = (epis ? '<div class="card"><h3>' + T("EPIs: qué tienes que llevar", "NBEak: zer eraman behar duzun") + '</h3><div class="epis">' + epis + '</div></div>' : '') +
        ((D.normas || []).length ? '<div class="card aviso-h"><h3>' + T("Ojo", "Kontuz") + '</h3><ul class="normas-h">' +
          D.normas.map(function(n){ return '<li>' + L(n) + '</li>'; }).join("") + '</ul></div>' : '') +
        extra(D, "segurtasuna");
    }
    function test(){
      var p = panel("ariketa"); if (!p || !D.test) return;
      var hechas = Object.keys(R).length, bien = Object.keys(R).filter(function(k){ return R[k] === D.test[k].ok; }).length;
      p.innerHTML = '<div class="estado' + (hechas === D.test.length ? (bien === hechas ? " ok" : " mal") : "") + '">' +
          (hechas ? T("Aciertos: ", "Asmatuak: ") + bien + " / " + D.test.length : T("Elige la herramienta correcta en cada caso.", "Aukeratu erreminta egokia kasu bakoitzean.")) + '</div>' +
        '<div style="display:grid;gap:12px">' + D.test.map(function(q, i){
          var r = R[i], res = r === undefined ? "" : '<p class="' + (r === q.ok ? "ok" : "mal") + '" style="margin:6px 0 0">' + (r === q.ok ? T("¡Bien!", "Ondo!") : T("No. Prueba otra.", "Ez. Probatu beste bat.")) + '</p>';
          return '<div class="card"><h3>' + (i + 1) + '. ' + L(q.s) + '</h3><div class="chips">' + q.ops.map(function(o, j){
            return '<button type="button" data-q="' + i + '" data-j="' + j + '" aria-pressed="' + (r === j) + '">' + L(o) + '</button>';
          }).join("") + '</div>' + res + '</div>';
        }).join("") + '</div>';
    }
    document.addEventListener("click", function(ev){
      var b = ev.target.closest('.panel[data-tab="ariketa"] button[data-q]');
      if (b) { R[+b.getAttribute("data-q")] = +b.getAttribute("data-j"); test(); }
    });
    alCambiarIdioma(function(){ tipos(); uso(); seguridad(); test(); });
  };
})();
