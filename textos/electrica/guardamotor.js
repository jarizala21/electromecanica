/* GUARDAMOTOR  ·  simulaciones/electrica/guardamotor.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#guardamotor). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "guardamotor",
  tema: "Elementos de protección",
  icono: "magnetotermico",
  es: { titulo: "Guardamotor",
        descripcion: "Protege el motor contra sobrecargas y cortocircuitos. Simulador de disparo y símbolo." },
  eu: { titulo: "Disyuntorea (guardamotorra)",
        descripcion: "Motorra gainkargen eta zirkuitulaburren aurka babesten du. Jauzi-simulagailua eta sinboloa." },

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
      titulo1: { es: "Guardamotor (disyuntor motor)",
                 eu: "Disyuntorea (guardamotorra)" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      pie1: { es: "Así es en la realidad",
              eu: "Horrela da errealitatean" },
      texto1: { es: "El [guardamotor] es un interruptor automático pensado para *proteger un motor*. En un solo aparato hace tres cosas: *conecta y desconecta* el motor a mano, lo protege contra *sobrecargas* (relé térmico) y contra *cortocircuitos* (relé magnético).",
                eu: "[Disyuntorea] (guardamotorra) *motor bat babesteko* etengailu automatikoa da. Gailu bakar batek hiru gauza egiten ditu: motorra eskuz *konektatu eta deskonektatu*, *gainkargen* aurka babestu (erreleko termikoa) eta *zirkuitulaburren* aurka babestu (erreleko magnetikoa)." },
      texto2: { es: "Se monta en el cuadro, en carril DIN, normalmente *antes del contactor* que pone en marcha el motor.",
                eu: "Koadroan muntatzen da, DIN errailean, normalean motorra martxan jartzen duen *kontaktorearen aurretik*." },
      pie2: { es: "Toca una parte para verla",
              eu: "Ukitu atal bat ikusteko" },
      etiqueta1: { es: "Bornes de entrada 1/L1 · 3/L2 · 5/L3",
                   eu: "Sarrerako borneak 1/L1 · 3/L2 · 5/L3" },
      etiqueta2: { es: "Llegan las tres fases de la red (L1, L2, L3).",
                   eu: "Sareko hiru faseak iristen dira (L1, L2, L3)." },
      etiqueta3: { es: "Rueda de regulación (Ir)",
                   eu: "Erregulazio-gurpila (Ir)" },
      etiqueta4: { es: "Se gira con un destornillador hasta la intensidad nominal (In) de la placa del motor.",
                   eu: "Torloju-hartzaile batekin biratzen da motorraren plakako korronte nominalera (In) iritsi arte." },
      etiqueta5: { es: "Botón TEST",
                   eu: "TEST botoia" },
      etiqueta6: { es: "Provoca un disparo para comprobar que el mecanismo funciona.",
                   eu: "Jauzi bat eragiten du mekanismoak ondo dabilela egiaztatzeko." },
      etiqueta7: { es: "Pulsador de paro (rojo, O)",
                   eu: "Gelditzeko pultsadorea (gorria, O)" },
      etiqueta8: { es: "STOP / OFF: desconecta el motor a mano.",
                   eu: "STOP / OFF: motorra eskuz deskonektatzen du." },
      etiqueta9: { es: "Pulsador de marcha (negro, I)",
                   eu: "Martxako pultsadorea (beltza, I)" },
      etiqueta10: { es: "START: conecta. Si el guardamotor ha saltado, se rearma pulsándolo.",
                    eu: "START: konektatzen du. Disyuntorea jauzi bada, sakatuta berrarmatzen da." },
      etiqueta11: { es: "Bornes de salida 2/T1 · 4/T2 · 6/T3",
                    eu: "Irteerako borneak 2/T1 · 4/T2 · 6/T3" },
      etiqueta12: { es: "Salen hacia el contactor y el motor (T1, T2, T3).",
                    eu: "Kontaktorera eta motorrera doaz (T1, T2, T3)." }
    },
    /* ----- PESTAÑA 2 · Características ----- */
    "ezaugarriak": {
      pestana: { es: "Características",
                 eu: "Ezaugarriak" },
      titulo1: { es: "Intensidad regulable (Ir)",
                 eu: "Korronte erregulagarria (Ir)" },
      texto1: { es: "Cada modelo tiene un margen, por ejemplo *6 – 10 A*. Se pone igual a la intensidad nominal (In) del motor.",
                eu: "Modelo bakoitzak tarte bat du, adibidez *6 – 10 A*. Motorraren korronte nominalaren (In) berdina jartzen da." },
      titulo2: { es: "Protección térmica",
                 eu: "Babes termikoa" },
      texto2: { es: "Contra *sobrecargas*: corrientes algo mayores de Ir durante un tiempo. Actúa con retardo (segundos o minutos).",
                eu: "*Gainkargen* aurka: Ir baino zertxobait handiagoak diren korronteak denbora batez. Atzerapenarekin jarduten du (segundoak edo minutuak)." },
      titulo3: { es: "Protección magnética",
                 eu: "Babes magnetikoa" },
      texto3: { es: "Contra *cortocircuitos*: corrientes muy grandes (unas *13 × Ir*). Actúa al instante (milisegundos).",
                eu: "*Zirkuitulaburren* aurka: korronte oso handiak (*13 × Ir* inguru). Berehala jarduten du (milisegundoak)." },
      titulo4: { es: "Fallo de fase",
                 eu: "Fase-hutsegitea" },
      texto4: { es: "Si se pierde una fase, el motor se calienta mucho. El guardamotor lo detecta y dispara antes.",
                eu: "Fase bat galtzen bada, motorra asko berotzen da. Disyuntoreak hauteman eta lehenago jauzten da." },
      titulo5: { es: "Poder de corte",
                 eu: "Etete-ahalmena" },
      texto5: { es: "La corriente de cortocircuito máxima que puede cortar sin romperse, en kA (por ejemplo 50 kA a 400 V).",
                eu: "Hautsi gabe eten dezakeen zirkuitulabur-korronte handiena, kA-tan (adibidez 50 kA 400 V-an)." },
      titulo6: { es: "Tensión y polos",
                 eu: "Tentsioa eta poloak" },
      texto6: { es: "Tripolar, para motores trifásicos de 230/400 V. Bornes 1-3-5 de entrada y 2-4-6 de salida.",
                eu: "Tripolarra, 230/400 V-ko motor trifasikoetarako. Sarrerako borneak 1-3-5 eta irteerakoak 2-4-6." },
      titulo7: { es: "Recuerda",
                 eu: "Gogoratu" },
      texto7: { es: "Térmico → *sobrecarga* (lento). Magnético → *cortocircuito* (instantáneo). Ir = In del motor.",
                eu: "Termikoa → *gainkarga* (motela). Magnetikoa → *zirkuitulaburra* (berehalakoa). Ir = motorraren In." }
    },
    /* ----- PESTAÑA 3 · Funcionamiento ----- */
    "funtzionamendua": {
      pestana: { es: "Funcionamiento",
                 eu: "Funtzionamendua" },
      texto1: { es: "El guardamotor funciona *igual que un magnetotérmico*: la parte *térmica* (bimetal) salta con las *sobrecargas* y la parte *magnética* (bobina) con los *cortocircuitos*. Por eso lo puedes entender con el mismo simulador.",
                eu: "Disyuntoreak *magnetotermiko baten berdin* funtzionatzen du: zati *termikoa* (bimetala) *gainkargekin* jauzten da eta zati *magnetikoa* (bobina) *zirkuitulaburrekin*. Horregatik, simulagailu berarekin uler dezakezu." },
      titulo1: { es: "¿En qué se diferencia?",
                 eu: "Zertan da desberdina?" },
      etiqueta1: { es: "<li>Está pensado para *motores*: aguanta *más intensidad y potencia*.</li> <li>Corta las *tres fases* a la vez (es tripolar).</li> <li>El térmico es *regulable*: la rueda Ir se pone en la In del motor.</li> <li>El magnético salta hacia *13 × Ir*: así deja pasar el pico de arranque del motor.</li>",
                   eu: "<li>*Motorretarako* pentsatuta dago: *korronte eta potentzia handiagoak* jasaten ditu.</li> <li>*Hiru faseak* batera eteten ditu (tripolarra da).</li> <li>Termikoa *erregulagarria* da: Ir gurpila motorraren In-ean jartzen da.</li> <li>Magnetikoa *13 × Ir* inguruan jauzten da: horrela motorraren abiatze-puntta pasatzen uzten du.</li>" },
      texto2: { es: "Pruébalo en el simulador del magnetotérmico (en castellano):",
                eu: "Probatu magnetotermikoaren simulagailuan (gaztelaniaz):" }
    },
    /* ----- PESTAÑA 4 · Símbolo ----- */
    "sinboloa": {
      pestana: { es: "Símbolo",
                 eu: "Sinboloa" },
      pie1: { es: "Símbolo del guardamotor (IEC 60617)",
              eu: "Disyuntorearen sinboloa (IEC 60617)" },
      etiqueta1: { es: "Contactos principales",
                   eu: "Kontaktu nagusiak" },
      etiqueta2: { es: "Tres contactos, dibujados abiertos, que cortan las tres fases.",
                   eu: "Hiru kontaktu, irekita marraztuta, hiru faseak eteten dituztenak." },
      etiqueta3: { es: "Relé térmico",
                   eu: "Errele termikoa" },
      etiqueta4: { es: "La casilla de arriba, con el escalón (bimetal): protege contra sobrecargas.",
                   eu: "Goiko laukia, mailarekin (bimetala): gainkargen aurka babesten du." },
      etiqueta5: { es: "Relé magnético (I&gt;)",
                   eu: "Errele magnetikoa (I&gt;)" },
      etiqueta6: { es: "La casilla de abajo, con I&gt;: protege contra cortocircuitos.",
                   eu: "Beheko laukia, I&gt;-rekin: zirkuitulaburren aurka babesten du." },
      etiqueta7: { es: "Unión mecánica (trazos)",
                   eu: "Lotura mekanikoa (marra etenak)" },
      etiqueta8: { es: "Une el mando, los contactos y los relés: si cualquier relé actúa, abre los tres contactos a la vez.",
                   eu: "Eragingailua, kontaktuak eta erreleak lotzen ditu: edozein errelek jarduten badu, hiru kontaktuak batera irekitzen ditu." },
      etiqueta9: { es: "Mando manual",
                   eu: "Eskuzko eragingailua" },
      etiqueta10: { es: "El cuadrado con la cruz, a la izquierda: para conectar, desconectar y rearmar.",
                    eu: "Ezkerreko gurutzedun karratua: konektatzeko, deskonektatzeko eta berrarmatzeko." },
      etiqueta11: { es: "Numeración 1-2, 3-4, 5-6 y nombre -Q1",
                    eu: "Zenbakiak 1-2, 3-4, 5-6 eta -Q1 izena" },
      etiqueta12: { es: "Impares arriba (entrada), pares abajo (salida). En los esquemas se nombra Q1, Q2…",
                    eu: "Bakoitiak goian (sarrera), bikoitiak behean (irteera). Eskemetan Q1, Q2… izena ematen zaio." }
    }
  }
});
