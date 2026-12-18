/* MONOFÁSICA VS TRIFÁSICA  ·  simulaciones/electrica/monofasica-trifasica.html
   Cambia solo lo que hay entre comillas "…". Si necesitas comillas dentro de un texto, usa «».
   id: su enlace directo (…/#monofasica-trifasica). No lo cambies: lo usan los enlaces de Moodle. */
elemento({
  id: "monofasica-trifasica",
  tema: "Magnitudes",
  icono: "rayo",
  es: { titulo: "Monofásica vs trifásica",
        descripcion: "230 V y 400 V, las tres fases desfasadas y la potencia en cada sistema." },
  eu: { titulo: "Monofasikoa vs trifasikoa",
        descripcion: "230 V eta 400 V, hiru fase desfasatuak eta sistema bakoitzeko potentzia." },

  /* ===== CONTENIDO DE LAS PESTAÑAS =====
     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.
     Marcas:  *negrita*   [palabra clave]   _cursiva_
     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.
     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */
  contenido: {
    /* ----- Cabecera (arriba de la ficha) ----- */
    "cabecera": {
      texto1: { es: "Magnitudes",
                eu: "Magnitudeak" },
      titulo1: { es: "Monofásica vs trifásica",
                 eu: "Monofasikoa vs trifasikoa" }
    },
    /* ----- PESTAÑA 1 · ¿Qué es? ----- */
    "zer-da": {
      pestana: { es: "¿Qué es?",
                 eu: "Zer da?" },
      pie1: { es: "Enchufe monofásico (230 V) y trifásico (400 V)",
              eu: "Entxufe monofasikoa (230 V) eta trifasikoa (400 V)" },
      titulo1: { es: "Monofásica",
                 eu: "Monofasikoa" },
      texto1: { es: "Dos conductores: una *fase (L)* y el *neutro (N)*. Entre ellos hay *230 V*. Es la de los enchufes de casa.",
                eu: "Bi eroale: *fase* bat *(L)* eta *neutroa (N)*. Haien artean *230 V* daude. Etxeko entxufeetakoa da." },
      titulo2: { es: "Trifásica",
                 eu: "Trifasikoa" },
      texto2: { es: "Tres fases *L1, L2, L3* y normalmente el *neutro N*. Entre dos fases hay *400 V* (tensión de línea). Entre una fase y el neutro, *230 V* (tensión de fase).",
                eu: "Hiru fase *L1, L2, L3* eta normalean *N neutroa*. Bi faseren artean *400 V* daude (linea-tentsioa). Fase baten eta neutroaren artean, *230 V* (fase-tentsioa)." },
      dibujo1: { es: "2 conductores (+ tierra PE)",
                 eu: "2 eroale (+ PE lurra)" },
      pie2: { es: "Monofásica: 230 V entre L y N",
              eu: "Monofasikoa: 230 V L eta N artean" },
      dibujo2: { es: "3 fases + neutro (+ tierra PE)",
                 eu: "3 fase + neutroa (+ PE lurra)" },
      pie3: { es: "Trifásica: 400 V entre fases, 230 V entre fase y neutro",
              eu: "Trifasikoa: 400 V faseen artean, 230 V fasearen eta neutroaren artean" }
    },
    /* ----- PESTAÑA 2 · Colores ----- */
    "koloreak": {
      pestana: { es: "Colores",
                 eu: "Koloreak" },
      texto1: { es: "Cada conductor tiene su *color normalizado*. Así, al abrir un cuadro, se sabe qué es cada cable sin medir (aunque *siempre hay que comprobar la ausencia de tensión* antes de tocar).",
                eu: "Eroale bakoitzak bere *kolore normalizatua* du. Horrela, koadro bat irekitzean, kable bakoitza zer den badakigu neurtu gabe (hala ere, *beti egiaztatu behar da tentsiorik eza* ukitu aurretik)." },
      pie1: { es: "Toca un conductor",
              eu: "Ukitu eroale bat" },
      etiqueta1: { es: "L1 · marrón",
                   eu: "L1 · marroia" },
      etiqueta2: { es: "Primera fase. En monofásica la fase suele ser marrón.",
                   eu: "Lehen fasea. Monofasikoan fasea marroia izan ohi da." },
      etiqueta3: { es: "L2 · negro",
                   eu: "L2 · beltza" },
      etiqueta4: { es: "Segunda fase.",
                   eu: "Bigarren fasea." },
      etiqueta5: { es: "L3 · gris",
                   eu: "L3 · grisa" },
      etiqueta6: { es: "Tercera fase.",
                   eu: "Hirugarren fasea." },
      etiqueta7: { es: "N · azul",
                   eu: "N · urdina" },
      etiqueta8: { es: "Neutro. El azul es solo para el neutro.",
                   eu: "Neutroa. Urdina neutrorako bakarrik da." },
      etiqueta9: { es: "PE · verde-amarillo",
                   eu: "PE · berde-horia" },
      etiqueta10: { es: "Tierra de protección. No lleva corriente en funcionamiento normal. Nunca se usa para otra cosa.",
                    eu: "Babeserako lurra. Funtzionamendu normalean ez darama korronterik. Ez da inoiz beste ezertarako erabiltzen." }
    },
    /* ----- PESTAÑA 3 · Ondas ----- */
    "uhinak": {
      pestana: { es: "Ondas",
                 eu: "Uhinak" },
      texto1: { es: "La tensión alterna sube y baja *50 veces por segundo* (50 Hz): un ciclo dura *20 ms*. Con 230 V eficaces, el pico llega a *325 V* (230 · √2).",
                eu: "Tentsio alternoa *segundoko 50 aldiz* igotzen eta jaisten da (50 Hz): ziklo batek *20 ms* irauten du. 230 V eraginkorrekin, gailurra *325 V*-ra iristen da (230 · √2)." },
      texto2: { es: "En trifásica hay *tres ondas iguales desfasadas 120°*: cada fase llega a su pico un tercio de ciclo (6,7 ms) después que la anterior.",
                eu: "Trifasikoan *120°-ko desfasea duten hiru uhin berdin* daude: fase bakoitza bere gailurrera aurrekoa baino ziklo-heren bat (6,7 ms) geroago iristen da." },
      pie1: { es: "Monofásica: una sola onda (L). Un ciclo = 20 ms",
              eu: "Monofasikoa: uhin bakarra (L). Ziklo bat = 20 ms" },
      pie2: { es: "Trifásica: L1 marrón, L2 negro, L3 gris, desfasadas 120°",
              eu: "Trifasikoa: L1 marroia, L2 beltza, L3 grisa, 120°-ko desfasearekin" },
      titulo1: { es: "Fíjate",
                 eu: "Erreparatu" },
      texto3: { es: "En cualquier instante, *la suma de las tres tensiones es 0*. Por eso, si las tres fases llevan la misma carga, *por el neutro no circula corriente*.",
                eu: "Edozein unetan, *hiru tentsioen batura 0 da*. Horregatik, hiru faseek karga bera badaramate, *neutrotik ez da korronterik igarotzen*." }
    },
    /* ----- PESTAÑA 4 · Potencia y usos ----- */
    "potentzia": {
      pestana: { es: "Potencia y usos",
                 eu: "Potentzia eta erabilerak" },
      titulo1: { es: "Ejemplo: horno de 9 kW (cos φ = 1)",
                 eu: "Adibidea: 9 kW-ko labea (cos φ = 1)" },
      texto1: { es: "*Monofásica:* I = 9000 / 230 ≈ *39 A* → cable de unos 10 mm².",
                eu: "*Monofasikoa:* I = 9000 / 230 ≈ *39 A* → 10 mm² inguruko kablea." },
      texto2: { es: "*Trifásica:* I = 9000 / (1,732 · 400) ≈ *13 A* por fase → cable de 2,5 mm².",
                eu: "*Trifasikoa:* I = 9000 / (1,732 · 400) ≈ *13 A* fase bakoitzeko → 2,5 mm²-ko kablea." },
      texto3: { es: "Secciones orientativas: dependen del tipo de instalación y de la longitud.",
                eu: "Sekzio orientagarriak: instalazio motaren eta luzeraren araberakoak dira." },
      titulo2: { es: "Dónde se usa la monofásica",
                 eu: "Non erabiltzen da monofasikoa" },
      texto4: { es: "Viviendas, oficinas, alumbrado, enchufes, electrodomésticos y máquinas pequeñas.",
                eu: "Etxebizitzak, bulegoak, argiztapena, entxufeak, etxetresna elektrikoak eta makina txikiak." },
      titulo3: { es: "Dónde se usa la trifásica",
                 eu: "Non erabiltzen da trifasikoa" },
      texto5: { es: "Talleres, industria, motores, compresores, bombas, ascensores, hornos grandes, cargadores rápidos.",
                eu: "Tailerrak, industria, motorrak, konpresoreak, ponpak, igogailuak, labe handiak, karga azkarreko kargagailuak." },
      titulo4: { es: "Ventajas de la trifásica",
                 eu: "Trifasikoaren abantailak" },
      punto1: { es: "Para la misma potencia, *menos corriente* por cable → *menos sección* y menos cobre.",
                eu: "Potentzia berarako, kable bakoitzeko *korronte gutxiago* → *sekzio txikiagoa* eta kobre gutxiago." },
      punto2: { es: "Las tres fases juntas crean un *campo magnético giratorio*: los motores trifásicos son más sencillos y arrancan solos.",
                eu: "Hiru faseek batera *eremu magnetiko birakaria* sortzen dute: motor trifasikoak sinpleagoak dira eta bakarrik abiarazten dira." },
      punto3: { es: "Da dos tensiones: *400 V* para motores y *230 V* para alumbrado y enchufes.",
                eu: "Bi tentsio ematen ditu: *400 V* motorretarako eta *230 V* argiztapenerako eta entxufeetarako." }
    },
    /* ----- PESTAÑA 5 · 230 V o 400 V ----- */
    "neurtu": {
      pestana: { es: "230 V o 400 V",
                 eu: "230 V edo 400 V" },
      titulo1: { es: "¿Entre qué puntos mides?",
                 eu: "Zein punturen artean neurtzen duzu?" },
      texto1: { es: "Tres fases (L1, L2, L3), neutro (N) y tierra (PE). Elige dónde pones las puntas del voltímetro:",
                eu: "Hiru fase (L1, L2, L3), neutroa (N) eta lurra (PE). Aukeratu non jartzen dituzun voltmetroaren puntak:" },
      titulo2: { es: "Recuerda",
                 eu: "Gogoratu" },
      texto2: { es: "Fase–neutro = *230 V*. Fase–fase = *400 V*. Las dos a *50 Hz*.",
                eu: "Fasea–neutroa = *230 V*. Fasea–fasea = *400 V*. Biak *50 Hz*-an." }
    },
    /* ----- PESTAÑA 6 · Pruébalo ----- */
    "proba": {
      pestana: { es: "Pruébalo",
                 eu: "Probatu" },
      texto1: { es: "Elige *monofásica o trifásica* y mira el osciloscopio: el cursor recorre las ondas (el tiempo va muy despacio) y abajo ves los valores en cada instante. Mueve la *potencia* de la carga y compara la corriente que hace falta en cada sistema.",
                eu: "Aukeratu *monofasikoa edo trifasikoa* eta begiratu osziloskopioa: kurtsoreak uhinak zeharkatzen ditu (denbora oso poliki doa) eta behean une bakoitzeko balioak ikusten dituzu. Mugitu kargaren *potentzia* eta konparatu sistema bakoitzean behar den korrontea." },
      boton1: { es: "Monofásica",
                eu: "Monofasikoa" },
      boton2: { es: "Trifásica",
                eu: "Trifasikoa" },
      etiqueta1: { es: "Potencia de la carga (cos φ = 1)",
                   eu: "Kargaren potentzia (cos φ = 1)" },
      etiqueta2: { es: "suma",
                   eu: "batura" },
      etiqueta3: { es: "I por fase",
                   eu: "I fase bakoitzeko" },
      etiqueta4: { es: "I neutro",
                   eu: "I neutroa" }
    },
    /* ----- Textos del simulador y de los dibujos (sin marcas * ni [ ]) ----- */
    "simulador": {
      carga: { es: "Carga",
               eu: "Karga" },
      monofasica_230_v_para: { es: "Monofásica 230 V: para {n1} kW hacen falta {n2} A. En trifásica serían solo {n3} A por fase.",
                               eu: "Monofasikoa 230 V: {n1} kW-rako {n2} A behar dira. Trifasikoan {n3} A baino ez lirateke fase bakoitzeko." },
      trifasica_400_v_n1: { es: "Trifásica 400 V: {n1} A por fase (en monofásica serían {n2} A). La carga es igual en las tres fases: por el neutro no pasa corriente.",
                            eu: "Trifasikoa 400 V: {n1} A fase bakoitzeko (monofasikoan {n2} A lirateke). Karga berdina da hiru faseetan: neutrotik ez da korronterik igarotzen." },
      entre_dos_fases_400: { es: "Entre dos fases: 400 V. Es la tensión de los motores trifásicos del taller.",
                             eu: "Bi faseren artean: 400 V. Tailerreko motor trifasikoen tentsioa da." },
      entre_una_fase_y: { es: "Entre una fase y tierra: 230 V. Por eso es peligroso tocar una fase estando en el suelo.",
                          eu: "Fase baten eta lurraren artean: 230 V. Horregatik da arriskutsua lurrean egonda fase bat ukitzea." },
      entre_una_fase_y_2: { es: "Entre una fase y el neutro: 230 V. Es la tensión monofásica de los enchufes de casa.",
                            eu: "Fase baten eta neutroaren artean: 230 V. Etxeko entxufeen tentsio monofasikoa da." },
      entre_neutro_y_tierra: { es: "Entre neutro y tierra: casi 0 V en una instalación bien hecha.",
                               eu: "Neutroaren eta lurraren artean: ia 0 V ondo egindako instalazio batean." }
    },
    /* ----- Textos de las listas que usa el simulador (sin marcas * ni [ ]) ----- */
    "datos": {
      l1: { es: "L1",
            eu: "L2" },
      l1_n: { es: "L1-N",
              eu: "L2-N" },
      l1_l2: { es: "L1-L2",
               eu: "L2-L3" },
      l3_l1: { es: "L3-L1",
               eu: "L1-PE" }
    }
  }
});
