/* Remachadora neumática: la boca cortada para ver cómo las mordazas muerden el clavo y tiran de él.
   Dibujo común en _rem-boca.js. Pasos: 1 el clavo en la boquilla y el remache en el agujero ·
   2 aprieta el gatillo: las mordazas tiran · 3 el clavo se rompe · 4 se abren y el clavo roto va al depósito */
ESCENA({
  pasos: [3.0, 3.0, 1.8, 3.4],
  usa: ["_rem-boca"],
  colores: 48,
  pintar: function(t, p, u){ return REM.maquina("neumatica", t, p, u); }
});
