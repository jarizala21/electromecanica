/* Amoladora: cómo se corta un tubo sujeto en el tornillo de banco.
   La amoladora se dibuja con el cuerpo hacia la derecha (la persona está a la derecha) para que los brazos
   no tapen los números; el disco gira de forma que las chispas salen hacia abajo y hacia la izquierda.
   1 empuñadura lateral y protector puestos · 2 dos manos; el disco coge velocidad antes de tocar
   3 corta recto, con las chispas hacia el suelo · 4 suelta el gatillo y espera a que el disco pare */
(function(){
  var X = 236, BANCO = 312;            // eje del corte y encimera
  var TUBO = BANCO - 110, LADO = 36;   // cara de arriba del tubo y tamaño
  var ARRIBA = TUBO - 38 - 16;         // centro del disco antes de cortar
  var ABAJO = TUBO + LADO - 38 + 6;    // centro del disco al terminar el corte

  function fondo(){
    return E.banco(BANCO, 100, 530) + E.tornilloBanco(X, BANCO, LADO, 0) +
      E.rect(X - LADO / 2, TUBO, LADO, LADO, "hs") + E.rect(X - LADO / 2 + 6, TUBO + 6, LADO - 12, LADO - 12, "hsl");
  }
  /* Amoladora con el centro del disco en (X, yd), dada la vuelta (cuerpo a la derecha), con sus dos manos */
  function amoladora(yd, op, dy){
    op.cableA = [-200, 190];
    var s = ELE.amoladora(op) +
      E.mano(ELE.AM_CUERPO[0], ELE.AM_CUERPO[1], 0, { brazo: 96, largo: 170 }) +
      E.mano(ELE.AM_LATERAL[0], ELE.AM_LATERAL[1] + (dy || 0), -90, { brazo: 268, largo: 260 });
    return E.g(E.T(X, yd) + " scale(-1 1)", s);
  }
  /* Flechas de giro del disco (en el dibujo, sentido de las agujas del reloj) */
  function giro(yd, fase, largo){
    return E.arco(X, yd, 54, fase, fase + largo) + E.arco(X, yd, 54, fase + 180, fase + 180 + largo);
  }

  ESCENA({
    pasos: [2.6, 2.4, 2.6, 2.2],
    colores: 56,
    usa: ["_ele-maquinas"],
    pintar: function(t, p, u){
      var s = fondo();
      if (p === 1){
        // la empuñadura lateral se rosca y el protector gira hasta su sitio (entre el disco y la persona)
        var lat = E.lerp(0.45, 1, E.tramo(u, 0.05, 0.45)), prot = E.lerp(150, 0, E.tramo(u, 0.52, 0.82));
        s += amoladora(ARRIBA, { lateral: lat, protector: prot }, (1 - lat) * -46);
        if (u > 0.05 && u < 0.47) s += ELE.giroEje(X, ARRIBA - 70 - (1 - lat) * 46, 26, 8, 20, 160);
        if (u > 0.5 && u < 0.84) s += E.arco(X, ARRIBA, 60, 110 - prot, 200 - prot);
        if (u > 0.84) s += E.ok(X - 100, ARRIBA - 30);
      } else if (p === 2){
        // arranca en el aire: el disco gira cada vez más deprisa sin tocar el tubo
        var v = E.clamp(u / 0.65, 0, 1), fase = 2000 * (u < 0.65 ? v * v * 0.65 / 2 : 0.65 / 2 + (u - 0.65));
        s += amoladora(ARRIBA, { fase: -fase, borroso: u > 0.4 });
        if (u > 0.08) s += giro(ARRIBA, 200, E.lerp(18, 80, v));
        if (u > 0.72) s += E.ok(X - 100, ARRIBA - 30);
      } else if (p === 3){
        // baja recta y corta: chispas hacia abajo, lejos de la persona
        var yd = E.lerp(ARRIBA, ABAJO, E.tramo(u, 0.08, 0.72));
        s += amoladora(yd, { borroso: true }) + giro(yd, 200, 80);
        if (yd + 38 > TUBO + 2 && u < 0.92) s += E.chispas(X - 12, Math.min(yd + 34, TUBO + LADO), 118, 40, t, 20, 95);
        if (u > 0.3) s += E.flecha(X - 84, yd - 30, X - 84, yd + 10);
        if (u > 0.9) s += E.ok(X - 100, 110);
      } else {
        // suelta el gatillo: el disco frena; no se deja hasta que esté parado
        var yd4 = E.lerp(ABAJO, ARRIBA, E.tramo(u, 0, 0.3));
        var fr = E.clamp(u / 0.75, 0, 1), fase4 = 2000 * (fr - fr * fr / 2) * 1.8;
        s += amoladora(yd4, { fase: -fase4, borroso: fr < 0.5 });
        if (fr < 1) s += giro(yd4, 200, Math.max(80 * (1 - fr), 16));
        if (u > 0.8) s += E.ok(X - 100, ARRIBA - 30);
      }
      return s;
    }
  });
})();
