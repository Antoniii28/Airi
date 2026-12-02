"""AIRI · Prueba de uso real de la galería de imágenes y del recorrido entre especies («Fichas de especies»).

Como una persona, en escritorio, tableta y móvil, en modo claro y oscuro:
  - La imagen de la ficha abre una vista ampliada con «Imagen i de n», flechas, botón de cierre, Escape y clic fuera.
  - La galería recorre las imágenes de las especies visibles en el orden del catálogo, de forma circular, y cada imagen
    corresponde a su especie (archivo, nombre y texto alternativo comparados con AIRIFichasDatos). En escritorio se
    recorren las 79 y se comprueba que todas cargan.
  - Con la galería abierta, ← y → cambian de imagen (no de especie). Al cerrarla, la ficha muestra la especie de la
    última imagen vista.
  - En la ficha: «Especie anterior» y «Especie siguiente», «Especie i de n», ← y → circulares y foco dentro de la ventana.
  - Las flechas no se interceptan en campos de texto. La búsqueda se conserva y limita la galería y el recorrido.
  - La galería cabe en la pantalla, los controles miden al menos 44 px y no tapan la imagen; contraste WCAG AA, foco
    visible, sin errores de consola ni peticiones externas.

    python integracion/pruebas/e2e_galeria.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
Capturas JPEG en documentacion/candidata-v2/evidencias/ (o --evidencias). Código 1 si algo falla.
"""
import argparse, json, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from e2e_candidata import CONTRASTE  # mismo criterio WCAG AA que la prueba general

RAIZ = Path(__file__).resolve().parents[2]
URL = (RAIZ / "interfaz" / "prototipo" / "index.html").as_uri()
VISTAS = [("escritorio", 1366, 900, "claro"), ("escritorio", 1366, 900, "oscuro"), ("tableta", 820, 1180, "claro"),
          ("movil", 390, 844, "claro"), ("movil", 390, 844, "oscuro")]
resultados = []


def comprobar(cond, nombre, detalle=""):
    resultados.append({"ok": bool(cond), "prueba": nombre, "detalle": "" if cond else str(detalle)[:300]})
    print(("OK    " if cond else "FALLA ") + nombre + ("" if cond else f"  {str(detalle)[:240]}"))
    return bool(cond)


# Estado de la galería comparado con los datos de la especie que dice mostrar
GALERIA = r"""() => { const g = document.querySelector('dialog.ficha-galeria'), i = g.querySelector('.galeria-img');
  const id = i.getAttribute('data-especie'), e = AIRIFichasDatos.especies.find(x => x.id === id);
  const nombre = (e.ficha_airi && e.ficha_airi.nombre_comun) || e.nombre_comun;
  return { abierta: g.open, id, posicion: g.querySelector('.galeria-posicion').textContent,
    archivoOk: i.getAttribute('src') === e.imagen.ruta_web, altOk: i.alt.startsWith(nombre) && i.alt.includes((e.ficha_airi && e.ficha_airi.nombre_cientifico) || e.nombre_cientifico),
    nombreOk: g.querySelector('.galeria-nombre').textContent === nombre, cargada: i.complete && i.naturalWidth > 0 }; }"""
FICHA = r"""() => { const d = document.querySelector('dialog.ficha-dialogo'); const p = d.querySelector('.ficha-posicion');
  return { abierta: d.open, titulo: (d.querySelector('h3') || {}).textContent, posicion: p ? p.textContent : null,
    foco: d.contains(document.activeElement), activo: document.activeElement && (document.activeElement.className || document.activeElement.tagName) }; }"""
ORDEN = r"""q => { const n = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return AIRIFichasDatos.especies.filter(e => n([e.nombre_comun, e.nombre_cientifico].concat(e.otros_nombres || []).join(' ')).includes(n(q)))
    .map(e => ({ id: e.id, nombre: (e.ficha_airi && e.ficha_airi.nombre_comun) || e.nombre_comun })); }"""
DENTRO = r"""() => { const r = e => e.getBoundingClientRect(), W = innerWidth, H = innerHeight;
  const fuera = [...document.querySelectorAll('dialog.ficha-galeria .galeria-img, dialog.ficha-galeria button:not([hidden]), dialog.ficha-galeria .galeria-posicion')]
    .filter(e => { const b = r(e); return b.left < -1 || b.top < -1 || b.right > W + 1 || b.bottom > H + 1; }).map(e => e.className);
  const chicos = [...document.querySelectorAll('dialog.ficha-galeria button:not([hidden])')].filter(e => r(e).width < 44 || r(e).height < 44).map(e => e.className);
  const img = r(document.querySelector('dialog.ficha-galeria .galeria-img'));
  const tapan = [...document.querySelectorAll('dialog.ficha-galeria button:not([hidden])')].filter(e => { const b = r(e);
    return b.left < img.right - 2 && b.right > img.left + 2 && b.top < img.bottom - 2 && b.bottom > img.top + 2; }).map(e => e.className);
  return { fuera, chicos, tapan, img: [Math.round(img.width), Math.round(img.height)] }; }"""
# Contraste del texto de la galería sobre el fondo del visor (el ::backdrop no está en el DOM)
CONTRASTE_GALERIA = r"""() => { const rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
  const lum = c => { const a = c.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
  const fondo = rgb(getComputedStyle(document.querySelector('dialog.ficha-galeria'), '::backdrop').backgroundColor);
  const malos = [];
  for (const s of ['.galeria-nombre', '.galeria-cientifico', '.galeria-credito', '.galeria-posicion']) {
    const e = document.querySelector('dialog.ficha-galeria ' + s), fg = rgb(getComputedStyle(e).color);
    const [a, b] = [lum(fg), lum(fondo)].sort((x, y) => y - x), k = (a + .05) / (b + .05); if (k < 4.5) malos.push(s + ' ' + k.toFixed(2));
  }
  for (const s of ['.galeria-cerrar', '.galeria-anterior']) {
    const e = document.querySelector('dialog.ficha-galeria ' + s), cs = getComputedStyle(e);
    const [a, b] = [lum(rgb(cs.color)), lum(rgb(cs.backgroundColor))].sort((x, y) => y - x), k = (a + .05) / (b + .05); if (k < 4.5) malos.push(s + ' ' + k.toFixed(2));
  }
  return { fondo, malos }; }"""


def main():
    try: sys.stdout.reconfigure(errors="replace")
    except Exception: pass
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default="/usr/bin/google-chrome")
    ap.add_argument("--evidencias", default=str(RAIZ / "documentacion" / "candidata-v2" / "evidencias"))
    args = ap.parse_args()
    ev = Path(args.evidencias); ev.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=args.chrome)
        for vista, w, h, tema in VISTAS:
            P = f"[{vista} · {tema}]"
            completa = vista == "escritorio" and tema == "claro"
            ctx = nav.new_context(viewport={"width": w, "height": h}, has_touch=w < 900, is_mobile=w < 600)
            ctx.add_init_script("try{if(!sessionStorage.getItem('e2e')){localStorage.clear();localStorage.setItem('airi-tema','" +
                                ("dark" if tema == "oscuro" else "light") + "');sessionStorage.setItem('e2e','1')}}catch(e){}")
            externas = []
            ctx.route(re.compile(r"^https?://"), lambda r: (externas.append(r.request.url[:100]), r.abort()))
            pg = ctx.new_page(); errores = []
            pg.on("pageerror", lambda e: errores.append(str(e)[:200]))
            pg.on("console", lambda m: m.type == "error" and errores.append(m.text[:200]))
            pg.goto(URL); pg.wait_for_load_state("load"); pg.wait_for_timeout(700)

            def foto(nombre):
                pg.screenshot(path=str(ev / f"galeria_{nombre}_{vista}_{tema}.jpg"), type="jpeg", quality=62)

            def ir(tab):
                if pg.locator("#menu-toggle").is_visible():
                    if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                        pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                pg.locator(f'nav [data-tab="{tab}"]').first.click(); pg.wait_for_timeout(450)

            def tecla(k, espera=120):
                pg.keyboard.press(k); pg.wait_for_timeout(espera)

            ir("especies")
            todas = pg.evaluate(ORDEN, "")
            n = len(todas)
            comprobar(n == 79 and pg.locator("#catalogo .ficha-abrir").count() == n, f"{P} catálogo completo ({n} especies)")

            # ── Ficha y recorrido entre especies ──
            pg.locator("#catalogo .ficha-abrir").first.click(); pg.wait_for_timeout(400)
            f = pg.evaluate(FICHA)
            comprobar(f["abierta"] and f["titulo"] == todas[0]["nombre"] and f["posicion"] == f"Especie 1 de {n}",
                      f"{P} la ficha muestra «Especie 1 de {n}» y su nombre", f)
            botones = pg.eval_on_selector_all("dialog.ficha-dialogo .ficha-nav", "l => l.map(b => b.getAttribute('aria-label'))")
            comprobar(botones == [f"Especie anterior: {todas[-1]['nombre']}", f"Especie siguiente: {todas[1]['nombre']}"],
                      f"{P} botones anterior/siguiente con nombres accesibles (circulares)", botones)
            foto("01_ficha")
            pg.locator('dialog.ficha-dialogo .ficha-nav[data-paso="1"]').click(); pg.wait_for_timeout(200)
            f = pg.evaluate(FICHA)
            comprobar(f["titulo"] == todas[1]["nombre"] and f["posicion"] == f"Especie 2 de {n}" and "ficha-nav" in str(f["activo"]),
                      f"{P} «Especie siguiente» pasa a la 2.ª y el foco sigue en el botón", f)
            pg.locator('dialog.ficha-dialogo .ficha-nav[data-paso="-1"]').click(); pg.wait_for_timeout(200)
            tecla("ArrowLeft")
            f = pg.evaluate(FICHA)
            comprobar(f["titulo"] == todas[-1]["nombre"] and f["posicion"] == f"Especie {n} de {n}" and f["foco"],
                      f"{P} ← desde la primera va a la última (circular) y el foco queda en la ventana", f)
            tecla("ArrowRight")
            f = pg.evaluate(FICHA)
            comprobar(f["titulo"] == todas[0]["nombre"] and f["posicion"] == f"Especie 1 de {n}", f"{P} → desde la última vuelve a la primera", f)
            anuncio = pg.inner_text("dialog.ficha-dialogo .ficha-anuncio")
            comprobar(anuncio == f"Especie 1 de {n}: {todas[0]['nombre']}", f"{P} el cambio de especie se anuncia a los lectores de pantalla", anuncio)
            # Con modificadores no se intercepta
            tecla("Shift+ArrowRight")
            comprobar(pg.evaluate(FICHA)["titulo"] == todas[0]["nombre"], f"{P} Mayús+→ no cambia de especie")

            # ── Galería ──
            pg.locator("dialog.ficha-dialogo .ficha-ampliar").click(); pg.wait_for_timeout(400)
            g = pg.evaluate(GALERIA)
            comprobar(g["abierta"] and g["id"] == todas[0]["id"] and g["posicion"] == f"Imagen 1 de {n}" and g["archivoOk"] and g["altOk"] and g["nombreOk"],
                      f"{P} la imagen abre la galería en «Imagen 1 de {n}» con la imagen, el nombre y el texto alternativo correctos", g)
            comprobar("galeria-cerrar" in (pg.evaluate("document.activeElement.className") or ""), f"{P} el foco pasa al botón «Cerrar galería»")
            lay = pg.evaluate(DENTRO)
            comprobar(not lay["fuera"] and not lay["chicos"] and not lay["tapan"] and lay["img"][0] > 150,
                      f"{P} la galería cabe en la pantalla, controles de 44 px que no tapan la imagen", lay)
            c = pg.evaluate(CONTRASTE_GALERIA)
            comprobar(not c["malos"], f"{P} galería: texto y controles con contraste WCAG AA", c)
            foto("02_galeria")
            pg.click("dialog.ficha-galeria .galeria-siguiente"); pg.wait_for_timeout(200)
            g = pg.evaluate(GALERIA)
            comprobar(g["id"] == todas[1]["id"] and g["posicion"] == f"Imagen 2 de {n}" and g["archivoOk"], f"{P} flecha «siguiente» → imagen 2 de la especie 2", g)
            tecla("ArrowRight")
            g = pg.evaluate(GALERIA)
            comprobar(g["id"] == todas[2]["id"] and g["posicion"] == f"Imagen 3 de {n}" and pg.evaluate(FICHA)["titulo"] == todas[0]["nombre"],
                      f"{P} con la galería abierta, → cambia de imagen y no de especie", (g, pg.evaluate(FICHA)["titulo"]))
            tecla("ArrowLeft"); tecla("ArrowLeft"); tecla("ArrowLeft")
            g = pg.evaluate(GALERIA)
            comprobar(g["id"] == todas[-1]["id"] and g["posicion"] == f"Imagen {n} de {n}" and g["archivoOk"], f"{P} ← desde la primera imagen va a la última (circular)", g)
            pg.click("dialog.ficha-galeria .galeria-siguiente"); pg.wait_for_timeout(200)
            g = pg.evaluate(GALERIA)
            comprobar(g["id"] == todas[0]["id"] and g["posicion"] == f"Imagen 1 de {n}", f"{P} → desde la última vuelve a la primera", g)

            if completa:  # todas las imágenes, en orden, cada una con su especie y cargada
                malos = []
                for k in range(n):
                    g = pg.evaluate(GALERIA)
                    if not (g["id"] == todas[k]["id"] and g["posicion"] == f"Imagen {k + 1} de {n}" and g["archivoOk"] and g["altOk"] and g["nombreOk"]):
                        malos.append((k, g))
                    tecla("ArrowRight", 60)
                pg.wait_for_timeout(300)
                cargadas = []
                for k in range(n):  # tras el recorrido, cada imagen debe haberse cargado: se revisa una a una
                    pg.evaluate("i => { const e = AIRIFichasDatos.especies.find(x => x.id === i); document.querySelector('.galeria-img').src = e.imagen.ruta_web; }", todas[k]["id"])
                    pg.wait_for_function("() => document.querySelector('.galeria-img').complete", timeout=5000)
                    if not pg.evaluate("document.querySelector('.galeria-img').naturalWidth > 0"): cargadas.append(todas[k]["id"])
                comprobar(not malos, f"{P} recorrido completo: las {n} imágenes en el orden del catálogo, cada una con su especie", malos[:3])
                comprobar(not cargadas, f"{P} las {n} imágenes cargan", cargadas[:5])
                pg.evaluate("() => {}")
                # vuelve a un estado conocido
                pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
                pg.locator("dialog.ficha-dialogo .ficha-ampliar").click(); pg.wait_for_timeout(300)

            # Clic en la imagen no cierra; clic fuera sí
            pg.locator("dialog.ficha-galeria .galeria-img").click(); pg.wait_for_timeout(150)
            comprobar(pg.evaluate(GALERIA)["abierta"], f"{P} un clic sobre la imagen no cierra la galería")
            tecla("ArrowRight", 200)
            visto = pg.evaluate(GALERIA)["id"]
            pg.mouse.click(12, h // 2 if vista != "movil" else 30); pg.wait_for_timeout(300)
            f = pg.evaluate(FICHA)
            comprobar(not pg.evaluate(GALERIA)["abierta"] and f["abierta"] and f["titulo"] == next(x["nombre"] for x in todas if x["id"] == visto)
                      and "ficha-ampliar" in str(f["activo"]),
                      f"{P} un clic fuera cierra solo la galería; la ficha muestra la especie vista y el foco vuelve a su imagen", (visto, f))
            # Escape cierra la galería y no la ficha
            pg.locator("dialog.ficha-dialogo .ficha-ampliar").click(); pg.wait_for_timeout(300)
            tecla("Escape", 300)
            comprobar(not pg.evaluate(GALERIA)["abierta"] and pg.evaluate(FICHA)["abierta"], f"{P} Escape cierra la galería y deja la ficha abierta")
            # Botón visible de cierre
            pg.locator("dialog.ficha-dialogo .ficha-ampliar").click(); pg.wait_for_timeout(300)
            pg.click("dialog.ficha-galeria .galeria-cerrar"); pg.wait_for_timeout(300)
            comprobar(not pg.evaluate(GALERIA)["abierta"] and pg.evaluate(FICHA)["abierta"], f"{P} el botón «Cerrar galería» la cierra")
            # Foco visible con el tabulador en la ficha
            pg.locator("dialog.ficha-dialogo .ficha-ampliar").focus(); pg.keyboard.press("Shift+Tab"); pg.keyboard.press("Tab")
            foco = pg.evaluate("(() => { const e = document.activeElement, s = getComputedStyle(e); return [e.className, s.outlineStyle, parseFloat(s.outlineWidth)]; })()")
            comprobar(foco[0] == "ficha-ampliar" and foco[1] != "none" and foco[2] >= 2, f"{P} foco visible en la imagen ampliable", foco)
            contraste = pg.evaluate(CONTRASTE, "dialog.ficha-dialogo")
            comprobar(not contraste, f"{P} ficha con recorrido: contraste WCAG AA", contraste)
            chicos = pg.eval_on_selector_all("dialog.ficha-dialogo .ficha-nav, dialog.ficha-dialogo .ficha-cerrar", "l => l.filter(b => b.getBoundingClientRect().height < 24).map(b => b.className)")
            comprobar(not chicos, f"{P} controles de la ficha de al menos 24 px", chicos)
            # Escape cierra la ficha y el foco vuelve a la tarjeta de la especie que se estaba viendo
            actual = pg.evaluate("document.querySelector('dialog.ficha-dialogo h3').textContent")
            tecla("Escape", 300)
            act = pg.evaluate("[document.activeElement.className, document.activeElement.getAttribute('aria-label')]")
            comprobar(not pg.evaluate(FICHA)["abierta"] and act[0] == "ficha-abrir" and act[1] == f"Ver ficha de {actual}",
                      f"{P} Escape cierra la ficha y el foco vuelve a la tarjeta de la especie vista", act)

            # ── Campos de texto: las flechas mueven el cursor y no abren ni cambian nada ──
            pg.fill("#buscar", "payaso"); pg.wait_for_timeout(300)
            pg.focus("#buscar"); pg.keyboard.press("End"); tecla("ArrowLeft"); tecla("ArrowLeft")
            cursor = pg.evaluate("document.getElementById('buscar').selectionStart")
            comprobar(cursor == 4 and not pg.evaluate(FICHA)["abierta"] and not pg.evaluate(GALERIA)["abierta"],
                      f"{P} en el buscador, ← mueve el cursor y no abre ni cambia fichas", cursor)
            filtradas = pg.evaluate(ORDEN, "payaso")
            m = len(filtradas)
            comprobar(m >= 2 and pg.locator("#catalogo .ficha-abrir").count() == m, f"{P} la búsqueda «payaso» muestra {m} fichas")
            pg.locator("#catalogo .ficha-abrir").nth(m - 1).click(); pg.wait_for_timeout(400)
            f = pg.evaluate(FICHA)
            comprobar(f["posicion"] == f"Especie {m} de {m}" and f["titulo"] == filtradas[-1]["nombre"], f"{P} con búsqueda, el recorrido usa solo las fichas encontradas", f)
            tecla("ArrowRight")
            comprobar(pg.evaluate(FICHA)["titulo"] == filtradas[0]["nombre"], f"{P} con búsqueda, → desde la última vuelve a la primera encontrada")
            pg.locator("dialog.ficha-dialogo .ficha-ampliar").click(); pg.wait_for_timeout(300)
            g = pg.evaluate(GALERIA)
            comprobar(g["posicion"] == f"Imagen 1 de {m}", f"{P} con búsqueda, la galería recorre solo esas {m} imágenes", g)
            if vista == "movil" or tema == "oscuro": foto("03_galeria_busqueda")
            tecla("Escape", 300); tecla("Escape", 300)
            comprobar(pg.input_value("#buscar") == "payaso" and pg.locator("#catalogo .ficha-abrir").count() == m,
                      f"{P} al cerrar se conservan la búsqueda y el catálogo filtrado")
            pg.fill("#buscar", ""); pg.wait_for_timeout(200)
            # Fuera de una ficha, las flechas no hacen nada
            pg.locator("#buscar").blur(); tecla("ArrowRight")
            comprobar(not pg.evaluate(FICHA)["abierta"], f"{P} sin ficha abierta, las flechas no abren nada")
            ancho = pg.evaluate("[document.documentElement.scrollWidth, innerWidth]")
            comprobar(ancho[0] <= ancho[1], f"{P} sin desplazamiento horizontal", ancho)
            comprobar(not errores, f"{P} sin errores de consola", errores)
            comprobar(not externas, f"{P} sin peticiones externas", externas)
            ctx.close()
        nav.close()

    salida = ev / "resultados_e2e_galeria.json"
    salida.write_text(json.dumps(resultados, ensure_ascii=False, indent=1), encoding="utf-8")
    ok = sum(r["ok"] for r in resultados)
    print(f"\n{ok}/{len(resultados)} comprobaciones correctas")
    sys.exit(0 if ok == len(resultados) else 1)


if __name__ == "__main__":
    main()
