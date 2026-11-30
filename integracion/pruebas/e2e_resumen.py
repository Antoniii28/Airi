"""AIRI · Prueba de uso real del resumen integral (José, candidata v2).

Recorre AIRI como una persona (escritorio, tableta y móvil; modo claro y oscuro) y en cada paso RECALCULA el resumen en la
página con AIRIResumen.resumir sobre los resultados que ya existen (airiAnalisis.ultimo y airiCompat.ultima()), para
comprobar que la tarjeta y la mascota muestran exactamente eso.

Casos: tarjeta vacía con los primeros pasos; resultados del agua (alerta, verificados, insuficientes, sin referencia);
«Mi acuario» con las mediciones; aviso único de la mascota al volver a Inicio (sin repetirse); «Resúmeme mi acuario» solo
con resultados, completo, ≤ 300 caracteres y leído en voz alta solo con la voz activada; resultados desactualizados (cambiar
una medición, volver a validar con otros valores, cambiar la selección) y su retirada al actualizar; los ejemplos de
demostración no entran en el resumen; «Limpiar»; botones «Ir a…»; contraste WCAG AA, tamaño táctil, sin desbordamiento,
sin errores de consola ni peticiones externas.

    python integracion/pruebas/e2e_resumen.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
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
VEREDICTO = re.compile(r"\b(tu )?(agua|acuario) (está|es) (bien|sano|saludable|buena|mala|en buen estado)\b", re.I)


def comprobar(cond, nombre, detalle=""):
    resultados.append({"ok": bool(cond), "prueba": nombre, "detalle": "" if cond else str(detalle)[:300]})
    print(("OK    " if cond else "FALLA ") + nombre + ("" if cond else f"  {str(detalle)[:240]}"))
    return bool(cond)


# Recalcula el resumen con los resultados que ya hay en la página y lo compara con lo que muestra la tarjeta.
COHERENCIA = r"""() => {
  const a = window.airiAnalisis, c = window.airiCompat;
  const e = { agua: a.ultimo ? { informe: a.ultimo.informe, desactualizado: a.desactualizado() } : null, compatibilidad: c.ultima() };
  const r = AIRIResumen.resumir(e), t = document.getElementById('airi-resumen');
  const dom = {}, esp = {};
  for (const k of AIRIResumen.CATEGORIAS) {
    dom[k] = [...t.querySelectorAll('details[data-categoria="' + k + '"] li')].map(li => li.querySelector('strong').textContent);
    esp[k] = r.por_categoria[k].map(x => x.titulo);
  }
  const pasos = [...t.querySelectorAll('.airi-r-pasos > li')].map(li => li.firstChild.textContent.trim());
  return { r: { hay: r.hayResultados, bloques: r.bloques, mensaje: r.mensaje, pasos: r.proximos_pasos.map(p => p.texto),
                prioridades: r.proximos_pasos.map(p => p.prioridad) },
           dom, esp, pasos, estado: t.getAttribute('data-estado'), texto: t.innerText,
           viejo: !!t.querySelector('.airi-r-aviso-viejo'),
           chipAgua: (t.querySelector('[data-bloque="agua"] .airi-r-estado') || {}).textContent || null,
           chipCompat: (t.querySelector('[data-bloque="compatibilidad"] .airi-r-estado') || {}).textContent || null }; }"""
PECERA = r"""() => ({ texto: (document.querySelector('.airi-m-pecera .airi-m-texto') || {}).textContent || '', estado: window.airiMascota.estado,
  vivo: (document.querySelector('.airi-m-solo-lector') || {}).textContent || '' })"""
FLOTANTE = r"""() => { const t = document.querySelector('.airi-m-flotante .airi-m-texto'), g = document.querySelector('#airi-m-globo-flotante');
  return { texto: t ? t.textContent : '', estado: window.airiMascota.estado, abierto: !g.hidden, compacto: g.classList.contains('airi-m-compacto'),
           vivo: (document.querySelector('.airi-m-solo-lector') || {}).textContent || '' }; }"""
AVISO_NOVEDAD = "Actualicé el «Resumen de tu acuario»"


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
                pg.screenshot(path=str(ev / f"{nombre}_{vista}_{tema}.jpg"), type="jpeg", quality=62)

            def ir(tab):
                if pg.locator("#menu-toggle").is_visible():
                    if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                        pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                    pg.locator(f'nav [data-tab="{tab}"]').first.click()
                else:
                    pg.locator(f'[data-tab="{tab}"]').first.click()
                pg.wait_for_timeout(450)

            def validar(valores):
                for i, v in enumerate(valores): pg.fill(f"#p{i}", v)
                pg.click("#evaluar"); pg.wait_for_selector("#resultado .airi-a", timeout=5000); pg.wait_for_timeout(1100)

            def elegir(q, id_):
                pg.fill("#compat-buscar", q); pg.wait_for_timeout(150)
                pg.locator(f'#compat-sugerencias [data-especie="{id_}"]').click(); pg.wait_for_timeout(100)

            def comparar():
                pg.evaluate("document.querySelector('#compat-resultado').innerHTML = ''")
                pg.click("#compat-comparar"); pg.wait_for_selector("#compat-resultado .airi-x", timeout=5000); pg.wait_for_timeout(900)

            def coherente(etiqueta):
                c = pg.evaluate(COHERENCIA)
                if c["r"]["hay"]:
                    comprobar(c["dom"] == c["esp"], f"{P} {etiqueta}: la tarjeta muestra exactamente lo que da AIRIResumen con los resultados reales",
                              (c["dom"], c["esp"]))
                else:   # sin resultados no se muestran categorías: solo por dónde empezar
                    comprobar(not any(c["dom"].values()), f"{P} {etiqueta}: sin resultados no se muestra ninguna categoría", c["dom"])
                comprobar(c["pasos"][:5] == c["r"]["pasos"][:5], f"{P} {etiqueta}: próximos pasos en el mismo orden", (c["pasos"], c["r"]["pasos"]))
                comprobar(c["r"]["prioridades"] == sorted(c["r"]["prioridades"]), f"{P} {etiqueta}: pasos ordenados por prioridad", c["r"]["prioridades"])
                comprobar(not VEREDICTO.search(c["texto"]) and "no es un diagnóstico" in c["texto"].lower(),
                          f"{P} {etiqueta}: sin veredicto global y con la advertencia", c["texto"][:200])
                return c

            def menu_flotante():
                pg.click(".airi-m-avatar", force=True); pg.wait_for_timeout(250)
                return pg.locator("#airi-m-menu-flotante [data-accion]").evaluate_all("l => l.map(b => b.dataset.accion)")

            def cerrar_menu():
                if pg.locator("#airi-m-menu-flotante").is_visible(): pg.keyboard.press("Escape"); pg.wait_for_timeout(150)
                if pg.locator(".airi-m-cerrar-globo").first.is_visible(): pg.locator(".airi-m-cerrar-globo").first.click(); pg.wait_for_timeout(120)

            # ── 1. Sin resultados ──────────────────────────────────────────────────────────────────────
            c = coherente("vacío")
            comprobar(c["estado"] == "vacio" and not c["r"]["hay"] and "Todavía no hay resultados tuyos" in c["texto"],
                      f"{P} vacío: la tarjeta indica por dónde empezar en lugar de un resumen vacío", c["texto"][:160])
            pos = pg.evaluate("""() => { const t = document.getElementById('airi-resumen'), g = document.querySelector('#inicio > .grid');
              return t && g ? t.getBoundingClientRect().top < g.getBoundingClientRect().top : null; }""")
            comprobar(pos, f"{P} la tarjeta está en Inicio, antes de las tarjetas informativas")
            ir("agua")
            acciones = menu_flotante()
            comprobar("resumen" not in acciones and len(acciones) == 8, f"{P} sin resultados no aparece «Resúmeme mi acuario»", acciones)
            cerrar_menu()
            if completa: ir("inicio"); foto("resumen_vacio")

            # ── 2. Agua: alerta, verificados, faltantes y sin referencia ───────────────────────────────
            ir("inicio")
            pg.locator('#airi-resumen [data-ir="agua"]').first.click(); pg.wait_for_timeout(500)
            comprobar(pg.evaluate("document.querySelector('nav [data-tab=\"agua\"]').getAttribute('aria-selected')") == "true",
                      f"{P} «Ir a Parámetros del agua» abre esa sección")
            validar(["31", "7.2", "", "0", "0", ""])
            ir("inicio")
            m = pg.evaluate(PECERA)
            comprobar(m["texto"].startswith(AVISO_NOVEDAD) and m["vivo"] == m["texto"], f"{P} al volver a Inicio, AIRI avisa una vez del resumen nuevo", m)
            c = coherente("agua")
            comprobar(c["estado"] == "con-resultados" and "pH" in c["dom"]["alerta"] and "Amoníaco total" in c["dom"]["verificado"]
                      and "Temperatura" in c["dom"]["no_evaluable"] and "Salinidad" in c["dom"]["insuficiente"],
                      f"{P} agua: pH en alertas, amoníaco verificado, salinidad insuficiente, temperatura sin referencia", c["dom"])
            comprobar(c["chipAgua"] == pg.evaluate("AIRIExplicaciones.explicarAgua(airiAnalisis.ultimo.informe).etiqueta"),
                      f"{P} agua: el estado del bloque es el del análisis", c["chipAgua"])
            comprobar(c["r"]["prioridades"][0] == 1 and c["pasos"][0].startswith("pH:"),
                      f"{P} agua: el primer paso es la recomendación del motor para la alerta", c["pasos"][:2])
            if completa or vista == "movil": foto("resumen_agua")
            ir("agua"); ir("inicio")
            comprobar(not pg.evaluate(PECERA)["texto"].startswith(AVISO_NOVEDAD), f"{P} el aviso del resumen no se repite al volver otra vez")

            # ── 3. «Resúmeme mi acuario» ───────────────────────────────────────────────────────────────
            ir("especies")
            acciones = menu_flotante()
            comprobar("resumen" in acciones and len(acciones) == 9, f"{P} con resultados aparece «Resúmeme mi acuario»", acciones)
            hablado = pg.evaluate("""() => { const v = window.airiInteraccion.voz; window.__dicho = []; v.__hablar = v.hablar;
              v.hablar = t => { window.__dicho.push(t); }; return v.activada; }""")
            pg.click('#airi-m-menu-flotante [data-accion="resumen"]'); pg.wait_for_timeout(300)
            f = pg.evaluate(FLOTANTE); esperado = pg.evaluate("window.airiResumen.resumen().mensaje")
            comprobar(f["texto"] == esperado["texto"] and f["estado"] == esperado["estado"] == "alerta",
                      f"{P} «Resúmeme mi acuario»: la mascota dice el mensaje del resumen real (estado alerta)", (f, esperado))
            comprobar(len(f["texto"]) <= 300 and f["abierto"] and not f["compacto"] and f["vivo"] == f["texto"],
                      f"{P} «Resúmeme mi acuario»: ≤ 300 caracteres, completo y en la región accesible", (len(f["texto"]), f))
            comprobar(not hablado and pg.evaluate("window.__dicho.length") == 0, f"{P} con la voz desactivada no se lee en voz alta")
            if completa or vista == "movil": foto("resumen_mascota")
            cerrar_menu()
            if completa:
                pg.evaluate("window.airiInteraccion.voz.activar(true)")
                menu_flotante(); pg.click('#airi-m-menu-flotante [data-accion="resumen"]'); pg.wait_for_timeout(300)
                dicho = pg.evaluate("window.__dicho")
                comprobar(dicho and dicho[-1] == esperado["texto"], f"{P} con la voz activada, AIRI lee el resumen en voz alta", dicho)
                pg.evaluate("window.airiInteraccion.voz.activar(false)"); cerrar_menu()
            pg.evaluate("() => { const v = window.airiInteraccion.voz; v.hablar = v.__hablar; }")

            # ── 4. Compatibilidad con «Mi acuario» y las mediciones ────────────────────────────────────
            ir("compatibilidad")
            pg.select_option("#compat-escenario", "mi_acuario"); pg.wait_for_timeout(150)
            pg.check("#compat-usar-mediciones")
            elegir("payaso común", "amphiprion_ocellaris"); elegir("limpiador", "lysmata_amboinensis")
            comparar()
            ir("inicio")
            comprobar(pg.evaluate(PECERA)["texto"].startswith(AVISO_NOVEDAD), f"{P} tras comparar, un nuevo aviso único en Inicio")
            c = coherente("agua + compatibilidad")
            comprobar(c["chipCompat"] == pg.evaluate("window.airiCompat.ultima().salida.etiqueta_global") and not c["viejo"],
                      f"{P} compatibilidad: el bloque muestra el estado global del evaluador", c["chipCompat"])
            comprobar(pg.evaluate("window.airiCompat.ultima().usaMediciones") and "con tus mediciones" in c["texto"],
                      f"{P} compatibilidad: se indica que usó tus mediciones")
            comprobar(any("en tu acuario" in t for t in c["dom"]["precaucion"]),
                      f"{P} compatibilidad: la temperatura medida fuera del rango de las fichas aparece como precaución", c["dom"]["precaucion"])
            if completa or vista == "movil": foto("resumen_completo")

            # ── 5. Los ejemplos de demostración no entran en el resumen ────────────────────────────────
            antes = pg.evaluate("JSON.stringify(window.airiCompat.ultima().salida.especies)")
            ir("compatibilidad")
            pg.select_option("#compat-ejemplo", "02_incompatible_rangos.json"); pg.wait_for_timeout(700)
            comprobar(pg.evaluate("JSON.stringify(window.airiCompat.ultima().salida.especies)") == antes,
                      f"{P} consultar un ejemplo de demostración no cambia el resumen")

            # ── 6. Desactualizado: cambiar una medición sin validar ────────────────────────────────────
            ir("agua"); pg.fill("#p0", "26"); ir("inicio")
            c = coherente("agua desactualizada")
            comprobar(c["viejo"] and c["r"]["bloques"]["agua"]["desactualizado"] and "«Validar entradas»" in c["pasos"][0],
                      f"{P} cambiar una medición sin validar marca el agua como desactualizada y lo pone como primer paso", c["pasos"][:1])
            if completa or vista == "movil": foto("resumen_desactualizado")
            # Validar con otros valores → el agua ya está al día, pero la comparación usó las mediciones anteriores.
            ir("agua"); pg.click("#evaluar"); pg.wait_for_selector("#resultado .airi-a", timeout=5000); pg.wait_for_timeout(1100)
            ir("inicio")
            c = coherente("comparación con mediciones antiguas")
            comprobar(not c["r"]["bloques"]["agua"]["desactualizado"] and c["r"]["bloques"]["compatibilidad"]["desactualizado"]
                      and c["r"]["bloques"]["compatibilidad"]["motivo"] == "mediciones" and "mediciones que ya cambiaron" in c["pasos"][0],
                      f"{P} si cambian las mediciones, la comparación que las usó queda desactualizada", (c["r"]["bloques"], c["pasos"][:1]))
            ir("compatibilidad"); comparar(); ir("inicio")
            c = coherente("comparación actualizada")
            comprobar(not c["viejo"] and c["r"]["prioridades"][0] != 0, f"{P} al volver a comparar, desaparece el aviso de desactualizado")
            # Cambiar la selección después de comparar.
            ir("compatibilidad")
            pg.locator('#compat-especies-seleccionadas [data-mas="lysmata_amboinensis"]').click(); pg.wait_for_timeout(150)
            ir("inicio")
            c = coherente("selección cambiada")
            comprobar(c["viejo"] and c["r"]["bloques"]["compatibilidad"]["motivo"] == "seleccion" and "Cambiaste la selección" in c["pasos"][0],
                      f"{P} cambiar el número de ejemplares deja la comparación desactualizada", c["pasos"][:1])
            ir("compatibilidad")
            pg.locator('#compat-especies-seleccionadas [data-menos="lysmata_amboinensis"]').click(); pg.wait_for_timeout(150)
            ir("inicio")
            comprobar(not pg.evaluate(COHERENCIA)["viejo"], f"{P} volver a la selección comparada retira el aviso")

            # ── 7. «Ir a…» desde los próximos pasos y «Limpiar» ───────────────────────────────────────
            pg.locator('#airi-resumen [data-ir="compatibilidad"]').first.click(); pg.wait_for_timeout(500)
            comprobar(pg.evaluate("document.querySelector('nav [data-tab=\"compatibilidad\"]').getAttribute('aria-selected')") == "true"
                      and pg.evaluate("document.activeElement && document.activeElement.closest('#compatibilidad') !== null"),
                      f"{P} «Ir a Compatibilidad» abre la sección y lleva el foco a su título")

            # ── 8. Accesibilidad y diseño ──────────────────────────────────────────────────────────────
            ir("inicio")
            pg.evaluate("document.querySelectorAll('#airi-resumen details').forEach(d => d.open = true)"); pg.wait_for_timeout(150)
            malos = pg.evaluate(CONTRASTE, "#airi-resumen")
            comprobar(not malos, f"{P} contraste WCAG AA en la tarjeta del resumen", malos)
            chicos = pg.evaluate("""() => [...document.querySelectorAll('#airi-resumen button, #airi-resumen summary')]
              .filter(b => { const r = b.getBoundingClientRect(); return r.width && (r.height < 24 || r.width < 24); })
              .map(b => (b.className || b.tagName) + ' «' + b.textContent.trim().slice(0, 30) + '» ' + Math.round(b.getBoundingClientRect().height) + 'px')""")
            comprobar(not chicos, f"{P} botones y desplegables de al menos 24 px", chicos)
            comprobar(pg.evaluate("document.documentElement.scrollWidth - innerWidth") <= 1, f"{P} sin desplazamiento horizontal")
            # Con el teclado real (Tab), que es lo que activa :focus-visible; focus() por script tras un clic no lo activa.
            pg.evaluate("document.querySelector('#airi-resumen .airi-r-ir').focus()")
            pg.keyboard.press("Shift+Tab"); pg.keyboard.press("Tab")
            foco = pg.evaluate("""() => { const b = document.activeElement, s = getComputedStyle(b);
              return b.classList.contains('airi-r-ir') && s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; }""")
            comprobar(foco, f"{P} foco visible en los botones de la tarjeta")
            # «Limpiar» en Parámetros del agua: el resumen deja de mostrar el agua (y la comparación que la usó queda desactualizada).
            ir("agua"); pg.click("#limpiar"); pg.wait_for_timeout(300); ir("inicio")
            c = coherente("tras limpiar")
            comprobar(c["r"]["bloques"]["agua"] is None and "Todavía no has validado mediciones" in c["texto"]
                      and c["r"]["bloques"]["compatibilidad"]["desactualizado"],
                      f"{P} «Limpiar» retira el agua del resumen y marca la comparación que la usaba", c["r"]["bloques"])

            comprobar(not errores, f"{P} sin errores de consola", errores)
            comprobar(not externas, f"{P} sin peticiones a servicios externos", externas)
            ctx.close()
        nav.close()

    fallos = [r for r in resultados if not r["ok"]]
    (ev / "resultados_e2e_resumen.json").write_text(json.dumps({"total": len(resultados), "fallos": len(fallos), "resultados": resultados},
                                                              ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\n{len(resultados) - len(fallos)}/{len(resultados)} comprobaciones correctas")
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()
