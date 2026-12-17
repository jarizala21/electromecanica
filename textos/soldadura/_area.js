/* ÁREA: SOLDADURA  ·  simulaciones/soldadura/
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   Cada ficha de esta área tiene su propio archivo de textos en esta carpeta. */
area({
  imagen: "imagenes/area-soldadura.webp",   // foto del botón del área (con fondo transparente)
  icono: "simulacion",   // se usa si no hay foto
  es: { nombre: "Soldadura",
        descripcion: "Seguridad, preparación, procesos, parámetros y defectos." },
  eu: { nombre: "Soldadura",
        descripcion: "Segurtasuna, prestaketa, prozesuak, parametroak eta akatsak." },

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    "epis-soldadura", "preparacion", "procesos", "parametros", "defectos"
  ]
});
