/* ÁREA: MECÁNICA  ·  simulaciones/mecanica/
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   Cada ficha de esta área tiene su propio archivo de textos en esta carpeta. */
area({
  imagen: "imagenes/area-mecanica.webp",   // foto del botón del área (con fondo transparente)
  icono: "engranaje",   // se usa si no hay foto
  es: { nombre: "Mecánica",
        descripcion: "Elementos de guiado, unión y transmisión del movimiento." },
  eu: { nombre: "Mekanika",
        descripcion: "Gidatze-, lotura- eta transmisio-elementuak." },

  /* Nombre de cada tema en euskera */
  temas_eu: {
    "Elementos de unión": "Lotura-elementuak",
    "Guías de deslizamiento": "Irristatze-gidak",
    "Rodamientos": "Errodamenduak",
    "Acoplamientos flexibles": "Akoplamendu malguak",
    "Embragues": "Enbrageak",
    "Transformadores de movimiento": "Mugimendu-eraldatzaileak",
    "Engranajes": "Engranajeak",
    "Poleas, correas y cadenas": "Poleak, uhalak eta kateak"
  },

  /* Submenú: apartados que salen al entrar en el área.
     tema: nombre del apartado en castellano. Reúne las fichas que tienen ese mismo «tema».
     id: enlace directo del apartado (…/#mecanica/id). No lo cambies. */
  submenu: [
    { id: "union", tema: "Elementos de unión", imagen: "imagenes/sub-mecanica-union.webp", icono: "simulacion",
      es: { descripcion: "Tornillos, tuercas, roscachapas y remaches." },
      eu: { nombre: "Lotura-elementuak",
            descripcion: "Torlojuak, azkoinak, roskatxapak eta errematxeak." } },
    { id: "guias", tema: "Guías de deslizamiento", imagen: "imagenes/sub-mecanica-guias.webp", icono: "guia",
      es: { descripcion: "Redonda, plana, prismática y cola de milano." },
      eu: { nombre: "Irristatze-gidak",
            descripcion: "Biribila, laua, prismatikoa eta enara-buztana." } },
    { id: "rodamientos", tema: "Rodamientos", imagen: "aleatoria", icono: "engranaje",
      es: { descripcion: "Partes, tipos, designación, montaje y fallos." },
      eu: { nombre: "Errodamenduak",
            descripcion: "Zatiak, motak, izendapena, muntaketa eta matxurak." } },
    { id: "acoplamientos", tema: "Acoplamientos flexibles", imagen: "imagenes/sub-mecanica-acoplamientos.webp", icono: "acoplamiento",
      es: { descripcion: "Oldham, garras, fuelle y cardán." },
      eu: { nombre: "Akoplamendu malguak",
            descripcion: "Oldham, atzaparrak, hauspoa eta kardana." } },
    { id: "embragues", tema: "Embragues", imagen: "imagenes/sub-mecanica-embragues.webp", icono: "embrague",
      es: { descripcion: "De dientes y de disco." },
      eu: { nombre: "Enbrageak",
            descripcion: "Hortzduna eta diskoduna." } },
    { id: "transformadores", tema: "Transformadores de movimiento", imagen: "imagenes/sub-mecanica-transformadores.webp", icono: "biela",
      es: { descripcion: "Biela-manivela, piñón-cremallera y levas." },
      eu: { nombre: "Mugimendu-eraldatzaileak",
            descripcion: "Biela-birabarkia, pinoi-kremailera eta espekak." } },
    { id: "engranajes", tema: "Engranajes", imagen: "imagenes/sub-mecanica-engranajes.webp", icono: "engranaje",
      es: { descripcion: "Rectos, helicoidales, cónicos, sin fin y dentado interior." },
      eu: { nombre: "Engranajeak",
            descripcion: "Zuzenak, helikoidalak, konikoak, amaigabea eta barne-hortzeria." } },
    { id: "poleas", tema: "Poleas, correas y cadenas", imagen: "imagenes/sub-mecanica-poleas.webp", icono: "polea",
      es: { descripcion: "Formas de poleas, tipos de correas y de cadenas." },
      eu: { nombre: "Poleak, uhalak eta kateak",
            descripcion: "Polea-formak, uhal motak eta kate motak." } }
  ],

  /* Orden de las fichas en la lista y en Anterior / Siguiente (nombre de su archivo de textos).
     Una ficha que no esté aquí sale al final. */
  orden: [
    "tornillos", "tuercas", "roscachapas", "remaches",   // Elementos de unión
    "guia-redonda", "guia-plana", "guia-prismatica", "guia-cola-de-milano",   // Guías de deslizamiento
    "rodamientos",   // Rodamientos
    "acoplamiento-oldham", "acoplamiento-jaw", "acoplamiento-fuelle", "cardan",   // Acoplamientos flexibles
    "embrague-dientes", "embrague-disco",   // Embragues
    "biela-manivela", "pinon-cremallera", "levas",   // Transformadores de movimiento
    "engranajes-rectos", "engranajes-helicoidales", "engranajes-conicos", "tornillo-sin-fin", "dentado-interior", "engranaje-pinon-cremallera",   // Engranajes
    "formas-poleas", "tipos-correas", "tipos-cadenas"   // Poleas, correas y cadenas
  ]
});
