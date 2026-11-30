"""AIRI · Prueba de uso real de la versión candidata en un navegador (José).

Recorre la aplicación como una persona en escritorio, tableta y móvil, en modo claro y oscuro, guarda capturas con
nombre de escenario y comprueba: navegación y menú, motor (entradas válidas, inválidas e incompletas), fichas
(búsqueda, varias coincidencias, abrir/cerrar, fuentes, teclado), compatibilidad (selección, eliminación, comparación,
estados, resultados extensos, ejemplos, errores de carga), mascota visible/oculta, «volver arriba», tema, consola,
recursos, peticiones externas, desbordamiento, superposiciones, imágenes deformadas y contraste (WCAG AA).

No usa la red ni el servicio de chat, ni códigos de acceso. Uso:
    python integracion/pruebas/e2e_candidata.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
        [--capturas documentacion/candidata-v1/capturas] [--informe documentacion/candidata-v1/resultados_e2e.json]
Termina con código 1 si alguna comprobación falla.
"""
import argparse, json, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parents[2]
URL = (RAIZ / "interfaz" / "prototipo" / "index.html").as_uri()
CAT = json.loads((RAIZ / "especies" / "datos" / "catalogo_inicial.json").read_text(encoding="utf-8"))
N = len(CAT["especies"])
VISTAS = {"escritorio": (1366, 900), "tableta": (820, 1180), "movil": (390, 844)}

resultados, escenarios = [], []


def comprobar(cond, nombre, detalle=""):
    resultados.append({"ok": bool(cond), "prueba": nombre, "detalle": "" if cond else str(detalle)[:300]})
    print(("OK    " if cond else "FALLA ") + nombre + ("" if cond else f"  {str(detalle)[:200]}"))
    return bool(cond)


def norm(s):
    import unicodedata
    return unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode()


def coincidencias(q):
    q = norm(q)
    return sum(q in norm(" ".join([e["nombre_comun"], e["nombre_cientifico"]] + (e.get("otros_nombres") or [])))
               for e in CAT["especies"])


CONTRASTE = r"""sec => { const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
 const lum=c=>{const a=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
 const out=[]; const root=document.querySelector(sec); if(!root) return out;
 for (const el of root.querySelectorAll('*')) {
   if (![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())) continue;
   if (el.closest('#inicio .inicio-hero')) continue;  // texto blanco sobre la ilustración de la pecera: se revisa en la captura
   const cs=getComputedStyle(el), r=el.getBoundingClientRect(); if(!r.width||!r.height||cs.visibility==='hidden'||+cs.opacity===0) continue;
   let n=el,bg=null; while(n&&n.nodeType===1){const s=getComputedStyle(n); const c=rgb(s.backgroundColor);
     if(s.backgroundImage!=='none'&&!c.length) {bg=null;break}
     if(c.length>=3&&(c[3]===undefined||c[3]>0.5)){bg=c;break} n=n.parentElement}
   if(!bg) continue;
   const fg=rgb(cs.color); const [a,b]=[lum(fg),lum(bg)].sort((x,y)=>y-x); const k=(a+.05)/(b+.05);
   const fs=parseFloat(cs.fontSize), bold=+cs.fontWeight>=700, min=(fs>=24||(fs>=18.66&&bold))?3:4.5;
   if(k<min-0.01) out.push((el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\s+/)[0]:el.tagName.toLowerCase())+(el.id?'#'+el.id:'')+' '+k.toFixed(2)+':1 «'+el.textContent.trim().slice(0,24)+'»');
 } return [...new Set(out)].slice(0,6); }"""

SOLAPES = r"""sel => [...document.querySelectorAll(sel)].filter(e => { const r=e.getBoundingClientRect();
   if(!r.width||!r.height||r.bottom<0||r.top>innerHeight) return false;
   const pts=[[r.left+r.width/2,r.top+r.height/2]];
   return pts.some(([x,y]) => { const a=document.elementFromPoint(x,y); return a && !(a===e||e.contains(a)||a.contains(e)); }); })
   .map(e => (e.id||e.className||e.tagName)+'' ).slice(0,5)"""

DEFORMADAS = r"""() => [...document.querySelectorAll('#catalogo img, dialog img, header img')].filter(i => { const r=i.getBoundingClientRect();
   if(!i.complete||!i.naturalWidth||!r.width||!r.height) return false; const fit=getComputedStyle(i).objectFit;
   if(fit==='cover'||fit==='contain'||fit==='scale-down') return false;
   return Math.abs((r.width/r.height)/(i.naturalWidth/i.naturalHeight)-1) > 0.04; }).map(i => i.src.split('/').pop()).slice(0,5)"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default="/usr/bin/google-chrome")
    ap.add_argument("--capturas", default=str(RAIZ / "documentacion" / "candidata-v1" / "capturas"))
    ap.add_argument("--informe", default=str(RAIZ / "documentacion" / "candidata-v1" / "resultados_e2e.json"))
    args = ap.parse_args()
    cap = Path(args.capturas); cap.mkdir(parents=True, exist_ok=True)

    def foto(pg, nombre, vista, tema, obs="", completa=False):
        archivo = f"{nombre}__{vista}__{tema}.jpg"   # JPEG: evidencia legible con un tamaño razonable para Git
        pg.screenshot(path=str(cap / archivo), full_page=completa, type="jpeg", quality=70)
        w, h = VISTAS[vista]
        escenarios.append({"escenario": nombre, "vista": vista, "resolucion": f"{w}x{h}", "tema": tema,
                           "captura": archivo, "observaciones": obs})

    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=args.chrome)
        for vista, (w, h) in VISTAS.items():
            for tema in ("claro", "oscuro"):
                P = f"[{vista} · {tema}]"
                ctx = nav.new_context(viewport={"width": w, "height": h}, has_touch=w < 900, is_mobile=w < 600)
                # Tema inicial solo en la primera carga (así se puede comprobar que el cambio persiste al recargar).
                ctx.add_init_script("try{if(!sessionStorage.getItem('e2e-tema')){localStorage.setItem('airi-tema','" +
                                    ("dark" if tema == "oscuro" else "light") + "');sessionStorage.setItem('e2e-tema','1')}}catch(e){}")
                externas = []
                ctx.route(re.compile(r"^https?://"), lambda r: (externas.append(r.request.url[:100]), r.abort()))
                pg = ctx.new_page(); errores, faltan = [], []
                pg.on("pageerror", lambda e: errores.append("pageerror: " + str(e)[:150]))
                pg.on("console", lambda m: m.type == "error" and errores.append(m.text[:150]))
                pg.on("requestfailed", lambda r: not r.url.startswith("http") and faltan.append(r.url[-70:]))
                pg.goto(URL); pg.wait_for_timeout(1200)

                def ir(tab):
                    if pg.locator("#menu-toggle").is_visible():
                        if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
                            pg.wait_for_timeout(350); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
                        pg.locator(f'nav [data-tab="{tab}"]').first.click()
                    else:
                        pg.locator(f'[data-tab="{tab}"]').first.click()
                    pg.wait_for_timeout(450)

                def revisar(sec, etiqueta):
                    comprobar(pg.evaluate("document.documentElement.scrollWidth") <= w + 1, f"{P} {etiqueta}: sin desplazamiento horizontal",
                              pg.evaluate("document.documentElement.scrollWidth"))
                    c = pg.evaluate(CONTRASTE, sec)
                    comprobar(not c, f"{P} {etiqueta}: texto legible (contraste WCAG AA)", c)

                # ── Inicio y menú ──
                comprobar(pg.evaluate("document.documentElement.dataset.theme") == ("dark" if tema == "oscuro" else "light"), f"{P} tema aplicado")
                revisar("main", "inicio"); foto(pg, "01_inicio", vista, tema)
                pg.click("#menu-toggle"); pg.wait_for_timeout(400)
                comprobar(pg.get_attribute("#menu-toggle", "aria-expanded") == "true", f"{P} el menú se despliega")
                foto(pg, "02_menu_desplegado", vista, tema)
                pg.keyboard.press("Escape"); pg.wait_for_timeout(450)
                comprobar(pg.evaluate("document.activeElement.id") == "menu-toggle", f"{P} Escape cierra el menú y devuelve el foco")

                # ── Motor: incompleto, inválido, válido ──
                ir("agua")
                pg.click("#evaluar"); pg.wait_for_timeout(1200)
                t = pg.inner_text("#agua")
                comprobar("R3" in t or "insuficiente" in t.lower(), f"{P} motor: sin datos → información insuficiente (R3)")
                for i, v in enumerate(["26", "abc", "", "-1", "", ""]): pg.fill(f"#p{i}", v)
                pg.click("#evaluar"); pg.wait_for_timeout(1200)
                t = pg.inner_text("#agua")
                comprobar("INVÁLIDO" in t.upper(), f"{P} motor: valores inválidos señalados")
                for i, v in enumerate(["26", "8.4", "35", "0.6", "0.1", ""]): pg.fill(f"#p{i}", v)
                pg.click("#evaluar"); pg.wait_for_timeout(1300)
                t = pg.inner_text("#agua")
                comprobar(pg.get_attribute(".airi-a", "data-clasificacion") == "R4" and "No diagnostica" in t and "¿Qué puedo hacer ahora?" in t,
                          f"{P} motor: anomalías + datos faltantes (R4) con resumen, «¿Qué puedo hacer ahora?» y aviso de límites")
                revisar("#agua", "parámetros del agua"); foto(pg, "03_motor_resultado", vista, tema, "pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos", completa=True)

                # ── Fichas (Brayan) ──
                ir("especies")
                comprobar(pg.locator("#catalogo article").count() == N, f"{P} fichas: {N} tarjetas")
                rotas = pg.evaluate("Promise.all([...document.querySelectorAll('#catalogo img')].map(i=>{i.loading='eager';return i.decode().then(()=>0,()=>1)})).then(a=>a.reduce((x,y)=>x+y,0))")
                comprobar(rotas == 0, f"{P} fichas: todas las imágenes cargan", rotas)
                comprobar(not pg.evaluate(DEFORMADAS), f"{P} fichas: imágenes sin deformar", pg.evaluate(DEFORMADAS))
                revisar("#especies", "fichas"); foto(pg, "04_fichas", vista, tema)
                for q in ["payaso", "Zebrasoma", "idolo", "zzz"]:
                    pg.fill("#buscar", q); pg.wait_for_timeout(300)
                    k = pg.locator("#catalogo article").count()
                    comprobar(k == coincidencias(q) and (k or "No hay coincidencias" in pg.inner_text("#catalogo")),
                              f"{P} fichas: búsqueda «{q}» → {coincidencias(q)}", k)
                pg.fill("#buscar", "payaso"); pg.wait_for_timeout(300)
                foto(pg, "05_fichas_varias_coincidencias", vista, tema, "búsqueda «payaso»: 4 especies")
                pg.fill("#buscar", ""); pg.wait_for_timeout(300)
                pg.locator("#catalogo button.ficha-abrir").first.focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(500)
                dlg = pg.locator("dialog.ficha-dialogo")
                comprobar(dlg.is_visible(), f"{P} fichas: Enter abre la ficha")
                r = dlg.bounding_box()
                comprobar(r and r["x"] >= 0 and r["y"] >= 0 and r["x"] + r["width"] <= w + 1 and r["y"] + r["height"] <= h + 1,
                          f"{P} fichas: la ventana cabe en la pantalla", r)
                comprobar("Imagen ilustrativa generada con IA" in dlg.inner_text(), f"{P} fichas: imagen rotulada como ilustrativa (IA)")
                pg.locator("dialog.ficha-dialogo .ficha-notas summary").click(); pg.wait_for_timeout(300)
                comprobar(pg.locator("dialog.ficha-dialogo .ficha-notas a[href^='https://']").count() > 0, f"{P} fichas: «Notas y fuentes» lista las fuentes enlazadas")
                revisar("dialog.ficha-dialogo", "ficha abierta"); foto(pg, "06_ficha_abierta", vista, tema)
                pg.keyboard.press("Escape"); pg.wait_for_timeout(350)
                comprobar(not dlg.is_visible() and "ficha-abrir" in (pg.evaluate("document.activeElement.className") or ""),
                          f"{P} fichas: Escape cierra y devuelve el foco")

                # ── Volver arriba + mascota ──
                pg.mouse.wheel(0, 3000); pg.wait_for_timeout(600)
                b = pg.locator("#volver-arriba")
                comprobar(b.is_visible(), f"{P} volver arriba: aparece tras desplazarse")
                av = pg.locator(".airi-m-flotante .airi-m-avatar")
                if av.is_visible():
                    rb, ra = b.bounding_box(), av.bounding_box()
                    comprobar(rb["x"] + rb["width"] <= ra["x"] + 2, f"{P} volver arriba: junto a la mascota sin taparla", (rb, ra))
                comprobar(not pg.evaluate(SOLAPES, "#volver-arriba"), f"{P} volver arriba: no queda tapado")
                foto(pg, "07_volver_arriba_con_mascota", vista, tema)
                b.focus(); pg.keyboard.press("Enter"); pg.wait_for_timeout(1500)
                comprobar(pg.evaluate("scrollY") == 0, f"{P} volver arriba: vuelve al inicio (teclado)")
                pg.evaluate("window.airiMascota.ocultar()"); pg.wait_for_timeout(300); pg.mouse.wheel(0, 3000); pg.wait_for_timeout(500)
                comprobar(b.is_visible() and not pg.evaluate("document.body.classList.contains('arriba-con-mascota')"),
                          f"{P} volver arriba: sigue disponible con la mascota oculta")
                comprobar(not pg.evaluate(SOLAPES, "#volver-arriba, .airi-m-mostrar"), f"{P} volver arriba y «Mostrar AIRI» no se tapan")
                foto(pg, "08_volver_arriba_sin_mascota", vista, tema)
                pg.evaluate("window.airiMascota.mostrar()"); pg.wait_for_timeout(300); pg.evaluate("scrollTo(0,0)")

                # ── Compatibilidad (Yair) ──
                ir("compatibilidad"); pg.wait_for_timeout(300)
                comprobar(f"{N} especies" in pg.inner_text("#compat-seleccion-estado"), f"{P} compatibilidad: catálogo local cargado ({N})",
                          pg.inner_text("#compat-seleccion-estado"))
                pg.select_option("#compat-escenario", "solo_especies")
                for q in ["ocellaris", "chiloscyllium", "linckia"]:
                    pg.fill("#compat-buscar", q); pg.wait_for_timeout(250); pg.locator("#compat-sugerencias [data-especie]").first.click(); pg.wait_for_timeout(150)
                comprobar(pg.locator("#compat-especies-seleccionadas [data-quitar]").count() == 3, f"{P} compatibilidad: selección de 3 especies")
                pg.locator('#compat-especies-seleccionadas [data-quitar="amphiprion_ocellaris"]').click(); pg.wait_for_timeout(200)
                comprobar(pg.locator("#compat-especies-seleccionadas [data-quitar]").count() == 2, f"{P} compatibilidad: quitar una especie")
                pg.click("#compat-comparar"); pg.wait_for_timeout(700)
                t = pg.inner_text("#compat-resultado")
                x = pg.inner_text("#compat-resultado .airi-x")
                comprobar(pg.inner_text("#compat-resultado .airi-x-estado") == "No compatibles" and "invertebrados" in x and "Fuentes:" in x,
                          f"{P} compatibilidad: tiburón bambú + estrella Linckia → no compatibles, con motivo y fuente en el resumen", x[:160])
                revisar("#compatibilidad", "compatibilidad"); foto(pg, "09_compat_incompatible", vista, tema, "Tiburón bambú + Estrella Linckia azul", completa=True)
                for q in [x["data-quitar"] for x in []]: pass
                while pg.locator("#compat-especies-seleccionadas [data-quitar]").count():
                    pg.locator("#compat-especies-seleccionadas [data-quitar]").first.click(); pg.wait_for_timeout(100)
                pg.select_option("#compat-escenario", "arrecife_300")
                for q in ["leucosternon", "gramma", "zoanthus", "clavularia", "ocellaris", "lysmata amboinensis"]:
                    pg.fill("#compat-buscar", q); pg.wait_for_timeout(200); pg.locator("#compat-sugerencias [data-especie]").first.click(); pg.wait_for_timeout(120)
                pg.click("#compat-comparar"); pg.wait_for_timeout(900)
                t = pg.inner_text("#compat-resultado")
                pg.click("#compat-resultado .compat-detalles > summary"); pg.wait_for_timeout(200)
                t = pg.inner_text("#compat-resultado")
                comprobar(pg.locator("#compat-resultado .compat-comparacion").count() == 21 and "en el acuario" in t and
                          pg.inner_text("#compat-resultado .airi-x-estado") in ("Precaución: revisar convivencia", "No compatibles"),
                          f"{P} compatibilidad: 6 especies + acuario (15 pares y 6 frente al acuario, plegados en «Detalles»)", t[:120])
                comprobar("contradictoria" in t.lower() or "contradicción" in t.lower(), f"{P} compatibilidad: muestra la contradicción del cirujano polvo azul")
                comprobar("Compatible (orientativo)" not in t.split("Resultado general")[0] if "Resultado general" in t else True, f"{P} compatibilidad: sin «compatible» global sin evidencia")
                revisar("#compatibilidad", "compatibilidad extensa")
                alto = pg.evaluate("document.documentElement.scrollHeight")   # página muy larga: se captura la vista, no la página entera
                pg.locator("#compat-resultado").scroll_into_view_if_needed(); pg.wait_for_timeout(200)
                foto(pg, "10_compat_resultado_extenso", vista, tema, f"6 especies, acuario de arrecife 300 L; página de {alto} px de alto")
                pg.select_option("#compat-ejemplo", index=1); pg.wait_for_timeout(500)
                comprobar("Demostración ficticia" in pg.inner_text("#compat-resultado") and pg.locator("#compat-resultado .airi-x").count() == 1,
                          f"{P} compatibilidad: ejemplo de demostración local, rotulado como ficticio")
                # Error de carga simulado: falta el paquete de ejemplos → mensaje claro y el resto sigue funcionando
                pg.evaluate("delete window.AIRICompatEjemplos"); pg.select_option("#compat-ejemplo", index=2); pg.wait_for_timeout(500)
                t = pg.inner_text("#compat-resultado")
                comprobar("No se cargaron los ejemplos" in t and "El resto de AIRI sigue funcionando" in t, f"{P} compatibilidad: error de carga comprensible", t[:120])
                foto(pg, "11_compat_error_carga", vista, tema, "ejemplos no disponibles (simulado)")
                ir("especies")
                comprobar(pg.locator("#catalogo article").count() == N, f"{P} tras el error, las demás secciones siguen funcionando")

                # ── Chat (sin enviar nada al servicio) y tema ──
                ir("chat"); revisar("#chat", "chat"); foto(pg, "12_chat_sin_enviar", vista, tema, "no se envía ninguna pregunta")
                pg.click("#tema-toggle"); pg.wait_for_timeout(300)
                comprobar(pg.evaluate("document.documentElement.dataset.theme") == ("light" if tema == "oscuro" else "dark"), f"{P} el botón cambia el tema")
                pg.reload(); pg.wait_for_timeout(900)
                comprobar(pg.evaluate("document.documentElement.dataset.theme") == ("light" if tema == "oscuro" else "dark"), f"{P} el tema elegido persiste")

                comprobar(not errores, f"{P} consola sin errores de JavaScript", errores[:3])
                comprobar(not faltan, f"{P} sin recursos faltantes", faltan[:3])
                comprobar(not externas, f"{P} sin peticiones externas", externas[:3])
                ctx.close()

        # Movimiento reducido: sin animación al volver arriba
        ctx = nav.new_context(viewport={"width": 1366, "height": 900}, reduced_motion="reduce"); pg = ctx.new_page()
        pg.goto(URL); pg.wait_for_timeout(900); pg.click("#menu-toggle"); pg.wait_for_timeout(350)
        pg.locator('nav [data-tab="especies"]').click(); pg.wait_for_timeout(400); pg.mouse.wheel(0, 3000); pg.wait_for_timeout(500)
        pg.click("#volver-arriba"); pg.wait_for_timeout(100)
        comprobar(pg.evaluate("scrollY") == 0 and not pg.evaluate("document.querySelector('.airi-m-avatar').classList.contains('airi-impulso')"),
                  "[movimiento reducido] volver arriba es inmediato y sin animación del pez")
        ctx.close(); nav.close()

    ok = sum(r["ok"] for r in resultados)
    Path(args.informe).parent.mkdir(parents=True, exist_ok=True)
    Path(args.informe).write_text(json.dumps({"fecha": time.strftime("%Y-%m-%d %H:%M"), "aprobadas": ok, "total": len(resultados),
        "comprobaciones": resultados, "capturas": escenarios}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\n{ok} de {len(resultados)} comprobaciones superadas · {len(escenarios)} capturas en {cap}")
    sys.exit(0 if ok == len(resultados) else 1)


if __name__ == "__main__":
    main()
