/* MAGNETOTÉRMICO  ·  simulaciones/electrica/ficha-magnetotermico.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#magnetotermico). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "magnetotermico",
  tema: "Elementos de protección",
  icono: "magnetotermico",
  es: { titulo: "Magnetotérmico",
        descripcion: "Partes, curvas B, C y D, símbolos y simulador por dentro." },
  eu: { titulo: "Magnetotermikoa",
        descripcion: "Zatiak, B, C eta D kurbak, sinboloak eta barruko simulagailua." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Cabecera (arriba de la ficha) ----- */
    "cabecera": {
      texto1: { es: "Elementos de protección",
                eu: "Babes-elementuak" },
      titulo1: { es: "Magnetotérmico",
                 eu: "Magnetotermikoa" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      pie1: { es: "Así es en la realidad",
              eu: "Horrela da errealitatean" },
      texto1: { es: "El [interruptor magnetotérmico] (PIA) protege *los cables y los aparatos* de un circuito. Corta la corriente sola cuando hay una *sobrecarga* (demasiados aparatos a la vez) o un *cortocircuito* (fase y neutro se tocan).",
                eu: "[Etengailu magnetotermikoak] (PIA) zirkuitu bateko *kableak eta aparatuak* babesten ditu. Korrontea berez mozten du *gainkarga* (aparatu gehiegi aldi berean) edo *zirkuitulabur* (fasea eta neutroa ukitzen dira) bat dagoenean." },
      texto2: { es: "También sirve para *abrir y cerrar el circuito a mano*. Cada circuito de la vivienda (alumbrado, enchufes, cocina…) lleva el suyo en el cuadro.",
                eu: "*Zirkuitua eskuz ireki eta ixteko* ere balio du. Etxebizitzako zirkuitu bakoitzak (argiztapena, entxufeak, sukaldea…) berea du koadroan." },
      titulo1: { es: "Parte térmica",
                 eu: "Zati termikoa" },
      texto3: { es: "Bimetal → sobrecargas → actúa con retraso.",
                eu: "Bimetala → gainkargak → atzerapenarekin jarduten du." },
      titulo2: { es: "Parte magnética",
                 eu: "Zati magnetikoa" },
      texto4: { es: "Bobina → cortocircuitos → actúa al instante.",
                eu: "Bobina → zirkuitulaburrak → berehala jarduten du." },
      texto5: { es: "*Sobrecarga*: pasa algo más de corriente de la nominal; el bimetal se calienta, se curva y, tras un tiempo, dispara. *Cortocircuito*: la corriente sube muchísimo; la bobina atrae su núcleo y dispara en milisegundos.",
                eu: "*Gainkarga*: korronte nominala baino zertxobait gehiago igarotzen da; bimetala berotu, okertu eta, denbora baten ondoren, jauzi egiten du. *Zirkuitulaburra*: korrontea izugarri igotzen da; bobinak bere nukleoa erakartzen du eta milisegundotan jauzi egiten du." }
    },
    /* ----- PESTAÑA 2 · Partes ----- */
    "zatiak": {
      pestana: { es: "Partes",
                 eu: "Zatiak" },
      texto1: { es: "Toca los números del dibujo o la lista para ver cada pieza.",
                eu: "Ukitu marrazkiko zenbakiak edo zerrenda pieza bakoitza ikusteko." }
    },
    /* ----- PESTAÑA 3 · Funcionamiento ----- */
    "funtzionamendua": {
      pestana: { es: "Funcionamiento",
                 eu: "Funtzionamendua" }
    },
    /* ----- PESTAÑA 4 · Características ----- */
    "ezaugarriak": {
      pestana: { es: "Características",
                 eu: "Ezaugarriak" },
      titulo1: { es: "Intensidad nominal (In)",
                 eu: "Korronte nominala (In)" },
      texto1: { es: "La corriente que deja pasar sin disparar: 6, 10, 16, 20, 25, 32, 40 A… Se elige según la sección del cable.",
                eu: "Jauzi gabe uzten duen korrontea: 6, 10, 16, 20, 25, 32, 40 A… Kablearen sekzioaren arabera aukeratzen da." },
      titulo2: { es: "Curva de disparo",
                 eu: "Jauzi-kurba" },
      texto2: { es: "A cuántas veces In salta el magnético: *B* 3-5·In (cables largos), *C* 5-10·In (viviendas, lo normal), *D* 10-20·In (motores, transformadores).",
                eu: "In-ren zenbat aldiz jauzten den magnetikoa: *B* 3-5·In (kable luzeak), *C* 5-10·In (etxebizitzak, arrunta), *D* 10-20·In (motorrak, transformadoreak)." },
      titulo3: { es: "Poder de corte",
                 eu: "Etete-ahalmena" },
      texto3: { es: "El cortocircuito máximo que puede cortar: 4,5 kA, 6 kA, 10 kA…",
                eu: "Eten dezakeen zirkuitulabur handiena: 4,5 kA, 6 kA, 10 kA…" },
      titulo4: { es: "Número de polos",
                 eu: "Polo kopurua" },
      texto4: { es: "2P (monofásico) y 4P (trifásico con neutro).",
                eu: "2P (monofasikoa) eta 4P (trifasikoa neutroarekin)." },
      titulo5: { es: "Marcado",
                 eu: "Markaketa" },
      texto5: { es: "En el frontal: *C16* = curva C, 16 A. Y la tensión y el poder de corte.",
                eu: "Aurrealdean: *C16* = C kurba, 16 A. Eta tentsioa eta etete-ahalmena." }
    },
    /* ----- PESTAÑA 5 · Diferencial vs magnetotérmico ----- */
    "konparazioa": {
      pestana: { es: "Diferencial vs magnetotérmico",
                 eu: "Diferentziala vs magnetotermikoa" },
      texto1: { es: "En el cuadro van los dos porque *cada uno protege de una cosa distinta*.",
                eu: "Koadroan biak doaz, *bakoitzak gauza desberdin batetik babesten duelako*." },
      etiqueta1: { es: "Diferencial",
                   eu: "Diferentziala" },
      etiqueta2: { es: "Magnetotérmico",
                   eu: "Magnetotermikoa" },
      etiqueta3: { es: "Protege",
                   eu: "Babesten du" },
      etiqueta4: { es: "A las personas",
                   eu: "Pertsonak" },
      etiqueta5: { es: "A la instalación (cables y aparatos)",
                   eu: "Instalazioa (kableak eta aparatuak)" },
      etiqueta6: { es: "Vigila",
                   eu: "Zaintzen du" },
      etiqueta7: { es: "La corriente que se escapa a tierra",
                   eu: "Lurrera ihes egiten duen korrontea" },
      etiqueta8: { es: "La corriente que pasa por el circuito",
                   eu: "Zirkuitutik igarotzen den korrontea" },
      etiqueta9: { es: "Actúa con",
                   eu: "Noiz jarduten du" },
      etiqueta10: { es: "16 A o más (según el aparato)",
                    eu: "16 A edo gehiago (aparatuaren arabera)" },
      etiqueta11: { es: "Tiempo",
                    eu: "Denbora" },
      etiqueta12: { es: "Menos de 30 ms",
                    eu: "30 ms baino gutxiago" },
      etiqueta13: { es: "De minutos a milisegundos",
                    eu: "Minututik milisegundora" },
      etiqueta14: { es: "No detecta",
                    eu: "Ez du hautematen" },
      etiqueta15: { es: "Sobrecargas ni cortocircuitos",
                    eu: "Gainkargarik ez zirkuitulaburrik" },
      etiqueta16: { es: "Fugas a tierra",
                    eu: "Lurrerako iheserik" }
    },
    /* ----- PESTAÑA 6 · Símbolos ----- */
    "sinboloak": {
      pestana: { es: "Símbolos",
                 eu: "Sinboloak" },
      etiqueta1: { es: "Magnetotérmico bipolar (2P)",
                   eu: "Magnetotermiko bipolarra (2P)" },
      etiqueta2: { es: "monofásico",
                   eu: "monofasikoa" },
      etiqueta3: { es: "Magnetotérmico cuadripolar (4P)",
                   eu: "Magnetotermiko tetrapolarra (4P)" },
      etiqueta4: { es: "trifásico con neutro",
                   eu: "trifasikoa neutroarekin" },
      texto1: { es: "A la izquierda está el *mando* (-Q). La *línea de trazos* une el mando con los contactos y los relés: si salta uno, se abren todos los polos a la vez. En cada polo, la casilla de arriba es el *relé térmico* (bimetal) y la de abajo el *magnético* (I&gt;). En el 4P, el cuarto polo (neutro, 7-8) corta, pero no lleva relés.",
                eu: "Ezkerrean *eragingailua* dago (-Q). *Marra etenek* eragingailua kontaktuekin eta erreleekin lotzen dute: bat jauzten bada, polo guztiak batera irekitzen dira. Polo bakoitzean, goiko laukia *errele termikoa* da (bimetala) eta behekoa *magnetikoa* (I&gt;). 4P-an, laugarren poloak (neutroa, 7-8) eten egiten du, baina ez du errelerik." }
    }
  }
});
