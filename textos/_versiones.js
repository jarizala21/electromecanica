/* HISTORIAL DE VERSIONES (en la app: portada → «Novedades»)
   La PRIMERA versión de la lista es la actual: su número es el que sale en la portada.
   Para publicar una versión nueva: copia un bloque { … }, ponlo el primero de la lista
   y cambia el número, la fecha y las novedades, en castellano (es) y en euskera (eu).
   Números: 0.4, 0.5… para cada publicación con novedades; 1.0 cuando la app esté completa.
   Cada novedad, breve y concreta: qué se ha arreglado o añadido y dónde
   (por ejemplo «Temporizador: arreglado el símbolo de la bobina»), no «corrección de fallos».
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «». */
versiones([
  { version: "0.9",
    fecha: "18/12/2026",
    es: [
      "Neumática › Actuadores: el botón del menú tiene la foto de un cilindro.",
      "Cilindros de simple y doble efecto: la fuente de presión se dibuja con su símbolo (triángulo blanco), no con un círculo.",
      "Cilindro de doble efecto › Amortiguación: los 4 pasos salen a la derecha del dibujo.",
      "Pinzas neumáticas › Simulador: unos puntitos enseñan por dónde entra el aire (naranja) y por dónde sale al escape (azul)."
    ],
    eu: [
      "Pneumatika › Eragingailuak: menuko botoiak zilindro baten argazkia du.",
      "Efektu bakuneko eta bikoitzeko zilindroak: presio-iturria bere ikurrarekin marrazten da (triangelu zuria), ez zirkulu batekin.",
      "Efektu bikoitzeko zilindroa › Amortiguazioa: 4 urratsak marrazkiaren eskuinean ateratzen dira.",
      "Pintza neumatikoak › Simulagailua: puntu batzuek erakusten dute airea nondik sartzen den (laranja) eta nondik ateratzen den ihesera (urdina)."
    ] },

  { version: "0.8",
    fecha: "17/12/2026",
    es: [
      "Neumática › Actuadores: nuevas fichas de cilindro de simple efecto, cilindro de doble efecto, tipos de cilindros, actuadores de giro, pinzas neumáticas y ventosas.",
      "Neumática: nuevo apartado «Circuitos» con finales de carrera y circuitos básicos (mando directo, indirecto y automático).",
      "Neumática: nueva ficha «Unidad de mantenimiento (FRL)».",
      "Motores neumáticos: las paletas se ven mejor y hay un simulador nuevo de pistones axiales (paralelos al eje, con plato inclinado), como el motor de la foto.",
      "Mecánica: nuevo apartado «Rodamientos».",
      "Soldadura: nuevas fichas «Procesos de soldadura» (electrodo, MIG/MAG y TIG) y «EPIs y seguridad en soldadura».",
      "Herramientas: la imagen de Manuales, Neumáticas y Eléctricas es una herramienta al azar cada vez que entras."
    ],
    eu: [
      "Pneumatika › Eragingailuak: fitxa berriak: efektu bakuneko zilindroa, efektu bikoitzeko zilindroa, zilindro motak, biraketa-eragingailuak, pintza neumatikoak eta bentosak.",
      "Pneumatika: «Zirkuituak» atal berria, ibilbide-amaierekin eta oinarrizko zirkuituekin (agintze zuzena, zeharkakoa eta automatikoa).",
      "Pneumatika: «Mantentze-unitatea (FRL)» fitxa berria.",
      "Motor neumatikoak: paletak hobeto ikusten dira eta pistoi axialeko simulagailu berria dago (ardatzarekiko paraleloak, plater inklinatuarekin), argazkiko motorra bezala.",
      "Mekanika: «Errodamenduak» atal berria.",
      "Soldadura: «Soldadura-prozesuak» (elektrodoa, MIG/MAG eta TIG) eta «Soldadurako NBEak eta segurtasuna» fitxa berriak.",
      "Erremintak: Eskuzkoak, Neumatikoak eta Elektrikoak ataletako irudia erreminta bat da, sartzen zaren bakoitzean ausaz aukeratua."
    ] },

  { version: "0.7",
    fecha: "17/12/2026",
    es: [
      "Se ha rehecho todo el apartado de herramientas.",
      "Neumática: nuevo apartado «Actuadores» con la ficha «Motores neumáticos» (de paletas y de pistones, con simulador)."
    ],
    eu: [
      "Erreminten atal osoa berregin da.",
      "Neumatika: «Eragingailuak» atal berria, «Motor neumatikoak» fitxarekin (paletadunak eta pistoidunak, simulagailuarekin)."
    ] },

  { version: "0.6",
    fecha: "15/12/2026",
    es: [
      "Dibujo técnico: nuevo apartado «Vistas» con 4 fichas: qué son las vistas (caja de cristal), de la pieza a las vistas, de las vistas a la pieza y ejercicios con puntuación.",
      "Motor de imanes permanentes: ahora es el motor de CC (imanes en el estátor y rotor bobinado con escobillas y colector).",
      "Remaches: animaciones de la remachadora pop y del remache macizo, y nueva pestaña «Medidas» con diámetros y longitudes.",
      "Remaches: la calculadora elige el remache pop con la tabla de medidas.",
      "Perfiles y chapas: solo quedan la chapa negra, blanca, inoxidable y de aluminio."
    ],
    eu: [
      "Marrazketa teknikoa: «Bistak» atal berria, 4 fitxarekin: zer dira bistak (beirazko kutxa), piezatik bistetara, bistetatik piezara eta puntuazioa duten ariketak.",
      "Iman iraunkorreko motorra: orain KZ motorra da (imanak estatorean eta errotore harilkatua eskobilla eta kolektorearekin).",
      "Errematxeak: pop errematxagailuaren eta errematxe trinkoaren animazioak, eta «Neurriak» fitxa berria diametro eta luzerekin.",
      "Errematxeak: kalkulagailuak neurrien taularekin aukeratzen du pop errematxea.",
      "Profilak eta txapak: txapa beltza, zuria, herdoilgaitza eta aluminiozkoa bakarrik geratzen dira."
    ] },

  { version: "0.5",
    fecha: "14/12/2026",
    es: [
      "Inversor, accesorios del contactor y pulsador: arreglado el símbolo de los contactos NC.",
      "Fichas en el ordenador: con pantalla ancha se ven más cosas a la vez (dibujo al lado del texto).",
      "Motor de rotor bobinado: nuevo dibujo de las partes, más parecido al real. Quitadas las pestañas «Reóstato de arranque» y «Pruébalo».",
      "Motor de imanes permanentes: nuevo dibujo de las partes y nueva pestaña «¿Cómo gira?», paso a paso. Quitadas las fórmulas.",
      "Motor de imanes permanentes: simulador mejorado (bobinas por fases, retraso de los imanes y encoder que gira).",
      "Placa de características: datos a 50 Hz y a 60 Hz. En España usamos 50 Hz."
    ],
    eu: [
      "Inbertsorea, kontaktorearen osagarriak eta sakagailua: konpondu da NC kontaktuen ikurra.",
      "Fitxak ordenagailuan: pantaila zabalarekin gauza gehiago ikusten dira batera (marrazkia testuaren ondoan).",
      "Errotore harilkatuko motorra: atalen marrazki berria, errealitatekoaren antzekoagoa. Kendu dira «Abiarazte-erreostatoa» eta «Probatu» fitxak.",
      "Iman iraunkorreko motorra: atalen marrazki berria eta «Nola biratzen du?» fitxa berria, urratsez urrats. Kendu dira formulak.",
      "Iman iraunkorreko motorra: simulagailu hobetua (harilak faseka, imanen atzerapena eta biratzen duen enkoderra).",
      "Ezaugarri-plaka: datuak 50 Hz-tan eta 60 Hz-tan. Espainian 50 Hz erabiltzen dugu."
    ] },

  { version: "0.4",
    fecha: "14/12/2026",
    es: [
      "Pulsador: quitado el pulsador con enclavamiento.",
      "Contactor: arreglados los símbolos de la simulación y de la pestaña «Símbolo».",
      "Temporizador: arreglado el símbolo de la bobina temporizada y de los contactos NC.",
      "Detectores: arreglada la animación del contacto en PNP y NPN.",
      "Motor de jaula de ardilla: nuevo dibujo de las partes, más parecido al real.",
      "Motor de jaula de ardilla: nueva pestaña «¿Cómo gira?», paso a paso. Quitadas las fórmulas y el simulador."
    ],
    eu: [
      "Sakagailua: kendu da blokeodun sakagailua.",
      "Kontaktorea: konpondu dira simulazioko eta «Sinboloa» fitxako ikurrak.",
      "Tenporizadorea: konpondu da bobina tenporizatuaren eta NC kontaktuen ikurra.",
      "Detektagailuak: konpondu da kontaktuaren animazioa PNP eta NPN-n.",
      "Katagorri-kaiolako motorra: atalen marrazki berria, errealitatekoaren antzekoagoa.",
      "Katagorri-kaiolako motorra: «Nola biratzen du?» fitxa berria, urratsez urrats. Kendu dira formulak eta simulagailua."
    ] },

  { version: "0.3",
    fecha: "11/12/2026",
    es: [
      "Número de versión en la portada y esta pantalla de novedades.",
      "Mejoras internas para mantener los textos de la app más fácilmente."
    ],
    eu: [
      "Bertsio-zenbakia azalean eta berrikuntzen pantaila hau.",
      "Barne-hobekuntzak, aplikazioaren testuak errazago mantentzeko."
    ] },

  { version: "0.2",
    fecha: "10/12/2026",
    es: [
      "Submenús con apartados en todas las áreas.",
      "Electricidad: 16 fichas nuevas, símbolos nuevos y el apartado Inversor y accesorios.",
      "Neumática: 8 fichas nuevas y el apartado Válvulas.",
      "Mecánica: los textos de las fichas, también en euskera.",
      "Fotos reales de los elementos en las fichas y en las listas."
    ],
    eu: [
      "Atalak dituzten azpimenuak arlo guztietan.",
      "Elektrizitatea: 16 fitxa berri, sinbolo berriak eta Inbertsorea eta osagarriak atala.",
      "Pneumatika: 8 fitxa berri eta Balbulak atala.",
      "Mekanika: fitxetako testuak euskaraz ere bai.",
      "Elementuen benetako argazkiak fitxetan eta zerrendetan."
    ] },

  { version: "0.1",
    fecha: "12/11/2026",
    es: [
      "Primera versión: la app se instala en el móvil y funciona sin internet.",
      "Portada y menús en euskera y castellano.",
      "Áreas de Electricidad, Neumática, Mecánica, Dibujo técnico, Soldadura y Herramientas.",
      "Mecánica: 20 animaciones.",
      "Formulario para avisar de errores y pedir temas nuevos."
    ],
    eu: [
      "Lehen bertsioa: aplikazioa mugikorrean instalatzen da eta internetik gabe dabil.",
      "Azala eta menuak euskaraz eta gaztelaniaz.",
      "Elektrizitatea, Pneumatika, Mekanika, Marrazketa teknikoa, Soldadura eta Erremintak arloak.",
      "Mekanika: 20 animazio.",
      "Akatsen berri emateko eta gai berriak eskatzeko formularioa."
    ] }
]);
