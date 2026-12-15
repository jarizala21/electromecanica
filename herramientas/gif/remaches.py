"""Remaches: la remachadora de remaches pop por dentro y cómo se pone un remache macizo.
Cada GIF sale en castellano (remache-pop.gif) y en euskera (remache-pop-eu.gif).
Uso: python3 herramientas/gif/remaches.py <carpeta de salida> [nombre ...]"""
import math, sys
from lib import Lienzo, guardar_gif, C, sombra, suave

W, H = 800, 480

# Colores propios: chapas (corte rayado), herramienta (más clara) y remache (aluminio azulado)
CH_F, CH_R = C["acero_l"], C["acero_d"]
HT_F, HT_R = (236, 239, 242), (186, 194, 202)
CAV = (251, 252, 253)                       # huecos por dentro de la herramienta
CLAVO, CLAVO_D = (98, 108, 120), C["ink"]

TXT = {
    "es": {
        "pop_tit": "Remache pop: la remachadora por dentro",
        "pop_sub": "Al cerrar los mangos, las mordazas tiran del clavo y el remache se ensancha por detrás",
        "mac_tit": "Remache macizo: cómo se pone",
        "mac_sub": "Con sufridera, martillo y buterola: la punta se deforma hasta hacer la segunda cabeza",
        "panel": "Cómo funciona", "paso": "PASO",
        "boquilla": "boquilla", "mordazas": "mordazas", "muelle": "muelle", "mangos": "mangos",
        "clavo": "clavo", "remache": "remache", "chapas": "chapas", "clac": "¡clac!",
        "sufridera": "sufridera", "martillo": "martillo", "buterola": "buterola",
        "cab1": "1.ª cabeza", "cab2": "2.ª cabeza",
        "pop_pasos": [
            ("Coloca", "Mete el clavo en la boquilla de la remachadora y el remache en el agujero de las chapas."),
            ("Aprieta los mangos", "Las mordazas muerden el clavo y tiran de él hacia arriba. Si hace falta, abre y vuelve a apretar."),
            ("Se forma la cabeza", "La cabeza del clavo entra en el remache y lo ensancha por detrás: las chapas quedan apretadas."),
            ("El clavo se rompe", "Cuando la unión está apretada, el clavo se rompe por su parte más fina. Su cabeza se queda dentro."),
        ],
        "pop_pie": "Todo desde un solo lado.",
        "mac_pasos": [
            ("Coloca", "Mete el remache desde abajo. Su cabeza se apoya en la sufridera, que aguanta los golpes."),
            ("Recalca", "Golpea la punta con el martillo: el remache se ensancha y llena todo el agujero."),
            ("Forma la cabeza", "Pon la buterola (tiene la forma de la cabeza) y golpea hasta formar la segunda cabeza."),
            ("Listo", "Las dos cabezas aprietan las chapas. Unión muy resistente, pero no se puede desmontar."),
        ],
        "mac_pie": "Hay que llegar por los dos lados.",
    },
    "eu": {
        "pop_tit": "Pop errematxea: errematxagailua barrutik",
        "pop_sub": "Eskulekuak ixtean, masailek iltzetik tiratzen dute eta errematxea atzetik zabaltzen da",
        "mac_tit": "Errematxe trinkoa: nola jartzen den",
        "mac_sub": "Euskarria, mailua eta buterolarekin: punta deformatzen da bigarren burua sortu arte",
        "panel": "Nola dabil", "paso": "URRATSA",
        "boquilla": "ahokoa", "mordazas": "masailak", "muelle": "malgukia", "mangos": "eskulekuak",
        "clavo": "iltzea", "remache": "errematxea", "chapas": "txapak", "clac": "klak!",
        "sufridera": "euskarria", "martillo": "mailua", "buterola": "buterola",
        "cab1": "1. burua", "cab2": "2. burua",
        "pop_pasos": [
            ("Kokatu", "Sartu iltzea errematxagailuaren ahokoan eta errematxea txapen zuloan."),
            ("Estutu eskulekuak", "Masailek iltzea hozkatzen dute eta gora tiratzen dute. Behar bada, ireki eta estutu berriro."),
            ("Burua sortzen da", "Iltzearen burua errematxean sartzen da eta atzetik zabaltzen du: txapak estututa geratzen dira."),
            ("Iltzea hausten da", "Lotura estu dagoenean, iltzea zatirik meheenetik hausten da. Bere burua barruan geratzen da."),
        ],
        "pop_pie": "Dena alde bakarretik.",
        "mac_pasos": [
            ("Kokatu", "Sartu errematxea behetik. Bere burua euskarrian bermatzen da, kolpeak jasaten dituena."),
            ("Zabaldu", "Kolpatu punta mailuarekin: errematxea zabaldu egiten da eta zulo osoa betetzen du."),
            ("Burua eman", "Jarri buterola (buruaren forma du) eta kolpatu bigarren burua sortu arte."),
            ("Prest", "Bi buruek txapak estutzen dituzte. Lotura oso erresistentea, baina ezin da desmuntatu."),
        ],
        "mac_pie": "Bi aldeetatik iritsi behar da.",
    },
}


def envolver(L, texto, px, ancho, f="txt"):
    """Parte un texto en líneas que caben en «ancho» píxeles."""
    lineas, act = [], ""
    for p in texto.split():
        prueba = (act + " " + p).strip()
        if L.textlen(prueba, f, px) <= ancho:
            act = prueba
        else:
            lineas.append(act); act = p
    if act:
        lineas.append(act)
    return lineas


def panel_pasos(L, t, pasos, paso, pie):
    """Panel de la derecha: los 4 pasos (el activo en naranja), su título y su explicación."""
    for k in range(4):
        cx = 504 + 38 * k
        activo = k + 1 == paso
        L.circle(cx, 142, 14, fill=C["goma"] if activo else C["panel"], outline=C["goma_d"] if activo else C["linea"], w=2)
        L.text(cx, 142, str(k + 1), "tit", 17, C["ink"] if activo else C["muted"], "mm")
    tit, txt = pasos[paso - 1]
    L.text(490, 176, f'{t["paso"]} {paso}', "neg", 12, C["muted"])
    L.text(490, 194, tit, "tit", 26, C["azul_d"])
    for j, linea in enumerate(envolver(L, txt, 17, 272)):
        L.text(490, 240 + 27 * j, linea, "txt", 17, C["ink"])
    L.text(490, 424, pie, "tit", 18, C["verde_d"])


def chapas(L, PT, PB, hueco):
    """Dos chapas cortadas (rayadas) con su agujero en el centro (x = 220)."""
    PM = (PT + PB) / 2
    for y0, y1 in ((PT, PM), (PM, PB)):
        for x0, x1 in ((40, 220 - hueco), (220 + hueco, 400)):
            pts = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
            L.poly(pts, fill=CH_F); L.hatch(pts, C["acero"], 7); L.poly(pts, outline=CH_R, w=1.6)


# ======================================================================= Remache pop
def pop(ruta, idioma):
    t = TXT[idioma]
    X, PT, PB = 220, 350, 394          # eje, cara de arriba y de abajo de las chapas
    TB = PB + 28                       # punta del remache sin deformar
    base = Lienzo(W, H)
    base.titulo(t["pop_tit"], t["pop_sub"])
    base.panel(470, 96, 780, 462, t["panel"])
    fondo = base.im

    # Fases: (fotogramas, nombre). Cada fotograma calcula: bajada, cierre de mangos, tirón del clavo...
    fases = [(18, "mete"), (6, "espera"), (18, "aprieta1"), (12, "abre"), (16, "aprieta2"), (4, "rompe"),
             (8, "espera2"), (18, "sale"), (18, "fin")]
    frames, dur = [], []
    for nombre_fase, nf in [(f[1], f[0]) for f in fases]:
        for i in range(nf):
            u = (i + 1) / nf
            y_off, cierre, s, roto, salto, sube, paso = 0, 0.0, 0.0, False, 0.0, 0.0, 1
            if nombre_fase == "mete":
                y_off = -70 * (1 - suave(u)); paso = 1
            elif nombre_fase == "espera":
                paso = 1
            elif nombre_fase == "aprieta1":
                cierre = suave(u); s = 10 * cierre; paso = 2
            elif nombre_fase == "abre":
                cierre = 1 - suave(u); s = 10; paso = 2
            elif nombre_fase == "aprieta2":
                cierre = suave(u); s = 10 + 8 * cierre; paso = 3
            elif nombre_fase in ("rompe", "espera2"):
                cierre, s, roto, paso = 1, 18, True, 4
                salto = suave(u) if nombre_fase == "rompe" else 1
            elif nombre_fase == "sale":
                s, roto, salto, paso = 18, True, 1, 4
                cierre = 1 - suave(min(1, u * 2))
                sube = 40 * suave(max(0, u * 2 - 1))
            else:
                s, roto, salto, sube, paso = 18, True, 1, 40, 4
            d = 14 * cierre                     # cuánto sube el cuerpo de las mordazas
            y0 = PT - 8 + y_off - sube          # punta de la boquilla
            L = Lienzo(W, H, base=fondo)
            chapas(L, PT, PB, 15)

            # --- remache: cabeza (valona), cuerpo dentro de las chapas y parte de atrás que se ensancha ---
            ry = y_off                           # el remache baja con la herramienta al meterlo
            L.rect(X - 26, PT - 8 + ry, X + 26, PT + ry, fill=C["azul_l"], outline=C["azul_d"], w=1.6, r=3)
            hb = TB - s + ry                     # dónde está la cabeza del clavo
            wmax = 14 + 12 * s / 18
            izq, der = [], []
            for k in range(21):
                tt = k / 20
                yy = PB + ry + tt * (hb - PB - ry)
                hw = 14 + (wmax - 14) * math.sin(math.pi * (0.12 + 0.88 * tt))
                izq.append((X - hw, yy)); der.append((X + hw, yy))
            cuerpo = [(X - 14, PT + ry), (X + 14, PT + ry)] + der + izq[::-1]
            L.poly(cuerpo, fill=C["azul_l"], outline=C["azul_d"], w=1.6)

            # --- herramienta: cuerpo cortado, hueco, boquilla ---
            cuerpo_h = [(X - 46, y0 - 170), (X + 46, y0 - 170), (X + 46, y0 - 40), (X - 46, y0 - 40)]
            L.poly(cuerpo_h, fill=HT_F); L.hatch(cuerpo_h, HT_R, 9); L.poly(cuerpo_h, outline=C["acero_d"], w=1.6)
            L.rect(X - 28, y0 - 164, X + 28, y0 - 44, fill=CAV, outline=C["acero_d"], w=1.2)
            boq = [(X - 16, y0 - 40), (X + 16, y0 - 40), (X + 10, y0), (X - 10, y0)]
            L.poly(boq, fill=C["acero_l"]); L.hatch(boq, C["acero"], 6); L.poly(boq, outline=C["acero_d"], w=1.6)
            L.rect(X - 5, y0 - 44, X + 5, y0, fill=CAV)

            # --- clavo: vástago y cabeza (después de romperse, el vástago sube con la herramienta) ---
            if not roto:
                L.rect(X - 4, y0 - 140 - s - y_off + ry, X + 4, hb, fill=CLAVO, outline=CLAVO_D, w=1)
            else:
                abajo = hb - 3 - 30 * salto - sube
                L.rect(X - 4, abajo - (TB - 18 - (PT - 8) + 140) + 3, X + 4, abajo, fill=CLAVO, outline=CLAVO_D, w=1)
            L.rect(X - 13, hb, X + 13, hb + 11, fill=CLAVO, outline=CLAVO_D, w=1.4, r=5)

            # --- mordazas dentro de su cuerpo cónico, con el muelle encima ---
            L.rect(X - 26, y0 - 150 - d, X + 26, y0 - 52 - d, fill=C["verde_l"], outline=C["verde_d"], w=1.6)
            L.rect(X - 20, y0 - 146 - d, X + 20, y0 - 100 - d, fill=CAV)
            L.poly([(X - 20, y0 - 100 - d), (X + 20, y0 - 100 - d), (X + 7, y0 - 56 - d), (X - 7, y0 - 56 - d)], fill=CAV)
            L.rect(X - 5, y0 - 57 - d, X + 5, y0 - 52 - d, fill=CAV)
            for sg in (-1, 1):
                mord = [(X + sg * 4.5, y0 - 98 - d), (X + sg * 19, y0 - 98 - d), (X + sg * 8, y0 - 58 - d), (X + sg * 4.5, y0 - 58 - d)]
                L.poly(mord, fill=C["verde"], outline=C["verde_d"], w=1.4)
                for k in range(5):                                   # dientes que muerden el clavo
                    yy = y0 - 92 - d + k * 7
                    L.line([(X + sg * 4.5, yy), (X + sg * 7.5, yy + 3)], C["verde_d"], 1.2)
            zig = [(X + (9 if k % 2 else -9), y0 - 100 - d - k * 4.6) for k in range(11)]
            L.line(zig, C["acero_d"], 1.8)

            # --- mangos: el fijo (acero, con goma) y la palanca (verde) que gira en el pivote ---
            fijo = [(X + 46, y0 - 140), (X + 228, y0 - 126), (X + 228, y0 - 108), (X + 46, y0 - 114)]
            L.poly(fijo, fill=C["acero"], outline=C["acero_d"], w=1.6)
            L.poly([(X + 140, y0 - 133), (X + 228, y0 - 126), (X + 228, y0 - 108), (X + 140, y0 - 112)], fill=C["goma"], outline=C["goma_d"], w=1.4)
            a = math.radians(22 - 14 * cierre)
            PV = (X + 38, y0 - 150)
            ux, uy = math.cos(a), -math.sin(a); nx, ny = -uy, ux
            fin = (PV[0] + 190 * ux, PV[1] + 190 * uy)
            pal = [(PV[0] + nx * 8, PV[1] + ny * 8), (fin[0] + nx * 8, fin[1] + ny * 8), (fin[0] - nx * 8, fin[1] - ny * 8), (PV[0] - nx * 8, PV[1] - ny * 8)]
            L.poly(pal, fill=C["verde"], outline=C["verde_d"], w=1.6)
            mid = (PV[0] + 100 * ux, PV[1] + 100 * uy)
            L.poly([(mid[0] + nx * 8, mid[1] + ny * 8), (fin[0] + nx * 8, fin[1] + ny * 8), (fin[0] - nx * 8, fin[1] - ny * 8), (mid[0] - nx * 8, mid[1] - ny * 8)], fill=C["verde_d"])
            L.line([PV, (X + 18, y0 - 150 - d)], C["verde_d"], 6)        # biela que sube las mordazas
            L.circle(PV[0], PV[1], 7, fill=C["verde_l"], outline=C["verde_d"], w=1.6)
            L.circle(PV[0], PV[1], 2.5, fill=C["ink"])
            if 0 < cierre < 1 and nombre_fase.startswith("aprieta"):
                L.arrow((fin[0] - 20, fin[1] - 26), (fin[0] - 20, fin[1] - 6), C["rojo"], 3, 10)

            # --- rótulos ---
            for (px_, py_), txt in (((X - 12, y0 - 22), t["boquilla"]), ((X - 15, y0 - 80 - d), t["mordazas"]),
                                    ((X - 9, y0 - 128 - d), t["muelle"])):
                L.leader((px_, py_), (X - 72, py_), C["muted"])
                L.text(X - 78, py_, txt, "cond", 16, C["ink"], "rm")
            L.text(X + 184, y0 - 96, t["mangos"], "cond", 16, C["ink"], "ma")
            L.leader((X + 26, PT - 4 + ry), (X + 86, PT - 34), C["azul_d"])
            L.text(X + 92, PT - 34, t["remache"], "cond", 16, C["azul_d"], "lm")
            L.text(400, PB + 14, t["chapas"], "cond", 16, C["acero_d"], "ra")
            L.leader((X + 13, hb + 6), (X + 74, hb + 26), CLAVO_D)
            L.text(X + 80, hb + 26, t["clavo"], "cond", 16, CLAVO_D, "lm")
            if roto and nombre_fase in ("rompe", "espera2"):
                L.text(X - 60, hb - 30, t["clac"], "tit", 24, C["rojo"], "rm")
                for k in range(5):
                    ang = math.radians(150 + 15 * k)
                    L.line([(X - 8 + 10 * math.cos(ang), hb - 8 + 10 * math.sin(ang)), (X - 8 + 22 * math.cos(ang), hb - 8 + 22 * math.sin(ang))], C["rojo"], 2.4)

            panel_pasos(L, t, t["pop_pasos"], paso, t["pop_pie"])
            frames.append(L.fin()); dur.append(1100 if nombre_fase == "fin" and i == nf - 1 else 60)
    return guardar_gif(frames, dur, ruta)


# ======================================================================= Remache macizo
def macizo(ruta, idioma):
    t = TXT[idioma]
    X, PT, PB = 220, 322, 366
    base = Lienzo(W, H)
    base.titulo(t["mac_tit"], t["mac_sub"])
    base.panel(470, 96, 780, 462, t["panel"])
    fondo = base.im

    def forma_punta(r, m):
        """Parte del remache que sobresale por arriba. r: recalcado (0-1); m: cabeza formada (0-1)."""
        hw0 = 15 + 6 * r            # se ensancha al recalcar
        h0 = 45 - 14 * r            # y se acorta
        hw = hw0 + (26 - hw0) * m
        h = h0 + (18 - h0) * m
        pts = [(X - hw, PT)]
        for k in range(25):
            uu = -1 + 2 * k / 24
            f = (1 - m) * 1 + m * math.sqrt(max(0.0, 1 - uu * uu))
            pts.append((X + uu * hw, PT - h * f))
        pts.append((X + hw, PT))
        return pts, PT - h

    def martillo(L, cx, cy, ang):
        """Martillo que gira alrededor de su mango: (cx, cy) = centro de la cara que golpea; ang = cuánto está levantado."""
        piv = (cx + 175, cy - 14)
        a = math.radians(ang)
        cabeza = (piv[0] - 175 * math.cos(a), piv[1] - 175 * math.sin(a))
        ux, uy = math.cos(a), math.sin(a); nx, ny = -uy, ux
        mango = [(piv[0] + nx * 6, piv[1] + ny * 6), (cabeza[0] + nx * 5, cabeza[1] + ny * 5), (cabeza[0] - nx * 5, cabeza[1] - ny * 5), (piv[0] - nx * 6, piv[1] - ny * 6)]
        L.poly(mango, fill=C["goma"], outline=C["goma_d"], w=1.4)
        cab = [(cabeza[0] + ux * 16 + nx * 30, cabeza[1] + uy * 16 + ny * 30), (cabeza[0] - ux * 16 + nx * 30, cabeza[1] - uy * 16 + ny * 30),
               (cabeza[0] - ux * 16 - nx * 26, cabeza[1] - uy * 16 - ny * 26), (cabeza[0] + ux * 16 - nx * 26, cabeza[1] + uy * 16 - ny * 26)]
        L.poly(cab, fill=C["acero"], outline=C["acero_d"], w=1.6)
        return piv

    fases = [(16, "mete"), (6, "espera"), (36, "recalca"), (8, "cambia"), (36, "forma"), (14, "quita"), (18, "fin")]
    frames, dur = [], []
    for nombre_fase, nf in [(f[1], f[0]) for f in fases]:
        for i in range(nf):
            u = (i + 1) / nf
            off, r, m, paso = 0.0, 0.0, 0.0, 1
            ang_m, ver_m, but_y, golpe = None, False, None, False
            if nombre_fase == "mete":
                off = 70 * (1 - suave(u))
            elif nombre_fase == "recalca":
                paso = 2
                k, sub = divmod(i, 12)                        # 3 golpes de 12 fotogramas
                r = min(1, (k + (1 if sub >= 6 else 0)) / 3)
                ang_m = 36 * (1 - suave(sub / 6)) if sub < 6 else 36 * suave((sub - 6) / 6) * 0.9
                golpe = sub in (5, 6)
                ver_m = True
            elif nombre_fase == "cambia":
                paso, r = 3, 1
                but_y = -120 * (1 - suave(u))
            elif nombre_fase == "forma":
                paso, r = 3, 1
                k, sub = divmod(i, 12)
                m = min(1, (k + (1 if sub >= 6 else 0)) / 3)
                ang_m = 30 * (1 - suave(sub / 6)) if sub < 6 else 30 * suave((sub - 6) / 6) * 0.9
                golpe = sub in (5, 6)
                ver_m, but_y = True, 0
            elif nombre_fase == "quita":
                paso, r, m = 4, 1, 1
                but_y = -70 * suave(u)
            else:
                paso, r, m = 4, 1, 1
            L = Lienzo(W, H, base=fondo)
            hueco = 16
            chapas(L, PT, PB, hueco)

            # --- sufridera (soporte con la forma de la cabeza) ---
            suf = [(X - 58, PB + 2 + off), (X + 58, PB + 2 + off), (X + 58, PB + 74 + off), (X - 58, PB + 74 + off)]
            L.poly(suf, fill=HT_F); L.hatch(suf, HT_R, 9); L.poly(suf, outline=C["acero_d"], w=1.6)
            copa = [(X - 28, PB + 2 + off)] + [(X + 28 * math.cos(math.pi - math.pi * k / 20), PB + 2 + off + 20 * math.sin(math.pi * k / 20)) for k in range(21)]
            L.poly(copa, fill=CAV, outline=C["acero_d"], w=1.2)

            # --- remache: cabeza de abajo, cuerpo dentro de las chapas y punta de arriba ---
            cab1 = [(X - 26, PB + off)] + [(X + 26 * math.cos(math.pi - math.pi * k / 20), PB + off + 18 * math.sin(math.pi * k / 20)) for k in range(21)]
            hw_cuerpo = 15 + 1 * r
            L.poly(cab1, fill=C["azul_l"])
            L.line(cab1, C["azul_d"], 1.6)                     # solo la curva: sin raya entre cabeza y cuerpo
            L.line([(X - 26, PB + off), (X - hw_cuerpo, PB + off)], C["azul_d"], 1.6)
            L.line([(X + hw_cuerpo, PB + off), (X + 26, PB + off)], C["azul_d"], 1.6)
            L.rect(X - hw_cuerpo, PT + off, X + hw_cuerpo, PB + off, fill=C["azul_l"])
            L.line([(X - hw_cuerpo, PT + off), (X - hw_cuerpo, PB + off)], C["azul_d"], 1.6)
            L.line([(X + hw_cuerpo, PT + off), (X + hw_cuerpo, PB + off)], C["azul_d"], 1.6)
            punta, tope = forma_punta(r, m)
            punta = [(x, y + off) for x, y in punta]
            L.poly(punta, fill=C["azul_l"])
            L.line(punta, C["azul_d"], 1.6)

            # --- buterola (pasos 3 y 4) ---
            yb = None
            if but_y is not None:
                yb = tope + but_y                               # cara de abajo de la buterola
                but = [(X - 30, yb - 80), (X + 30, yb - 80), (X + 30, yb - 8), (X - 30, yb - 8)]
                L.poly(but, fill=C["acero_l"]); L.hatch(but, C["acero"], 7); L.poly(but, outline=C["acero_d"], w=1.6)
                # boca con el hueco de la forma de la cabeza
                L.poly([(X - 30, yb - 8), (X + 30, yb - 8), (X + 30, yb), (X - 30, yb)], fill=C["acero_l"], outline=C["acero_d"], w=1.4)
                L.poly([(X - 28, yb)] + [(X + 28 * math.cos(math.pi - math.pi * k / 20), yb - 18 * math.sin(math.pi * k / 20)) for k in range(21)], fill=CAV, outline=C["acero_d"], w=1.2)
                L.leader((X + 30, yb - 50), (X + 84, yb - 66), C["acero_d"])
                L.text(X + 90, yb - 66, t["buterola"], "cond", 16, C["acero_d"], "lm")

            # --- martillo ---
            if ver_m and ang_m is not None:
                cara_y = (yb - 80) if yb is not None else tope
                piv = martillo(L, X, cara_y, ang_m)
                L.text(piv[0] + 12, piv[1] + 4, t["martillo"], "cond", 16, C["goma_d"], "lm")
                if golpe:
                    for k in range(6):
                        ang = math.radians(200 + 28 * k)
                        L.line([(X + 36 * math.cos(ang), cara_y + 4 + 14 * math.sin(ang)), (X + 50 * math.cos(ang), cara_y + 4 + 22 * math.sin(ang))], C["rojo"], 2.4)

            # --- rótulos ---
            L.leader((X - 50, PB + 46 + off), (X - 90, PB + 46 + off), C["acero_d"])
            L.text(X - 96, PB + 46 + off, t["sufridera"], "cond", 16, C["acero_d"], "rm")
            L.text(400, PB + 14, t["chapas"], "cond", 16, C["acero_d"], "ra")
            if paso < 4:
                L.leader((X - 15, PT - 16 + off), (X - 90, PT - 40), C["azul_d"])
                L.text(X - 96, PT - 40, t["remache"], "cond", 16, C["azul_d"], "rm")
            else:
                L.leader((X - 20, PT - 8), (X - 90, PT - 40), C["azul_d"])
                L.text(X - 96, PT - 40, t["cab2"], "cond", 16, C["azul_d"], "rm")
                L.leader((X + 20, PB + 10), (X + 90, PB + 44), C["azul_d"])
                L.text(X + 96, PB + 44, t["cab1"], "cond", 16, C["azul_d"], "lm")

            pasos = t["mac_pasos"]
            panel_pasos(L, t, pasos, paso, t["mac_pie"])
            frames.append(L.fin()); dur.append(1100 if nombre_fase == "fin" and i == nf - 1 else 60)
    return guardar_gif(frames, dur, ruta)


TODOS = {
    "remache-pop": lambda r: pop(r, "es"), "remache-pop-eu": lambda r: pop(r, "eu"),
    "remache-macizo": lambda r: macizo(r, "es"), "remache-macizo-eu": lambda r: macizo(r, "eu"),
}

if __name__ == "__main__":
    salida = sys.argv[1]
    for n in sys.argv[2:] or TODOS.keys():
        print(n, TODOS[n](f"{salida}/{n}.gif"))
