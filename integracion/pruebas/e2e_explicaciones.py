"""AIRI · Prueba de uso real de la iteración 1.1: explicaciones, «¿Qué puedo hacer ahora?» y escenario «Mi acuario» (José).

Recorre AIRI como una persona (escritorio, tableta y móvil; modo claro y oscuro) y comprueba que lo que se MUESTRA coincide
con lo que CALCULAN los módulos: en cada caso recalcula en la página AIRICompatibilidad.evaluar / AIRIMotor.evaluar y
AIRIExplicaciones con las mismas entradas y compara estado, motivos, recomendaciones y datos faltantes.

Casos: parámetros del agua (R4), precaución documentada, incompatibilidad documentada, información insuficiente,
contradicción, escenario «Mi acuario» con mis mediciones, cambio de volumen, varios ejemplares, quitar especies, datos
inválidos (volumen y número de ejemplares), paneles con teclado, fuentes, mascota sin tapar controles, contraste, consola,
recursos y red. Guarda capturas nuevas en documentacion/candidata-v1.1/evidencias/. Código 1 si algo falla.

    python integracion/pruebas/e2e_explicaciones.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
"""
import argparse, json, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from e2e_candidata import CONTRASTE  # mismo criterio de contraste WCAG AA que la prueba general

RAIZ = Path(__file__).resolve().parents[2]
URL = (RAIZ / "interfaz" / "prototipo" / "index.html").as_uri()
VISTAS = [("escritorio", 1366, 900, "claro"), ("escritorio", 1366, 900, "oscuro"), ("tableta", 820, 1180, "claro"),
          ("movil", 390, 844, "claro"), ("movil", 390, 844, "oscuro")]
resultados, capturas = [], []


def comprobar(cond, nombre, detalle=""):
    resultados.append({"ok": bool(cond), "prueba": nombre, "detalle": "" if cond else str(detalle)[:300]})
    print(("OK    " if cond else "FALLA ") + nombre + ("" if cond else f"  {str(detalle)[:220]}"))
    return bool(cond)


# Lo que la pantalla muestra frente a lo que calculan los módulos con la misma entrada.
COHERENCIA_COMPAT = r"""entrada => {
  const r = AIRICompatibilidad.evaluar(entrada, window.AIRIFichasDatos), x = AIRIExplicaciones.explicarCompatibilidad(r);
  const caja = document.querySelector('#compat-resultado .airi-x'); if (!caja) return {error: 'sin resumen'};
  const motivos = [...caja.querySelectorAll('.airi-x-motivos > li')].map(li => li.textContent);
  const hacer = [...caja.querySelectorAll('.airi-x-hacer li')].map(li => li.textContent);
  const falta = [...caja.querySelectorAll('.airi-x-falta > li')].length;
  return { estado: r.estado_global, etiqueta: x.etiqueta, mostrado: caja.querySelector('.airi-x-estado').textContent,
    motivosOk: x.por_que.every(p => motivos.some(t => t.includes(p.texto))) && motivos.length === x.por_que.length,
    hacerOk: hacer.length === x.que_hacer.length && x.que_hacer.every((h, i) => hacer[i] === h.texto),
    faltaOk: falta === x.falta.length, contradiccion: x.contradiccion,
    notaContradiccion: !!caja.querySelector('.airi-x-contradiccion'), nHacer: hacer.length, nMotivos: x.por_que.length,
    comparaciones: document.querySelectorAll('#compat-resultado .compat-comparacion').length,
    esperadas: (r.pares || []).length + (r.acuario || []).length, hacerTexto: hacer.join(' | ') };
}"""

COHERENCIA_AGUA = r"""() => {
  const inf = window.airiAnalisis.ultimo.informe, x = AIRIExplicaciones.explicarAgua(inf);
  const caja = document.querySelector('.airi-a .airi-x');
  const motivos = [...caja.querySelectorAll('.airi-x-motivos > li')].map(li => li.textContent);
  const hacer = [...caja.querySelectorAll('.airi-x-hacer li')].map(li => li.textContent);
  return { clasificacion: inf.clasificacion, mostrado: caja.querySelector('.airi-x-estado').textContent, etiqueta: x.etiqueta,
    motivosOk: inf.alertas.every(a => motivos.some(t => t.includes(a.motivo))),
    recomendacionesOk: inf.recomendaciones.every(r => hacer.some(t => t.includes(r.texto))),
    prudencia: hacer.some(t => t.includes('No hagas correcciones químicas ni cambios bruscos')) };
}"""

EN_PANTALLA = r"""sel => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect();
  return r.top >= 0 && r.bottom <= innerHeight && r.width > 0; }"""
TAPADO = r"""sel => { const e = document.querySelector(sel); if (!e) return 'no existe'; e.scrollIntoView({block: 'center'});
  const r = e.getBoundingClientRect(), a = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return (a === e || e.contains(a)) ? '' : (a ? (a.id || a.className || a.tagName) + '' : 'nada'); }"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default="/usr/bin/google-chrome")
    ap.add_argument("--evidencias", default=str(RAIZ / "documentacion" / "candidata-v1.1" / "evidencias"))
    args = ap.parse_args()
    ev = Path(args.evidencias); ev.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=args.chrome)
        for vista, w, h, tema in VISTAS:
            P = f"[{vista} · {tema}]"
            ctx = nav.new_context(viewport={"width": w, "height": h}, has_touch=w < 900, is_mobile=w < 600)
            ctx.add_init_script("try{if(!sessionStorage.getItem('e2e')){localStorage.setItem('airi-tema','" +
                                ("dark" if tema == "oscuro" else "light") + "');sessionStorage.setItem('e2e','1')}}catch(e){}")
            externas = []
            ctx.route(re.compile(r"^https?://"), lambda r: (externas.append(r.request.url[:100]), r.abort()))
            pg = ctx.new_page(); errores, faltan = [], []
            pg.on("pageerror", lambda e: errores.append("pageerror: " + str(e)[:150]))
            pg.on("console", lambda m: m.type == "error" and errores.append(m.text[:150]))
            pg.on("requestfailed", lambda r: not r.url.startswith("http") and faltan.append(r.url[-70:]))
            pg.goto(URL); pg.wait_for_timeout(1200)

            def foto(nombre, obs="", completa=False):
                archivo = f"{nombre}__{vista}__{tema}.jpg"
                pg.screenshot(path=str(ev / archivo), full_page=completa, type="jpeg", quality=70)
                capturas.append({"escenario": nombre, "vista": vista, "resolucion": f"{w}x{h}", "tema": tema, "captura": archivo, "observaciones": obs})

            def ir(tab):
                if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                    pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                pg.locator(f'nav [data-tab="{tab}"]').click(); pg.wait_for_timeout(450)

            def contraste(sec, etiqueta):
                c = pg.evaluate(CONTRASTE, sec)
                comprobar(not c, f"{P} {etiqueta}: texto legible (WCAG AA)", c)

            foto("01_vista_inicial")

            # ── Parámetros del agua: R4 con explicación coherente ──
            ir("agua")
            for i, v in enumerate(["29", "8.4", "35", "0.6", "0.1", ""]): pg.fill(f"#p{i}", v)
            pg.click("#evaluar"); pg.wait_for_timeout(1300)
            pg.locator(".airi-a .airi-x").scroll_into_view_if_needed(); pg.wait_for_timeout(200)
            c = pg.evaluate(COHERENCIA_AGUA)
            comprobar(c["clasificacion"] == "R4" and c["mostrado"] == c["etiqueta"], f"{P} agua: el resultado principal es el del motor (R4)", c)
            comprobar(c["motivosOk"], f"{P} agua: cada alerta del motor aparece en «¿Por qué…?»", c)
            comprobar(c["recomendacionesOk"] and c["prudencia"], f"{P} agua: «¿Qué puedo hacer ahora?» usa las recomendaciones del motor y pide no hacer cambios bruscos", c)
            comprobar(not pg.evaluate("document.querySelector('.airi-a-detalles').open"), f"{P} agua: el detalle técnico empieza plegado")
            contraste(".airi-a", "agua")
            foto("02_parametros_resultado", "temperatura 29 °C, pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos")

            # ── Compatibilidad: «Mi acuario» con mis mediciones ──
            ir("compatibilidad")
            pg.select_option("#compat-escenario", "mi_acuario"); pg.wait_for_timeout(200)
            comprobar(pg.locator("#compat-mi-acuario").is_visible() and "R4" in pg.inner_text("#compat-mi-acuario-estado"),
                      f"{P} mi acuario: formulario visible y detecta las mediciones validadas")
            pg.fill("#compat-volumen", "200"); pg.select_option("#compat-tipo", "arrecife"); pg.check("#compat-usar-mediciones")

            def elegir(*qs):
                for q in qs:
                    pg.fill("#compat-buscar", q); pg.wait_for_timeout(220)
                    pg.locator("#compat-sugerencias [data-especie]").first.click(); pg.wait_for_timeout(120)

            def vaciar():
                while pg.locator("#compat-especies-seleccionadas [data-quitar]").count():
                    pg.locator("#compat-especies-seleccionadas [data-quitar]").first.click(); pg.wait_for_timeout(80)

            def condiciones():
                return pg.evaluate("AIRIMotor.condicionesMedidas(window.airiAnalisis.ultimo.informe)")

            def comparar(entrada, nombre, estado, obs):
                pg.click("#compat-comparar"); pg.wait_for_timeout(900)
                c = pg.evaluate(COHERENCIA_COMPAT, entrada)
                comprobar(c.get("estado") == estado and c["mostrado"] == c["etiqueta"], f"{P} {nombre}: estado mostrado = evaluador ({estado})", c)
                comprobar(c["motivosOk"], f"{P} {nombre}: «¿Por qué…?» = motivos reales del evaluador ({c['nMotivos']})", c)
                comprobar(c["hacerOk"] and c["nHacer"] > 0, f"{P} {nombre}: «¿Qué puedo hacer ahora?» = recomendaciones calculadas ({c['nHacer']})", c)
                comprobar(c["faltaOk"], f"{P} {nombre}: «¿Qué información falta?» completo", c)
                comprobar(c["comparaciones"] == c["esperadas"], f"{P} {nombre}: todas las comparaciones están en «Detalles» ({c['esperadas']})", c)
                comprobar(pg.evaluate(EN_PANTALLA, "#compat-resultado .airi-x-estado"), f"{P} {nombre}: el resultado principal se ve sin recorrer la página")
                comprobar(c["contradiccion"] == c["notaContradiccion"], f"{P} {nombre}: la contradicción se muestra si existe", c)
                foto(nombre, obs)
                return c

            elegir("amphiprion ocellaris", "pterapogon")
            pg.fill('[data-cantidad="pterapogon_kauderni"]', "3")
            foto("03_seleccion_especies", "Mi acuario: 200 L, arrecife, mis mediciones; Pez payaso + 3 Cardenales de Banggai")
            entrada = {"especies": ["amphiprion_ocellaris", {"id": "pterapogon_kauderni", "cantidad": 3}],
                       "acuario": {"tipo": "arrecife", "volumen_l": 200, "condiciones": condiciones()}}
            c = comparar(entrada, "04_resultado_precaucion", "precaucion", "riesgos de comportamiento, varios ejemplares y temperatura medida fuera de rango")
            comprobar("temperatura" in c["hacerTexto"] and "sin hacer cambios bruscos" in c["hacerTexto"],
                      f"{P} precaución: recomienda repetir la medición de temperatura (29 °C fuera de rango) sin cambios bruscos", c["hacerTexto"][:200])
            # «¿Qué puedo hacer ahora?» con el teclado
            pg.focus("#compat-resultado .airi-x-hacer > summary"); pg.keyboard.press("Enter"); pg.wait_for_timeout(120)
            cerrado = not pg.evaluate("document.querySelector('#compat-resultado .airi-x-hacer').open")
            pg.keyboard.press("Enter"); pg.wait_for_timeout(120)
            comprobar(cerrado and pg.evaluate("document.querySelector('#compat-resultado .airi-x-hacer').open"),
                      f"{P} «¿Qué puedo hacer ahora?» se pliega y despliega con el teclado")
            if pg.locator("#compat-resultado .airi-x-mas > summary").count():
                pg.click("#compat-resultado .airi-x-mas > summary"); pg.wait_for_timeout(150)
                comprobar(pg.evaluate("document.querySelector('#compat-resultado .airi-x-mas').open"), f"{P} «Ver motivos más» se despliega")
            pg.locator("#compat-resultado .airi-x-hacer").scroll_into_view_if_needed(); pg.wait_for_timeout(150)
            foto("05_que_puedo_hacer_ahora")
            comprobar(pg.evaluate(TAPADO, "#compat-resultado .airi-x-hacer > summary") == "", f"{P} la mascota no tapa «¿Qué puedo hacer ahora?»",
                      pg.evaluate(TAPADO, "#compat-resultado .airi-x-hacer > summary"))
            pg.click("#compat-resultado .compat-detalles > summary"); pg.wait_for_timeout(150)
            pg.locator("#compat-resultado .compat-comparacion > summary").first.click(); pg.wait_for_timeout(150)
            comprobar(pg.locator("#compat-resultado .compat-comparacion .compat-motivo").first.is_visible(), f"{P} detalles: una comparación muestra sus motivos técnicos")
            pg.locator("#compat-resultado .compat-detalles").scroll_into_view_if_needed()
            foto("06_detalles_desplegados")
            pg.click("#compat-resultado .compat-fuentes > summary"); pg.wait_for_timeout(150)
            enl = pg.eval_on_selector_all("#compat-resultado .compat-fuentes a", "l => l.map(a => [a.href.startsWith('https://'), a.target, a.rel])")
            comprobar(enl and all(x[0] and x[1] == "_blank" and "noopener" in x[2] for x in enl) and "usada en:" in pg.inner_text("#compat-resultado .compat-fuentes"),
                      f"{P} fuentes: enlaces https en pestaña nueva y en qué comparaciones se usan", enl[:2])
            pg.locator("#compat-resultado .compat-fuentes").scroll_into_view_if_needed()
            foto("07_fuentes")
            contraste("#compat-resultado", "compatibilidad (precaución)")

            # Cambio de volumen: 40 L → precaución por volumen; 600 L → sin ese motivo
            vaciar(); elegir("amphiprion ocellaris")
            pg.fill("#compat-volumen", "40"); pg.click("#compat-comparar"); pg.wait_for_timeout(700)
            con40 = "mínimo orientativo" in pg.inner_text("#compat-resultado .airi-x")
            pg.fill("#compat-volumen", "600"); pg.click("#compat-comparar"); pg.wait_for_timeout(700)
            con600 = "Está por debajo del mínimo" in pg.inner_text("#compat-resultado .airi-x")
            comprobar(con40 and not con600, f"{P} cambiar el volumen cambia los motivos (40 L → precaución por volumen; 600 L → no)")

            # Datos inválidos
            pg.fill("#compat-volumen", "-5"); pg.click("#compat-comparar"); pg.wait_for_timeout(500)
            comprobar("El volumen debe ser un número de litros mayor que 0" in pg.inner_text("#compat-resultado"), f"{P} volumen inválido: mensaje comprensible")
            pg.fill("#compat-volumen", "200"); pg.fill('[data-cantidad="amphiprion_ocellaris"]', "0"); pg.click("#compat-comparar"); pg.wait_for_timeout(300)
            comprobar("debe ser un número entero entre 1 y 20" in pg.inner_text("#compat-seleccion-estado"), f"{P} número de ejemplares inválido: mensaje comprensible")
            pg.fill('[data-cantidad="amphiprion_ocellaris"]', "1")

            # Incompatibilidad documentada, información insuficiente y contradicción (sin datos del acuario)
            pg.select_option("#compat-escenario", "solo_especies")
            vaciar(); elegir("pterois", "lysmata amboinensis")
            c = comparar({"especies": ["pterois_volitans", "lysmata_amboinensis"]}, "08_resultado_incompatible", "incompatible",
                         "Pez león + Camarón limpiador: relación documentada (Saltwaterfish y Quality Marine)")
            comprobar("Evita esta combinación" in c["hacerTexto"] and "No es una garantía" not in c["hacerTexto"], f"{P} incompatible: recomienda evitar la combinación, sin positivos")
            vaciar(); elegir("amphiprion ocellaris", "nemateleotris")
            c = comparar({"especies": ["amphiprion_ocellaris", "nemateleotris_magnifica"]}, "09_resultado_sin_datos", "sin_datos",
                         "Pez payaso + Pez fuego: sin conflictos, pero sin evidencia de convivencia")
            comprobar("no la des por hecha" in c["hacerTexto"] or "no des por hecho" in c["hacerTexto"], f"{P} sin datos: advierte que no se confirma la convivencia")
            vaciar(); elegir("leucosternon", "gramma")
            comparar({"especies": ["acanthurus_leucosternon", "gramma_loreto"]}, "10_resultado_contradiccion", "precaucion",
                     "Cirujano polvo azul + Gramma real: evidencia positiva y riesgos a la vez")
            contraste("#compat-resultado", "compatibilidad (contradicción)")

            comprobar(pg.evaluate("document.documentElement.scrollWidth") <= w + 1, f"{P} sin desplazamiento horizontal")
            comprobar(not errores, f"{P} consola sin errores", errores[:3])
            comprobar(not faltan, f"{P} sin recursos faltantes", faltan[:3])
            comprobar(not externas, f"{P} sin peticiones externas", externas[:3])
            ctx.close()
        nav.close()

    ok = sum(r["ok"] for r in resultados)
    (ev / "resultados_e2e_explicaciones.json").write_text(json.dumps({"fecha": time.strftime("%Y-%m-%d %H:%M"), "aprobadas": ok,
        "total": len(resultados), "comprobaciones": resultados, "capturas": capturas}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\n{ok} de {len(resultados)} comprobaciones superadas · {len(capturas)} capturas en {ev}")
    sys.exit(0 if ok == len(resultados) else 1)


if __name__ == "__main__":
    main()
