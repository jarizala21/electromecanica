/* DIFERENCIAL  ·  simulaciones/electrica/ficha-diferencial.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#diferencial). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "diferencial",
  tema: "Elementos de protección",
  icono: "diferencial",
  es: { titulo: "Diferencial",
        descripcion: "Protege a las personas: toroide, 30 mA, tipos y simulador." },
  eu: { titulo: "Diferentziala",
        descripcion: "Pertsonak babesten ditu: toroidea, 30 mA, motak eta simulagailua." },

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
      titulo1: { es: "Diferencial",
                 eu: "Diferentziala" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      pie1: { es: "Así es en la realidad",
              eu: "Horrela da errealitatean" },
      texto1: { es: "El [interruptor diferencial] protege *a las personas*. Detecta si parte de la corriente *se escapa a tierra* (por ejemplo, a través de una persona que toca un aparato estropeado) y corta en milésimas de segundo.",
                eu: "[Etengailu diferentzialak] *pertsonak* babesten ditu. Korrontearen zati bat *lurrera ihes egiten* duen hautematen du (adibidez, aparatu hondatu bat ukitzen duen pertsona baten bidez) eta segundo-milaren batzuetan mozten du." },
      texto2: { es: "No protege contra sobrecargas ni cortocircuitos: para eso está el magnetotérmico. Por eso en el cuadro van los dos.",
                eu: "Ez du gainkargen ezta zirkuitulaburren aurka babesten: horretarako magnetotermikoa dago. Horregatik, koadroan biak doaz." },
      titulo1: { es: "Pulsa el botón de prueba (T) una vez al mes",
                 eu: "Sakatu proba-botoia (T) hilean behin" },
      texto3: { es: "Si no salta al pulsarlo, el diferencial no protege y hay que cambiarlo.",
                eu: "Sakatzean jauzten ez bada, diferentzialak ez du babesten eta aldatu egin behar da." }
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
                 eu: "Funtzionamendua" },
      texto1: { es: "En condiciones normales, la corriente que va por la fase *es igual* a la que vuelve por el neutro: sus campos magnéticos en el toroide se anulan. Si hay una *fuga a tierra*, vuelve menos por el neutro; la diferencia crea un campo, la bobina detectora da corriente al relé y *el diferencial dispara*.",
                eu: "Egoera normalean, fasetik doan korrontea neutrotik itzultzen denaren *berdina* da: toroidean dituzten eremu magnetikoak elkar ezeztatzen dira. *Lurrerako ihes* bat badago, gutxiago itzultzen da neutrotik; aldeak eremu bat sortzen du, bobina detektatzaileak errelea elikatzen du eta *diferentziala jauzi egiten da*." },
      texto2: { es: "Pruébalo en el simulador (en castellano):",
                eu: "Probatu simulagailuan (gaztelaniaz):" }
    },
    /* ----- PESTAÑA 4 · Características ----- */
    "ezaugarriak": {
      pestana: { es: "Características",
                 eu: "Ezaugarriak" },
      titulo1: { es: "Sensibilidad (IΔn)",
                 eu: "Sentikortasuna (IΔn)" },
      texto1: { es: "La fuga a la que salta: *30 mA* para proteger personas (viviendas), 300 mA para instalaciones.",
                eu: "Jauzten den ihesa: *30 mA* pertsonak babesteko (etxebizitzak), 300 mA instalazioetarako." },
      titulo2: { es: "Intensidad nominal (In)",
                 eu: "Korronte nominala (In)" },
      texto2: { es: "La corriente que puede pasar por él: 25, 40, 63 A… Debe ser igual o mayor que la del magnetotérmico de cabecera.",
                eu: "Bertatik igaro daitekeen korrontea: 25, 40, 63 A… Buruko magnetotermikoarena bezainbestekoa edo handiagoa izan behar du." },
      titulo3: { es: "Tipo",
                 eu: "Mota" },
      texto3: { es: "*AC*: fugas en alterna (lo normal). *A*: también fugas con continua pulsante (electrónica, lavadoras). *Superinmunizado*: no salta en falso con muchos ordenadores.",
                eu: "*AC*: korronte alternoko ihesak (arrunta). *A*: korronte zuzen pultsatzaileko ihesak ere (elektronika, garbigailuak). *Superimmunizatua*: ez da faltsuki jauzten ordenagailu askorekin." },
      titulo4: { es: "Polos",
                 eu: "Poloak" },
      texto4: { es: "2P (monofásico) o 4P (trifásico).",
                eu: "2P (monofasikoa) edo 4P (trifasikoa)." }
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
      etiqueta1: { es: "Diferencial bipolar (2P)",
                   eu: "Diferentzial bipolarra (2P)" },
      etiqueta2: { es: "monofásico: fase y neutro",
                   eu: "monofasikoa: fasea eta neutroa" },
      etiqueta3: { es: "Diferencial cuadripolar (4P)",
                   eu: "Diferentzial tetrapolarra (4P)" },
      etiqueta4: { es: "trifásico: 3 fases y neutro",
                   eu: "trifasikoa: 3 fase eta neutroa" },
      texto1: { es: "En el símbolo se ve el *toroide* (la elipse que abraza todos los conductores), el *relé* que abre los contactos y el *botón de prueba T* con su resistencia.",
                eu: "Ikurrean *toroidea* (eroale guztiak besarkatzen dituen elipsea), kontaktuak irekitzen dituen *errelea* eta *T proba-botoia* bere erresistentziarekin ikusten dira." }
    }
  }
});
