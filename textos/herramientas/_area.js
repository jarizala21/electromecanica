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

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    "manuales", "neumaticas", "electricas"
  ]
});
