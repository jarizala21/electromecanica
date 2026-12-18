/* DIFERENCIAL POR DENTRO  ·  simulaciones/electrica/diferencial.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#diferencial-sim). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "diferencial-sim",
  oculta: true,   // no sale en la lista: se abre desde otra ficha que la lleva dentro
  tema: "Elementos de protección",
  icono: "diferencial",
  es: { titulo: "Diferencial por dentro",
        descripcion: "Toroide, relé y botón de test. Cómo detecta una fuga a tierra y por qué 30 mA." },
  eu: { titulo: "Diferentziala barrutik",
        descripcion: "Toroidea, errelea eta proba-botoia. Lurrerako ihes bat nola hautematen duen eta zergatik 30 mA." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Textos de la ficha ----- */
    "ficha": {
      etiqueta1: { es: "Toca un número para ver qué es cada pieza.",
                   eu: "Ukitu zenbaki bat pieza bakoitza zer den ikusteko." },
      etiqueta2: { es: "Bornes de entrada",
                   eu: "Sarrerako borneak" },
      etiqueta3: { es: "Contactos (2 polos)",
                   eu: "Kontaktuak (2 polo)" },
      etiqueta4: { es: "Núcleo toroidal",
                   eu: "Nukleo toroidala" },
      etiqueta5: { es: "Devanado secundario",
                   eu: "Bigarren mailako harilkatua" },
      etiqueta6: { es: "Relé de disparo",
                   eu: "Jauzi-errelea" },
      etiqueta7: { es: "Mecanismo de disparo",
                   eu: "Jauzi-mekanismoa" },
      etiqueta8: { es: "Palanca",
                   eu: "Palanka" },
      etiqueta9: { es: "Botón de prueba (T)",
                   eu: "Proba-botoia (T)" },
      etiqueta10: { es: "Bornes de salida",
                    eu: "Irteerako borneak" }
    },
    /* ----- Textos del simulador y de los dibujos (sin marcas * ni [ ]) ----- */
    "simulador": {
      bornes_de_entrada: { es: "Bornes de entrada",
                           eu: "Sarrerako borneak" },
      entran_la_fase_y: { es: "Entran la fase y el neutro. En un diferencial los dos polos se conectan siempre: necesita ver las dos corrientes para compararlas.",
                          eu: "Fasea eta neutroa sartzen dira. Diferentzial batean bi poloak beti konektatzen dira: bi korronteak ikusi behar ditu alderatzeko." },
      contactos_de_los_dos: { es: "Contactos de los dos polos",
                              eu: "Bi poloen kontaktuak" },
      dos_juegos_de_contactos: { es: "Dos juegos de contactos movidos por una misma barra, así la fase y el neutro se abren a la vez. El mecanismo los mantiene apretados hasta que lo liberan.",
                                 eu: "Barra berak mugitzen dituen bi kontaktu-multzo; horrela fasea eta neutroa aldi berean irekitzen dira. Mekanismoak estu eusten ditu askatu arte." },
      nucleo_toroidal: { es: "Núcleo toroidal",
                         eu: "Nukleo toroidala" },
      anillo_de_material_magnetico: { es: "Anillo de material magnético que abraza a la fase y al neutro. Cada conductor crea un flujo; si llevan la misma corriente en sentidos contrarios, los flujos se anulan y en el anillo no pasa nada. Es el sensor de todo el aparato.",
                                      eu: "Fasea eta neutroa besarkatzen dituen material magnetikozko eraztuna. Eroale bakoitzak fluxu bat sortzen du; korronte bera kontrako noranzkoetan badaramate, fluxuak ezeztatu egiten dira eta eraztunean ez da ezer gertatzen. Aparatu osoaren sentsorea da." },
      devanado_secundario: { es: "Devanado secundario",
                             eu: "Bigarren mailako harilkatua" },
      bobina_arrollada_sobre_el: { es: "Bobina arrollada sobre el toroide. Mientras los flujos se anulan no induce nada; en cuanto falta corriente de vuelta aparece un flujo residual y el devanado entrega unos pocos miliamperios al relé.",
                                   eu: "Toroidearen gainean bildutako bobina. Fluxuak ezeztatzen diren bitartean ez du ezer induzitzen; itzulerako korrontea falta denean fluxu bat agertzen da eta harilkatuak miliampere gutxi batzuk ematen dizkio erreleari." },
      rele_de_disparo: { es: "Relé de disparo",
                         eu: "Jauzi-errelea" },
      rele_polarizado_un_iman: { es: "Relé polarizado: un imán permanente sujeta la armadura y la corriente del secundario crea un campo contrario que la suelta. Es tan sensible que basta esa pequeña señal para liberar el mecanismo.",
                                 eu: "Errele polarizatua: iman iraunkor batek armadurari eusten dio eta bigarren mailako korronteak kontrako eremu bat sortzen du, askatzeko. Hain da sentikorra, seinale txiki horrekin mekanismoa askatzen duela." },
      mecanismo_de_disparo: { es: "Mecanismo de disparo",
                              eu: "Jauzi-mekanismoa" },
      la_misma_cerradura_de: { es: "La misma cerradura de disparo libre que en el magnetotérmico: suelta la barra de contactos aunque sujetes la palanca en I.",
                               eu: "Magnetotermikoaren jauzi askeko sarraila bera: kontaktuen barra askatzen du palanka I-n eutsita izan arren." },
      palanca: { es: "Palanca",
                 eu: "Palanka" },
      abre_y_cierra_a: { es: "Abre y cierra a mano los dos polos y señala si ha disparado. Si vuelve a saltar al rearmar, la fuga sigue ahí: hay que buscar el circuito o el aparato averiado.",
                         eu: "Bi poloak eskuz ireki eta ixten ditu eta jauzi egin duen erakusten du. Berriro armatzean jauzten bada, ihesak hor jarraitzen du: zirkuitu edo aparatu hondatua bilatu behar da." },
      boton_de_test: { es: "Botón de TEST",
                       eu: "Proba-botoia (T)" },
      conecta_una_resistencia_entre: { es: "Conecta una resistencia entre la salida de un polo y la entrada del otro, saltándose el toroide. Crea a propósito un desequilibrio parecido a la sensibilidad del aparato. Comprueba el mecanismo, no la instalación, y conviene pulsarlo una vez al mes.",
                                       eu: "Erresistentzia bat konektatzen du polo baten irteeraren eta bestearen sarreraren artean, toroidea saltatuz. Nahita desoreka bat sortzen du. Mekanismoa egiaztatzen du, ez instalazioa; hilean behin sakatzea komeni da." },
      bornes_de_salida: { es: "Bornes de salida",
                          eu: "Irteerako borneak" },
      salen_hacia_los_magnetotermicos: { es: "Salen hacia los magnetotérmicos de cada circuito. Si una fuga aparece aguas abajo, la corriente vuelve por tierra en vez de por el neutro y el toroide lo detecta.",
                                         eu: "Zirkuitu bakoitzeko magnetotermikoetara doaz. Behealdean ihes bat agertzen bada, korrontea lurretik itzultzen da neutrotik itzuli beharrean, eta toroideak hautematen du." }
    }
  }
});
