/* Sierra de calar: cómo se corta una chapa sujeta en el banco (vista de lado, con la cara de arriba
   de la chapa un poco en perspectiva para que se vea la línea). La chapa vuela a la derecha del banco;
   la sierra mira a la izquierda y corta desde el borde libre hacia el banco.
   1 hoja para metal (lupa: dientes gordos no, dientes finos sí) · 2 sujetar la chapa con un sargento
   3 apoyar la base en la chapa antes de arrancar · 4 seguir la línea sin forzar */
(function(){
  var MESA = 230, MESA_X = 140;                  // cara de arriba y borde del banco
  var CH = [20, 290], PROF = [30, 24];           // chapa (x de la cara de delante) y fondo de la perspectiva
  var LY = 212, LL = 218;                        // apoyo de la base y altura de la línea en la chapa
  var BORDE = CH[1] + PROF[0] * (MESA - 6 - LL) / PROF[1];   // borde libre de la chapa a la altura de la línea
  var FIN = 178;                                 // hasta dónde llega el corte
  var ESC = 1.25;                                // tamaño de la sierra y la mano

  function fondo(){
    var s = E.poly([[-10, MESA], [MESA_X, MESA], [MESA_X + PROF[0], MESA - PROF[1]], [-10, MESA - PROF[1]]], "hw") +
      E.rect(-10, MESA, MESA_X + 10, 18, "hwd") + E.rect(20, MESA + 18, 24, 120, "hwd");
    s += E.poly([[CH[0], MESA - 6], [CH[1], MESA - 6], [CH[1] + PROF[0], MESA - 6 - PROF[1]], [CH[0] + PROF[0], MESA - 6 - PROF[1]]], "hs") +
      E.rect(CH[0], MESA - 6, CH[1] - CH[0], 6, "hsd");
    return s;
  }
  /* Línea marcada y, detrás de la hoja, el corte ya hecho (desde x hasta el borde) */
  function linea(x){
    var s = E.linea(FIN, LL, BORDE, LL, E.C.tinta, 2.5);
    if (x < BORDE) s += E.linea(x, LL, BORDE, LL, E.C.tinta, 6) + E.linea(x, LL, BORDE, LL, "#f0f2f4", 2.6);
    return s;
  }
  /* Sargento de lado: brazo fijo sobre la chapa y husillo que aprieta por debajo del banco.
     yp: cara de arriba del plato del husillo (MESA + 18 = apretado) · giro: mango */
  function sargento(x, yp, giro){
    var s = E.rect(x - 4, 200, 8, 84, "hs") + E.rect(x - 4, 200, 48, 12, "hs") + E.rect(x + 28, 212, 16, MESA - 6 - 212, "hsd", 2);
    s += E.rect(x + 32, yp + 6, 8, 36, "hs") + E.rect(x + 26, yp, 20, 6, "hsd", 2);
    s += E.rect(x - 4, 270, 48, 12, "hs");
    var w = 22 * Math.abs(Math.cos(giro * Math.PI / 180)) + 8;
    s += E.rect(x + 36 - w / 2, yp + 40, w, 20, "hm", 6);
    return s;
  }
  /* Sierra de calar de lado, mirando a +x, con la base en (0, 0) y la hoja en x = 0. osc: bajada de la hoja */
  function sierra(osc, fina){
    var s = '<path d="M-96-22C-120-22-130 10-150 60" fill="none" stroke="' + E.C.tinta + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M-96-22C-120-22-130 10-150 60" fill="none" stroke="' + E.C.negro + '" stroke-width="5.5" stroke-linecap="round"/>';
    // hoja con los dientes delante
    var h = "M-3 " + E.n(-30 + osc) + "V" + E.n(44 + osc) + "H4", paso = fina ? 4.5 : 10;
    for (var y = 44 + osc; y > -4 + osc; y -= paso) h += "L" + (fina ? 8 : 11) + " " + E.n(y - paso / 2) + "L4 " + E.n(y - paso);
    s += E.path(h + "V" + E.n(-30 + osc) + "Z", "hs");
    s += E.rect(-4, -40, 8, 34, "hsd");
    // cuerpo, asa cerrada arriba y base de acero
    s += E.path("M-92-8V-56Q-92-66-82-66H-26Q-10-66-4-52L10-26V-8Z", "ha") + E.path("M-80-46h30M-80-38h30M-80-30h30", "hf");
    s += '<path d="M-84-64V-92Q-84-104-72-104H-36Q-24-104-24-92V-64ZM-72-70V-88Q-72-94-66-94H-42Q-36-94-36-88V-70Z" class="hn" fill-rule="evenodd"/>';
    s += E.rect(-58, -94, 10, 8, "hsd", 2) + E.circ(-8, -16, 5, "hsd");
    s += E.path("M-100-8H20Q26-8 26-4V0H-100Z", "hs");
    return s;
  }
  function conMano(x, y, osc, fina){
    return E.g(E.T(x, y) + " scale(" + (-ESC) + " " + ESC + ")", sierra(osc, fina) + E.mano(-54, -99, 0, { brazo: 212, largo: 130 }));
  }

  ESCENA({
    pasos: [2.4, 2.4, 2.4, 3.0],
    pintar: function(t, p, u){
      var s = fondo();
      if (p === 1){
        // se quita la hoja de dientes gordos y entra la de dientes finos (para metal)
        var fina = u > 0.45, osc = fina ? (1 - E.tramo(u, 0.5, 0.85)) * 60 : E.tramo(u, 0.32, 0.45) * 60;
        s += sargento(90, MESA + 18, 0) + linea(BORDE + 1);
        s += conMano(380, 180, osc, fina);
        if (u > 0.5 && u < 0.85) s += E.flecha(410, 236, 410, 206);
        var L = E.rect(40, 60, 140, 140, "hsl"), P = fina ? 8 : 18, d = "M30 150V122";
        for (var x = 30; x < 180; x += P) d += "L" + (x + P / 2) + " " + (fina ? 112 : 100) + "L" + (x + P) + " 122";
        L += E.path(d + "V150Z", "hs");
        s += E.lupa(100, 120, 58, L);
        s += fina ? E.ok(146, 76) : E.mal(146, 76);
      } else if (p === 2){
        // el sargento aprieta la chapa contra el banco
        var yp = E.lerp(MESA + 32, MESA + 18, E.tramo(u, 0.1, 0.7));
        s += sargento(90, yp, u * 900) + linea(BORDE + 1);
        if (u > 0.08 && u < 0.72) s += ELE.giroEje(126, yp + 50, 24, 7, 20, 160);
        s += conMano(380, 180, 0, true);
        if (u > 0.74) s += E.ok(200, 140);
      } else if (p === 3){
        // la base se apoya plana en la chapa, con la hoja fuera del borde; después arranca
        var baja = E.tramo(u, 0.05, 0.5), osc3 = u > 0.62 ? 4 + Math.sin(t * 40) * 5 : 0;
        s += sargento(90, MESA + 18, 0) + linea(BORDE + 1);
        s += conMano(BORDE + 22, LY - (1 - baja) * 50, osc3, true);
        if (u > 0.5) s += E.ok(BORDE - 50, 120);
      } else {
        // sigue la línea sin forzar: el corte se queda detrás de la hoja
        var xh = E.lerp(BORDE + 22, FIN + 4, E.tramo(u, 0.04, 0.9)), osc4 = u < 0.92 ? 4 + Math.sin(t * 40) * 5 : 0;
        s += sargento(90, MESA + 18, 0) + linea(xh - 2);
        s += conMano(xh, LY, osc4, true);
        if (u < 0.92) s += E.virutas(xh, LY + 30, t, 5, E.C.aceroD) + E.flecha(xh - 40, LY - 100, xh - 80, LY - 100);
        if (u > 0.9) s += E.ok(FIN - 40, 130);
      }
      return s;
    },
    usa: ["_ele-maquinas"]
  });
})();
