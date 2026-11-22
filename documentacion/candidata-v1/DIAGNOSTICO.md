# AIRI · Versión candidata v1 — Diagnóstico inicial (22-11-2026)

Estado comprobado **antes** de modificar archivos. Responsable de la integración: José (motor, arquitectura, integración y QA).

## 1. Git y Pull Requests

| Rama | Commit revisado | Fecha | Respecto a `main` (`2f52b2e`) | PR |
|---|---|---|---|---|
| `main` | `2f52b2e` | 16-11-2026 | — | — |
| `equipo/brayan-fichas-especies` | `05120b3` | 18-11-2026 | +5 / −20 (base antigua) | #17 abierto |
| `equipo/yair-compatibilidad` | `28b5b85` | 20-11-2026 | +5 / −20 (base antigua) | #19 abierto |
| `equipo/paola-interfaz-documentacion` | `3fae552` | 20-11-2026 | +48 / −0 | #21 abierto |
| `equipo/jose-motor-agente` | `18b7a5e` | 16-11-2026 | integrada en `main` (PR #18) | #18 fusionado |
| `fix/accesos-personales-airi-v0.7` | `223dd82` | 16-11-2026 | +3 | #20 abierto (fuera de esta candidata) |

Cambios locales del propietario en la copia principal (`Airi-oficial`): `publico/wrangler.produccion.jsonc` modificado y
`revision_paola.diff` sin seguimiento. **No se tocaron**: la candidata se construyó en un `git worktree` aparte.

## 2. Contratos revisados

| Contrato | Archivo | Estado |
|---|---|---|
| Motor → interfaz y otros módulos | `motor/CONTRATO_SALIDA.md` (§1–§8, `condicionesMedidas`) | Vigente en `main` |
| Fichas → compatibilidad e interfaz | `especies/CONTRATO_FICHAS.md` (catálogo v0.8, 79 especies, 263 fuentes) | Rama de Brayan |
| Compatibilidad → interfaz | `compatibilidad/CONTRATO.md` v0.3.0 (estados, motivos, `notas_convivencia`, propuesta `convivencia.relaciones`) | Rama de Yair |

## 3. Problemas confirmados en el código actual (no en conclusiones antiguas)

| # | Módulo | Problema | Evidencia |
|---|---|---|---|
| D1 | Interfaz (Paola) | `compatibilidad.js` descarga módulo, catálogo y ejemplos de **ramas remotas de GitHub**. «Comparar selección» no funciona ni con red: `raw.githubusercontent.com` sirve el `.js` como `text/plain` con `nosniff` y Chrome se niega a ejecutarlo | `compatibilidad.js:4-6`; cabeceras comprobadas con `curl -I` |
| D2 | Interfaz (Paola) | Lista preliminar de 6 especies con fotos de Wikimedia enlazadas en caliente (sin autor ni licencia) que compite con las fichas de Brayan → **3 conflictos de Git** en `index.html` | Fusión de prueba |
| D3 | Fichas (Brayan) | `generar_fichas.py --comprobar` falla siempre en Windows: la huella SHA-256 se calcula sobre bytes CRLF y la versionada es LF. Además, cualquier argumento (p. ej. `--help`) regenera los archivos | `generar_fichas.py:371, 416` |
| D4 | Compatibilidad (Yair) | `generar_ejemplos.js --comprobar` compara byte a byte: los 11 ejemplos figuran «desactualizados» en Windows con contenido idéntico | `generar_ejemplos.js:64`; 25/26 pruebas |
| D5 | Pruebas E2E (José) | Las tres E2E abortan con el menú lateral de Paola (pulsan pestañas ocultas) | `e2e_analisis.py`, `e2e_mascota.py`, `e2e_piloto.py` |
| D6 | Piloto (José) | El sitio publicable no incluye la compatibilidad (404) | `publico/preparar-estaticos.mjs:53` |
| D7 | Catálogo | Ninguna especie tiene `convivencia.relaciones`: ningún par real puede tener evidencia estructurada | Catálogo v0.8 |
| D8 | Interfaz | Contraste insuficiente en modo oscuro (fichas 1,19:1; chat 1,56:1) | Medición con navegador |

**Corregido desde auditorías anteriores (verificado en el código actual):** el evaluador de Yair ya no acepta relaciones
con fuentes inexistentes (`airi-compatibilidad.js:189-194`); Paola ya obtiene las especies del catálogo completo (no de su
lista de 6); los scripts E2E sí terminan con código 1 cuando fallan.

## 4. Pruebas al inicio (versión candidata tras fusionar, antes de corregir)

| Suite | Resultado |
|---|---|
| Motor Python | 84/84 |
| Motor, chat y mascota (Node) | 11/11 · 16/16 · 42/42 |
| Compatibilidad (Node) | **25/26** (ejemplos, por CRLF) |
| Generador de fichas `--comprobar` | **falla** (CRLF) |
| Worker del piloto (Node) | 57/57 |
| Python `tests/` · `chat/pruebas` | 8/8 · 29/29 |
| E2E análisis · mascota · piloto | **abortan** (menú lateral) |

## 5. Dependencias externas y archivos sensibles

- Externas detectadas: `raw.githubusercontent.com` (D1) y `commons.wikimedia.org` (D2). Ninguna queda en la candidata.
- Sensibles: ningún secreto en el código; `.dev.vars`, `dist/` y `.wrangler/` están ignorados. El chat del piloto se prueba
  solo con el servidor **simulado** (`publico/dev/servidor-dev.mjs`), con códigos y claves ficticios.
- Imagen a revisar: `especies/imagenes/chiloscyllium-punctatum.jpg` contiene en sus metadatos
  «File source: http://commons.wikimedia.org/wiki/File:Bamboo_Shark.jpg», pero el catálogo la declara «generada con IA»
  sin licencia. Es la única de las 79 con metadatos de terceros. No se modificó (datos de Brayan): **requiere revisión humana**.
