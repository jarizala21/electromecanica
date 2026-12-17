/* Tornillo de banco: cómo se sujeta una pieza.
   1 poner las mordazas blandas · 2 pieza centrada y baja (primero demasiado alta: mal; luego baja: bien)
   3 apretar girando la palanca con la mano · 4 (mal) golpear la palanca o alargarla con un tubo */
(function(){
  var VX = 215, Y = 292, S = 1.5;          // el tornillo de banco va ampliado 1,5 veces, con su centro en VX
  var PZ = 30, PH = 62;                    // ancho y alto de la pieza (medidas del tornillo, sin ampliar)
  function sx(x){ return VX + S * x; }
  function sy(y){ return Y + S * y; }

  /* Palanca dibujada aparte, en «perspectiva»: al girar, sus puntas hacen una elipse */
  function palanca(a, g){
    var hx = a + 78, hy = -59, r = g * Math.PI / 180;
    var dx = 11 * Math.sin(r), dy = 34 * Math.cos(r);
    var s = E.linea(hx - dx, hy + dy, hx + dx, hy - dy, E.C.tinta, 9) + E.linea(hx - dx, hy + dy, hx + dx, hy - dy, E.C.acero, 5);
    s += E.circ(hx - dx, hy + dy, 6, "hsd") + E.circ(hx + dx, hy - dy, 6, "hsd") + E.circ(hx, hy, 8, "hs");
    return { svg: s, punta: [hx + dx, hy - dy], centro: [hx, hy] };
  }
  /* Mordaza blanda suelta (para verla bajar). lado: -1 izquierda · 1 derecha */
  function blanda(a, lado, dy){
    var top = -96, x0 = lado * a, x1 = lado * (a + 36), x5 = lado * (a + 5);
    return E.path("M" + x1 + " " + (top - 5 - dy) + "H" + x0 + "V" + (top + 28 - dy) + "H" + x5 + "V" + (top - dy) + "H" + x1 + "Z", "hsl");
  }
  function pieza(y0){   // y0: cara de abajo de la pieza
    return E.rect(-PZ / 2, y0 - PH, PZ, PH, "hsl") + E.linea(-PZ / 2 + 7, y0 - PH + 7, -PZ / 2 + 7, y0 - 8, "#fff", 3);
  }

  ESCENA({
    pasos: [2.2, 3.0, 3.0, 2.8],
    mal: [4],
    usa: ["_man1-comun"],
    pintar: function(t, p, u){
      var s = E.banco(Y), v = "", fuera = "", abre = 64, giro = 0, blandas = p > 1, yp = -50, a;
      if (p === 1){
        var baja = E.tramo(u, 0.15, 0.7), dy = (1 - baja) * 40;
        a = abre / 2;
        v += E.tornilloBanco(0, 0, abre, 90, false) + palanca(a, 0).svg;
        if (u < 0.72) v += blanda(a, -1, dy) + blanda(a, 1, dy);
        else v = E.tornilloBanco(0, 0, abre, 90, true) + palanca(a, 0).svg;
        if (u > 0.08 && u < 0.7){
          fuera += E.flecha(sx(-a - 52), sy(-140), sx(-a - 52), sy(-112), E.C.naranja, 4) +
                   E.flecha(sx(a + 52), sy(-140), sx(a + 52), sy(-112), E.C.naranja, 4);
        }
        if (u > 0.76) fuera += E.ok(sx(0), sy(-150), 1.2);
      } else if (p === 2){
        a = abre / 2;
        var y1 = E.lerp(-94, -80, E.tramo(u, 0, 0.14)), y2 = E.lerp(y1, -50, E.tramo(u, 0.52, 0.72));
        yp = y2;
        v += E.tornilloBanco(0, 0, abre, 90, true) + palanca(a, 0).svg + pieza(yp);
        // la mano sujeta la pieza por arriba y se va cuando la pieza ya está abajo
        var suelta = E.tramo(u, 0.8, 1), mx = sx(0) + suelta * 160, my = sy(yp - PH + 14) - suelta * 120;
        fuera += M1.mano(mx, my, 90, { brazo: -158, largo: 150 }, 1.15);
        if (u > 0.16 && u < 0.5) fuera += E.mal(sx(-72), sy(-150), 1.2);
        if (u > 0.78) fuera += E.ok(sx(-72), sy(-150), 1.2);
      } else if (p === 3){
        var k = E.tramo(u, 0.05, 0.85);
        abre = E.lerp(64, PZ + 10, k); giro = k * 720; a = abre / 2;
        var pal = palanca(a, giro);
        v += E.tornilloBanco(0, 0, abre, 90, true) + pieza(yp) + pal.svg;
        if (u < 0.88) fuera += M1.arcoE(sx(pal.centro[0]), sy(pal.centro[1]), 26, 64, -150, 150, E.C.naranja, 4);
        fuera += M1.mano(sx(pal.punta[0]), sy(pal.punta[1]), 90, { brazo: -30, largo: 240 }, 1.15);
        if (u > 0.05 && u < 0.85) fuera += E.flecha(sx(a + 20), sy(-118), sx(a), sy(-118), E.C.naranja, 4);
        if (u > 0.88) fuera += E.ok(sx(0), sy(-150), 1.2);
      } else {
        abre = PZ + 10; a = abre / 2;
        var pl = palanca(a, 0), kx = sx(pl.punta[0]), ky = sy(pl.punta[1]);
        v += E.tornilloBanco(0, 0, abre, 90, true) + pieza(yp) + pl.svg;
        if (u < 0.5){
          var q = (u / 0.5) * 2, i = Math.floor(q), f = q - i, lev = f < 0.55 ? E.suave(f / 0.55) : (f < 0.75 ? 1 - Math.pow((f - 0.55) / 0.2, 2) : 0);
          fuera += M1.esc(kx, ky - 9, 0.8, M1.golpeMartillo(0, 0, lev, { largo: 260 }));
          if (f > 0.75 && f < 0.92) fuera += E.golpe(kx, ky - 9, 1, -90);
          fuera += E.mal(kx - 120, 80, 1.4);
        } else {
          // el tubo baja y tapa la punta de la palanca: la alarga
          var w = E.tramo(u, 0.52, 0.72), largo = 110, yBot = ky + 26 - (1 - w) * 50, yTop = yBot - largo;
          fuera += M1.tubo(kx, yBot, kx, yTop, 22);
          fuera += M1.mano(kx, yTop + 16, 90, { brazo: -45, largo: 215 }, 1.15);
          if (w < 1) fuera += E.flecha(kx + 44, yTop + 10, kx + 44, yTop + 50, E.C.naranja, 4);
          else fuera += E.mal(kx - 120, 80, 1.4);
        }
      }
      return s + M1.esc(VX, Y, S, v) + fuera;
    }
  });
})();
