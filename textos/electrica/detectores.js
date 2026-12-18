/* DETECTORES  ·  simulaciones/electrica/detectores.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#detectores). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "detectores",
  tema: "Elementos de control",
  icono: "simulacion",
  es: { titulo: "Detectores",
        descripcion: "Inductivo, capacitivo, fotocélula y magnético: símbolos, hilos y PNP/NPN." },
  eu: { titulo: "Detektagailuak",
        descripcion: "Induktiboa, kapazitiboa, fotozelula eta magnetikoa: sinboloak, hariak eta PNP/NPN." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Cabecera (arriba de la ficha) ----- */
    "cabecera": {
      texto1: { es: "Elementos de control",
                eu: "Kontrol-elementuak" },
      titulo1: { es: "Detectores",
                 eu: "Detektagailuak" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      texto1: { es: "Un [detector] (o sensor de proximidad) avisa de que *hay una pieza delante*, *sin tocarla*. Cuando la detecta, su salida se activa y se enciende un *LED* en el detector.",
                eu: "[Detektagailuak] (edo hurbiltasun-sentsoreak) *aurrean pieza bat dagoela* adierazten du, *ukitu gabe*. Detektatzen duenean, bere irteera aktibatzen da eta detektagailuan *LED* bat pizten da." },
      texto2: { es: "Se usan en máquinas y cintas: contar piezas, saber si un cilindro ha llegado, si hay una caja…",
                eu: "Makinetan eta zintetan erabiltzen dira: piezak zenbatu, zilindro bat iritsi den jakin, kutxa bat dagoen…" },
      titulo1: { es: "Sin contacto",
                 eu: "Kontakturik gabe" },
      texto3: { es: "No se gastan como un final de carrera: no tienen piezas que se muevan.",
                eu: "Ez dira higatzen ibilbide-amaiera bat bezala: ez dute mugitzen den piezarik." },
      titulo2: { es: "Rápidos",
                 eu: "Azkarrak" },
      texto4: { es: "Pueden detectar cientos de piezas por segundo.",
                eu: "Ehunka pieza detekta ditzakete segundoko." }
    },
    /* ----- PESTAÑA 2 · Tipos ----- */
    "motak": {
      pestana: { es: "Tipos",
                 eu: "Motak" },
      titulo1: { es: "Inductivo",
                 eu: "Induktiboa" },
      texto1: { es: "Crea un campo magnético delante: detecta solo *metales*. Muy poca distancia (1–15 mm). El más usado en la industria.",
                eu: "Eremu magnetiko bat sortzen du aurrean: *metalak* bakarrik detektatzen ditu. Distantzia oso txikia (1–15 mm). Industrian erabiliena." },
      titulo2: { es: "Capacitivo",
                 eu: "Kapazitiboa" },
      texto2: { es: "Detecta *casi cualquier material*: metal, plástico, madera, agua, granos… Sirve para saber el nivel de un depósito *a través de la pared*. Se regula con un tornillo.",
                eu: "*Ia edozein material* detektatzen du: metala, plastikoa, egurra, ura, aleak… Depósito baten maila *hormaren bidez* jakiteko balio du. Torloju batekin erregulatzen da." },
      titulo3: { es: "Fotoeléctrico (fotocélula)",
                 eu: "Fotoelektrikoa (fotozelula)" },
      texto3: { es: "Usa un *haz de luz*: detecta cualquier objeto que corte o refleje la luz, *a mucha distancia* (hasta metros). Tres tipos:",
                eu: "*Argi-izpi* bat erabiltzen du: argia mozten edo islatzen duen edozein objektu detektatzen du, *distantzia handira* (metroetaraino). Hiru mota:" },
      etiqueta1: { es: "*Barrera*: emisor y receptor separados, uno enfrente del otro.",
                   eu: "*Hesia*: igorlea eta hartzailea bereizita, bata bestearen aurrean." },
      etiqueta2: { es: "*Réflex*: la luz va a un *espejo (reflector)* y vuelve.",
                   eu: "*Erreflexa*: argia *ispilu (islagailu)* batera doa eta itzultzen da." },
      etiqueta3: { es: "*Difuso*: la luz rebota en el propio objeto.",
                   eu: "*Barreiatua*: argia objektuan bertan errebotatzen da." },
      titulo4: { es: "Magnético",
                 eu: "Magnetikoa" },
      texto4: { es: "Detecta un *imán*. Dentro tiene un *contacto Reed* (dos láminas que se juntan con el imán) o un sensor Hall. Se pone en la camisa de los *cilindros neumáticos*: el émbolo lleva un imán.",
                eu: "*Iman* bat detektatzen du. Barruan *Reed kontaktua* du (imanarekin elkartzen diren bi xafla) edo Hall sentsore bat. *Zilindro pneumatikoen* kamisan jartzen da: enboloak imana darama." }
    },
    /* ----- PESTAÑA 3 · Pruébalo ----- */
    "proba": {
      pestana: { es: "Pruébalo",
                 eu: "Probatu" },
      etiqueta1: { es: "Distancia de la pieza",
                   eu: "Piezaren distantzia" }
    },
    /* ----- PESTAÑA 4 · Características ----- */
    "ezaugarriak": {
      pestana: { es: "Características",
                 eu: "Ezaugarriak" },
      etiqueta1: { es: "Dato",
                   eu: "Datua" },
      etiqueta2: { es: "Qué significa",
                   eu: "Zer esan nahi du" },
      etiqueta3: { es: "Distancia de detección nominal (con una pieza de acero). Ej.: Sn = 8 mm.",
                   eu: "Detekzio-distantzia nominala (altzairuzko pieza batekin). Adib.: Sn = 8 mm." },
      etiqueta4: { es: "Diámetro de la rosca del cuerpo. Más grande → más distancia.",
                   eu: "Gorputzaren hariaren diametroa. Handiagoa → distantzia handiagoa." },
      etiqueta5: { es: "Enrasable",
                   eu: "Enrasagarria" },
      etiqueta6: { es: "Se puede meter a ras en el metal. El no enrasable detecta más lejos, pero debe sobresalir.",
                   eu: "Metalean ertzean sar daiteke. Ez-enrasagarriak urrunago detektatzen du, baina irtenda egon behar du." },
      etiqueta7: { es: "Tensión de alimentación más habitual (24 V).",
                   eu: "Elikadura-tentsio ohikoena (24 V)." },
      etiqueta8: { es: "Tipo de salida (mira su pestaña).",
                   eu: "Irteera mota (begiratu bere atala)." },
      etiqueta9: { es: "Si la salida se activa al detectar (NA) o se desactiva (NC).",
                   eu: "Irteera detektatzean aktibatzen den (NA) edo desaktibatzen den (NC)." },
      etiqueta10: { es: "Protección contra polvo y agua.",
                    eu: "Hautsaren eta uraren aurkako babesa." },
      titulo1: { es: "Ojo",
                 eu: "Kontuz" },
      texto1: { es: "El inductivo detecta peor el aluminio o el cobre que el acero: la distancia baja casi a la mitad.",
                eu: "Induktiboak aluminioa edo kobrea altzairua baino okerrago detektatzen ditu: distantzia ia erdira jaisten da." }
    },
    /* ----- PESTAÑA 5 · Hilos ----- */
    "hariak": {
      pestana: { es: "Hilos",
                 eu: "Hariak" },
      titulo1: { es: "Colores de los hilos",
                 eu: "Harien koloreak" },
      etiqueta1: { es: "Color",
                   eu: "Kolorea" },
      etiqueta2: { es: "Función",
                   eu: "Funtzioa" },
      etiqueta3: { es: "marrón",
                   eu: "marroia" },
      etiqueta4: { es: "azul",
                   eu: "urdina" },
      etiqueta5: { es: "negro",
                   eu: "beltza" },
      etiqueta6: { es: "Salida (NA)",
                   eu: "Irteera (NA)" },
      etiqueta7: { es: "blanco",
                   eu: "zuria" },
      etiqueta8: { es: "Segunda salida (NC)",
                   eu: "Bigarren irteera (NC)" },
      titulo2: { es: "2 hilos",
                 eu: "2 hari" },
      texto1: { es: "Se conecta *en serie con la carga*, como un interruptor. Sencillo, pero deja pasar una pequeña corriente aunque no detecte.",
                eu: "*Kargarekin seriean* konektatzen da, etengailu bat bezala. Sinplea, baina korronte txiki bat uzten du pasatzen detektatu gabe ere." },
      titulo3: { es: "3 hilos",
                 eu: "3 hari" },
      texto2: { es: "El más usado: *BN (+)* y *BU (−)* para alimentarlo y *BK* de salida. Puede ser *PNP o NPN*.",
                eu: "Erabiliena: *BN (+)* eta *BU (−)* elikatzeko eta *BK* irteerarako. *PNP edo NPN* izan daiteke." },
      titulo4: { es: "4 hilos",
                 eu: "4 hari" },
      texto3: { es: "Como el de 3, pero con *dos salidas*: BK (NA) y WH (NC), una contraria a la otra.",
                eu: "3koa bezala, baina *bi irteerarekin*: BK (NA) eta WH (NC), bata bestearen kontrakoa." }
    },
    /* ----- PESTAÑA 6 · PNP o NPN ----- */
    "pnp-npn": {
      pestana: { es: "PNP o NPN",
                 eu: "PNP edo NPN" },
      texto1: { es: "Dentro del detector hay un *transistor* que hace de interruptor en la salida (BK):",
                eu: "Detektagailuaren barruan *transistore* bat dago irteeran (BK) etengailu lana egiten duena:" },
      etiqueta1: { es: "*PNP*: al detectar, la salida da *+24 V*. La carga va entre BK y *0 V*. (El más usado en Europa.)",
                   eu: "*PNP*: detektatzean, irteerak *+24 V* ematen ditu. Karga BK eta *0 V* artean doa. (Europan erabiliena.)" },
      etiqueta2: { es: "*NPN*: al detectar, la salida se une a *0 V*. La carga va entre *+24 V* y BK.",
                   eu: "*NPN*: detektatzean, irteera *0 V*-ra lotzen da. Karga *+24 V* eta BK artean doa." },
      texto2: { es: "Truco: *P*NP → da *P*ositivo. *N*PN → da *N*egativo.",
                eu: "Trikimailua: *P*NP → *P*ositiboa ematen du. *N*PN → *N*egatiboa ematen du." }
    },
    /* ----- PESTAÑA 7 · Símbolos ----- */
    "sinboloak": {
      pestana: { es: "Símbolos",
                 eu: "Sinboloak" },
      texto1: { es: "Contacto NA con un rombo (detección sin contacto) y, dentro, el dibujo de cómo detecta:",
                eu: "NA kontaktua erronbo batekin (kontakturik gabeko detekzioa) eta, barruan, nola detektatzen duen:" },
      titulo1: { es: "Detector de 3 hilos PNP",
                 eu: "3 hariko PNP detektagailua" }
    },
    /* ----- Textos del simulador y de los dibujos (sin marcas * ni [ ]) ----- */
    "simulador": {
      detectado_se_enciende_el: { es: "¡Detectado! Se enciende el LED y se activa la salida.",
                                  eu: "Detektatuta! LEDa pizten da eta irteera aktibatzen da." },
      este_detector_no_ve: { es: "Este detector no ve ese material, esté a la distancia que esté.",
                             eu: "Detektagailu honek ez du material hori ikusten, edozein distantziatara dagoela ere." },
      demasiado_lejos_con_este: { es: "Demasiado lejos. Con este material detecta hasta unos {n1} mm.",
                                  eu: "Urrunegi. Material honekin {n1} mm ingururaino detektatzen du." },
      cerrado: { es: "cerrado",
                 eu: "itxita" },
      abierto: { es: "abierto",
                 eu: "irekita" },
      carga: { es: "carga",
               eu: "karga" },
      quitar_la_pieza: { es: "Quitar la pieza",
                         eu: "Pieza kendu" },
      poner_una_pieza_delante: { es: "Poner una pieza delante",
                                 eu: "Pieza bat aurrean jarri" },
      sin_pieza_el_transistor: { es: "Sin pieza: el transistor está abierto y la carga apagada.",
                                 eu: "Piezarik gabe: transistorea irekita dago eta karga itzalita." },
      pnp_detecta_bk_da: { es: "PNP detecta: BK da +24 V y la corriente baja por la carga hasta 0 V.",
                           eu: "PNPk detektatzen du: BKk +24 V ematen ditu eta korrontea kargatik 0 V-ra jaisten da." },
      npn_detecta_bk_se: { es: "NPN detecta: BK se une a 0 V y la corriente baja desde +24 V por la carga.",
                           eu: "NPNk detektatzen du: BK 0 V-ra lotzen da eta korrontea +24 V-tik kargatik jaisten da." },
      contacto_na: { es: "contacto NA",
                     eu: "NA kontaktua" }
    },
    /* ----- Textos de las listas que usa el simulador (sin marcas * ni [ ]) ----- */
    "datos": {
      inductivo: { es: "Inductivo",
                   eu: "Induktiboa" },
      capacitivo: { es: "Capacitivo",
                    eu: "Kapazitiboa" },
      fotocelula: { es: "Fotocélula",
                    eu: "Fotozelula" },
      magnetico: { es: "Magnético",
                   eu: "Magnetikoa" },
      acero: { es: "Acero",
               eu: "Altzairua" },
      aluminio: { es: "Aluminio",
                  eu: "Aluminioa" },
      plastico: { es: "Plástico",
                  eu: "Plastikoa" },
      madera: { es: "Madera",
                eu: "Egurra" },
      botella_de_agua: { es: "Botella de agua",
                         eu: "Ur-botila" },
      iman: { es: "Imán",
              eu: "Imana" },
      fotoelectrico: { es: "Fotoeléctrico",
                       eu: "Fotoelektrikoa" }
    }
  }
});
