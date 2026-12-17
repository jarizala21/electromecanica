/* Remachadora manual: la boca cortada para ver cómo las mordazas muerden el clavo y tiran de él.
   Dibujo común en _rem-boca.js. Pasos: 1 el clavo en la boquilla y el remache en el agujero ·
   2 cierra los mangos (dos veces): las mordazas tiran · 3 el clavo se rompe · 4 se abre, se inclina y el clavo roto cae */
ESCENA({
  pasos: [3.0, 3.4, 1.8, 3.4],
  usa: ["_rem-boca"],
  colores: 48,
  fps: 8,
  pintar: function(t, p, u){ return REM.manual(t, p, u); }
});
