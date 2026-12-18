/* TEMPORIZADOR  ·  simulaciones/electrica/temporizador.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#temporizador). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "temporizador",
  tema: "Inversor y accesorios",
  icono: "simulacion",
  es: { titulo: "Temporizador",
        descripcion: "A la conexión y a la desconexión: cronogramas, simulador y símbolos." },
  eu: { titulo: "Tenporizadorea",
        descripcion: "Konexioan eta deskonexioan: kronogramak, simulagailua eta sinboloak." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Cabecera (arriba de la ficha) ----- */
    "cabecera": {
      texto1: { es: "Inversor y accesorios",
                eu: "Inbertsorea eta osagarriak" },
      titulo1: { es: "Temporizador",
                 eu: "Tenporizadorea" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      texto1: { es: "El [temporizador] (relé temporizado) es como un contactor auxiliar, pero sus contactos *cambian un tiempo después*. Ese tiempo se regula con una *ruedecilla*, desde décimas de segundo hasta minutos.",
                eu: "[Tenporizadorea] (errele tenporizatua) kontaktore laguntzaile baten antzekoa da, baina bere kontaktuak *denbora bat geroago aldatzen dira*. Denbora hori *gurpiltxo* batekin erregulatzen da, segundo-hamarrenetatik minututara." },
      texto2: { es: "En los esquemas se llama *KT* (KT1, KT2…).",
                eu: "Eskemetan *KT* deitzen zaio (KT1, KT2…)." },
      titulo1: { es: "A la conexión",
                 eu: "Konexioan tenporizatua" },
      texto3: { es: "Das corriente a la bobina y los contactos *esperan el tiempo T* antes de cambiar. Al quitar la corriente, vuelven *enseguida*.",
                eu: "Bobinari korrontea ematen diozu eta kontaktuek *T denbora itxaroten dute* aldatu aurretik. Korrontea kentzean, *berehala* itzultzen dira." },
      texto4: { es: "Ejemplo: arranque estrella-triángulo; alarma si una puerta sigue abierta 10 s.",
                eu: "Adibidea: izar-triangelu abiaraztea; alarma, ate bat 10 s-z irekita jarraitzen badu." },
      titulo2: { es: "A la desconexión",
                 eu: "Deskonexioan tenporizatua" },
      texto5: { es: "Das corriente y los contactos cambian *enseguida*. Al quitar la corriente, *esperan el tiempo T* antes de volver.",
                eu: "Korrontea ematen duzu eta kontaktuak *berehala* aldatzen dira. Korrontea kentzean, *T denbora itxaroten dute* itzuli aurretik." },
      texto6: { es: "Ejemplo: el extractor del baño, que sigue funcionando un rato después de apagar la luz.",
                eu: "Adibidea: komuneko erauzgailua, argia itzali ondoren denbora batez martxan jarraitzen duena." },
      titulo3: { es: "Electrónico",
                 eu: "Elektronikoa" },
      texto7: { es: "Un relé que va en el carril DIN. Bobina A1-A2 y un contacto conmutado *15-16-18* (15 común, 16 NC, 18 NA).",
                eu: "DIN errailean doan errele bat. A1-A2 bobina eta *15-16-18* kontaktu konmutatua (15 komuna, 16 NC, 18 NA)." },
      titulo4: { es: "Neumático",
                 eu: "Pneumatikoa" },
      texto8: { es: "Un bloque que se engancha delante del contactor (es un <a href=\"accesorios-contactor.html#tenporizatua\">accesorio</a>). Contactos *55-56* (NC) y *67-68* (NA).",
                eu: "Kontaktorearen aurrean lotzen den bloke bat (<a href=\"accesorios-contactor.html#tenporizatua\">osagarria</a> da). *55-56* (NC) eta *67-68* (NA) kontaktuak." }
    },
    /* ----- PESTAÑA 2 · Cronogramas ----- */
    "kronogramak": {
      pestana: { es: "Cronogramas",
                 eu: "Kronogramak" },
      texto1: { es: "Un *cronograma* dibuja cómo cambia cada cosa con el tiempo: arriba = con corriente / contacto cerrado; abajo = sin corriente / contacto abierto. Aquí se ve el contacto *NA* temporizado.",
                eu: "*Kronograma* batek gauza bakoitza denboran zehar nola aldatzen den marrazten du: goian = korrontearekin / kontaktua itxita; behean = korronterik gabe / kontaktua irekita. Hemen *NA* kontaktu tenporizatua ikusten da." },
      titulo1: { es: "A la conexión",
                 eu: "Konexioan" },
      dibujo1: { es: "Bobina",
                 eu: "Bobina" },
      dibujo2: { es: "Contacto NA",
                 eu: "NA kontaktua" },
      texto2: { es: "El contacto se cierra *T segundos después* de dar corriente y se abre a la vez que se quita.",
                eu: "Kontaktua korrontea eman eta *T segundo geroago* ixten da, eta kentzearekin batera irekitzen da." },
      titulo2: { es: "A la desconexión",
                 eu: "Deskonexioan" },
      dibujo3: { es: "Bobina",
                 eu: "Bobina" },
      dibujo4: { es: "Contacto NA",
                 eu: "NA kontaktua" },
      texto3: { es: "El contacto se cierra *enseguida* y se abre *T segundos después* de quitar la corriente.",
                eu: "Kontaktua *berehala* ixten da, eta korrontea kendu eta *T segundo geroago* irekitzen da." },
      titulo3: { es: "Recuerda",
                 eu: "Gogoratu" },
      texto4: { es: "*A la conexión*: el retraso está al *empezar*. *A la desconexión*: el retraso está al *terminar*. Los contactos NC hacen lo contrario que los NA, con el mismo retraso.",
                eu: "*Konexioan*: atzerapena *hastean* dago. *Deskonexioan*: atzerapena *bukatzean* dago. NC kontaktuek NA-en kontrakoa egiten dute, atzerapen berarekin." }
    },
    /* ----- PESTAÑA 3 · Pruébalo ----- */
    "proba": {
      pestana: { es: "Pruébalo",
                 eu: "Probatu" },
      texto1: { es: "Elige el tipo, ajusta el tiempo y enciende y apaga *S1*. Mira cuándo se enciende la lámpara H1 y cómo se dibuja el cronograma.",
                eu: "Aukeratu mota, doitu denbora eta piztu eta itzali *S1*. Begiratu noiz pizten den H1 lanpara eta nola marrazten den kronograma." },
      boton1: { es: "A la conexión",
                eu: "Konexioan" },
      boton2: { es: "A la desconexión",
                eu: "Deskonexioan" },
      etiqueta1: { es: "Tiempo T",
                   eu: "T denbora" },
      boton3: { es: "S1: encender",
                eu: "S1: piztu" }
    },
    /* ----- PESTAÑA 4 · Símbolos ----- */
    "sinboloak": {
      pestana: { es: "Símbolos",
                 eu: "Sinboloak" },
      etiqueta1: { es: "Bobina KT a la conexión",
                   eu: "KT bobina, konexioan" },
      etiqueta2: { es: "cuadro con aspa, a la izquierda",
                   eu: "aspa duen laukia, ezkerrean" },
      etiqueta3: { es: "Bobina KT a la desconexión",
                   eu: "KT bobina, deskonexioan" },
      etiqueta4: { es: "cuadro relleno, a la izquierda",
                   eu: "lauki betea, ezkerrean" },
      etiqueta5: { es: "NA a la conexión",
                   eu: "NA, konexioan" },
      etiqueta6: { es: "se cierra tarde",
                   eu: "berandu ixten da" },
      etiqueta7: { es: "NC a la conexión",
                   eu: "NC, konexioan" },
      etiqueta8: { es: "se abre tarde",
                   eu: "berandu irekitzen da" },
      etiqueta9: { es: "NA a la desconexión",
                   eu: "NA, deskonexioan" },
      etiqueta10: { es: "se abre tarde",
                    eu: "berandu irekitzen da" },
      etiqueta11: { es: "NC a la desconexión",
                    eu: "NC, deskonexioan" },
      etiqueta12: { es: "se cierra tarde",
                    eu: "berandu ixten da" },
      titulo1: { es: "El arco: un paracaídas",
                 eu: "Arkua: jausgailu bat" },
      texto1: { es: "El arco indica que el contacto va *con retraso*. Funciona como un *paracaídas*: frena el contacto cuando se mueve hacia el lado *abierto* del arco. Por eso el arco mira a un lado en los de la conexión y al otro en los de la desconexión.",
                eu: "Arkuak kontaktua *atzerapenez* doala adierazten du. *Jausgailu* baten antzera dabil: kontaktua balazten du arkuaren alde *irekirantz* mugitzen denean. Horregatik, arkuak alde batera begiratzen du konexiokoetan eta bestera deskonexiokoetan." },
      texto2: { es: "Numeración: en los bloques temporizados, *55-56* (NC) y *67-68* (NA); en los relés electrónicos, *15-16* (NC) y *15-18* (NA).",
                eu: "Zenbakiak: bloke tenporizatuetan, *55-56* (NC) eta *67-68* (NA); errele elektronikoetan, *15-16* (NC) eta *15-18* (NA)." }
    },
    /* ----- Textos del simulador y de los dibujos (sin marcas * ni [ ]) ----- */
    "simulador": {
      bobina_kt1: { es: "Bobina KT1",
                    eu: "KT1 bobina" },
      h1_67_68: { es: "H1 (67-68)",
                  eu: "H1 (67-68)" },
      ultimos_20_s: { es: "últimos 20 s →",
                      eu: "azken 20 s →" },
      bobina_con_corriente_el: { es: "Bobina con corriente: el temporizador cuenta… H1 se encenderá a los {t}.",
                                 eu: "Bobina korrontearekin: tenporizadorea zenbatzen ari da… H1 {t} barru piztuko da." },
      bobina_sin_corriente_el: { es: "Bobina sin corriente: el temporizador cuenta… H1 se apagará a los {t}.",
                                 eu: "Bobina korronterik gabe: tenporizadorea zenbatzen ari da… H1 {t} barru itzaliko da." },
      ha_pasado_el_tiempo: { es: "Ha pasado el tiempo: el 67-68 se ha cerrado y H1 está encendida. Apaga S1.",
                             eu: "Denbora igaro da: 67-68 itxi da eta H1 piztuta dago. Itzali S1." },
      al_dar_corriente_el: { es: "Al dar corriente, el 67-68 se cierra enseguida: H1 encendida. Ahora apaga S1.",
                             eu: "Korrontea ematean, 67-68 berehala ixten da: H1 piztuta. Orain itzali S1." },
      h1_apagada_enciende_s1: { es: "H1 apagada. Enciende S1 y espera el tiempo T.",
                                eu: "H1 itzalita. Piztu S1 eta itxaron T denbora." },
      h1_apagada_enciende_s1_2: { es: "H1 apagada. Enciende S1 y luego apágalo.",
                                  eu: "H1 itzalita. Piztu S1 eta gero itzali." },
      s1_apagar: { es: "S1: apagar",
                   eu: "S1: itzali" },
      s1_encender: { es: "S1: encender",
                     eu: "S1: piztu" }
    }
  }
});
