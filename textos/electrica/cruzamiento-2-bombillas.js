/* CONMUTADA CON CRUZAMIENTO  ·  simulaciones/electrica/cruzamiento-2-bombillas.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#cruzamiento). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "cruzamiento",
  tema: "Instalaciones eléctricas",
  icono: "cruzamiento",
  es: { titulo: "Conmutada con cruzamiento",
        descripcion: "Un cruzamiento entre los dos conmutadores permite mandar las bombillas desde tres puntos." },
  eu: { titulo: "Konmutatua gurutzagailuarekin",
        descripcion: "Bi konmutadoreen arteko gurutzagailu bati esker, bonbillak hiru lekutatik agin daitezke." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Cabecera (arriba de la ficha) ----- */
    "cabecera": {
      texto1: { es: "Instalaciones eléctricas",
                eu: "Instalazio elektrikoak" },
      titulo1: { es: "Conmutada con cruzamiento",
                 eu: "Konmutatua gurutzagailuarekin" }
    },
    /* ----- PESTAÑA 1 · Pruébalo ----- */
    "proba": {
      pestana: { es: "Pruébalo",
                 eu: "Probatu" },
      texto1: { es: "Pulsa un mecanismo del esquema o los botones: las bombillas se mandan desde tres puntos.",
                eu: "Sakatu eskemako mekanismo bat edo botoiak: bonbillak hiru lekutatik agintzen dira." },
      dibujo1: { es: "Cruzamiento",
                 eu: "Gurutzagailua" },
      dibujo2: { es: "Conmutador 1",
                 eu: "Konmutadorea 1" },
      dibujo3: { es: "Conmutador 2",
                 eu: "Konmutadorea 2" },
      dibujo4: { es: "hilo 1",
                 eu: "haria 1" },
      dibujo5: { es: "hilo 2",
                 eu: "haria 2" },
      dibujo6: { es: "hilo 1",
                 eu: "haria 1" },
      dibujo7: { es: "hilo 2",
                 eu: "haria 2" },
      etiqueta1: { es: "Conmutador 1",
                   eu: "Konmutadorea 1" },
      etiqueta2: { es: "Cruzamiento",
                   eu: "Gurutzagailua" },
      etiqueta3: { es: "Conmutador 2",
                   eu: "Konmutadorea 2" }
    },
    /* ----- PESTAÑA 2 · Tabla de funcionamiento ----- */
    "taula": {
      pestana: { es: "Tabla de funcionamiento",
                 eu: "Funtzionamendu-taula" },
      celda1: { es: "Conmutador 1",
                eu: "Konmutadorea 1" },
      celda2: { es: "Cruzamiento",
                eu: "Gurutzagailua" },
      celda3: { es: "Conmutador 2",
                eu: "Konmutadorea 2" },
      celda4: { es: "Bombillas",
                eu: "Bonbillak" },
      texto1: { es: "La fila marcada es la posición que tiene ahora el simulador de «Pruébalo».",
                eu: "Markatutako lerroa «Probatu» simulagailuak orain duen posizioa da." }
    },
    /* ----- PESTAÑA 3 · Cómo funciona ----- */
    "nola": {
      pestana: { es: "Cómo funciona",
                 eu: "Nola dabil" },
      texto1: { es: "El cruzamiento tiene cuatro bornes y se intercala en los dos hilos puente. En posición recta deja pasar cada hilo por su sitio; en posición cruzada intercambia los hilos, de modo que lo que entraba por el hilo 1 sale por el hilo 2 y viceversa.",
                eu: "Gurutzagailuak lau borne ditu eta bi zubi-harien artean tartekatzen da. Posizio zuzenean hari bakoitza bere lekutik pasatzen uzten du; posizio gurutzatuan hariak trukatzen ditu: 1. haritik sartzen dena 2. haritik ateratzen da, eta alderantziz." },
      texto2: { es: "Las bombillas se encienden cuando el conmutador 2 está conectado al mismo hilo por el que le llega la corriente. Accionar cualquiera de los tres mecanismos siempre cambia el estado de las bombillas.",
                eu: "Bonbillak 2. konmutadorea korrontea iristen zaion hari berari konektatuta dagoenean pizten dira. Hiru mekanismoetako edozein eragiteak beti aldatzen du bonbillen egoera." },
      texto3: { es: "Para más puntos de mando basta con añadir más cruzamientos en serie entre los dos conmutadores. Las bombillas van en paralelo, así que ambas reciben la tensión completa de la pila.",
                eu: "Agintzeko leku gehiago nahi badira, nahikoa da gurutzagailu gehiago jartzea seriean bi konmutadoreen artean. Bonbillak paraleloan doaz; beraz, biek jasotzen dute pilaren tentsio osoa." }
    },
    /* ----- PESTAÑA 4 · ¿Por qué en paralelo? ----- */
    "paraleloa": {
      pestana: { es: "¿Por qué en paralelo?",
                 eu: "Zergatik paraleloan?" },
      texto1: { es: "Las dos bombillas están en *paralelo*. ¿Por qué no en *serie*? Cambia el montaje y funde una bombilla para ver la diferencia.",
                eu: "Bi bonbillak *paraleloan* daude. Zergatik ez *seriean*? Aldatu muntaketa eta erre bonbilla bat aldea ikusteko." },
      boton1: { es: "En serie",
                eu: "Seriean" },
      boton2: { es: "En paralelo",
                eu: "Paraleloan" },
      etiqueta1: { es: "Bombilla B1",
                   eu: "B1 bonbilla" },
      etiqueta2: { es: "Bombilla B2",
                   eu: "B2 bonbilla" },
      titulo1: { es: "Recuerda",
                 eu: "Gogoratu" },
      texto2: { es: "En *serie* la tensión se reparte y, si una bombilla se funde, se apagan todas. En *paralelo* cada bombilla recibe la tensión completa y funciona sola. Por eso en las viviendas todo va en paralelo: cada receptor recibe sus *230 V*.",
                eu: "*Seriean* tentsioa banatu egiten da eta, bonbilla bat erretzen bada, guztiak itzaltzen dira. *Paraleloan* bonbilla bakoitzak tentsio osoa jasotzen du eta bere kabuz dabil. Horregatik etxebizitzetan dena paraleloan doa: hargailu bakoitzak bere *230 V*-ak jasotzen ditu." }
    },
    /* ----- Textos del simulador y de los dibujos (sin marcas * ni [ ]) ----- */
    "simulador": {
      posicion_n: { es: "Posición {n}",
                    eu: "{n}. posizioa" },
      cruzado: { es: "Cruzado",
                 eu: "Gurutzatua" },
      recto: { es: "Recto",
               eu: "Zuzena" },
      encendidas: { es: "Encendidas",
                    eu: "Piztuta" },
      apagadas: { es: "Apagadas",
                  eu: "Itzalita" },
      bombillas_encendidas: { es: "Bombillas encendidas",
                              eu: "Bonbillak piztuta" },
      bombillas_apagadas: { es: "Bombillas apagadas",
                            eu: "Bonbillak itzalita" },
      el_cruzamiento_la_pasa: { es: "el cruzamiento la pasa del hilo {n1} al hilo {n2}",
                                eu: "gurutzagailuak {n1}. haritik {n2}. harira pasatzen du" },
      el_cruzamiento_la_mantiene: { es: "el cruzamiento la mantiene en el hilo {n1}",
                                    eu: "gurutzagailuak {n1}. harian mantentzen du" },
      circuito_cerrado_borne_de: { es: "<strong>Circuito cerrado.</strong> Borne + de la pila → conmutador 1 → hilo {n1} → {xText} → conmutador 2 → B1 y B2 en paralelo → borne − de la pila.",
                                   eu: "<strong>Zirkuitu itxia.</strong> Pilaren + bornea → 1. konmutadorea → {n1}. haria → {xText} → 2. konmutadorea → B1 eta B2 paraleloan → pilaren − bornea." },
      circuito_abierto_la_corriente: { es: "<strong>Circuito abierto.</strong> La corriente sale del conmutador 1 por el hilo {n1}, {xText}, pero el conmutador 2 está conectado al hilo {n2}.",
                                       eu: "<strong>Zirkuitu irekia.</strong> Korrontea 1. konmutadoretik {n1}. haritik ateratzen da, {xText}, baina 2. konmutadorea {n2}. hariari konektatuta dago." },
      fundida: { es: "fundida",
                 eu: "erreta" },
      luce_poco: { es: "luce poco",
                   eu: "gutxi argi" },
      apagada: { es: "apagada",
                 eu: "itzalita" },
      en_serie_la_tension: { es: "En serie la tensión de la pila se reparte: cada bombilla recibe solo 2,25 V y luce poco.",
                             eu: "Seriean pilaren tentsioa banatu egiten da: bonbilla bakoitzak 2,25 V baino ez ditu jasotzen eta gutxi argitzen du." },
      en_serie_hay_un: { es: "En serie hay un solo camino: B1 se ha fundido, el circuito se abre y se apagan las dos.",
                         eu: "Seriean bide bakarra dago: B1 erre da, zirkuitua ireki egiten da eta biak itzaltzen dira." },
      a_tope: { es: "a tope",
                eu: "guztiz" },
      en_paralelo_aunque_b1: { es: "En paralelo, aunque B1 se funda, B2 sigue encendida: su camino no se ha cortado.",
                               eu: "Paraleloan, B1 erre arren, B2 piztuta dago: bere bidea ez da eten." },
      en_paralelo_cada_bombilla: { es: "En paralelo cada bombilla tiene su propio camino y recibe los 4,5 V de la pila: lucen a tope.",
                                   eu: "Paraleloan bonbilla bakoitzak bere bidea du eta pilaren 4,5 V-ak jasotzen ditu: guztiz argitzen dute." },
      poner_una_b1_nueva: { es: "Poner una B1 nueva",
                            eu: "Jarri B1 berria" },
      fundir_b1: { es: "Fundir B1",
                   eu: "Erre B1" }
    }
  }
});
