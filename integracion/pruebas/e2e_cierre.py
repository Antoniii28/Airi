"""AIRI · Prueba de uso real del cierre: orden del menú y sección «Soporte».

Recorre AIRI como una persona en escritorio, tableta y móvil, en modo claro y oscuro:
  - Menú: «Chat con AIRI» justo después de «Inicio», «Soporte» al final, las demás secciones intactas; cada opción abre
    su sección, marca aria-selected y aria-current="page" solo en la activa y cierra el menú en pantallas pequeñas.
  - Soporte: guía, preguntas frecuentes, solución de problemas (chat, micrófono, voz y navegación), capacidades y
    versiones. Las capacidades se comparan con AIRICapacidades (la fuente única) y las versiones con cada módulo.
  - Preguntas que se abren con el teclado, índice que lleva a cada apartado sin quedar bajo el encabezado fijo,
    botones «Ir a…» que abren la sección y llevan el foco a su título, y mensaje propio de la mascota.
  - Sin contactos inventados (correos, teléfonos, enlaces externos), contraste WCAG AA, objetivos de al menos 24 px,
    foco visible, sin desplazamiento horizontal, sin errores de consola ni peticiones externas.

    python integracion/pruebas/e2e_cierre.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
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
ORDEN = ["inicio", "chat", "agua", "especies", "compatibilidad", "futuro", "soporte"]
ROTULOS = ["Inicio", "Chat con AIRI", "Parámetros del agua", "Fichas de especies", "Compatibilidad", "Próximas versiones", "Soporte"]
resultados = []


def comprobar(cond, nombre, detalle=""):
    resultados.append({"ok": bool(cond), "prueba": nombre, "detalle": "" if cond else str(detalle)[:300]})
    print(("OK    " if cond else "FALLA ") + nombre + ("" if cond else f"  {str(detalle)[:240]}"))
    return bool(cond)


ESTADO_MENU = r"""() => [...document.querySelectorAll('#menu-principal [data-tab]')].map(b => ({ tab: b.dataset.tab, texto: b.textContent.trim(),
  sel: b.getAttribute('aria-selected'), cur: b.getAttribute('aria-current') }))"""
VISIBLES = r"""() => [...document.querySelectorAll('main section')].filter(s => !s.classList.contains('hidden') && s.getClientRects().length).map(s => s.id)"""
CAPS = r"""() => { const C = AIRICapacidades, cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const esperado = {}, dom = {};
  for (const e of ['disponible', 'limitada', 'prevista', 'nunca']) {
    esperado[e] = C.deEstado(e).map(id => cap(C.texto(id)) + '.');
    dom[e] = [...document.querySelectorAll('#soporte-capacidades [data-estado="' + e + '"] li')].map(li => li.textContent);
  }
  return { esperado, dom, generado: document.getElementById('soporte-capacidades').getAttribute('data-generado') }; }"""
VERSIONES = r"""() => ({ dom: document.getElementById('soporte-versiones').innerText,
  // AIRIMascota no exporta su versión: Soporte la omite en vez de inventarla
  esperadas: [AIRIMotor.VERSION, AIRICapacidades.VERSION, AIRIExplicaciones.VERSION, AIRIResumen.VERSION],
  mascota: AIRIMascota.VERSION === undefined && !/Mascota:/.test(document.getElementById('soporte-versiones').innerText),
  fichas: AIRIFichasDatos.especies.length })"""
CHICOS = r"""() => [...document.querySelectorAll('#soporte button, #soporte summary, #soporte .soporte-indice a, #menu-principal button')]
  .filter(b => { const r = b.getBoundingClientRect(); return r.width && (r.height < 24 || r.width < 24); })
  .map(b => (b.textContent || '').trim().slice(0, 30) + ' ' + Math.round(b.getBoundingClientRect().height) + 'px')"""


def main():
    try: sys.stdout.reconfigure(errors="replace")   # consolas de Windows sin UTF-8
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
            ctx = nav.new_context(viewport={"width": w, "height": h}, has_touch=w < 900, is_mobile=w < 600)
            ctx.add_init_script("try{if(!sessionStorage.getItem('e2e')){localStorage.clear();localStorage.setItem('airi-tema','" +
                                ("dark" if tema == "oscuro" else "light") + "');sessionStorage.setItem('e2e','1')}}catch(e){}")
            externas = []
            ctx.route(re.compile(r"^https?://"), lambda r: (externas.append(r.request.url[:100]), r.abort()))
            pg = ctx.new_page(); errores = []
            pg.on("pageerror", lambda e: errores.append(str(e)[:200]))
            pg.on("console", lambda m: m.type == "error" and errores.append(m.text[:200]))
            pg.goto(URL); pg.wait_for_load_state("load"); pg.wait_for_timeout(700)
            movil = pg.locator("#menu-toggle").is_visible()

            def foto(nombre, completa=False):
                pg.screenshot(path=str(ev / f"cierre_{nombre}_{vista}_{tema}.jpg"), type="jpeg", quality=62, full_page=completa)

            def ir(tab):
                if pg.locator("#menu-toggle").is_visible():
                    if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                        pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                    pg.locator(f'nav [data-tab="{tab}"]').first.click()
                else:
                    pg.locator(f'nav [data-tab="{tab}"]').first.click()
                pg.wait_for_timeout(450)

            comprobar(pg.evaluate("document.documentElement.dataset.theme") == ("dark" if tema == "oscuro" else "light"), f"{P} tema aplicado")

            # ── Menú ──
            menu = pg.evaluate(ESTADO_MENU)
            comprobar([m["tab"] for m in menu] == ORDEN and [m["texto"] for m in menu] == ROTULOS,
                      f"{P} menú: Inicio, Chat con AIRI y después las demás secciones, con Soporte al final", menu)
            comprobar([m["tab"] for m in menu if m["cur"] == "page"] == ["inicio"] and [m["tab"] for m in menu if m["sel"] == "true"] == ["inicio"],
                      f"{P} al cargar, solo Inicio está marcada como actual", menu)
            if movil:
                pg.click("#menu-toggle"); pg.wait_for_timeout(450)
                foto("01_menu")
                orden_visual = pg.evaluate("[...document.querySelectorAll('#menu-principal [data-tab]')].map(b => [b.dataset.tab, Math.round(b.getBoundingClientRect().top)])")
                comprobar([t for t, _ in sorted(orden_visual, key=lambda x: x[1])] == ORDEN, f"{P} el menú lateral muestra el mismo orden", orden_visual)
                pg.keyboard.press("Escape"); pg.wait_for_timeout(450)
            else:
                foto("01_menu")
                orden_visual = pg.evaluate("[...document.querySelectorAll('#menu-principal [data-tab]')].map(b => [b.dataset.tab, Math.round(b.getBoundingClientRect().left), Math.round(b.getBoundingClientRect().top)])")
                comprobar([t for t, _, _ in sorted(orden_visual, key=lambda x: (x[2] // 20, x[1]))] == ORDEN,
                          f"{P} la barra de navegación muestra el mismo orden", orden_visual)
            for tab in ORDEN[1:] + ["inicio"]:
                ir(tab)
                m = pg.evaluate(ESTADO_MENU); vis = pg.evaluate(VISIBLES)
                ok = (vis == [tab] and [x["tab"] for x in m if x["cur"] == "page"] == [tab] and [x["tab"] for x in m if x["sel"] == "true"] == [tab]
                      and not pg.evaluate("document.body.classList.contains('menu-abierto')"))
                comprobar(ok, f"{P} «{ROTULOS[ORDEN.index(tab)]}» abre su sección, queda como actual y el menú se cierra", (vis, m))

            # ── Soporte ──
            ir("soporte")
            t = pg.inner_text("#soporte")
            for titulo in ["Guía de uso", "Preguntas frecuentes", "Solución de problemas", "Capacidades y limitaciones", "Sobre AIRI"]:
                comprobar(pg.locator("#soporte h3", has_text=titulo).count() == 1, f"{P} Soporte tiene el apartado «{titulo}»")
            problemas = pg.eval_on_selector_all("#soporte-problemas ~ details > summary", "l => l.map(s => s.textContent)")
            comprobar(problemas[:4] == ["Chat", "Micrófono («Hablar»)", "Voz", "Navegación y resultados"],
                      f"{P} solución de problemas del chat, el micrófono, la voz y la navegación", problemas)
            c = pg.evaluate(CAPS)
            comprobar(c["generado"] and c["dom"] == c["esperado"] and all(c["dom"][e] for e in c["dom"]),
                      f"{P} capacidades y limitaciones generadas con AIRICapacidades (idénticas, 4 grupos)", c)
            v = pg.evaluate(VERSIONES)
            comprobar(all(x and x in v["dom"] for x in v["esperadas"]) and str(v["fichas"]) in v["dom"] and v["mascota"],
                      f"{P} versiones de los módulos leídas de los módulos cargados", v)
            contactos = re.findall(r"[\w.+-]+@[\w-]+\.\w+|\+?\d[\d\s-]{8,}\d|https?://(?!127\.0\.0\.1)\S+", t)
            enlaces = pg.eval_on_selector_all("#soporte a[href]", "l => l.map(a => a.getAttribute('href'))")
            comprobar(not contactos and all(h.startswith("#soporte-") for h in enlaces),
                      f"{P} sin correos, teléfonos ni enlaces externos inventados", (contactos, enlaces))
            comprobar("no tiene un servicio de atención ni un canal de contacto propio" in t, f"{P} dice claramente que no hay servicio de atención")
            mensaje = pg.evaluate("(document.querySelector('.airi-m-flotante .airi-m-texto') || {}).textContent || ''")
            comprobar(mensaje == pg.evaluate("AIRIMascota.MENSAJES_PESTANA.soporte.texto") and len(mensaje) <= 230,
                      f"{P} la mascota da su mensaje propio al abrir Soporte", mensaje)
            pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(200)
            foto("02_soporte")

            # Preguntas con el teclado (Enter sobre el resumen abre y cierra)
            s = pg.locator("#soporte-preguntas ~ details > summary").first
            s.focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(150)
            abierta = pg.evaluate("document.querySelector('#soporte-preguntas ~ details').open")
            pg.keyboard.press("Enter"); pg.wait_for_timeout(150)
            cerrada = not pg.evaluate("document.querySelector('#soporte-preguntas ~ details').open")
            comprobar(abierta and cerrada, f"{P} las preguntas frecuentes se abren y cierran con el teclado")

            # Índice: cada enlace lleva a su apartado y el título no queda bajo el encabezado fijo
            tapados = []
            for href in enlaces:
                pg.evaluate("window.scrollTo(0, 0)")
                pg.click(f'#soporte .soporte-indice a[href="{href}"]'); pg.wait_for_timeout(500)
                r = pg.evaluate("h => { const e = document.querySelector(h).getBoundingClientRect(); const c = document.querySelector('header').getBoundingClientRect(); "
                                "const fijo = getComputedStyle(document.querySelector('header')).position; return [e.top, e.bottom, fijo === 'sticky' || fijo === 'fixed' ? c.bottom : 0, innerHeight]; }", href)
                if not (r[0] >= r[2] - 1 and r[0] < r[3]): tapados.append((href, [round(x) for x in r]))
            comprobar(not tapados, f"{P} el índice lleva a cada apartado y el título queda visible", tapados)

            # Abre todo para revisar contraste y tamaños
            pg.evaluate("document.querySelectorAll('#soporte details').forEach(d => d.open = true)"); pg.wait_for_timeout(200)
            contraste = pg.evaluate(CONTRASTE, "#soporte")
            comprobar(not contraste, f"{P} Soporte: texto legible (contraste WCAG AA)", contraste)
            chicos = pg.evaluate(CHICOS)
            comprobar(not chicos, f"{P} botones, enlaces y desplegables de al menos 24 px", chicos)
            ancho = pg.evaluate("[document.documentElement.scrollWidth, innerWidth]")
            comprobar(ancho[0] <= ancho[1], f"{P} sin desplazamiento horizontal", ancho)
            pg.locator("#soporte-problemas").scroll_into_view_if_needed(); pg.wait_for_timeout(200)
            foto("03_problemas")
            if vista == "escritorio" and tema == "claro":
                foto("04_soporte_completo", completa=True)

            # Foco visible con el tabulador real
            pg.locator("#soporte .soporte-ir").first.scroll_into_view_if_needed()
            pg.locator("#soporte .soporte-ir").first.focus(); pg.keyboard.press("Shift+Tab"); pg.keyboard.press("Tab")
            foco = pg.evaluate("(() => { const e = document.activeElement, s = getComputedStyle(e); return [e.className, s.outlineStyle, parseFloat(s.outlineWidth)]; })()")
            comprobar(foco[0] == "soporte-ir" and foco[1] != "none" and foco[2] >= 2, f"{P} foco visible en «Ir a…»", foco)

            # «Ir a…»: abre la sección y lleva el foco a su título
            pg.locator('#soporte .soporte-ir[data-ir="compatibilidad"]').click(); pg.wait_for_timeout(500)
            dest = pg.evaluate("[(document.activeElement || {}).textContent, [...document.querySelectorAll('#menu-principal [aria-current=\"page\"]')].map(b => b.dataset.tab)]")
            comprobar(pg.evaluate(VISIBLES) == ["compatibilidad"] and dest[1] == ["compatibilidad"] and
                      dest[0] == pg.inner_text("#compatibilidad h2"), f"{P} «Ir a Compatibilidad» abre la sección y lleva el foco a su título", dest)

            # Chat después de Inicio sigue funcionando (sin servidor: lo indica sin errores)
            ir("chat")
            comprobar(pg.is_visible("#airi-chat-input") and pg.inner_text("#airi-chat-estado").strip() != "",
                      f"{P} el chat se abre desde su nueva posición e indica su estado", pg.inner_text("#airi-chat-estado"))

            comprobar(not errores, f"{P} sin errores de consola", errores)
            comprobar(not externas, f"{P} sin peticiones externas", externas)
            ctx.close()
        nav.close()

    salida = ev / "resultados_e2e_cierre.json"
    salida.write_text(json.dumps(resultados, ensure_ascii=False, indent=1), encoding="utf-8")
    ok = sum(r["ok"] for r in resultados)
    print(f"\n{ok}/{len(resultados)} comprobaciones correctas")
    sys.exit(0 if ok == len(resultados) else 1)


if __name__ == "__main__":
    main()
