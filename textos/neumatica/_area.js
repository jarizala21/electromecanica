/* ÁREA: NEUMÁTICA  ·  simulaciones/neumatica/
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   Cada ficha de esta área tiene su propio archivo de textos en esta carpeta. */
area({
  imagen: "imagenes/area-neumatica.webp",   // foto del botón del área (con fondo transparente)
  icono: "manometro",   // se usa si no hay foto
  es: { nombre: "Neumática",
        descripcion: "Magnitudes, producción, regulación, distribución, válvulas y vacío." },
  eu: { nombre: "Pneumatika",
        descripcion: "Aire konprimituaren erregulazio- eta agintze-elementuak." },

  /* Nombre de cada tema en euskera */
  temas_eu: {
    "Magnitudes": "Magnitudeak",
    "Producción y tratamiento": "Ekoizpena eta tratamendua",
    "Regulación": "Erregulazioa",
    "Distribución": "Banaketa",
    "Válvulas": "Balbulak",
    "Vacío": "Hutsa",
    "Mando por presión": "Presio bidezko agintea",
    "Actuadores": "Eragingailuak",
    "Circuitos": "Zirkuituak"
  },

  /* Submenú: apartados que salen al entrar en el área.
     tema: nombre del apartado en castellano. Reúne las fichas que tienen ese mismo «tema».
     id: enlace directo del apartado (…/#neumatica/id). No lo cambies. */
  submenu: [
    { id: "magnitudes", tema: "Magnitudes", imagen: "imagenes/sub-neumatica-magnitudes.webp", icono: "manometro",
      es: { descripcion: "Presión, caudal, fuerza, temperatura y humedad." },
      eu: { nombre: "Magnitudeak",
            descripcion: "Presioa, emaria, indarra, tenperatura eta hezetasuna." } },
    { id: "produccion", tema: "Producción y tratamiento", imagen: "imagenes/sub-neumatica-produccion.webp", icono: "simulacion",
      es: { descripcion: "Compresor, secadores, lubricador y unidad de mantenimiento." },
      eu: { nombre: "Ekoizpena eta tratamendua",
            descripcion: "Konpresorea, lehorgailuak, lubrikadorea eta mantentze-unitatea." } },
    { id: "regulacion", tema: "Regulación", imagen: "imagenes/sub-neumatica-regulacion.webp", icono: "regulador",
      es: { descripcion: "Regulador y limitador de presión, regulador de caudal." },
      eu: { nombre: "Erregulazioa",
            descripcion: "Presio-erregulagailua eta -mugatzailea, emari-erregulagailua." } },
    { id: "distribucion", tema: "Distribución", imagen: "imagenes/sub-neumatica-distribucion.webp", icono: "simulacion",
      es: { descripcion: "Tubos y racores." },
      eu: { nombre: "Banaketa",
            descripcion: "Tutuak eta rakorrak." } },
    { id: "valvulas", tema: "Válvulas", imagen: "imagenes/sub-neumatica-valvulas.webp", icono: "regulador",
      es: { descripcion: "Bloqueo, distribuidoras (2/2 a 5/3), construye la tuya y válvulas Y – O." },
      eu: { nombre: "Balbulak",
            descripcion: "Blokeokoak, banaketakoak (2/2tik 5/3ra), eraiki zurea eta ETA – EDO balbulak." } },
    { id: "vacio", tema: "Vacío", imagen: "imagenes/sub-neumatica-vacio.webp", icono: "manometro",
      es: { descripcion: "Eyector y vacuostato." },
      eu: { nombre: "Hutsa",
            descripcion: "Eiektorea eta hutsostatoa." } },
    { id: "mando", tema: "Mando por presión", imagen: "imagenes/sub-neumatica-mando.webp", icono: "presostato",
      es: { descripcion: "Presostato." },
      eu: { nombre: "Presio bidezko agintea",
            descripcion: "Presostatoa." } },
    { id: "actuadores", tema: "Actuadores", imagen: "imagenes/sub-neumatica-actuadores.webp", icono: "simulacion",
      es: { descripcion: "Cilindros, actuadores de giro, pinzas, ventosas y motores." },
      eu: { nombre: "Eragingailuak",
            descripcion: "Zilindroak, biraketa-eragingailuak, pintzak, bentosak eta motorrak." } },
    { id: "circuitos", tema: "Circuitos", imagen: "aleatoria", icono: "simulacion",
      es: { descripcion: "Finales de carrera y circuitos básicos: mando directo, indirecto y automático." },
      eu: { nombre: "Zirkuituak",
            descripcion: "Ibilbide-amaierak eta oinarrizko zirkuituak: agintze zuzena, zeharkakoa eta automatikoa." } }
  ],

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    "presion", "caudal", "fuerza", "temperatura-humedad",   // Magnitudes
    "compresor", "secadores", "lubricador", "unidad-mantenimiento",   // Producción y tratamiento
    "regulador", "limitador-presion", "regulador-caudal",   // Regulación
    "tubos", "racores",   // Distribución
    "valvulas-bloqueo", "valvulas-distribuidoras", "construye-valvula", "procesadores-senal",   // Válvulas
    "eyector", "vacuostato",   // Vacío
    "presostato_interactivo",   // Mando por presión
    "cilindro-simple-efecto", "cilindro-doble-efecto", "tipos-cilindros",
    "actuadores-giro", "pinzas-neumaticas", "ventosas", "motores-neumaticos",   // Actuadores
    "finales-carrera", "circuitos-basicos",   // Circuitos
    "magnitudes-neumaticas",   // Magnitudes
    "regulador_presion"   // Regulación
  ]
});
