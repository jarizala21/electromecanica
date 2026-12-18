/* CONMUTADA CON 2 BOMBILLAS  ·  simulaciones/electrica/conmutada-2-bombillas.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#conmutada). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "conmutada",
  tema: "Instalaciones eléctricas",
  icono: "conmutada",
  es: { titulo: "Conmutada con 2 bombillas",
        descripcion: "Dos conmutadores encienden las mismas bombillas desde dos puntos, como en un pasillo." },
  eu: { titulo: "Konmutatua 2 bonbillarekin",
        descripcion: "Bi konmutadorek bonbilla berberak pizten dituzte bi lekutatik, korridore batean bezala." },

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
      titulo1: { es: "Conmutada con 2 bombillas",
                 eu: "Konmutatua 2 bonbillarekin" }
    },
    /* ----- PESTAÑA 1 · Pruébalo ----- */
    "proba": {
      pestana: { es: "Pruébalo",
                 eu: "Probatu" },
      texto1: { es: "Pulsa un conmutador del esquema o los botones: las bombillas se mandan desde dos puntos.",
                eu: "Sakatu eskemako konmutadore bat edo botoiak: bonbillak bi lekutatik agintzen dira." },
      dibujo1: { es: "Conmutador 1",
                 eu: "Konmutadorea 1" },
      dibujo2: { es: "Conmutador 2",
                 eu: "Konmutadorea 2" },
      dibujo3: { es: "hilo puente 1",
                 eu: "zubi-haria 1" },
      dibujo4: { es: "hilo puente 2",
                 eu: "zubi-haria 2" },
      etiqueta1: { es: "Conmutador 1",
                   eu: "Konmutadorea 1" },
      etiqueta2: { es: "Conmutador 2",
                   eu: "Konmutadorea 2" }
    },
    /* ----- PESTAÑA 2 · Tabla de funcionamiento ----- */
    "taula": {
      pestana: { es: "Tabla de funcionamiento",
                 eu: "Funtzionamendu-taula" },
      celda1: { es: "Conmutador 1",
                eu: "Konmutadorea 1" },
      celda2: { es: "Conmutador 2",
                eu: "Konmutadorea 2" },
      celda3: { es: "Bombillas",
                eu: "Bonbillak" },
      texto1: { es: "La fila marcada es la posición que tiene ahora el simulador de «Pruébalo».",
                eu: "Markatutako lerroa «Probatu» simulagailuak orain duen posizioa da." }
    },
    /* ----- PESTAÑA 3 · Cómo funciona ----- */
    "nola": {
      pestana: { es: "Cómo funciona",
                 eu: "Nola dabil" },
      texto1: { es: "Cada conmutador tiene un borne común y dos salidas. Entre ambos conmutadores van dos hilos puente. La corriente solo pasa cuando los dos conmutadores apuntan al mismo hilo; si apuntan a hilos distintos, el circuito queda abierto.",
                eu: "Konmutadore bakoitzak borne komun bat eta bi irteera ditu. Bi konmutadoreen artean bi zubi-hari doaz. Korrontea bi konmutadoreek hari berari begiratzen diotenean bakarrik igarotzen da; hari desberdinei begiratzen badiete, zirkuitua irekita geratzen da." },
      texto2: { es: "Por eso, accionar cualquiera de los dos conmutadores siempre cambia el estado de las bombillas, esté como esté el otro.",
                eu: "Horregatik, bi konmutadoreetako edozein eragiteak beti aldatzen du bonbillen egoera, bestea nolanahi dagoela ere." },
      texto3: { es: "Las dos bombillas están en paralelo: reciben la tensión completa de la pila y se encienden y apagan a la vez.",
                eu: "Bi bonbillak paraleloan daude: pilaren tentsio osoa jasotzen dute eta aldi berean pizten eta itzaltzen dira." }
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
      encendidas: { es: "Encendidas",
                    eu: "Piztuta" },
      apagadas: { es: "Apagadas",
                  eu: "Itzalita" },
      bombillas_encendidas: { es: "Bombillas encendidas",
                              eu: "Bonbillak piztuta" },
      bombillas_apagadas: { es: "Bombillas apagadas",
                            eu: "Bonbillak itzalita" },
      circuito_cerrado_recorrido_de: { es: "<strong>Circuito cerrado.</strong> Recorrido de la corriente: borne + de la pila → conmutador 1 → hilo puente {n1} → conmutador 2 → B1 y B2 en paralelo → borne − de la pila.",
                                       eu: "<strong>Zirkuitu itxia.</strong> Korrontearen ibilbidea: pilaren + bornea → 1. konmutadorea → {n1}. zubi-haria → 2. konmutadorea → B1 eta B2 paraleloan → pilaren − bornea." },
      circuito_abierto_el_conmutador: { es: "<strong>Circuito abierto.</strong> El conmutador 1 envía la corriente por el hilo puente {n1}, pero el conmutador 2 está conectado al hilo puente {n2}, así que no hay camino de vuelta a la pila.",
                                        eu: "<strong>Zirkuitu irekia.</strong> 1. konmutadoreak korrontea {n1}. zubi-haritik bidaltzen du, baina 2. konmutadorea {n2}. zubi-hariari konektatuta dago; beraz, ez dago pilara itzultzeko biderik." },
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
