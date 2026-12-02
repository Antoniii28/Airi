"""AIRI · Prueba de los defectos encontrados en la demostración del 2026-12-02 (uso real, escritorio y móvil).

  1. Agua con todo lo evaluado en rango (R3 solo por «sin referencia»): «¿Qué puedo hacer ahora?» tiene contenido.
  2. Compatibilidad: el buscador no distingue tildes («camaron» encuentra «Camarón limpiador»).
  3. «Comparar selección» desactivado se ve desactivado y el estado dice qué falta (escenario o especies).
  4. La ayuda bajo el selector de escenario corresponde al escenario elegido.
  5. El aviso de la comparación solo con fichas no habla de «tus mediciones».
  6. «Resumen de tu acuario»: «los datos del agua cambiaron» (no «de el agua»).
  7. Título y pie con la versión publicada (v0.8).

    python integracion/pruebas/e2e_demo.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
Código 1 si algo falla.
"""
import argparse, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from e2e_candidata import CONTRASTE  # mismo criterio WCAG AA que la prueba general

RAIZ = Path(__file__).resolve().parents[2]
URL = (RAIZ / "interfaz" / "prototipo" / "index.html").as_uri()
VISTAS = [("escritorio", 1366, 900, "claro"), ("movil", 390, 844, "oscuro")]
resultados = []


def comprobar(cond, nombre, detalle=""):
    resultados.append(bool(cond))
    print(("OK    " if cond else "FALLA ") + nombre + ("" if cond else f"  {str(detalle)[:240]}"))


def main():
    try: sys.stdout.reconfigure(errors="replace")
    except Exception: pass
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default="/usr/bin/google-chrome")
    args = ap.parse_args()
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

            def ir(tab):
                if pg.locator("#menu-toggle").is_visible():
                    if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                        pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                pg.locator(f'nav [data-tab="{tab}"]').first.click(); pg.wait_for_timeout(450)

            comprobar(pg.title() == "AIRI · Prototipo v0.8" and "AIRI v0.8" in pg.inner_text("footer"), f"{P} título y pie con la versión v0.8")

            # 1. Agua en rango: «¿Qué puedo hacer ahora?» con contenido
            ir("agua")
            for i, v in enumerate(["25", "8.2", "35", "0", "0", "10"]): pg.fill(f"#p{i}", v)
            pg.click("#evaluar"); pg.wait_for_selector("#resultado .airi-a", timeout=5000); pg.wait_for_timeout(1100)
            hacer = pg.eval_on_selector_all("#resultado .airi-x-hacer li", "l => l.map(x => x.textContent)")
            comprobar(len(hacer) >= 1 and "temperatura puede compararse" in hacer[0].lower(),
                      f"{P} agua en rango: «¿Qué puedo hacer ahora?» tiene un paso", hacer)

            # 2–5. Compatibilidad
            ir("compatibilidad")
            pg.fill("#compat-buscar", "camaron limpiador"); pg.wait_for_timeout(250)
            sug = pg.eval_on_selector_all("#compat-sugerencias [data-especie]", "l => l.map(b => b.dataset.especie)")
            comprobar("lysmata_amboinensis" in sug, f"{P} «camaron limpiador» (sin tilde) encuentra el Camarón limpiador", sug)
            pg.locator('#compat-sugerencias [data-especie="lysmata_amboinensis"]').click(); pg.wait_for_timeout(150)
            pg.fill("#compat-buscar", "payaso comun"); pg.wait_for_timeout(250)
            pg.locator('#compat-sugerencias [data-especie="amphiprion_ocellaris"]').click(); pg.wait_for_timeout(150)
            boton = pg.evaluate("(() => { const b = document.getElementById('compat-comparar'), s = getComputedStyle(b); return [b.disabled, +s.opacity, s.cursor]; })()")
            estado = pg.inner_text("#compat-seleccion-estado") if pg.locator("#compat-seleccion-estado").count() else pg.evaluate(
                "(document.querySelector('#compatibilidad [aria-live]') || {}).textContent || ''")
            comprobar(boton[0] and boton[1] < 0.8 and boton[2] == "not-allowed", f"{P} sin escenario, «Comparar selección» se ve desactivado", boton)
            comprobar("elige un escenario" in estado.lower(), f"{P} sin escenario, el estado dice qué falta", estado)
            ayudas = {}
            for v in ["solo_especies", "arrecife_300", "mi_acuario"]:
                pg.select_option("#compat-escenario", v); pg.wait_for_timeout(120)
                ayudas[v] = pg.inner_text("#compat-escenario-ayuda")
            comprobar("solo con sus fichas" in ayudas["solo_especies"] and "arrecife" in ayudas["arrecife_300"] and "tus mediciones" in ayudas["mi_acuario"]
                      and len(set(ayudas.values())) == 3, f"{P} la ayuda del escenario cambia con la opción elegida", ayudas)
            pg.select_option("#compat-escenario", "solo_especies"); pg.wait_for_timeout(150)
            boton = pg.evaluate("(() => { const b = document.getElementById('compat-comparar'), s = getComputedStyle(b); return [b.disabled, +s.opacity]; })()")
            comprobar(not boton[0] and boton[1] == 1, f"{P} con escenario y dos especies, el botón se ve activo", boton)
            pg.click("#compat-comparar"); pg.wait_for_selector("#compat-resultado .airi-x", timeout=5000); pg.wait_for_timeout(600)
            aviso = pg.inner_text("#compat-resultado .airi-x-aviso")
            comprobar("mediciones" not in aviso and "fichas" in aviso, f"{P} comparación solo con fichas: el aviso no habla de tus mediciones", aviso)
            contraste = pg.evaluate(CONTRASTE, "#compatibilidad")
            comprobar(not contraste, f"{P} Compatibilidad: contraste WCAG AA", contraste)

            # 6. Resumen desactualizado: gramática
            ir("agua"); pg.fill("#p0", "28"); ir("inicio")
            viejo = pg.inner_text("#airi-resumen .airi-r-aviso-viejo")
            comprobar("los datos del agua cambiaron" in viejo and "de el" not in viejo, f"{P} resumen: «los datos del agua cambiaron»", viejo)

            comprobar(not errores, f"{P} sin errores de consola", errores)
            comprobar(not externas, f"{P} sin peticiones externas", externas)
            ctx.close()
        nav.close()
    ok = sum(resultados)
    print(f"\n{ok}/{len(resultados)} comprobaciones correctas")
    sys.exit(0 if ok == len(resultados) else 1)


if __name__ == "__main__":
    main()
