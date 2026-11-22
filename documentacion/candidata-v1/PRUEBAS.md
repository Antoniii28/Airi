# AIRI · Versión candidata v1 — Informe de pruebas (22-11-2026)

Todas las cifras son de la **última ejecución sobre la versión candidata final**, en Windows 11 con Chrome, Python 3.13 y
Node 22. Ninguna prueba se modificó para ocultar un error: los cambios en pruebas están justificados en `CAMBIOS.md`.

## 1. Pruebas automatizadas

| Suite | Comando | Resultado | Código de salida |
|---|---|---|---|
| Motor (Python) | `python -m unittest discover -s motor/pruebas` | **84/84** | 0 |
| Motor (Node, paridad y conformidad) | `node --test interfaz/motor/pruebas/motor.test.js` | **11/11** | 0 |
| Chat (Node) | `node --test interfaz/chat/pruebas/habla.test.js interfaz/chat/pruebas/markdown.test.js` | **16/16** | 0 |
| Mascota (Node) | `node --test interfaz/mascota/pruebas/*.test.js` | **42/42** | 0 |
| Compatibilidad de Yair (Node) | `node --test compatibilidad/pruebas/compatibilidad.test.js` | **26/26** | 0 |
| Ejemplos de compatibilidad al día | `node compatibilidad/herramientas/generar_ejemplos.js --comprobar` | correcto | 0 |
| Fichas de Brayan al día | `python especies/herramientas/generar_fichas.py --comprobar` | **79 fichas validadas** | 0 |
| **Integración entre módulos (nueva)** | `node --test integracion/pruebas/integracion.test.js` | **12/12** | 0 |
| Worker del piloto (Node) | `cd publico && node --test` | **57/57** | 0 |
| Servidor y control de uso (Python) | `python -m unittest discover -s tests` | **8/8** | 0 |
| Servidor del chat (Python) | `python -m unittest discover -s chat/pruebas` | **29/29** | 0 |
| **Total de pruebas unitarias y de integración** | | **285/285** | |

`chat/pruebas/test_servidor.py:170` es **intermitente en Windows** (`ConnectionAbortedError`): falló 1 de 3 ejecuciones
tanto aquí como en `main`. No lo causa esta integración (ver `PENDIENTES.md`).

## 2. Pruebas de navegador (Playwright con Chrome real)

| Suite | Comando | Resultado | Código de salida |
|---|---|---|---|
| Análisis del agua | `python interfaz/motor/pruebas/e2e_analisis.py --chrome <ruta>` | **57/57** | 0 |
| Mascota (regresión con y sin mascota) | `python interfaz/mascota/pruebas/e2e_mascota.py --chrome <ruta>` | **76/76** | 0 |
| Piloto con la CSP de producción (servidor simulado) | `python publico/pruebas/e2e_piloto.py --chrome <ruta>` | **37/37** | 0 |
| **Uso real de la candidata (nueva)** | `python integracion/pruebas/e2e_candidata.py --chrome <ruta>` | **319/319** | 0 |
| **Total de comprobaciones en navegador** | | **489/489** | |

Antes de las correcciones, las tres E2E existentes abortaban y la prueba de uso real daba 277/319 (ver `CAMBIOS.md`).

### Qué cubre `e2e_candidata.py`

Se ejecuta en **escritorio (1366×900), tableta (820×1180) y móvil (390×844)**, cada uno en **modo claro y oscuro** (6
recorridos), más un recorrido con `prefers-reduced-motion`:

- **Navegación:** menú lateral (abrir, cerrar con Escape devolviendo el foco), todas las secciones, cambio de tema y su persistencia.
- **Motor:** entradas vacías (R3), inválidas (señaladas como INVÁLIDO) y anomalías con datos faltantes (R4), con el aviso de límites.
- **Fichas:** 79 tarjetas, todas las imágenes cargan y sin deformar, búsqueda por nombre común y científico y sin tildes, varias coincidencias, sin resultados, apertura con teclado, ventana dentro de la pantalla, rótulo «generada con IA», fuentes enlazadas, cierre con Escape devolviendo el foco.
- **Volver arriba:** aparece tras desplazarse, queda junto al pez sin taparlo, vuelve arriba con teclado, sigue disponible con la mascota oculta y no se solapa con «Mostrar AIRI»; con movimiento reducido es inmediato y sin animación.
- **Compatibilidad:** catálogo local (79), selección y eliminación de especies, resultado incompatible con motivo y fuente, resultado extenso (6 especies con acuario de arrecife) con la contradicción visible, ejemplo de demostración, error de carga simulado con mensaje comprensible, y el resto de AIRI sigue funcionando.
- **Chat:** solo se abre la sección; **no se envía nada al servicio**.
- **En cada recorrido:** sin desplazamiento horizontal, contraste WCAG AA (≥ 4,5:1) en cada sección, sin errores de JavaScript, sin recursos faltantes y **sin peticiones a internet** (bloqueadas y registradas).

Resultado detallado: [`resultados_e2e.json`](resultados_e2e.json) · salida completa: [`salida_e2e_candidata.txt`](salida_e2e_candidata.txt).

## 3. Pruebas visuales: capturas de esta versión

72 capturas nuevas, generadas por `e2e_candidata.py` sobre la versión final. Ninguna procede de ejecuciones anteriores.
Las capturas de página completa muestran el encabezado y la mascota a media altura porque son elementos fijos.

| Escenario | Vista | Resolución | Tema | Resultado | Captura | Observaciones |
|---|---|---|---|---|---|---|
| Inicio | escritorio | 1366x900 | claro | correcto | [01_inicio__escritorio__claro.jpg](capturas/01_inicio__escritorio__claro.jpg) | — |
| Menú desplegado | escritorio | 1366x900 | claro | correcto | [02_menu_desplegado__escritorio__claro.jpg](capturas/02_menu_desplegado__escritorio__claro.jpg) | — |
| Motor: resultado R4 (página completa) | escritorio | 1366x900 | claro | correcto | [03_motor_resultado__escritorio__claro.jpg](capturas/03_motor_resultado__escritorio__claro.jpg) | pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Fichas (79) | escritorio | 1366x900 | claro | correcto | [04_fichas__escritorio__claro.jpg](capturas/04_fichas__escritorio__claro.jpg) | — |
| Búsqueda con varias coincidencias | escritorio | 1366x900 | claro | correcto | [05_fichas_varias_coincidencias__escritorio__claro.jpg](capturas/05_fichas_varias_coincidencias__escritorio__claro.jpg) | búsqueda «payaso»: 4 especies |
| Ficha abierta | escritorio | 1366x900 | claro | correcto | [06_ficha_abierta__escritorio__claro.jpg](capturas/06_ficha_abierta__escritorio__claro.jpg) | — |
| Volver arriba con mascota | escritorio | 1366x900 | claro | correcto | [07_volver_arriba_con_mascota__escritorio__claro.jpg](capturas/07_volver_arriba_con_mascota__escritorio__claro.jpg) | — |
| Volver arriba sin mascota | escritorio | 1366x900 | claro | correcto | [08_volver_arriba_sin_mascota__escritorio__claro.jpg](capturas/08_volver_arriba_sin_mascota__escritorio__claro.jpg) | — |
| Compatibilidad: incompatible (página completa) | escritorio | 1366x900 | claro | correcto | [09_compat_incompatible__escritorio__claro.jpg](capturas/09_compat_incompatible__escritorio__claro.jpg) | Tiburón bambú + Estrella Linckia azul |
| Compatibilidad: resultado extenso | escritorio | 1366x900 | claro | correcto | [10_compat_resultado_extenso__escritorio__claro.jpg](capturas/10_compat_resultado_extenso__escritorio__claro.jpg) | 6 especies, acuario de arrecife 300 L; página de 37946 px de alto |
| Compatibilidad: error de carga simulado | escritorio | 1366x900 | claro | correcto | [11_compat_error_carga__escritorio__claro.jpg](capturas/11_compat_error_carga__escritorio__claro.jpg) | ejemplos no disponibles (simulado) |
| Chat (sin enviar) | escritorio | 1366x900 | claro | correcto | [12_chat_sin_enviar__escritorio__claro.jpg](capturas/12_chat_sin_enviar__escritorio__claro.jpg) | no se envía ninguna pregunta |
| Inicio | escritorio | 1366x900 | oscuro | correcto | [01_inicio__escritorio__oscuro.jpg](capturas/01_inicio__escritorio__oscuro.jpg) | — |
| Menú desplegado | escritorio | 1366x900 | oscuro | correcto | [02_menu_desplegado__escritorio__oscuro.jpg](capturas/02_menu_desplegado__escritorio__oscuro.jpg) | — |
| Motor: resultado R4 (página completa) | escritorio | 1366x900 | oscuro | correcto | [03_motor_resultado__escritorio__oscuro.jpg](capturas/03_motor_resultado__escritorio__oscuro.jpg) | pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Fichas (79) | escritorio | 1366x900 | oscuro | correcto | [04_fichas__escritorio__oscuro.jpg](capturas/04_fichas__escritorio__oscuro.jpg) | — |
| Búsqueda con varias coincidencias | escritorio | 1366x900 | oscuro | correcto | [05_fichas_varias_coincidencias__escritorio__oscuro.jpg](capturas/05_fichas_varias_coincidencias__escritorio__oscuro.jpg) | búsqueda «payaso»: 4 especies |
| Ficha abierta | escritorio | 1366x900 | oscuro | correcto | [06_ficha_abierta__escritorio__oscuro.jpg](capturas/06_ficha_abierta__escritorio__oscuro.jpg) | — |
| Volver arriba con mascota | escritorio | 1366x900 | oscuro | correcto | [07_volver_arriba_con_mascota__escritorio__oscuro.jpg](capturas/07_volver_arriba_con_mascota__escritorio__oscuro.jpg) | — |
| Volver arriba sin mascota | escritorio | 1366x900 | oscuro | correcto | [08_volver_arriba_sin_mascota__escritorio__oscuro.jpg](capturas/08_volver_arriba_sin_mascota__escritorio__oscuro.jpg) | — |
| Compatibilidad: incompatible (página completa) | escritorio | 1366x900 | oscuro | correcto | [09_compat_incompatible__escritorio__oscuro.jpg](capturas/09_compat_incompatible__escritorio__oscuro.jpg) | Tiburón bambú + Estrella Linckia azul |
| Compatibilidad: resultado extenso | escritorio | 1366x900 | oscuro | correcto | [10_compat_resultado_extenso__escritorio__oscuro.jpg](capturas/10_compat_resultado_extenso__escritorio__oscuro.jpg) | 6 especies, acuario de arrecife 300 L; página de 37946 px de alto |
| Compatibilidad: error de carga simulado | escritorio | 1366x900 | oscuro | correcto | [11_compat_error_carga__escritorio__oscuro.jpg](capturas/11_compat_error_carga__escritorio__oscuro.jpg) | ejemplos no disponibles (simulado) |
| Chat (sin enviar) | escritorio | 1366x900 | oscuro | correcto | [12_chat_sin_enviar__escritorio__oscuro.jpg](capturas/12_chat_sin_enviar__escritorio__oscuro.jpg) | no se envía ninguna pregunta |
| Inicio | tableta | 820x1180 | claro | correcto | [01_inicio__tableta__claro.jpg](capturas/01_inicio__tableta__claro.jpg) | — |
| Menú desplegado | tableta | 820x1180 | claro | correcto | [02_menu_desplegado__tableta__claro.jpg](capturas/02_menu_desplegado__tableta__claro.jpg) | — |
| Motor: resultado R4 (página completa) | tableta | 820x1180 | claro | correcto | [03_motor_resultado__tableta__claro.jpg](capturas/03_motor_resultado__tableta__claro.jpg) | pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Fichas (79) | tableta | 820x1180 | claro | correcto | [04_fichas__tableta__claro.jpg](capturas/04_fichas__tableta__claro.jpg) | — |
| Búsqueda con varias coincidencias | tableta | 820x1180 | claro | correcto | [05_fichas_varias_coincidencias__tableta__claro.jpg](capturas/05_fichas_varias_coincidencias__tableta__claro.jpg) | búsqueda «payaso»: 4 especies |
| Ficha abierta | tableta | 820x1180 | claro | correcto | [06_ficha_abierta__tableta__claro.jpg](capturas/06_ficha_abierta__tableta__claro.jpg) | — |
| Volver arriba con mascota | tableta | 820x1180 | claro | correcto | [07_volver_arriba_con_mascota__tableta__claro.jpg](capturas/07_volver_arriba_con_mascota__tableta__claro.jpg) | — |
| Volver arriba sin mascota | tableta | 820x1180 | claro | correcto | [08_volver_arriba_sin_mascota__tableta__claro.jpg](capturas/08_volver_arriba_sin_mascota__tableta__claro.jpg) | — |
| Compatibilidad: incompatible (página completa) | tableta | 820x1180 | claro | correcto | [09_compat_incompatible__tableta__claro.jpg](capturas/09_compat_incompatible__tableta__claro.jpg) | Tiburón bambú + Estrella Linckia azul |
| Compatibilidad: resultado extenso | tableta | 820x1180 | claro | correcto | [10_compat_resultado_extenso__tableta__claro.jpg](capturas/10_compat_resultado_extenso__tableta__claro.jpg) | 6 especies, acuario de arrecife 300 L; página de 42535 px de alto |
| Compatibilidad: error de carga simulado | tableta | 820x1180 | claro | correcto | [11_compat_error_carga__tableta__claro.jpg](capturas/11_compat_error_carga__tableta__claro.jpg) | ejemplos no disponibles (simulado) |
| Chat (sin enviar) | tableta | 820x1180 | claro | correcto | [12_chat_sin_enviar__tableta__claro.jpg](capturas/12_chat_sin_enviar__tableta__claro.jpg) | no se envía ninguna pregunta |
| Inicio | tableta | 820x1180 | oscuro | correcto | [01_inicio__tableta__oscuro.jpg](capturas/01_inicio__tableta__oscuro.jpg) | — |
| Menú desplegado | tableta | 820x1180 | oscuro | correcto | [02_menu_desplegado__tableta__oscuro.jpg](capturas/02_menu_desplegado__tableta__oscuro.jpg) | — |
| Motor: resultado R4 (página completa) | tableta | 820x1180 | oscuro | correcto | [03_motor_resultado__tableta__oscuro.jpg](capturas/03_motor_resultado__tableta__oscuro.jpg) | pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Fichas (79) | tableta | 820x1180 | oscuro | correcto | [04_fichas__tableta__oscuro.jpg](capturas/04_fichas__tableta__oscuro.jpg) | — |
| Búsqueda con varias coincidencias | tableta | 820x1180 | oscuro | correcto | [05_fichas_varias_coincidencias__tableta__oscuro.jpg](capturas/05_fichas_varias_coincidencias__tableta__oscuro.jpg) | búsqueda «payaso»: 4 especies |
| Ficha abierta | tableta | 820x1180 | oscuro | correcto | [06_ficha_abierta__tableta__oscuro.jpg](capturas/06_ficha_abierta__tableta__oscuro.jpg) | — |
| Volver arriba con mascota | tableta | 820x1180 | oscuro | correcto | [07_volver_arriba_con_mascota__tableta__oscuro.jpg](capturas/07_volver_arriba_con_mascota__tableta__oscuro.jpg) | — |
| Volver arriba sin mascota | tableta | 820x1180 | oscuro | correcto | [08_volver_arriba_sin_mascota__tableta__oscuro.jpg](capturas/08_volver_arriba_sin_mascota__tableta__oscuro.jpg) | — |
| Compatibilidad: incompatible (página completa) | tableta | 820x1180 | oscuro | correcto | [09_compat_incompatible__tableta__oscuro.jpg](capturas/09_compat_incompatible__tableta__oscuro.jpg) | Tiburón bambú + Estrella Linckia azul |
| Compatibilidad: resultado extenso | tableta | 820x1180 | oscuro | correcto | [10_compat_resultado_extenso__tableta__oscuro.jpg](capturas/10_compat_resultado_extenso__tableta__oscuro.jpg) | 6 especies, acuario de arrecife 300 L; página de 42535 px de alto |
| Compatibilidad: error de carga simulado | tableta | 820x1180 | oscuro | correcto | [11_compat_error_carga__tableta__oscuro.jpg](capturas/11_compat_error_carga__tableta__oscuro.jpg) | ejemplos no disponibles (simulado) |
| Chat (sin enviar) | tableta | 820x1180 | oscuro | correcto | [12_chat_sin_enviar__tableta__oscuro.jpg](capturas/12_chat_sin_enviar__tableta__oscuro.jpg) | no se envía ninguna pregunta |
| Inicio | movil | 390x844 | claro | correcto | [01_inicio__movil__claro.jpg](capturas/01_inicio__movil__claro.jpg) | — |
| Menú desplegado | movil | 390x844 | claro | correcto | [02_menu_desplegado__movil__claro.jpg](capturas/02_menu_desplegado__movil__claro.jpg) | — |
| Motor: resultado R4 (página completa) | movil | 390x844 | claro | correcto | [03_motor_resultado__movil__claro.jpg](capturas/03_motor_resultado__movil__claro.jpg) | pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Fichas (79) | movil | 390x844 | claro | correcto | [04_fichas__movil__claro.jpg](capturas/04_fichas__movil__claro.jpg) | — |
| Búsqueda con varias coincidencias | movil | 390x844 | claro | correcto | [05_fichas_varias_coincidencias__movil__claro.jpg](capturas/05_fichas_varias_coincidencias__movil__claro.jpg) | búsqueda «payaso»: 4 especies |
| Ficha abierta | movil | 390x844 | claro | correcto | [06_ficha_abierta__movil__claro.jpg](capturas/06_ficha_abierta__movil__claro.jpg) | — |
| Volver arriba con mascota | movil | 390x844 | claro | correcto | [07_volver_arriba_con_mascota__movil__claro.jpg](capturas/07_volver_arriba_con_mascota__movil__claro.jpg) | — |
| Volver arriba sin mascota | movil | 390x844 | claro | correcto | [08_volver_arriba_sin_mascota__movil__claro.jpg](capturas/08_volver_arriba_sin_mascota__movil__claro.jpg) | — |
| Compatibilidad: incompatible (página completa) | movil | 390x844 | claro | correcto | [09_compat_incompatible__movil__claro.jpg](capturas/09_compat_incompatible__movil__claro.jpg) | Tiburón bambú + Estrella Linckia azul |
| Compatibilidad: resultado extenso | movil | 390x844 | claro | correcto | [10_compat_resultado_extenso__movil__claro.jpg](capturas/10_compat_resultado_extenso__movil__claro.jpg) | 6 especies, acuario de arrecife 300 L; página de 54152 px de alto |
| Compatibilidad: error de carga simulado | movil | 390x844 | claro | correcto | [11_compat_error_carga__movil__claro.jpg](capturas/11_compat_error_carga__movil__claro.jpg) | ejemplos no disponibles (simulado) |
| Chat (sin enviar) | movil | 390x844 | claro | correcto | [12_chat_sin_enviar__movil__claro.jpg](capturas/12_chat_sin_enviar__movil__claro.jpg) | no se envía ninguna pregunta |
| Inicio | movil | 390x844 | oscuro | correcto | [01_inicio__movil__oscuro.jpg](capturas/01_inicio__movil__oscuro.jpg) | — |
| Menú desplegado | movil | 390x844 | oscuro | correcto | [02_menu_desplegado__movil__oscuro.jpg](capturas/02_menu_desplegado__movil__oscuro.jpg) | — |
| Motor: resultado R4 (página completa) | movil | 390x844 | oscuro | correcto | [03_motor_resultado__movil__oscuro.jpg](capturas/03_motor_resultado__movil__oscuro.jpg) | pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Fichas (79) | movil | 390x844 | oscuro | correcto | [04_fichas__movil__oscuro.jpg](capturas/04_fichas__movil__oscuro.jpg) | — |
| Búsqueda con varias coincidencias | movil | 390x844 | oscuro | correcto | [05_fichas_varias_coincidencias__movil__oscuro.jpg](capturas/05_fichas_varias_coincidencias__movil__oscuro.jpg) | búsqueda «payaso»: 4 especies |
| Ficha abierta | movil | 390x844 | oscuro | correcto | [06_ficha_abierta__movil__oscuro.jpg](capturas/06_ficha_abierta__movil__oscuro.jpg) | — |
| Volver arriba con mascota | movil | 390x844 | oscuro | correcto | [07_volver_arriba_con_mascota__movil__oscuro.jpg](capturas/07_volver_arriba_con_mascota__movil__oscuro.jpg) | — |
| Volver arriba sin mascota | movil | 390x844 | oscuro | correcto | [08_volver_arriba_sin_mascota__movil__oscuro.jpg](capturas/08_volver_arriba_sin_mascota__movil__oscuro.jpg) | — |
| Compatibilidad: incompatible (página completa) | movil | 390x844 | oscuro | correcto | [09_compat_incompatible__movil__oscuro.jpg](capturas/09_compat_incompatible__movil__oscuro.jpg) | Tiburón bambú + Estrella Linckia azul |
| Compatibilidad: resultado extenso | movil | 390x844 | oscuro | correcto | [10_compat_resultado_extenso__movil__oscuro.jpg](capturas/10_compat_resultado_extenso__movil__oscuro.jpg) | 6 especies, acuario de arrecife 300 L; página de 54152 px de alto |
| Compatibilidad: error de carga simulado | movil | 390x844 | oscuro | correcto | [11_compat_error_carga__movil__oscuro.jpg](capturas/11_compat_error_carga__movil__oscuro.jpg) | ejemplos no disponibles (simulado) |
| Chat (sin enviar) | movil | 390x844 | oscuro | correcto | [12_chat_sin_enviar__movil__oscuro.jpg](capturas/12_chat_sin_enviar__movil__oscuro.jpg) | no se envía ninguna pregunta |
