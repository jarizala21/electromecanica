/* Pistola de calor: cómo se pone una funda termorretráctil sobre un empalme de dos cables.
   1 meter la funda sobre el empalme · 2 calentar moviendo la pistola · 3 la funda encoge y aprieta
   4 (mal) tocar la boquilla: quema. La pistola se deja enfriar de pie, en su soporte */
(function(){
  var CY = 248;                     // eje de los cables
  var EX = 270;                     // centro del empalme
  var BANCO = 302;

  /* Dos cables rojos con los hilos de cobre retorcidos en el centro */
  function cables(){
    var s = E.rect(-10, CY - 7, EX - 28 + 10, 14, "hr", 6) + E.rect(EX + 28, CY - 7, 540 - EX - 28, 14, "hr", 6);
    s += E.rect(EX - 30, CY - 5, 60, 10, "hc", 4);
    for (var x = EX - 26; x < EX + 28; x += 7) s += E.linea(x, CY - 5, x + 5, CY + 5, E.C.tinta, 1.2);
    return s;
  }
  /* Funda termorretráctil centrada en x, de alto h (28 = suelta, 17 = apretada) */
  function funda(x, h){ return E.rect(x - 38, CY - h / 2, 76, h, "hn", Math.min(8, h / 2)) + E.linea(x - 30, CY - h / 2 + 4, x + 30, CY - h / 2 + 4, "#59606e", 2); }
  /* Pistola de calor de lado: origen en la punta de la boquilla, apunta hacia +x, empuñadura abajo.
     caliente: 0…1 (la boquilla se pone roja) */
  function pistola(caliente, cable){
    var s = "";
    if (cable !== false){
      var d = "M-104 92C-110 130-150 150-190 200";
      s += '<path d="' + d + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="9" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + E.C.negro + '" stroke-width="5.5" stroke-linecap="round"/>';
    }
    s += E.rect(-84, 22, 9, 18, "hn", 3);                                                     // interruptor
    s += E.path("M-120 18H-84L-92 86Q-94 94-102 94H-110Q-120 94-122 86Z", "hn");              // empuñadura
    s += E.path("M-58-20H-150Q-160-20-160-10V10Q-160 20-150 20H-58L-46 12V-12Z", "ha");       // cuerpo
    s += E.rect(-170, -18, 14, 36, "hn", 4) + E.path("M-166-12V12M-162-12V12", "hf");         // rejilla de atrás
    s += E.path("M-140-10h40M-140 0h40M-140 10h40", "hf");
    s += E.rect(-48, -12, 36, 24, "hs") + E.rect(-48, -12, 36, 24, "hl");                     // boquilla
    s += E.path("M-14-11Q-4-18 2-18V18Q-4 18-14 11Z", "hs");                                  // reflectora
    if (caliente > 0) s += '<path d="M-48-12h36v24h-36zM-14-11Q-4-18 2-18V18Q-4 18-14 11Z" fill="#e8590c" opacity="' + E.n(caliente * 0.75) + '"/>';
    return s;
  }
  var MANO = [-104, 52];

  ESCENA({
    pasos: [2.4, 2.6, 2.4, 2.8],
    mal: [4],
    colores: 56,
    usa: ["_ele-maquinas"],
    pintar: function(t, p, u){
      var s = E.banco(BANCO, -10, 530), x, h;
      var izq = E.mano(70, CY, 0, { brazo: 120, largo: 150 });       // la otra mano sujeta el cable
      if (p === 1){
        // la funda pasa del cable al empalme
        x = E.lerp(150, EX, E.tramo(u, 0.15, 0.75));
        s += cables() + funda(x, 28) + izq;
        if (u > 0.12 && u < 0.78) s += E.flecha(x + 46, CY - 34, x + 86, CY - 34);
        if (u > 0.8) s += E.ok(EX, CY - 70);
      } else if (p === 2 || p === 3){
        // la pistola va y viene a lo largo de la funda; en el paso 3 la funda encoge
        var k = p === 2 ? 0 : E.tramo(u, 0, 0.7);
        h = E.lerp(28, 17, k);
        var tt = (p === 2 ? u * 2.6 : 2.6 + u * 2.4), vx = EX + Math.sin(tt * 2.4) * 30, ty = CY - 44;
        s += cables() + funda(EX, h) + izq;
        s += ELE.calor(vx, ty + 4, 90, t, 22, 4);
        s += E.g(E.T(vx, ty) + " rotate(90) scale(0.85 -0.85)", pistola(p === 2 ? u * 0.6 : 0.6) + E.mano(MANO[0], MANO[1], -85, { brazo: 200, largo: 170 }));
        if (p === 2) s += E.flecha(vx - 34, ty - 16, vx - 74, ty - 16) + E.flecha(vx + 34, ty - 16, vx + 74, ty - 16);
        if (p === 3 && u > 0.75) s += E.ok(EX - 120, CY - 90);
      } else {
        // la pistola, de pie sobre su parte de atrás, todavía caliente: la mano no debe tocar la boquilla
        var gx = 330, tip = BANCO - 172;
        s += E.g(E.T(gx, tip) + " rotate(-90)", pistola(1 - u * 0.2, false));
        var dd = "M" + (gx + 94) + " " + (tip + 104) + "C" + (gx + 130) + " " + (tip + 110) + " " + (gx + 160) + " " + (tip + 150) + " " + (gx + 170) + " " + BANCO;
        s += '<path d="' + dd + '" fill="none" stroke="' + E.C.tinta + '" stroke-width="9" stroke-linecap="round"/><path d="' + dd + '" fill="none" stroke="' + E.C.negro + '" stroke-width="5.5" stroke-linecap="round"/>';
        s += ELE.calor(gx, tip - 4, -90, t, 60, 5);
        var lleg = E.tramo(u, 0.1, 0.5), mx = E.lerp(gx - 200, gx - 26, lleg) - (u > 0.62 ? E.tramo(u, 0.62, 0.8) * 40 : 0);
        s += E.mano(mx, tip + 8, 0, { brazo: 160, largo: 200 });
        if (u > 0.5 && u < 0.7) s += E.golpe(gx - 14, tip + 8, 1, 180);
        if (u > 0.5) s += E.mal(gx - 130, tip - 60, 1.4);
      }
      return s;
    }
  });
})();
