/* CORRIENTE CONTINUA VS ALTERNA  ·  simulaciones/electrica/cc-ca.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#cc-ca). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "cc-ca",
  oculta: true,   // no sale en la lista: se abre desde otra ficha que la lleva dentro
  tema: "Magnitudes",
  icono: "simulacion",
  es: { titulo: "Corriente continua vs alterna",
        descripcion: "Diferencias, gráfica interactiva y valor eficaz." },
  eu: { titulo: "Korronte zuzena vs alternoa",
        descripcion: "Desberdintasunak, grafiko interaktiboa eta balio eraginkorra." },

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
      titulo1: { es: "Corriente continua vs corriente alterna",
                 eu: "Korronte zuzena vs korronte alternoa" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      titulo1: { es: "Corriente continua (CC · DC)",
                 eu: "Korronte zuzena (KZ · DC)" },
      texto1: { es: "Los electrones van *siempre en el mismo sentido* y la tensión no cambia. Tiene polo *+* y polo *−*.",
                eu: "Elektroiak *beti noranzko berean* doaz eta tentsioa ez da aldatzen. *+* poloa eta *−* poloa ditu." },
      texto2: { es: "*De dónde sale:* pilas, baterías, placas solares, fuentes de alimentación.",
                eu: "*Nondik dator:* pilak, bateriak, eguzki-plakak, elikadura-iturriak." },
      texto3: { es: "*Dónde se usa:* electrónica, móviles, coches, automatismos a 24 V.",
                eu: "*Non erabiltzen da:* elektronika, mugikorrak, autoak, 24 V-ko automatismoak." },
      titulo2: { es: "Corriente alterna (CA · AC)",
                 eu: "Korronte alternoa (KA · AC)" },
      texto4: { es: "Los electrones *van y vienen*: la tensión cambia de sentido muchas veces por segundo siguiendo una onda (senoidal). En Europa, *50 veces por segundo (50 Hz)*.",
                eu: "Elektroiak *joan eta etorri* dabiltza: tentsioak noranzkoa aldatzen du segundoko askotan, uhin bati jarraituz (sinusoidala). Europan, *segundoko 50 aldiz (50 Hz)*." },
      texto5: { es: "*De dónde sale:* centrales eléctricas (alternadores) y la red.",
                eu: "*Nondik dator:* zentral elektrikoak (alternadoreak) eta sarea." },
      texto6: { es: "*Dónde se usa:* enchufes de casa (230 V), motores y máquinas de taller (400 V).",
                eu: "*Non erabiltzen da:* etxeko entxufeak (230 V), tailerreko motorrak eta makinak (400 V)." },
      titulo3: { es: "¿Por qué la red es alterna?",
                 eu: "Zergatik da sarea alternoa?" },
      texto7: { es: "Porque con un *transformador* se sube y se baja la tensión muy fácilmente, y así se lleva la energía lejos perdiendo poco. Los transformadores solo funcionan con alterna.",
                eu: "*Transformadore* batekin tentsioa oso erraz igo eta jaisten delako, eta horrela energia urrutira eramaten da gutxi galduz. Transformadoreek korronte alternoarekin bakarrik funtzionatzen dute." }
    },
    /* ----- PESTAÑA 2 · Gráfica ----- */
    "grafikoa": {
      pestana: { es: "Gráfica",
                 eu: "Grafikoa" },
      boton1: { es: "Continua",
                eu: "Zuzena" },
      boton2: { es: "Alterna",
                eu: "Alternoa" },
      etiqueta1: { es: "Tensión",
                   eu: "Tentsioa" },
      etiqueta2: { es: "Frecuencia",
                   eu: "Maiztasuna" }
    },
    /* ----- PESTAÑA 3 · Símbolos ----- */
    "sinboloak": {
      pestana: { es: "Símbolos",
                 eu: "Sinboloak" },
      etiqueta1: { es: "Corriente continua",
                   eu: "Korronte zuzena" },
      etiqueta2: { es: "Corriente alterna",
                   eu: "Korronte alternoa" },
      etiqueta3: { es: "Pila / batería",
                   eu: "Pila / bateria" },
      etiqueta4: { es: "Generador de alterna",
                   eu: "Korronte alternoko sorgailua" }
    },
    /* ----- Textos del simulador y de los dibujos (sin marcas * ni [ ]) ----- */
    "simulador": {
      t_6_ms_por_cuadro: { es: "6 ms por cuadro",
                           eu: "6 ms lauki bakoitzeko" },
      valor_eficaz: { es: "Valor eficaz",
                      eu: "Balio eraginkorra" },
      valor_maximo: { es: "Valor máximo",
                      eu: "Balio maximoa" },
      periodo: { es: "Periodo",
                 eu: "Periodoa" },
      frecuencia: { es: "Frecuencia",
                    eu: "Maiztasuna" },
      tension: { es: "Tensión",
                 eu: "Tentsioa" },
      sentido: { es: "Sentido",
                 eu: "Noranzkoa" },
      siempre_igual: { es: "siempre igual",
                       eu: "beti berdina" },
      en_alterna_la_tension: { es: "En alterna la tensión sube y baja. El voltímetro marca el <b>valor eficaz</b> (230 V en casa), pero los picos llegan a <b>Vmax = Vef × √2 ≈ 325 V</b>. La <b>frecuencia</b> es cuántas ondas hay por segundo; el <b>periodo</b> lo que dura una.",
                               eu: "Korronte alternoan tentsioa igo eta jaitsi egiten da. Voltmetroak <b>balio eraginkorra</b> markatzen du (230 V etxean), baina gailurrak <b>Vmax = Vef × √2 ≈ 325 V</b>-ra iristen dira. <b>Maiztasuna</b> segundoko zenbat uhin dauden da; <b>periodoa</b> uhin batek irauten duena." },
      en_continua_la_grafica: { es: "En continua la gráfica es una <b>línea recta</b>: la tensión no cambia con el tiempo.",
                                eu: "Korronte zuzenean grafikoa <b>lerro zuzena</b> da: tentsioa ez da denborarekin aldatzen." }
    }
  }
});
