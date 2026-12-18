"""Pasa los textos de una ficha (HTML) a su archivo de textos/, en «contenido».
HERRAMIENTA DE MIGRACIÓN: se usa una vez por ficha, al pasarla a la forma nueva.

Uso (desde la carpeta de la app):   python herramientas/pasar_a_contenido.py electrica magnitudes-electricas

Qué hace:
  · <p class="es">…</p><p class="eu">…</p>   → <p data-texto="pestaña.textoN"></p>
  · data-es="…" data-eu="…"                   → data-texto="pestaña.etiquetaN"   (y data-tit-es/eu → data-texto-tit)
  · en el JS: T("…", "…")                     → C("simulador.clave")
              es: "…", eu: "…"                → es: C.es("datos.clave"), eu: C.eu("datos.clave")
  · añade <script src="contenido/<ficha>.js"> antes de ficha.js
  · añade «contenido: { … }» al final de textos/<área>/<ficha>.js
Lo que no sabe pasar solo lo apunta en «REVISAR A MANO» (no lo toca).
"""
import html as H
import json
import os
import re
import sys
import unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
revisar = []

# Tipo de texto según la etiqueta (para el nombre de la clave)
TIPO = {"h1": "titulo", "h2": "titulo", "h3": "titulo", "h4": "titulo", "h5": "titulo",
        "p": "texto", "div": "texto", "blockquote": "texto", "figcaption": "pie",
        "li": "punto", "td": "celda", "th": "celda", "button": "boton", "option": "opcion",
        "text": "dibujo", "tspan": "dibujo", "summary": "titulo", "caption": "titulo"}


def tipo(etq):
    return TIPO.get(etq.lower(), "etiqueta")


def slug(s, n=4):
    s = re.sub(r"<[^>]+>", " ", s)
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    pal = re.findall(r"[a-z0-9]+", s)
    k = "_".join(pal[:n]) or "texto"
    return "t_" + k if k[0].isdigit() else k


def cierre(doc, etq, desde):
    """Posición justo después del cierre </etq> que corresponde a la etiqueta abierta antes de «desde»."""
    pat = re.compile(r"<(/?)" + etq + r"\b[^>]*?(/?)>", re.I)
    nivel = 1
    for m in pat.finditer(doc, desde):
        if m.group(1):
            nivel -= 1
        elif not m.group(2):
            nivel += 1
        if nivel == 0:
            return m.start(), m.end()
    raise ValueError(f"sin cierre para <{etq}> en {desde}")


def marcas(s):
    """HTML interior de un bloque → texto con marcas sencillas."""
    s = re.sub(r"\s+", " ", s).strip()
    for ch in ("*", "[", "]"):
        if ch in re.sub(r"<[^>]+>", "", s):
            revisar.append(f"el texto lleva «{ch}», que es una marca: «{s[:70]}…»")
    s = re.sub(r"<b>([^<*\n]+)</b>", r"*\1*", s)
    s = re.sub(r"<strong>([^<*\n]+)</strong>", r"*\1*", s)
    s = re.sub(r'<span class="clave">([^<\[\]\n]+)</span>', r"[\1]", s)
    s = re.sub(r"(^|[\s(«¡¿])<i>([^<_\n]+)</i>", r"\1_\2_", s)
    return s


def atributo(v):
    v = H.unescape(v)
    if "<" in v or "&" in v:
        v = H.escape(v, quote=False)
    return v


def literal(crudo):
    if crudo[0] == "'":
        crudo = '"' + crudo[1:-1].replace("\\'", "'").replace('"', '\\"') + '"'
    return json.loads(crudo)


LIT = r'''("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')'''


# ---------- pequeño lector de JavaScript (salta textos entre comillas y comentarios) ----------
def saltar(code, j):
    """Si en j empieza un texto o un comentario, devuelve la posición justo después; si no, None."""
    ch = code[j]
    if ch in "\"'`":
        k = j + 1
        while k < len(code) and code[k] != ch:
            k += 2 if code[k] == "\\" else 1
        return k + 1
    if code.startswith("//", j):
        k = code.find("\n", j)
        return len(code) if k < 0 else k
    if code.startswith("/*", j):
        k = code.find("*/", j + 2)
        return len(code) if k < 0 else k + 2
    return None


def emparejar(code, i):
    """i = posición de «(»; devuelve la del «)» que lo cierra."""
    nivel, j = 0, i
    while j < len(code):
        s = saltar(code, j)
        if s is not None:
            j = s
            continue
        if code[j] in "([{":
            nivel += 1
        elif code[j] in ")]}":
            nivel -= 1
            if nivel == 0:
                return j
        j += 1
    return len(code)


def trocear_nivel(s, sep):
    partes, nivel, ini, j = [], 0, 0, 0
    while j < len(s):
        k = saltar(s, j)
        if k is not None:
            j = k
            continue
        if s[j] in "([{":
            nivel += 1
        elif s[j] in ")]}":
            nivel -= 1
        elif s[j] == sep and nivel == 0:
            partes.append(s[ini:j])
            ini = j + 1
        j += 1
    partes.append(s[ini:])
    return partes


def es_lit(p):
    return re.fullmatch(LIT, p.strip()) is not None


def convertir_T(code, clave):
    """T("…", "…") → C("clave");  T("Tienes " + n + " puntos", n + " puntu") → C("clave", { n: n })."""
    sal, pos = [], 0
    for m in re.finditer(r"\bT\(", code):
        if m.start() < pos:
            continue
        j = emparejar(code, m.end() - 1)
        args = trocear_nivel(code[m.end():j], ",")
        nuevo = None
        if len(args) == 2:
            pes = [p.strip() for p in trocear_nivel(args[0], "+")]
            peu = [p.strip() for p in trocear_nivel(args[1], "+")]
            exp_es = [p for p in pes if not es_lit(p)]
            exp_eu = [p for p in peu if not es_lit(p)]
            seguro = all(len(x) < 2 or es_lit(x[0]) or es_lit(x[1]) for x in (pes, peu))   # sin sumas de números al principio
            # d.es ↔ d.eu  o  x[0] ↔ x[1]: es un mismo hueco que lleva un texto bilingüe → T(d.es, d.eu)
            def norm(e, idi):
                return re.sub(r"\.%s\b" % idi, ".@", re.sub(r"\[%d\]$" % (0 if idi == "es" else 1), "[@]", e))
            n_es = {norm(e, "es"): e for e in exp_es}
            n_eu = {norm(e, "eu"): e for e in exp_eu}
            if not exp_es and not exp_eu:
                nuevo = f'C("{clave(literal(pes[0]) if len(pes) == 1 else "".join(literal(p) for p in pes), "".join(literal(p) for p in peu))}")'
            elif sorted(n_es) == sorted(n_eu) and len(n_es) == len(exp_es) == len(exp_eu) and seguro:
                nombres, valores, n, nt = {}, {}, 1, 1
                for k in n_es:
                    e = n_es[k]
                    if "@" in k:                                   # texto bilingüe dentro de la frase
                        nombres[k] = "texto" if nt == 1 else f"texto{nt}"
                        valores[k] = f"T({n_es[k]}, {n_eu[k]})"
                        nt += 1
                    elif re.fullmatch(r"[A-Za-z_$][\w$]*", e) and e not in nombres.values():
                        nombres[k], valores[k] = e, e
                    else:
                        nombres[k], valores[k] = f"n{n}", e
                        n += 1
                t_es = "".join(literal(p) if es_lit(p) else "{" + nombres[norm(p, "es")] + "}" for p in pes)
                t_eu = "".join(literal(p) if es_lit(p) else "{" + nombres[norm(p, "eu")] + "}" for p in peu)
                datos = ", ".join(f"{nombres[k]}: {valores[k]}" for k in nombres)
                nuevo = f'C("{clave(t_es, t_eu)}", {{ {datos} }})'
        if nuevo:
            sal.append(code[pos:m.start()])
            sal.append(nuevo)
            pos = j + 1
    sal.append(code[pos:])
    return "".join(sal)


def parece_texto(s):
    t = re.sub(r"<[^>]+>", "", s).strip()
    if len(t) < 2 or not re.search(r"[A-Za-zÁÉÍÓÚÑÜáéíóúñü]", t):
        return False
    if re.fullmatch(r"[a-z0-9_\-.:#/%()]+", t):        # ids, clases, colores, unidades…
        return False
    return " " in t or re.search(r"[ÁÉÍÓÚÑÜáéíóúñü¿¡]", t) or t[0].isupper()


def convertir_parejas(code, clave):
    """["castellano", "euskara"] o f("castellano", "euskara") → C.es("clave"), C.eu("clave")."""
    lits, j = [], 0
    while j < len(code):
        k = saltar(code, j)
        if k is not None:
            if code[j] in "\"'":
                lits.append((j, k))
            j = k
            continue
        j += 1
    cambios, i = [], 0
    while i < len(lits) - 1:
        (a1, b1), (a2, b2) = lits[i], lits[i + 1]
        antes = code[:a1].rstrip()[-1:]
        despues = code[b2:].lstrip()[:1]
        if re.fullmatch(r"\s*,\s*", code[b1:a2]) and antes in "[(," and despues in "]),":
            es, eu = literal(code[a1:b1]), literal(code[a2:b2])
            if parece_texto(es) and parece_texto(eu):
                k = clave(es, eu)
                cambios.append((a1, b2, f'C.es("{k}"), C.eu("{k}")'))
                i += 2
                continue
        i += 1
    for a, b, t in reversed(cambios):
        code = code[:a] + t + code[b:]
    return code


def main(area, nombre):
    ruta_html = os.path.join(RAIZ, "simulaciones", area, nombre + ".html")
    ruta_txt = os.path.join(RAIZ, "textos", area, nombre + ".js")
    with open(ruta_html, encoding="utf-8") as f:
        doc = f.read()
    if "data-texto=" in doc:
        print("Esta ficha ya está pasada.")
        return 1


    # zonas de <script> (dentro no se tocan las etiquetas HTML)
    scripts = [(m.start(1), m.end(1)) for m in re.finditer(r"<script\b[^>]*>(.*?)</script>", doc, re.S | re.I) if m.group(1).strip()]
    def en_script(p):
        return any(a <= p < b for a, b in scripts)

    # pestañas: data-tab y su extensión
    paneles = []
    for m in re.finditer(r'<section\b[^>]*\bclass="[^"]*\bpanel\b[^"]*"[^>]*>', doc):
        tab = re.search(r'data-tab="([^"]+)"', m.group())
        if not tab:
            continue
        tab = tab.group(1)
        fin = cierre(doc, "section", m.end())[1]
        paneles.append((m.start(), fin, tab, m))
    def pestana(p):
        for a, b, tab, _ in paneles:
            if a <= p < b:
                return tab
        return "cabecera" if paneles else "ficha"

    cambios = []      # (inicio, fin, texto nuevo, grupo, tipo, es, eu)
    ocupado = []

    # 1) parejas  <x class="es">…</x><x class="eu">…</x>
    abre = re.compile(r'<(\w+)\b([^>]*?)\bclass="([^"]*)"([^>]*)>')
    for m in abre.finditer(doc):
        if en_script(m.start()) or "es" not in m.group(3).split():
            continue
        etq = m.group(1)
        ini_c, fin_es = cierre(doc, etq, m.end())
        es_html = doc[m.end():ini_c]
        m2 = abre.match(doc, fin_es + len(doc[fin_es:]) - len(doc[fin_es:].lstrip()))
        if not m2 or m2.group(1) != etq or "eu" not in m2.group(3).split():
            revisar.append(f"bloque en castellano sin su pareja en euskera justo después: «{re.sub(r'<[^>]+>', '', es_html).strip()[:60]}»")
            continue
        ini_c2, fin_eu = cierre(doc, etq, m2.end())
        eu_html = doc[m2.end():ini_c2]
        clases = " ".join(c for c in m.group(3).split() if c != "es")
        attrs = m.group(2) + (f' class="{clases}"' if clases else "") + m.group(4)
        attrs = re.sub(r"\s+", " ", attrs).rstrip()
        cambios.append([m.start(), fin_eu, (etq, attrs), pestana(m.start()), tipo(etq), marcas(es_html), marcas(eu_html)])
        ocupado.append((m.start(), fin_eu))

    def libre(p):
        return not any(a <= p < b for a, b in ocupado)

    # 2) atributos data-es / data-eu (y data-tit-es / data-tit-eu) fuera de los scripts
    etiqueta = re.compile(r"<(\w+)\b[^>]*>")
    for m in etiqueta.finditer(doc):
        t = m.group()
        if en_script(m.start()) or ("data-es=" not in t and "data-tit-es=" not in t):
            continue
        if not libre(m.start()):
            revisar.append(f"etiqueta con data-es dentro de un bloque es/eu: {t[:80]}")
            continue
        nuevo = t
        for pre, attr in (("data-tit-", "data-texto-tit"), ("data-", "data-texto")):
            a = re.search(pre + r'es="([^"]*)"', nuevo)
            b = re.search(pre + r'eu="([^"]*)"', nuevo)
            if not a:
                continue
            es, eu = atributo(a.group(1)), atributo(b.group(1)) if b else None
            if eu is None:
                revisar.append(f"data-es sin data-eu: {t[:80]}")
                eu = es
            es_panel = attr == "data-texto" and re.search(r'class="[^"]*\bpanel\b', t)
            grupo = pestana(m.start())
            tp = "pestana" if es_panel else ("aviso" if attr == "data-texto-tit" else tipo(m.group(1)))
            cambios.append([m.start() + a.start(), m.start() + a.start() + 1, None, grupo, tp, es, eu, (pre, attr, m.start(), m.end())])
            nuevo = nuevo.replace(a.group(), "\x00", 1)
            if b:
                nuevo = nuevo.replace(b.group(), "", 1)

    # nombres de clave por pestaña y tipo, en el orden del documento
    cambios.sort(key=lambda c: c[0])
    cuenta, grupos = {}, {}
    for c in cambios:
        g, tp = c[3], c[4]
        if tp == "pestana":
            clave = "pestana"
        else:
            cuenta[(g, tp)] = cuenta.get((g, tp), 0) + 1
            clave = f"{tp}{cuenta[(g, tp)]}"
        c.append(f"{g}.{clave}")
        grupos.setdefault(g, []).append((clave, c[5], c[6]))

    # aplicar en el HTML: primero los atributos (por etiqueta), luego los bloques, de atrás adelante
    etqs = {}
    for c in cambios:
        if c[2] is None:
            pre, attr, a, b = c[7]
            etqs.setdefault((a, b), []).append((pre, attr, c[-1]))
    nuevo_doc = doc
    reemplazos = []
    for (a, b), lista in etqs.items():
        t = doc[a:b]
        for pre, attr, clave in lista:
            t = re.sub(pre + r'es="[^"]*"', f'{attr}="{clave}"', t, count=1)
            t = re.sub(r"\s" + pre + r'eu="[^"]*"', "", t, count=1)
        reemplazos.append((a, b, t))
    for c in cambios:
        if c[2] is not None:
            etq, attrs = c[2]
            reemplazos.append((c[0], c[1], f'<{etq}{attrs} data-texto="{c[-1]}"></{etq}>'))
    for a, b, t in sorted(reemplazos, key=lambda r: -r[0]):
        nuevo_doc = nuevo_doc[:a] + t + nuevo_doc[b:]

    # 3) en los scripts: T("…","…")  y  es: "…", eu: "…"
    sim, datos, vistos = [], [], {}
    def clave_js(grupo, lista, es, eu):
        if (grupo, es, eu) in vistos:
            return vistos[(grupo, es, eu)]
        base = slug(es)
        k, n = base, 2
        while any(x[0] == k for x in lista):
            k, n = f"{base}_{n}", n + 1
        lista.append((k, es, eu))
        vistos[(grupo, es, eu)] = f"{grupo}.{k}"
        return f"{grupo}.{k}"
    def en_scripts(texto, fn):
        partes, ult = [], 0
        for m in re.finditer(r"(<script\b[^>]*>)(.*?)(</script>)", texto, re.S | re.I):
            partes.append(texto[ult:m.start(2)])
            partes.append(fn(m.group(2)))
            ult = m.end(2)
        partes.append(texto[ult:])
        return "".join(partes)
    def js(code):
        code = convertir_T(code, lambda es, eu: clave_js("simulador", sim, es, eu))
        # es: "…", eu: "…"   (y con prefijo: tes: "…", teu: "…")
        code = re.sub(r"\b(\w*)es\s*:\s*" + LIT + r"\s*,\s*\1eu\s*:\s*" + LIT,
                      lambda m: (lambda k: f'{m.group(1)}es: C.es("{k}"), {m.group(1)}eu: C.eu("{k}")')(clave_js("datos", datos, literal(m.group(2)), literal(m.group(3)))), code)
        code = convertir_parejas(code, lambda es, eu: clave_js("datos", datos, es, eu))
        for m in re.finditer(r"\bT\(", code):
            j = emparejar(code, m.end() - 1)
            args = [a.strip() for a in trocear_nivel(code[m.end():j], ",")]
            simple = r"[A-Za-z_$][\w$.]*(\[[\w$.\]\[]+\])*"
            if len(args) == 2 and all(re.fullmatch(simple, a) for a in args):
                continue   # T(a.es, a.eu), T(x[0], x[1])…: lee textos que ya vienen de «contenido» (o no: mirar)
            revisar.append(f"JS: T(…) que no son dos textos fijos: {code[m.start():m.start() + 90]!r}")
        for pat, que in ((r"data-(?:tit-)?es=", "crea HTML con data-es"), (r'class=\\?["\'][^"\']*\bes\b', "crea HTML con class=\"es\""),
                         (r"getAttribute\(\s*[\"']data-e[su]|dataset\.e[su]\b|\[data-es\]", "lee data-es / data-eu")):
            for m in re.finditer(pat, code):
                revisar.append(f"JS {que}: {code[max(0, m.start() - 30):m.start() + 70]!r}")
        return code
    nuevo_doc = en_scripts(nuevo_doc, js)
    if sim:
        grupos["simulador"] = sim
    if datos:
        grupos["datos"] = datos

    # 4) cargar el contenido antes de ficha.js
    cargar = f'<script src="contenido/{nombre}.js"></script>\n<script src="../comun/textos.js"></script>\n'
    if '<script src="../comun/ficha.js">' in nuevo_doc:
        nuevo_doc = nuevo_doc.replace('<script src="../comun/ficha.js">', cargar + '<script src="../comun/ficha.js">', 1)
    else:   # ficha sin ficha.js: antes de su primer <script>; su función de idioma tiene que llamar a ponerTextos()
        nuevo_doc = re.sub(r"<script>", lambda m: cargar + m.group(), nuevo_doc, count=1)
        revisar.append("ficha sin ficha.js: llama a ponerTextos() donde la ficha cambia el idioma")

    # 5) escribir «contenido» en el archivo de textos
    nombres = {"cabecera": "Cabecera (arriba de la ficha)", "ficha": "Textos de la ficha", "simulador": "Textos del simulador y de los dibujos (sin marcas * ni [ ])",
               "datos": "Textos de las listas que usa el simulador (sin marcas * ni [ ])"}
    for a, b, tab, m in paneles:
        n = re.search(r'data-es="([^"]*)"', m.group())
        nombres[tab] = "PESTAÑA " + str([p[2] for p in paneles].index(tab) + 1) + " · " + (H.unescape(n.group(1)) if n else tab)
    orden = ["cabecera", "ficha"] + [p[2] for p in paneles] + ["simulador", "datos"]
    q = lambda s: json.dumps(s, ensure_ascii=False)
    lineas = ["",
              "  /* ===== CONTENIDO DE LAS PESTAÑAS =====",
              "     Cada texto tiene su castellano (es) y su euskera (eu). Cambia solo lo que hay entre comillas.",
              "     Marcas:  *negrita*   [palabra clave]   _cursiva_",
              "     Lo que va entre llaves, como {n1} o {aciertos}, lo rellena la ficha (un número…): déjalo tal cual.",
              "     No cambies los nombres de la izquierda (texto1, etiqueta2…): los usa la ficha. */",
              "  contenido: {"]
    for g in orden:
        if g not in grupos:
            continue
        lineas.append(f"    /* ----- {nombres.get(g, g)} ----- */")
        lineas.append(f"    {q(g)}: {{")
        for clave, es, eu in grupos[g]:
            lineas.append(f"      {clave}: {{ es: {q(es)},")
            lineas.append(f"      {' ' * len(clave)}    eu: {q(eu)} }},")
        lineas[-1] = lineas[-1].rstrip(",")
        lineas.append("    },")
    lineas[-1] = "    }"
    lineas.append("  }")
    with open(ruta_txt, encoding="utf-8-sig") as f:
        txt = f.read()
    m = re.search(r"\}\s*\)\s*;?\s*$", txt)
    antes = txt[:m.start()].rstrip()
    sep = "" if antes.endswith(",") else ","
    txt = antes + sep + "\n" + "\n".join(lineas) + "\n});\n"

    with open(ruta_html, "w", encoding="utf-8", newline="") as f:
        f.write(nuevo_doc)
    with open(ruta_txt, "w", encoding="utf-8", newline="\n") as f:
        f.write(txt)
    n = sum(len(v) for v in grupos.values())
    print(f"{area}/{nombre}: {n} textos pasados a textos/{area}/{nombre}.js")
    if revisar:
        print("REVISAR A MANO:")
        for r in revisar:
            print("  -", r)
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main(sys.argv[1], sys.argv[2]))
