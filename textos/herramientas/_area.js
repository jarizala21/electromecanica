/* ÁREA: HERRAMIENTAS  ·  simulaciones/herramientas/
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   Cada ficha de esta área tiene su propio archivo de textos en esta carpeta. */
area({
  imagen: "imagenes/area-herramientas.webp",   // foto del botón del área (con fondo transparente)
  icono: "simulacion",   // se usa si no hay foto
  es: { nombre: "Herramientas",
        descripcion: "Herramientas manuales, neumáticas y eléctricas." },
  eu: { nombre: "Erremintak",
        descripcion: "Eskuzko erreminta, neumatiko eta elektrikoak." },

  /* Nombre de cada tema en euskera */
  temas_eu: {
    "Manuales": "Eskuzkoak",
    "Neumáticas": "Neumatikoak",
    "Eléctricas": "Elektrikoak"
  },

  /* Submenú: apartados que salen al entrar en el área.
     tema: nombre del apartado en castellano. Reúne las fichas que tienen ese mismo «tema».
     id: enlace directo del apartado (…/#herramientas/id). No lo cambies. */
  submenu: [
    { id: "manuales", tema: "Manuales", imagen: "aleatoria", icono: "simulacion",
      es: { descripcion: "Martillos, llaves, alicates, medir, marcar, cortar, limar, roscar y remachar." },
      eu: { nombre: "Eskuzkoak",
            descripcion: "Mailuak, giltzak, alikateak, neurtu, markatu, moztu, limatu, harizkatu eta errematxatu." } },
    { id: "neumaticas", tema: "Neumáticas", imagen: "aleatoria", icono: "simulacion",
      es: { descripcion: "Funcionan con aire comprimido: taladro, amoladora, llave de impacto, remachadora…" },
      eu: { nombre: "Neumatikoak",
            descripcion: "Aire konprimituarekin dabiltza: zulagailua, arteska, inpaktu-giltza, errematxagailua…" } },
    { id: "electricas", tema: "Eléctricas", imagen: "aleatoria", icono: "simulacion",
      es: { descripcion: "Con cable o con batería: taladro, amoladora, atornillador, sierras, pistola de calor…" },
      eu: { nombre: "Elektrikoak",
            descripcion: "Kablearekin edo bateriarekin: zulagailua, arteska, torlojugailua, zerrak, bero-pistola…" } }
  ],

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    // Manuales
    "manuales", "martillos", "sujecion", "destornilladores", "alicates", "llaves-fijas", "llaves-allen",
    "carraca", "llaves-ajustables", "marcar", "medir", "extractores", "tijeras-chapa", "sierra-arco",
    "limas", "cinceles", "roscar", "remachadora-manual",
    // Neumáticas
    "neumaticas", "taladro-neumatico", "roscadora-neumatica", "amoladora-neumatica", "remachadora-neumatica",
    "llave-impacto", "martillo-neumatico", "pistola-soplado", "lijadora-neumatica",
    // Eléctricas
    "electricas", "taladro-electrico", "amoladora-electrica", "atornillador-electrico", "remachadora-bateria",
    "cizalla-electrica", "sierra-calar", "tronzadora", "pistola-calor"
  ]
});
