"""AIRI · Prueba de uso real de la candidata v2 (José).

Recorre AIRI como una persona en escritorio, tableta y móvil, con modo claro y oscuro. En cada caso RECALCULA en la página
AIRICompatibilidad.evaluar → AIRIExplicaciones.explicarCompatibilidad → mensajeMascota con la misma entrada y comprueba que
lo que dice la mascota coincide con lo que se muestra y con lo que calcula el evaluador.

Casos: mensaje inicial de Compatibilidad (A3) y sin repetirse; preferencia «Avisos de sección»; selector de ejemplares
(− / +, teclado, escritura, límites, la cantidad llega al evaluador) (A2); mascota ante compatible documentado, precaución,
incompatibilidad, información insuficiente, contradicción entre fuentes y datos no válidos (A4); resultado desactualizado
al cambiar la selección, la cantidad o el escenario, y aviso retirado al volver a la selección evaluada (A6); globo que no
tapa controles (compacto y «Ver mensaje completo») (M2); «Volver arriba» separado del asistente (M3); ayuda opcional (M4);
contraste WCAG AA de la pantalla y foco visible; sin desbordamiento horizontal; consola y red.

    python integracion/pruebas/e2e_candidata_v2.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
Guarda capturas JPEG en documentacion/candidata-v2/evidencias/ (o en --evidencias). Código 1 si algo falla.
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


# Mensaje esperado: el que construye AIRIExplicaciones a partir del resultado real, con la misma entrada.
ESPERADO = r"""entrada => { const r = AIRICompatibilidad.evaluar(entrada, window.AIRIFichasDatos);
  const x = AIRIExplicaciones.explicarCompatibilidad(r), m = AIRIExplicaciones.mensajeMascota(x);
  return { estado: r.estado_global, contradiccion: x.contradiccion, mensaje: m,
           mostrado: (document.querySelector('#compat-resultado .airi-x-estado') || {}).textContent || '', etiqueta: x.etiqueta }; }"""
MASCOTA = r"""() => { const t = document.querySelector('.airi-m-flotante .airi-m-texto'), g = document.querySelector('#airi-m-globo-flotante');
  return { texto: t ? t.textContent : '', estado: window.airiMascota.estado, abierto: !g.hidden,
           compacto: g.classList.contains('airi-m-compacto'), vivo: (document.querySelector('.airi-m-solo-lector') || {}).textContent || '' }; }"""
# Controles de <main> visibles cuyo centro queda bajo el globo flotante (lo que realmente impide pulsarlos).
TAPADOS = r"""() => { const g = document.querySelector('#airi-m-globo-flotante'); if (!g || g.hidden) return [];
  const out = []; for (const e of document.querySelectorAll('main input, main select, main textarea, main button, main summary, main a')) {
    const b = e.getBoundingClientRect(); if (!b.width || !b.height || b.top < 0 || b.bottom > innerHeight) continue;
    const a = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    if (a && g.contains(a)) out.push((e.id || e.className || e.tagName) + ' «' + (e.textContent || e.value || '').trim().slice(0, 20) + '»'); }
  return out; }"""
FOCO = r"""sel => { const e = document.querySelector(sel); if (!e) return 'no existe'; e.focus(); const s = getComputedStyle(e);
  return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2) || s.boxShadow !== 'none'; }"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default="/usr/bin/google-chrome")
    ap.add_argument("--evidencias", default=str(RAIZ / "documentacion" / "candidata-v2" / "evidencias"))
    args = ap.parse_args()
    ev = Path(args.evidencias); ev.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=args.chrome)
        for vista, w, h, tema in VISTAS:
            P = f"[{vista} · {tema}]"
            completa = vista == "escritorio" and tema == "claro"   # el recorrido largo se hace una vez; el resto, lo esencial
            ctx = nav.new_context(viewport={"width": w, "height": h}, has_touch=w < 900, is_mobile=w < 600)
            ctx.add_init_script("try{if(!sessionStorage.getItem('e2e')){localStorage.clear();localStorage.setItem('airi-tema','" +
                                ("dark" if tema == "oscuro" else "light") + "');sessionStorage.setItem('e2e','1')}}catch(e){}")
            externas = []
            ctx.route(re.compile(r"^https?://"), lambda r: (externas.append(r.request.url[:100]), r.abort()))
            pg = ctx.new_page(); errores = []
            pg.on("pageerror", lambda e: errores.append(str(e)[:200]))
            pg.on("console", lambda m: m.type == "error" and errores.append(m.text[:200]))
            pg.goto(URL); pg.wait_for_load_state("load"); pg.wait_for_timeout(700)

            def ir(tab):
                if pg.locator("#menu-toggle").is_visible():
                    if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                        pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                    pg.locator(f'nav [data-tab="{tab}"]').first.click()
                else:
                    pg.locator(f'[data-tab="{tab}"]').first.click()
                pg.wait_for_timeout(500)

            def elegir(q, id_):
                pg.fill("#compat-buscar", q); pg.wait_for_timeout(150)
                pg.locator(f'#compat-sugerencias [data-especie="{id_}"]').click(); pg.wait_for_timeout(100)

            def limpiar_seleccion():
                while pg.locator("#compat-especies-seleccionadas [data-quitar]").count():
                    pg.locator("#compat-especies-seleccionadas [data-quitar]").first.click(); pg.wait_for_timeout(60)

            def comparar_y_mirar(entrada, etiqueta, captura=None):
                pg.evaluate("document.querySelector('#compat-resultado').innerHTML = ''")   # para no leer el resultado anterior
                pg.click("#compat-comparar")
                pg.wait_for_selector("#compat-resultado .airi-x", timeout=5000)
                esp = pg.evaluate(ESPERADO, entrada)
                try:   # la mascota habla cuando termina el desplazamiento hasta el resultado
                    pg.wait_for_function("t => (document.querySelector('.airi-m-solo-lector') || {}).textContent === t", arg=esp["mensaje"]["texto"], timeout=4000)
                except Exception: pass
                pg.wait_for_timeout(150)
                m = pg.evaluate(MASCOTA)
                comprobar(esp["mostrado"] == esp["etiqueta"], f"{P} {etiqueta}: la pantalla muestra el estado del evaluador",
                          (esp["mostrado"], esp["etiqueta"]))
                comprobar(m["texto"] == esp["mensaje"]["texto"] and m["estado"] == esp["mensaje"]["estado"],
                          f"{P} {etiqueta}: la mascota dice lo que se deriva del resultado real", (m, esp["mensaje"]))
                pendiente = pg.evaluate("document.querySelector('.airi-m-avatar').classList.contains('airi-m-pendiente')")
                comprobar((m["abierto"] or pendiente) and m["vivo"] == m["texto"],
                          f"{P} {etiqueta}: el mensaje se muestra (o queda como aviso pendiente si taparía controles) y llega al lector", m)
                if pendiente:
                    pg.click(".airi-m-avatar", force=True); pg.wait_for_timeout(150)   # el avatar nada (animado)
                    comprobar(pg.evaluate(MASCOTA)["abierto"] and not pg.evaluate(MASCOTA)["compacto"],
                              f"{P} {etiqueta}: al tocar a AIRI se lee el mensaje completo")
                    pg.click(".airi-m-cerrar-globo"); pg.wait_for_timeout(100)
                comprobar(not pg.evaluate(TAPADOS), f"{P} {etiqueta}: el globo no tapa ningún control", pg.evaluate(TAPADOS))
                if captura:
                    pg.screenshot(path=str(ev / f"{captura}_{vista}_{tema}.jpg"), type="jpeg", quality=62)
                return esp, m

            # ── A3: mensaje al entrar en Compatibilidad, sin repetirse ─────────────────────────────────
            ir("compatibilidad")
            m = pg.evaluate(MASCOTA); esperado = pg.evaluate("AIRIMascota.MENSAJES_PESTANA.compatibilidad.texto")
            comprobar(m["texto"] == esperado and m["estado"] == "ayuda", f"{P} A3: al entrar en Compatibilidad AIRI explica la sección", m)
            comprobar("comparo tus mediciones" not in m["texto"], f"{P} A3: ya no aparece el saludo de Inicio en Compatibilidad")
            comprobar(not pg.evaluate(TAPADOS), f"{P} M2: el globo inicial no tapa controles (compacto o aviso pendiente si hace falta)",
                      pg.evaluate(TAPADOS))
            if not m["abierto"]:
                comprobar(pg.evaluate("document.querySelector('.airi-m-avatar').classList.contains('airi-m-pendiente')") and m["vivo"] == esperado,
                          f"{P} M2: si ni compacto cabe, queda como aviso pendiente y el lector recibe el texto")
                pg.screenshot(path=str(ev / f"aviso_pendiente_{vista}_{tema}.jpg"), type="jpeg", quality=62)
                pg.click(".airi-m-avatar", force=True); pg.wait_for_timeout(150)
                comprobar(pg.evaluate(MASCOTA)["abierto"], f"{P} M2: al tocar a AIRI se abre el mensaje")
                pg.click(".airi-m-cerrar-globo"); pg.wait_for_timeout(100)
            elif m["compacto"]:
                comprobar(pg.locator(".airi-m-ver-mas").is_visible(), f"{P} M2: en compacto hay «Ver mensaje completo»")
                comprobar(m["vivo"] == esperado, f"{P} M2: aunque se vea compacto, el lector de pantalla recibe el texto completo")
                pg.screenshot(path=str(ev / f"globo_compacto_{vista}_{tema}.jpg"), type="jpeg", quality=62)
                pg.click(".airi-m-ver-mas"); pg.wait_for_timeout(100)
                comprobar(not pg.evaluate(MASCOTA)["compacto"] and pg.get_attribute(".airi-m-ver-mas", "aria-expanded") == "true",
                          f"{P} M2: «Ver mensaje completo» expande el globo a petición")
            pg.screenshot(path=str(ev / f"entrada_compatibilidad_{vista}_{tema}.jpg"), type="jpeg", quality=62)
            ir("agua"); ir("compatibilidad")
            comprobar(not pg.evaluate(MASCOTA)["abierto"], f"{P} A3: al volver a Compatibilidad el aviso no se repite (globo cerrado)")

            # ── Escenario y especies; A2 selector de ejemplares ─────────────────────────────────────────
            pg.select_option("#compat-escenario", "solo_especies")
            elegir("payaso común", "amphiprion_ocellaris"); elegir("limpiador", "lysmata_amboinensis")
            lista = pg.locator("#compat-especies-seleccionadas ol.compat-lista > li")
            comprobar(lista.count() == 2, f"{P} A2: las especies se muestran como lista ordenada", lista.count())
            comprobar(pg.locator("#compat-especies-seleccionadas .compat-cantidad-et").first.inner_text() == "Número de ejemplares",
                      f"{P} A2: la etiqueta «Número de ejemplares» está visible")
            comprobar("no calcula si caben" in pg.inner_text("#compat-cantidad-ayuda"),
                      f"{P} A2: se explica por qué importa la cantidad y que no se calcula la capacidad")
            menos = '[data-menos="lysmata_amboinensis"]'; mas = '[data-mas="lysmata_amboinensis"]'; campo = '[data-cantidad="lysmata_amboinensis"]'
            comprobar(pg.is_disabled(menos), f"{P} A2: «−» desactivado en 1 ejemplar (mínimo)")
            pg.click(mas); pg.wait_for_timeout(80)
            comprobar(pg.input_value(campo) == "2" and not pg.is_disabled(menos), f"{P} A2: «+» sube a 2 ejemplares", pg.input_value(campo))
            comprobar("2 ejemplares" in pg.inner_text("#compat-seleccion-estado"), f"{P} A2: el cambio se anuncia en la región de estado")
            tam = pg.evaluate("""() => [...document.querySelectorAll('#compat-especies-seleccionadas button, #compat-especies-seleccionadas input')]
                                  .map(e => { const r = e.getBoundingClientRect(); return Math.min(r.width, r.height); })""")
            comprobar(min(tam) >= 24, f"{P} A2/M6: controles del selector ≥ 24 px (WCAG 2.5.8)", tam)
            pg.focus(campo); pg.keyboard.press("Tab")   # foco con teclado: activa :focus-visible como para una persona
            comprobar(pg.evaluate("document.activeElement.dataset.mas") == "lysmata_amboinensis" and pg.evaluate(FOCO.replace("e.focus(); ", ""), mas) is True,
                      f"{P} M6: con el tabulador se llega a «+» y su foco es visible")
            if completa:
                pg.focus(mas); pg.keyboard.press("Enter"); pg.wait_for_timeout(60)
                comprobar(pg.input_value(campo) == "3", f"{P} A2: «+» funciona con teclado (Enter)", pg.input_value(campo))
                pg.focus(menos); pg.keyboard.press("Space"); pg.wait_for_timeout(60)
                comprobar(pg.input_value(campo) == "2", f"{P} A2: «−» funciona con teclado (Espacio)", pg.input_value(campo))
                pg.fill(campo, "20"); pg.wait_for_timeout(60)
                comprobar(pg.is_disabled(mas), f"{P} A2: escribir 20 desactiva «+» (máximo)")
                pg.fill(campo, "25"); pg.click("#compat-comparar"); pg.wait_for_timeout(500)
                m = pg.evaluate(MASCOTA)
                comprobar("entre 1 y 20" in pg.inner_text("#compat-seleccion-estado") and m["estado"] == "error" and "entre 1 y 20" in m["texto"],
                          f"{P} A4 (datos no válidos): 25 ejemplares → la pantalla y la mascota explican el error", m)
                comprobar(pg.evaluate("document.activeElement && document.activeElement.dataset.cantidad") == "lysmata_amboinensis",
                          f"{P} A2: el foco vuelve al campo con el número no válido")
                pg.fill(campo, "1")
            else:
                pg.fill(campo, "1")
            pg.wait_for_timeout(60)

            # ── A4: casos reales ────────────────────────────────────────────────────────────────────────
            entrada = {"especies": ["amphiprion_ocellaris", "lysmata_amboinensis"]}
            esp, m = comparar_y_mirar(entrada, "compatible documentado", "mascota_compatible")
            comprobar(esp["estado"] == "compatible" and "no una garantía" in m["texto"],
                      f"{P} A4: compatible documentado, sin asegurar la convivencia", m["texto"])

            # A6: resultado desactualizado
            pg.click('[data-mas="lysmata_amboinensis"]'); pg.wait_for_timeout(100)
            comprobar(pg.locator("#compat-resultado .compat-desactualizado").count() == 1 and pg.get_attribute("#compat-resultado", "data-desactualizado") == "1",
                      f"{P} A6: al cambiar la cantidad el resultado se marca como desactualizado")
            if completa:
                pg.evaluate("document.querySelector('#compat-especies-seleccionadas').scrollIntoView({block: 'start'}); scrollBy(0, -110)")
                pg.wait_for_timeout(150)
                pg.screenshot(path=str(ev / f"resultado_desactualizado_{vista}_{tema}.jpg"), type="jpeg", quality=62, full_page=False)
                pg.locator("#compat-resultado .compat-desactualizado").scroll_into_view_if_needed(); pg.wait_for_timeout(150)
                pg.screenshot(path=str(ev / f"resultado_desactualizado_aviso_{vista}_{tema}.jpg"), type="jpeg", quality=62)
            pg.click('[data-menos="lysmata_amboinensis"]'); pg.wait_for_timeout(100)
            comprobar(pg.locator("#compat-resultado .compat-desactualizado").count() == 0,
                      f"{P} A6: al volver a la selección evaluada el aviso desaparece")

            # Contradicción: 2 camarones limpiadores (una sola especie con varios ejemplares)
            pg.locator('[data-quitar="amphiprion_ocellaris"]').click(); pg.wait_for_timeout(100)
            comprobar(pg.locator("#compat-resultado .compat-desactualizado").count() == 1, f"{P} A6: al quitar una especie el resultado se marca")
            comprobar(pg.evaluate("document.activeElement && !!document.activeElement.dataset.quitar"), f"{P} A2: tras quitar, el foco sigue en la lista")
            pg.click('[data-mas="lysmata_amboinensis"]'); pg.wait_for_timeout(80)
            esp, m = comparar_y_mirar({"especies": [{"id": "lysmata_amboinensis", "cantidad": 2}]}, "contradicción", "mascota_contradiccion")
            comprobar(esp["contradiccion"] and m["texto"].startswith("Las fuentes no coinciden") and esp["estado"] == "precaucion",
                      f"{P} A4: contradicción entre fuentes señalada; se aplica lo más prudente", m["texto"])
            comprobar(pg.locator("#compat-resultado .airi-x-contradiccion").count() == 1, f"{P} A4: la pantalla también muestra la contradicción")
            comprobar("Cantidad: 2" in pg.evaluate("document.querySelector('#compat-resultado .compat-detalles').textContent"),
                      f"{P} A2: la cantidad llega al evaluador (detalle: «Cantidad: 2»)")
            limpiar_seleccion()

            casos = [("precaución", ["amphiprion_ocellaris", "zebrasoma_flavescens"], [("payaso común", "amphiprion_ocellaris"), ("cirujano amarillo", "zebrasoma_flavescens")], "precaucion", "mascota_precaucion"),
                     ("incompatible", ["linckia_laevigata", "chiloscyllium_punctatum"], [("linckia", "linckia_laevigata"), ("bambú", "chiloscyllium_punctatum")], "incompatible", "mascota_incompatible"),
                     ("información insuficiente", ["amphiprion_ocellaris", "nemateleotris_magnifica"], [("payaso común", "amphiprion_ocellaris"), ("magnifica", "nemateleotris_magnifica")], "sin_datos", "mascota_insuficiente")]
            for nombre, ids, busquedas, estado, cap in casos:
                for q, i in busquedas: elegir(q, i)
                esp, m = comparar_y_mirar({"especies": ids}, nombre, cap if completa or vista == "movil" else None)
                comprobar(esp["estado"] == estado, f"{P} A4: {nombre} es el estado real del evaluador", esp["estado"])
                if estado == "sin_datos":
                    comprobar("no significa que sean compatibles" in m["texto"], f"{P} A4: insuficiente no se presenta como compatible")
                if completa and estado == "precaucion":
                    pg.locator("#compat-resultado .airi-x-hacer > summary").scroll_into_view_if_needed()
                    comprobar(pg.evaluate("document.querySelector('#compat-resultado .airi-x-hacer').open"),
                              f"{P} «¿Qué puedo hacer ahora?» está desplegado en el resultado")
                    pg.screenshot(path=str(ev / f"que_puedo_hacer_{vista}_{tema}.jpg"), type="jpeg", quality=62)
                limpiar_seleccion()

            # Error recuperable: volumen no válido en «Mi acuario»
            pg.select_option("#compat-escenario", "mi_acuario"); elegir("payaso común", "amphiprion_ocellaris")
            pg.fill("#compat-volumen", "-5"); pg.click("#compat-comparar"); pg.wait_for_timeout(700)
            m = pg.evaluate(MASCOTA)
            comprobar(m["estado"] == "error" and "volumen" in m["texto"] and "sigue funcionando" in m["texto"]
                      and pg.locator("#compat-resultado .compat-error").count() == 1,
                      f"{P} A4 (error recuperable): volumen no válido → mensaje claro en pantalla y en la mascota", m)
            if completa: pg.screenshot(path=str(ev / f"mascota_error_{vista}_{tema}.jpg"), type="jpeg", quality=62)
            pg.fill("#compat-volumen", "300"); esp, m = comparar_y_mirar({"especies": ["amphiprion_ocellaris"], "acuario": {"tipo": None, "volumen_l": 300}},
                                                                       "tras corregir el volumen")
            pg.select_option("#compat-escenario", "solo_especies"); pg.wait_for_timeout(80)
            comprobar(pg.locator("#compat-resultado .compat-desactualizado").count() == 1, f"{P} A6: al cambiar de escenario el resultado se marca")
            limpiar_seleccion()

            # Ejemplo ficticio rotulado
            pg.select_option("#compat-ejemplo", index=1); pg.wait_for_timeout(700)
            m = pg.evaluate(MASCOTA)
            comprobar(m["texto"].startswith("Ejemplo de demostración:"), f"{P} A4: los ejemplos ficticios se rotulan también en la mascota", m["texto"])
            comprobar(pg.locator("#compat-resultado .compat-desactualizado").count() == 0, f"{P} A6: un ejemplo no se marca como desactualizado")

            # ── M4 ayuda, M6 contraste, desbordamiento ──────────────────────────────────────────────────
            ayuda = pg.locator("#compatibilidad .airi-ayuda-mas")
            comprobar(ayuda.count() == 1 and not pg.evaluate("document.querySelector('#compatibilidad .airi-ayuda-mas').open"),
                      f"{P} M4: hay ayuda rápida opcional y está cerrada por defecto")
            pg.locator("#compatibilidad .airi-ayuda-mas > summary").click(); pg.wait_for_timeout(80)
            comprobar("Número de ejemplares" in ayuda.inner_text() and "Usar mis mediciones" in ayuda.inner_text(),
                      f"{P} M4: la ayuda cubre cantidad, escenarios y mediciones")
            malos = pg.evaluate(CONTRASTE, "#compatibilidad")
            comprobar(not malos, f"{P} M6: contraste WCAG AA en Compatibilidad", malos)
            ancho = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            comprobar(ancho <= 1, f"{P} sin desplazamiento horizontal", ancho)

            # ── B3 preferencia «Avisos de sección» ──────────────────────────────────────────────────────
            if completa or vista == "movil":
                pg.evaluate("window.airiMascota.fijarAvisos(false)")
                comprobar(pg.evaluate("localStorage.getItem('airi.mascota.avisos')") == "0", f"{P} B3: la preferencia se guarda (sin datos sensibles)")
                ir("especies")
                comprobar(not pg.evaluate(MASCOTA)["abierto"], f"{P} B3: con los avisos desactivados, cambiar de sección no abre el globo")
                comprobar(pg.evaluate(MASCOTA)["texto"] == pg.evaluate("AIRIMascota.MENSAJES_PESTANA.especies.texto"),
                          f"{P} B3: el texto se actualiza igualmente (al tocar a AIRI se puede leer)")
                pg.evaluate("window.airiMascota.fijarAvisos(true)")

            # ── Coherencia de capacidades: el menú de AIRI en la página real (no solo en Node) ──────────
            if completa or vista == "movil":
                ir("compatibilidad")
                pg.click(".airi-m-avatar", force=True); pg.wait_for_timeout(250)
                primera = pg.locator("#airi-m-menu-flotante [data-accion]").first
                comprobar(primera.get_attribute("data-accion") == "compatibilidad",
                          f"{P} capacidades: en Compatibilidad la ayuda recomendada es «Explícame la compatibilidad»")
                pg.click('#airi-m-menu-flotante [data-accion="proyecto"]'); pg.wait_for_timeout(250)
                t = pg.evaluate(MASCOTA)["texto"]
                esperado = pg.evaluate("AIRIAyuda.respuesta('proyecto').texto")
                comprobar(t == esperado and "compatibilidad entre especies" in t and "no evalúo compatibilidad" not in t
                          and re.search(r"\d+ fichas", t),
                          f"{P} capacidades: «¿Qué puedes hacer?» incluye la compatibilidad y el número real de fichas", t)
                comprobar(pg.evaluate(MASCOTA)["abierto"] and not pg.evaluate(MASCOTA)["compacto"],
                          f"{P} capacidades: la respuesta pedida se muestra completa")
                if completa: pg.screenshot(path=str(ev / f"que_puedes_hacer_{vista}_{tema}.jpg"), type="jpeg", quality=62)
                pg.click(".airi-m-cerrar-globo"); pg.wait_for_timeout(150)

            # ── B4: la foto del tiburón bambú ya no se presenta como imagen de IA y muestra su crédito ──
            if completa:
                ir("especies"); pg.fill("#buscar", "Chiloscyllium"); pg.wait_for_timeout(500)
                pg.locator("#catalogo button.ficha-abrir").first.click(); pg.wait_for_timeout(500)
                t = pg.locator("dialog.ficha-dialogo").inner_text()
                comprobar("Steve Childs" in t and "CC BY 2.0" in t and "generada con IA" not in t,
                          f"{P} B4: tiburón bambú: fotografía con autor y licencia (antes rotulada como IA)", t[:200])
                pg.keyboard.press("Escape"); pg.wait_for_timeout(200); pg.fill("#buscar", ""); pg.wait_for_timeout(200)

            # ── M3 «Volver arriba» ──────────────────────────────────────────────────────────────────────
            ir("especies"); pg.evaluate("window.scrollTo(0, document.body.scrollHeight)"); pg.wait_for_timeout(500)
            va = pg.evaluate("""() => { const b = document.getElementById('volver-arriba'), a = document.querySelector('.airi-m-avatar');
              if (!b) return null; const r = b.getBoundingClientRect(), q = a ? a.getBoundingClientRect() : null;
              const solapa = q && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top;
              return { visible: r.width > 0 && getComputedStyle(b).display !== 'none', solapa, nombre: b.getAttribute('aria-label') || b.textContent.trim(),
                       w: r.width, h: r.height }; }""")
            comprobar(va and va["visible"] and not va["solapa"] and min(va["w"], va["h"]) >= 24 and "arriba" in va["nombre"].lower(),
                      f"{P} M3: «Volver arriba» visible, con nombre claro y sin solaparse con AIRI", va)
            if completa or vista == "movil": pg.screenshot(path=str(ev / f"volver_arriba_{vista}_{tema}.jpg"), type="jpeg", quality=62)
            pg.click("#volver-arriba")
            try: pg.wait_for_function("scrollY < 5", timeout=4000)
            except Exception: pass
            comprobar(pg.evaluate("scrollY") < 5, f"{P} M3: «Volver arriba» lleva al inicio de la página", pg.evaluate("scrollY"))

            comprobar(not errores, f"{P} sin errores de consola", errores)
            comprobar(not externas, f"{P} sin peticiones a servicios externos", externas)
            ctx.close()
        nav.close()

    fallos = [r for r in resultados if not r["ok"]]
    (ev / "resultados_e2e_v2.json").write_text(json.dumps({"total": len(resultados), "fallos": len(fallos), "resultados": resultados},
                                                         ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\n{len(resultados) - len(fallos)}/{len(resultados)} comprobaciones correctas")
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()
