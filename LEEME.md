# Electromecánica

App del departamento de Mantenimiento Electromecánico de La Salle Berrozpe con simulaciones y animaciones de electricidad, neumática y mecánica para entender la teoría del ciclo. Funciona en el móvil, la tablet y el PC; se puede instalar como app y, una vez abierta, funciona sin internet.

Licencia: Creative Commons BY-NC-SA 4.0.

## Cómo se usa

Portada de bienvenida (euskera y castellano) → **Sartu · Entrar** → menú de áreas (cabe en una pantalla) → lista de simulaciones del área → simulación.

- **Android (Chrome) y PC (Chrome o Edge):** en el menú de áreas, pulsa el botón naranja de descarga para instalarla.
- **iPhone o iPad (Safari):** pulsa *Compartir* y elige *Añadir a pantalla de inicio*.

Enlaces directos para Moodle: añade al final de la dirección `#areas` (menú de áreas), `#electrica`, `#neumatica`, `#mecanica` (cada área), un apartado de Electricidad (`#electrica/magnitudes`, `#electrica/proteccion`, `#electrica/instalaciones`, `#electrica/control`, `#electrica/potencia`) o el de una simulación (`#magnetotermico`, `#engranajes-rectos`…).

## Añadir una simulación

1. En GitHub, entra en la carpeta de su área dentro de `simulaciones/` (por ejemplo `simulaciones/electrica`).
2. Pulsa **Add file → Upload files**, arrastra el `.html` y pulsa **Commit changes**.
3. En uno o dos minutos aparece en la app, con el título que tenga el archivo.

Las apps ya instaladas se actualizan solas la próxima vez que se abren con internet.

Para darle título y descripción en los dos idiomas, un icono, un apartado (campo `tema`) o su sitio en la lista, crea su archivo de textos (ver el apartado siguiente).

La imagen redonda de la lista sale de `simulaciones/<área>/miniaturas/<archivo>.webp`. Si no existe, se ve el icono. Para crearlas: `python3 herramientas/imagenes/miniaturas.py`.

## Cambiar textos (carpeta `textos/`)

Los textos de los menús, y también los de dentro de las fichas ya pasadas (de momento, todas las de Electricidad), están en la carpeta `textos/`, un archivo por cosa:

```
textos/
├── _app.js              ← menús, visor, buscador y formulario de avisos; orden de las áreas
├── _versiones.js        ← historial de versiones (sale en la portada → Novedades)
├── electrica/
│   ├── _area.js         ← nombre, frase y foto del área, apartados del submenú y orden de las fichas
│   ├── tension.js       ← título y descripción de la ficha tension.html, y todos sus textos (contenido)
│   └── …                ← un archivo por ficha, con el mismo nombre que su .html
└── neumatica/ …
```

- Cambia solo lo que hay entre comillas `"…"`. Si necesitas comillas dentro de un texto, usa «».
- Cada texto va en castellano (`es`) y en euskera (`eu`), uno debajo del otro.
- No cambies los `id`: son los enlaces directos que se usan en Moodle.
- En `_app.js`, `{n}`, `{t}` e `{i}` se cambian solos por un número o una palabra: déjalos tal cual.
- Los textos de la portada están en `index.html`. Los de dentro de las fichas que aún no se han pasado siguen en su `.html`.

Al publicar, `herramientas/textos.py` une todos los archivos en `catalogo.js`, que es lo que lee la app (**no edites `catalogo.js`**: se vuelve a crear cada vez). Para probarlo en el ordenador antes de publicar: `python herramientas/textos.py`.

Si un archivo tiene un error (falta una coma, unas comillas sin cerrar…), el script dice en qué archivo y en qué línea y no crea `catalogo.js`. Al publicar en GitHub, la publicación se para (GitHub avisa por correo) y la app sigue con la versión anterior, sin romperse.

Campos de una ficha (`textos/<área>/<ficha>.js`):

| Campo | Para qué sirve |
|---|---|
| `id` | Enlace directo (`#id`). No cambiarlo |
| `tema` | Apartado en el que sale (tiene que coincidir con un `tema` del submenú; si no, sale en «Otros») |
| `icono` | Si no hay miniatura: `lampara`, `manometro`, `engranaje`, `rayo`, `motor`, `pulsador`, `magnetotermico`, `diferencial`, `conmutada`, `cruzamiento`, `presostato`, `regulador`, `cremallera`, `sinfin`, `guia`, `acoplamiento`, `cardan`, `embrague`, `biela`, `leva`, `polea`, `cadena`, `simulacion` |
| `es`, `eu` | `titulo` y `descripcion` en castellano y en euskera (lo que no esté traducido sale en castellano) |
| `oculta: true` | No sale en la lista; se abre desde otra ficha que la lleva dentro |
| `archivo` | Solo si la ficha usa un `.html` con otro nombre (por ejemplo, la misma ficha en dos apartados) |

### Textos de dentro de una ficha (`contenido`)

Al final del archivo de la ficha está `contenido`, con todos los textos que se ven dentro de ella, ordenados por pestañas (cada pestaña empieza con un comentario `/* ----- PESTAÑA 1 · Nombre ----- */`):

```js
contenido: {
  "tentsioa": {
    pestana: { es: "Tensión",
               eu: "Tentsioa" },
    titulo1: { es: "¿Qué es?",
               eu: "Zer da?" },
    texto1:  { es: "La [tensión] o *diferencia de potencial* es el «empuje»…",
               eu: "[Tentsioa] edo *potentzial-diferentzia* … «bultzada» da…" },
  },
  "simulador": { … },   ← textos que pone el simulador (botones, avisos, dibujos)
}
```

- Cambia solo lo que hay entre comillas. **No cambies los nombres de la izquierda** (`texto1`, `pestana`, `"tentsioa"`…): la ficha los usa para saber dónde va cada texto.
- Marcas: `*negrita*`, `[palabra clave]` (recuadro naranja) y `_cursiva_`. En `simulador` y `datos` no se usan marcas.
- Lo que va entre llaves, como `{n1}` o `{rpm}`, lo rellena la ficha con un número o con otro texto: déjalo tal cual (puedes moverlo dentro de la frase).
- Si falta el euskera de un texto, sale en castellano.
- `python herramientas/textos.py` (o la publicación) crea a partir de aquí `simulaciones/<área>/contenido/<ficha>.js`, que es lo que lee la ficha: **no edites esos archivos**. Si borras o cambias el nombre de un texto que la ficha necesita, avisa del error y no publica.

Para añadir una ficha nueva, copia el archivo de otra de la misma área, cámbiale el nombre por el de su `.html` y escribe sus textos. Para elegir su sitio en la lista, añade su nombre en `orden` dentro de `_area.js`; si no, sale al final.

## Versiones y novedades

La portada muestra el número de versión (**Versión 0.3 · Novedades**). Al pulsarlo se abre el historial de versiones, que también tiene enlace directo: `#versiones`. El número también se envía con cada aviso de los alumnos.

El historial está en `textos/_versiones.js`. **La primera versión de la lista es la actual.** Para publicar una nueva:

1. Copia un bloque `{ version: …, fecha: …, es: […], eu: […] }` y ponlo el primero de la lista.
2. Cambia el número, la fecha y las novedades, en castellano y en euskera.
3. Publica como siempre.

Numeración: dos números. Cada publicación con novedades sube una décima (0.3 → 0.4…), y cuando la app esté completa pasa a 1.0. Las correcciones pequeñas (una errata) no necesitan versión nueva.

## Submenú de un área (apartados)

Un área puede tener un submenú: al entrar salen sus apartados en una sola pantalla (como el menú de áreas) y cada uno abre su lista. Electricidad lo usa: Magnitudes, Elementos de protección, Instalaciones eléctricas, Elementos de control y Elementos de potencia.

Se hace en `textos/<área>/_area.js`, en la lista `submenu`. Cada apartado lleva `id` (su enlace: `#electrica/magnitudes`), `tema` (su nombre en castellano; reúne las simulaciones con ese mismo `tema`), `icono` o `imagen`, `es: { descripcion }` y `eu: { nombre, descripcion }`. Una simulación que no encaje en ningún apartado sale en uno llamado «Otros». En el visor, Anterior / Siguiente se mueven dentro del apartado.

## Fichas bilingües

Las fichas didácticas (guardamotor, contactor, hojas de proceso, acotación, perfiles, tornillos, tuercas, roscachapas y remaches) usan `simulaciones/comun/ficha.css` y `ficha.js`: pestañas, partes que se resaltan al tocarlas y textos en euskera y castellano (`class="es"` / `class="eu"`). Se ven en el idioma elegido en la portada y tienen un botón EU · ES arriba. Una ficha puede llevar dentro un simulador ya hecho (`<iframe class="sim-embebida">`); ese simulador se marca en su archivo de textos con `oculta: true` para que no salga repetido en la lista.

La app y las fichas siguen el modo claro u oscuro del móvil o del ordenador. Los dibujos van siempre sobre fondo claro.

## Añadir un área

Crea una carpeta nueva dentro de `simulaciones/` con al menos un `.html` (en **Upload files** puedes arrastrar la carpeta entera). Usa un nombre corto, en minúsculas, sin tildes ni espacios: `automatizacion`, `hidraulica`… Aparece sola como área nueva; para ponerle nombre con tildes, nombre en euskera, frase y foto, crea la carpeta `textos/<nombre-del-área>/` con un `_area.js` (copia el de otra área) y añade el área en `areas`, dentro de `textos/_app.js`.

La foto del botón de un área es una imagen con fondo transparente en `imagenes/` (WebP o PNG). Una foto hecha sobre fondo blanco se puede recortar con `python3 herramientas/imagenes/recortar_foto.py foto.jpg imagenes/area-xxx.webp`.

## Qué es cada archivo

| Archivo | Para qué sirve |
|---|---|
| `simulaciones/` | Las simulaciones, una carpeta por área (con sus miniaturas); `comun/` tiene el estilo de las fichas |
| `textos/` | Textos de los menús en castellano y euskera, fotos, iconos y orden: un archivo por área y por ficha |
| `catalogo.js` | Se crea solo a partir de `textos/` (no editar) |
| `herramientas/textos.py` | Une `textos/` en `catalogo.js`, crea los `contenido/` de las fichas y avisa de errores |
| `herramientas/pasar_a_contenido.py` | Pasa los textos de una ficha antigua a su archivo de `textos/` (se usa una vez por ficha) |
| `index.html`, `estilos.css`, `app.js` | La app |
| `imagenes/` | Logo de La Salle, fotos de las áreas y distintivo de la licencia |
| `sw.js` | Funcionamiento sin internet |
| `manifest.webmanifest`, `iconos/` | Nombre e icono al instalarla (los PNG se generan solos a partir de los SVG) |
| `herramientas/preparar.mjs`, `.github/workflows/publicar.yml` | Publicación automática en GitHub Pages |
| `herramientas/gif/` | Scripts que dibujan los GIF de Mecánica (`python3 herramientas/gif/todos.py`) |
| `herramientas/paginas.py` | Genera las páginas de Mecánica a partir de sus textos |
| `herramientas/imagenes/` | Miniaturas, recorte de fotos y las imágenes 3D del regulador y el engranaje (Blender) |

## Avisos y peticiones de los alumnos

El botón con el bocadillo (en el menú de áreas, en la lista de cada área y en el
visor de cada ficha) abre un formulario anónimo: avisar de un error, proponer una
mejora, pedir un tema nuevo u otra cosa. Se rellena solo con la ficha en la que
estaba el alumno, el idioma, el dispositivo y la versión de la app.

Los avisos llegan por correo a través de Web3Forms (gratis):

1. Entra en https://web3forms.com, escribe el correo donde quieres recibirlos y
   te llegará una «Access Key».
2. Pégala en `textos/_app.js`, en `avisos_clave`, y publica.

Mientras la clave esté vacía, el formulario funciona en **modo prueba**: no envía
nada y enseña el correo que se recibiría. Sin conexión, el aviso se guarda en el
móvil y se envía solo cuando vuelve internet.
