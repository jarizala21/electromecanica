"""GIF de uso de las herramientas: simulaciones/herramientas/<id>.gif

Cada escena es un archivo herramientas/gif/uso/<id>.js que dibuja en SVG (ver uso/comun.js).
Playwright (Chromium) saca los fotogramas y lib.guardar_gif los junta en un GIF ligero.
Los GIF no llevan texto: solo los números de los pasos, que se explican en la ficha.

Uso: python herramientas/gif/uso.py [id ...] [--hoja carpeta]
     sin id: hace todas las escenas.
     --hoja carpeta: guarda también <id>-hoja.png con fotogramas sueltos, para revisar el GIF."""
import io, os, sys
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from lib import guardar_gif

ESC = os.path.join(AQUI, "uso")
DEST = os.path.join(os.path.dirname(os.path.dirname(AQUI)), "simulaciones", "herramientas")
# Colores que no pueden faltar en la paleta del GIF (naranja, rojo, verde, azul, marino, chispa)
CLAVE = [(243, 146, 0), (198, 47, 47), (31, 138, 76), (47, 127, 208), (36, 45, 95), (255, 185, 56), (242, 195, 155)]


def hoja(frames, ruta, cada=5, col=5):
    """Hoja con uno de cada «cada» fotogramas, a media escala."""
    sel = frames[::cada]
    w, h = frames[0].size
    tw, th = w // 2, h // 2
    filas = (len(sel) + col - 1) // col
    im = Image.new("RGB", (col * tw + (col - 1) * 6, filas * th + (filas - 1) * 6), "white")
    for i, f in enumerate(sel):
        im.paste(f.resize((tw, th), Image.LANCZOS), ((i % col) * (tw + 6), (i // col) * (th + 6)))
    im.save(ruta)


def main():
    args = sys.argv[1:]
    carpeta_hoja = None
    if "--hoja" in args:
        k = args.index("--hoja")
        carpeta_hoja = args[k + 1]
        del args[k:k + 2]
    ids = args or sorted(f[:-3] for f in os.listdir(ESC) if f.endswith(".js") and not f.startswith("_") and f != "comun.js")
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        nav = pw.chromium.launch()
        pag = nav.new_page(viewport={"width": 520, "height": 330})
        errores = []
        pag.on("pageerror", lambda e: errores.append(str(e)))
        pag.on("console", lambda m: errores.append(m.text) if m.type == "error" else None)
        for id in ids:
            errores.clear()
            pag.goto("file:///" + os.path.join(ESC, "escena.html").replace("\\", "/"))
            info = pag.evaluate("id => cargar(id)", id)
            total = int(round(info["dur"] * info["fps"]))
            frames = []
            for k in range(total):
                pag.evaluate("t => pintar(t)", k / info["fps"])
                png = pag.screenshot(clip={"x": 0, "y": 0, "width": info["w"], "height": info["h"]})
                frames.append(Image.open(io.BytesIO(png)).convert("RGB"))
            if errores:
                print(f"{id}: ERRORES -> {errores[:3]}")
                continue
            dur = [round(1000 / info["fps"])] * total
            dur[-1] += round(info["fin"] * 1000)
            tam = guardar_gif(frames, dur, os.path.join(DEST, id + ".gif"), colores=info["colores"], extra=CLAVE)
            if carpeta_hoja:
                os.makedirs(carpeta_hoja, exist_ok=True)
                hoja(frames, os.path.join(carpeta_hoja, id + "-hoja.png"))
            print(f"{id:26s} {total:4d} fotogramas {tam / 1024:6.0f} KB")
        nav.close()


if __name__ == "__main__":
    main()
