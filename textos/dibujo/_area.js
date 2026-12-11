/* ÁREA: DIBUJO TÉCNICO  ·  simulaciones/dibujo/
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   Cada ficha de esta área tiene su propio archivo de textos en esta carpeta. */
area({
  imagen: "imagenes/area-dibujo.webp",   // foto del botón del área (con fondo transparente)
  icono: "simulacion",   // se usa si no hay foto
  es: { nombre: "Dibujo técnico",
        descripcion: "Planos, croquis, acotación, hojas de proceso, plegado y perfiles." },
  eu: { nombre: "Marrazketa teknikoa",
        descripcion: "Planoak, krokisak, akotazioa, prozesu-orriak, tolestura eta profilak." },

  /* Nombre de cada tema en euskera */
  temas_eu: {
    "Fabricación": "Fabrikazioa",
    "Dibujo técnico": "Marrazketa teknikoa"
  },

  /* Submenú: apartados que salen al entrar en el área.
     tema: nombre del apartado en castellano. Reúne las fichas que tienen ese mismo «tema».
     id: enlace directo del apartado (…/#dibujo/id). No lo cambies. */
  submenu: [
    { id: "dibujo", tema: "Dibujo técnico", imagen: "imagenes/sub-dibujo-dibujo.webp", icono: "simulacion",
      es: { descripcion: "Planos y croquis, acotación y perfiles normalizados." },
      eu: { nombre: "Marrazketa teknikoa",
            descripcion: "Planoak eta krokisak, akotazioa eta profil normalizatuak." } },
    { id: "fabricacion", tema: "Fabricación", icono: "simulacion",
      es: { descripcion: "Hojas de proceso y plegado de chapa." },
      eu: { nombre: "Fabrikazioa",
            descripcion: "Prozesu-orriak eta txaparen tolestura." } }
  ],

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    "planos",   // Dibujo técnico
    "hojas-proceso", "plegado",   // Fabricación
    "acotacion", "perfiles"   // Dibujo técnico
  ]
});
