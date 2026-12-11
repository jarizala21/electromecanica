/* ÁREA: ELECTRICIDAD  ·  simulaciones/electrica/
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   Cada ficha de esta área tiene su propio archivo de textos en esta carpeta. */
area({
  imagen: "imagenes/area-electrica.webp",   // foto del botón del área (con fondo transparente)
  icono: "lampara",   // se usa si no hay foto
  es: { nombre: "Electricidad",
        descripcion: "Magnitudes, protección, instalaciones, control y potencia." },
  eu: { nombre: "Elektrizitatea",
        descripcion: "Magnitudeak, babesa, instalazioak, kontrola eta potentzia." },

  /* Submenú: apartados que salen al entrar en el área.
     tema: nombre del apartado en castellano. Reúne las fichas que tienen ese mismo «tema».
     id: enlace directo del apartado (…/#electrica/id). No lo cambies. */
  submenu: [
    { id: "magnitudes", tema: "Magnitudes", imagen: "imagenes/sub-electrica-magnitudes.webp", icono: "rayo",
      es: { descripcion: "Tensión, intensidad, potencia, consumo, energía y trifásica." },
      eu: { nombre: "Magnitudeak",
            descripcion: "Tentsioa, intentsitatea, potentzia, kontsumoa, energia eta trifasikoa." } },
    { id: "proteccion", tema: "Elementos de protección", imagen: "imagenes/sub-electrica-proteccion.webp", icono: "diferencial",
      es: { descripcion: "Diferencial, magnetotérmico, ICP y guardamotor." },
      eu: { nombre: "Babes-elementuak",
            descripcion: "Diferentziala, magnetotermikoa, PKE eta disyuntorea." } },
    { id: "instalaciones", tema: "Instalaciones eléctricas", imagen: "imagenes/sub-electrica-instalaciones.webp", icono: "conmutada",
      es: { descripcion: "Interruptor, conmutada, cruzamiento y enchufe." },
      eu: { nombre: "Instalazio elektrikoak",
            descripcion: "Etengailua, konmutatua, gurutzagailua eta entxufea." } },
    { id: "control", tema: "Elementos de control", imagen: "imagenes/sub-electrica-control.webp", icono: "pulsador",
      es: { descripcion: "Pulsador, contactor, piloto luminoso, bornero y detectores." },
      eu: { nombre: "Kontrol-elementuak",
            descripcion: "Sakagailua, kontaktorea, seinale-argia, borne-regleta eta detektagailuak." } },
    { id: "inversor", tema: "Inversor y accesorios", imagen: "imagenes/sub-electrica-inversor.webp", icono: "motor",
      es: { descripcion: "Inversor de giro, accesorios del contactor y temporizador." },
      eu: { nombre: "Inbertsorea eta osagarriak",
            descripcion: "Biraketa-inbertsorea, kontaktorearen osagarriak eta tenporizadorea." } },
    { id: "potencia", tema: "Elementos de potencia", imagen: "imagenes/sub-electrica-potencia.webp", icono: "motor",
      es: { descripcion: "Motores trifásicos y su placa de características." },
      eu: { nombre: "Potentzia-elementuak",
            descripcion: "Motor trifasikoak eta haien ezaugarri-plaka." } }
  ],

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    "tension", "intensidad", "potencia", "consumo", "energia", "monofasica-trifasica",   // Magnitudes
    "ficha-diferencial", "ficha-magnetotermico", "icp", "guardamotor",   // Elementos de protección
    "interruptor", "conmutada-2-bombillas", "cruzamiento-2-bombillas", "enchufe",   // Instalaciones eléctricas
    "pulsador", "contactor", "piloto-luminoso", "bornero", "detectores",   // Elementos de control
    "inversor", "accesorios-contactor", "temporizador",   // Inversor y accesorios
    "motor-jaula-ardilla", "motor-rotor-bobinado", "motor-imanes-permanentes", "placa-motor",   // Elementos de potencia
    "magnitudes-electricas", "cc-ca",   // Magnitudes
    "magnetotermico", "diferencial"   // Elementos de protección
  ]
});
