/* MAGNITUDES ELÉCTRICAS  ·  simulaciones/electrica/magnitudes-electricas.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#magnitudes-electricas). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "magnitudes-electricas",
  oculta: true,   // no sale en la lista: se abre desde otra ficha que la lleva dentro
  tema: "Magnitudes",
  icono: "simulacion",
  es: { titulo: "Magnitudes eléctricas",
        descripcion: "Tensión, intensidad y potencia, con un circuito para medir." },
  eu: { titulo: "Magnitude elektrikoak",
        descripcion: "Tentsioa, intentsitatea eta potentzia, neurtzeko zirkuitu batekin." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Cabecera (arriba de la ficha) ----- */
    "cabecera": {
      texto1: { es: "Electricidad",
                eu: "Elektrizitatea" },
      titulo1: { es: "Magnitudes eléctricas",
                 eu: "Magnitude elektrikoak" }
    },
    /* ----- PESTAÑA 1 · Tensión ----- */
    "tentsioa": {
      pestana: { es: "Tensión",
                 eu: "Tentsioa" },
      titulo1: { es: "¿Qué es?",
                 eu: "Zer da?" },
      texto1: { es: "La [tensión] o *diferencia de potencial* es el «empuje» que hace moverse a los electrones por el circuito. Es como la *presión* en neumática: sin presión no se mueve el aire; sin tensión no hay corriente.",
                eu: "[Tentsioa] edo *potentzial-diferentzia* elektroiak zirkuituan mugiarazten dituen «bultzada» da. Neumatikako *presioa* bezala: presiorik gabe airea ez da mugitzen; tentsiorik gabe ez dago korronterik." },
      texto2: { es: "Siempre se da *entre dos puntos*: entre los bornes de una pila, entre fase y neutro de un enchufe…",
                eu: "Beti *bi punturen artean* ematen da: pila baten borneen artean, entxufe baten fasearen eta neutroaren artean…" },
      titulo2: { es: "¿En qué se mide?",
                 eu: "Zertan neurtzen da?" },
      texto3: { es: "En *voltios (V)*. Se mide con el *voltímetro*, conectado *en paralelo* (las puntas a los dos puntos). Ejemplos: pila 1,5 V · batería de coche 12 V · enchufe 230 V · industria 400 V.",
                eu: "*Voltetan (V)*. *Voltmetroarekin* neurtzen da, *paraleloan* konektatuta (puntak bi puntuetara). Adibideak: pila 1,5 V · autoaren bateria 12 V · entxufea 230 V · industria 400 V." },
      etiqueta1: { es: "Voltímetro",
                   eu: "Voltmetroa" },
      etiqueta2: { es: "Pila o batería",
                   eu: "Pila edo bateria" },
      etiqueta3: { es: "raya larga = +",
                   eu: "marra luzea = +" },
      etiqueta4: { es: "Letra de la tensión",
                   eu: "Tentsioaren letra" },
      etiqueta5: { es: "también V",
                   eu: "baita V ere" }
    },
    /* ----- PESTAÑA 2 · Intensidad ----- */
    "intentsitatea": {
      pestana: { es: "Intensidad",
                 eu: "Intentsitatea" },
      titulo1: { es: "¿Qué es?",
                 eu: "Zer da?" },
      texto1: { es: "La [intensidad] es la *cantidad de corriente* (de electrones) que pasa por un cable cada segundo. Es como el *caudal* en neumática.",
                eu: "[Intentsitatea] kable batetik segundo bakoitzean igarotzen den *korronte-kantitatea* (elektroiena) da. Neumatikako *emaria* bezala." },
      texto2: { es: "Depende de la tensión y de lo que le cuesta pasar (la *resistencia*): *ley de Ohm*.",
                eu: "Tentsioaren eta igarotzea zenbat kostatzen zaion (*erresistentzia*) araberakoa da: *Ohmen legea*." },
      titulo2: { es: "¿En qué se mide?",
                 eu: "Zertan neurtzen da?" },
      texto3: { es: "En *amperios (A)*. Se mide con el *amperímetro*, conectado *en serie* (hay que abrir el circuito y que la corriente pase por él), o con una *pinza amperimétrica* sin cortar el cable. 1 A = 1000 mA.",
                eu: "*Anperetan (A)*. *Anperemetroarekin* neurtzen da, *seriean* konektatuta (zirkuitua ireki behar da eta korronteak bertatik igaro behar du), edo *pintza anperemetrikoarekin*, kablea moztu gabe. 1 A = 1000 mA." },
      etiqueta1: { es: "Amperímetro",
                   eu: "Anperemetroa" },
      etiqueta2: { es: "Resistencia",
                   eu: "Erresistentzia" },
      etiqueta3: { es: "Sentido de la corriente",
                   eu: "Korrontearen noranzkoa" }
    },
    /* ----- PESTAÑA 3 · Potencia ----- */
    "potentzia": {
      pestana: { es: "Potencia",
                 eu: "Potentzia" },
      titulo1: { es: "¿Qué es?",
                 eu: "Zer da?" },
      texto1: { es: "La [potencia] es la *energía que consume o da un aparato cada segundo*: cuánto trabajo hace. Una bombilla de 100 W da más luz que una de 40 W; un motor de 4 kW hace más fuerza que uno de 1 kW.",
                eu: "[Potentzia] *aparatu batek segundo bakoitzean kontsumitzen edo ematen duen energia* da: zenbat lan egiten duen. 100 W-ko bonbilla batek 40 W-koak baino argi gehiago ematen du; 4 kW-ko motor batek 1 kW-koak baino indar gehiago egiten du." },
      titulo2: { es: "¿En qué se mide?",
                 eu: "Zertan neurtzen da?" },
      texto2: { es: "En *vatios (W)* y *kilovatios (kW)*: 1 kW = 1000 W. Se mide con el *vatímetro*, o se calcula midiendo tensión e intensidad. En motores aún se usa el caballo (1 CV ≈ 736 W).",
                eu: "*Watt-etan (W)* eta *kilowatt-etan (kW)*: 1 kW = 1000 W. *Wattmetroarekin* neurtzen da, edo tentsioa eta intentsitatea neurtuta kalkulatzen da. Motorretan oraindik zaldi-potentzia erabiltzen da (1 ZP ≈ 736 W)." },
      etiqueta1: { es: "Vatímetro",
                   eu: "Wattmetroa" },
      etiqueta2: { es: "Lámpara",
                   eu: "Lanpara" }
    },
    /* ----- PESTAÑA 4 · Pruébalo ----- */
    "proba": {
      pestana: { es: "Pruébalo",
                 eu: "Probatu" },
      texto1: { es: "Cambia la tensión de la fuente y la bombilla, y mira lo que marcan el *voltímetro* (en paralelo), el *amperímetro* (en serie) y la potencia.",
                eu: "Aldatu iturriaren tentsioa eta bonbilla, eta begiratu zer markatzen duten *voltmetroak* (paraleloan), *anperemetroak* (seriean) eta potentziak." },
      etiqueta1: { es: "Tensión de la fuente",
                   eu: "Iturriaren tentsioa" }
    }
  }
});
