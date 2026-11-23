# AIRI · Versión candidata v1.1 — utilidad, explicaciones y «¿Qué puedo hacer ahora?» (22-11-2026)

**Estado:** segunda iteración sobre la versión candidata v1. Probada localmente. **No está fusionada en `main`, no se ha
publicado la rama ni se ha desplegado.** Rama local `integracion/airi-candidata-v1` · carpeta
`%USERPROFILE%\Proyectos\Airi-candidata`. La documentación de la v1 sigue en [`../candidata-v1/`](../candidata-v1/README.md).

## 1. Diagnóstico inicial (antes de cambiar nada)

- Candidata en `95db877`, árbol limpio; `main` (`2f52b2e`) y las ramas personales sin cambios desde la v1.
- Línea base: motor 84/84 · Node de interfaz 69/69 · compatibilidad 26/26 · integración 12/12 · 79 fichas validadas · Worker 57/57.
- **Qué evalúa ya el evaluador de Yair** (no se modificó):

| Factor | ¿Se evalúa? | Cómo |
|---|---|---|
| Especies y cantidad de ejemplares | Sí | `{id, cantidad}`; varios ejemplares de una especie territorial o solitaria → precaución |
| Volumen del acuario | Sí | Frente al litraje mínimo orientativo de la ficha (precaución si es menor) |
| Temperatura y pH | Sí | Rangos entre especies (sin solapamiento → incompatible) y frente a las mediciones del motor |
| Salinidad | **No** | Fichas en gravedad específica y motor en ppt; sin conversión acordada con fuente → se informa como limitación |
| Temperamento y territorialidad | Sí | Diferencia de temperamento o ambas territoriales → precaución |
| Tamaño adulto | Solo contexto | No hay umbral de depredación por tamaño con fuente: no se inventa |
| Relaciones documentadas | Sí | `convivencia.relaciones` con fuente registrada y cita literal |
| Arrecife | Sí | `adecuado_arrecife` con tipo de acuario «arrecife» |
| Invertebrados | Mediante relaciones | Solo cuando una fuente lo documenta |

- **Qué faltaba de verdad:** la pantalla solo ofrecía dos escenarios fijos (sin volumen, tipo, ejemplares ni las mediciones
  propias); los resultados eran técnicos y todos desplegados (página de ~38 000 px con 6 especies); no había explicación en
  lenguaje sencillo ni «¿Qué puedo hacer ahora?»; el panel del agua mezclaba resumen y detalle técnico.

## 2. Mejoras implementadas

| Mejora | Dónde | Responsable original que se conserva |
|---|---|---|
| **Explicación en lenguaje sencillo** (resultado, qué significa, por qué, qué falta) y **«¿Qué puedo hacer ahora?»**, derivadas de los resultados reales, sin IA generativa | Módulo nuevo `interfaz/explicaciones/` | — (nuevo, José) |
| **Escenario «Mi acuario»**: volumen, tipo y, si quieres, tus mediciones validadas en «Parámetros del agua» | Pantalla de compatibilidad | Paola (pantalla), Yair (evaluador sin cambios) |
| **Número de ejemplares** por especie (1–20) | Pantalla de compatibilidad | Paola / Yair |
| **Tres niveles**: resumen visible · «Detalles de la evaluación» (cada comparación plegada) · «Fuentes» (y en qué comparaciones se usan) | Pantalla de compatibilidad | Contenido de Paola intacto dentro de «Detalles» |
| Resumen y «¿Qué puedo hacer ahora?» en **Parámetros del agua**; el detalle técnico de siempre, en «Detalles técnicos» | Panel del motor | José |
| Rótulo **«Demostración ficticia»** frente a **«Evaluación con datos reales»** | Pantalla de compatibilidad | Paola |
| **6 relaciones de convivencia más** verificadas literalmente (13 en total, 29 pares incompatibles documentados) | Catálogo | Brayan (datos), Yair (esquema) |

**Cómo se garantiza que las explicaciones no inventan:** cada motivo es el texto del módulo; cada recomendación es una
acción breve derivada del criterio del motivo (o la recomendación curada del motor); el estado no se recalcula; ninguna
frase afirma seguridad ni propone correcciones químicas o cambios bruscos. Lo comprueban 8 pruebas de propiedades sobre los
3081 pares, escenarios de acuario y todos los casos de conformidad del motor, y la prueba en navegador compara lo mostrado
con lo calculado en cada caso (una mutación que omite una recomendación produce 35 fallos).

**Colores:** gris neutro para «información insuficiente»; ámbar para precaución; rojo para conflicto; verde suave solo para
«compatible (orientativo)» y «dentro de las referencias». Contraste AA comprobado en ambos temas.

## 3. Fuentes científicas consultadas en esta iteración (22-11-2026)

| Fuente | Tipo | Resultado | Afirmación que respalda (cita literal en el catálogo) |
|---|---|---|---|
| [Saltwaterfish — Lionfish For Sale](https://www.saltwaterfish.com/category-saltwater-fish_lionfish) | comercial | HTTP 200 | «Lionfish are not safe tank mates for shrimp or crabs.» → pez león incompatible con crustáceos |
| [Quality Marine — The Indian Ocean Volitan Lionfish](https://www.qualitymarine.com/news/the-indian-ocean-volitan-lionfish/) | comercial | HTTP 200 | «housing them with any fish or shrimp small enough to fit into their cavernous mouths» (corrobora) |
| [Saltwaterfish — Volitan Lionfish](https://www.saltwaterfish.com/product-volitan-lionfish) | comercial | HTTP 200 | Se contradice («Temperament: Aggressive» y «generally peaceful»): **no se codifica**, se documenta |
| [Saltwaterfish — Chocolate Chip Starfish](https://www.saltwaterfish.com/product-chocolate-chip-starfish) | comercial | HTTP 200 | «They should not be paired with predatory fish or with soft corals, tubeworms, and clams» → estrella chocochip incompatible con octocorales, gusano plumero y almejas. La página se contradice sobre «reef safe» (documentado) |
| [Quality Marine — A Copper Show Stopper](https://www.qualitymarine.com/news/a-copper-show-stopper/) | comercial | HTTP 200 | «they can also eat some desirable reef inhabitants like tubeworms, clams…» y «Butterfly fish can be aggressive towards other similar fish» → precauciones del pez mariposa bandas de cobre |
| Búsqueda web (foros de Saltwaterfish, resúmenes del buscador) | comunidad | — | **No se usaron como evidencia**: solo para localizar páginas |
| LiveAquaria | comercial | HTTP 429 (bloquea consultas automáticas) | Relaciones que solo dependen de ella: **pendientes** |

No se encontraron, para estas especies, publicaciones científicas o institucionales sobre convivencia **en acuario** (FishBase
y SeaLifeBase describen biología y hábitat). Todas las relaciones tienen `confianza: "baja"`. Detalle del método y de las 7
relaciones de la v1: [`../candidata-v1/COMPATIBILIDAD_CIENTIFICA.md`](../candidata-v1/COMPATIBILIDAD_CIENTIFICA.md).

Efecto en los 3081 pares: `incompatible` 18 → **29**; `precaucion` 1831 → 1829; `sin_datos` 1232 → 1223; `compatible` 0
(ninguna combinación real tiene evidencia positiva suficiente sin conflictos: es lo correcto con los datos actuales).

## 4. Pruebas (última ejecución, versión final)

| Suite | Resultado |
|---|---|
| Motor Python | 84/84 |
| Motor · chat · mascota (Node) | 11/11 · 16/16 · 42/42 |
| Compatibilidad de Yair | 26/26 (+ ejemplos al día) |
| Fichas de Brayan `--comprobar` | 79 validadas |
| Integración entre módulos | 12/12 |
| **Explicaciones (nueva)** | **8/8** |
| Worker del piloto · Python `tests/` · servidor del chat | 57/57 · 8/8 · 29/29 |
| **Unitarias y de integración** | **293/293** |
| E2E análisis del agua | **60/60** (+3: resumen visible, detalle plegado, teclado) |
| E2E mascota | 76/76 |
| E2E piloto con la CSP de producción | 37/37 |
| E2E uso real general (`e2e_candidata.py`) | 319/319 |
| **E2E de esta iteración (`e2e_explicaciones.py`, nueva)** | **255/255** |
| **Comprobaciones en navegador** | **747/747** |

Todas terminan con código 0. Salidas: [`salida_e2e_explicaciones.txt`](salida_e2e_explicaciones.txt),
[`salida_e2e_candidata.txt`](salida_e2e_candidata.txt), [`resultados_e2e_candidata.json`](resultados_e2e_candidata.json),
[`evidencias/resultados_e2e_explicaciones.json`](evidencias/resultados_e2e_explicaciones.json).

Errores encontrados y corregidos durante la iteración: dos fallos de mis propias pruebas (tipo de acuario inválido —el
evaluador lo rechaza, correcto— y una inyección de HTML en un motivo que no se muestra); las recomendaciones repetían los
motivos y se duplicaban (se reescribieron como acciones breves y agrupadas); un ejemplo que yo había añadido («introducirlos
a la vez») no procedía de la ficha concreta y se retiró; la E2E del análisis plegaba el globo de la mascota al desplegar el
detalle (orden de la prueba, no defecto).

## 5. Evidencias de esta iteración

50 capturas nuevas (escritorio, tableta y móvil; claro y oscuro), generadas por `integracion/pruebas/e2e_explicaciones.py`.

| Escenario | Vista | Resolución | Tema | Resultado | Captura | Observaciones |
|---|---|---|---|---|---|---|
| Vista inicial | escritorio | 1366x900 | claro | correcto | [01_vista_inicial__escritorio__claro.jpg](evidencias/01_vista_inicial__escritorio__claro.jpg) | — |
| Evaluación de parámetros (R4) con explicación | escritorio | 1366x900 | claro | correcto | [02_parametros_resultado__escritorio__claro.jpg](evidencias/02_parametros_resultado__escritorio__claro.jpg) | temperatura 29 °C, pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Selección de especies en «Mi acuario» | escritorio | 1366x900 | claro | correcto | [03_seleccion_especies__escritorio__claro.jpg](evidencias/03_seleccion_especies__escritorio__claro.jpg) | Mi acuario: 200 L, arrecife, mis mediciones; Pez payaso + 3 Cardenales de Banggai |
| Resultado de precaución | escritorio | 1366x900 | claro | correcto | [04_resultado_precaucion__escritorio__claro.jpg](evidencias/04_resultado_precaucion__escritorio__claro.jpg) | riesgos de comportamiento, varios ejemplares y temperatura medida fuera de rango |
| «¿Qué puedo hacer ahora?» | escritorio | 1366x900 | claro | correcto | [05_que_puedo_hacer_ahora__escritorio__claro.jpg](evidencias/05_que_puedo_hacer_ahora__escritorio__claro.jpg) | — |
| Detalles científicos desplegados | escritorio | 1366x900 | claro | correcto | [06_detalles_desplegados__escritorio__claro.jpg](evidencias/06_detalles_desplegados__escritorio__claro.jpg) | — |
| Fuentes y comparaciones en que se usan | escritorio | 1366x900 | claro | correcto | [07_fuentes__escritorio__claro.jpg](evidencias/07_fuentes__escritorio__claro.jpg) | — |
| Resultado de incompatibilidad documentada | escritorio | 1366x900 | claro | correcto | [08_resultado_incompatible__escritorio__claro.jpg](evidencias/08_resultado_incompatible__escritorio__claro.jpg) | Pez león + Camarón limpiador: relación documentada (Saltwaterfish y Quality Marine) |
| Resultado de información insuficiente | escritorio | 1366x900 | claro | correcto | [09_resultado_sin_datos__escritorio__claro.jpg](evidencias/09_resultado_sin_datos__escritorio__claro.jpg) | Pez payaso + Pez fuego: sin conflictos, pero sin evidencia de convivencia |
| Resultado con información contradictoria | escritorio | 1366x900 | claro | correcto | [10_resultado_contradiccion__escritorio__claro.jpg](evidencias/10_resultado_contradiccion__escritorio__claro.jpg) | Cirujano polvo azul + Gramma real: evidencia positiva y riesgos a la vez |
| Vista inicial | escritorio | 1366x900 | oscuro | correcto | [01_vista_inicial__escritorio__oscuro.jpg](evidencias/01_vista_inicial__escritorio__oscuro.jpg) | — |
| Evaluación de parámetros (R4) con explicación | escritorio | 1366x900 | oscuro | correcto | [02_parametros_resultado__escritorio__oscuro.jpg](evidencias/02_parametros_resultado__escritorio__oscuro.jpg) | temperatura 29 °C, pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Selección de especies en «Mi acuario» | escritorio | 1366x900 | oscuro | correcto | [03_seleccion_especies__escritorio__oscuro.jpg](evidencias/03_seleccion_especies__escritorio__oscuro.jpg) | Mi acuario: 200 L, arrecife, mis mediciones; Pez payaso + 3 Cardenales de Banggai |
| Resultado de precaución | escritorio | 1366x900 | oscuro | correcto | [04_resultado_precaucion__escritorio__oscuro.jpg](evidencias/04_resultado_precaucion__escritorio__oscuro.jpg) | riesgos de comportamiento, varios ejemplares y temperatura medida fuera de rango |
| «¿Qué puedo hacer ahora?» | escritorio | 1366x900 | oscuro | correcto | [05_que_puedo_hacer_ahora__escritorio__oscuro.jpg](evidencias/05_que_puedo_hacer_ahora__escritorio__oscuro.jpg) | — |
| Detalles científicos desplegados | escritorio | 1366x900 | oscuro | correcto | [06_detalles_desplegados__escritorio__oscuro.jpg](evidencias/06_detalles_desplegados__escritorio__oscuro.jpg) | — |
| Fuentes y comparaciones en que se usan | escritorio | 1366x900 | oscuro | correcto | [07_fuentes__escritorio__oscuro.jpg](evidencias/07_fuentes__escritorio__oscuro.jpg) | — |
| Resultado de incompatibilidad documentada | escritorio | 1366x900 | oscuro | correcto | [08_resultado_incompatible__escritorio__oscuro.jpg](evidencias/08_resultado_incompatible__escritorio__oscuro.jpg) | Pez león + Camarón limpiador: relación documentada (Saltwaterfish y Quality Marine) |
| Resultado de información insuficiente | escritorio | 1366x900 | oscuro | correcto | [09_resultado_sin_datos__escritorio__oscuro.jpg](evidencias/09_resultado_sin_datos__escritorio__oscuro.jpg) | Pez payaso + Pez fuego: sin conflictos, pero sin evidencia de convivencia |
| Resultado con información contradictoria | escritorio | 1366x900 | oscuro | correcto | [10_resultado_contradiccion__escritorio__oscuro.jpg](evidencias/10_resultado_contradiccion__escritorio__oscuro.jpg) | Cirujano polvo azul + Gramma real: evidencia positiva y riesgos a la vez |
| Vista inicial | tableta | 820x1180 | claro | correcto | [01_vista_inicial__tableta__claro.jpg](evidencias/01_vista_inicial__tableta__claro.jpg) | — |
| Evaluación de parámetros (R4) con explicación | tableta | 820x1180 | claro | correcto | [02_parametros_resultado__tableta__claro.jpg](evidencias/02_parametros_resultado__tableta__claro.jpg) | temperatura 29 °C, pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Selección de especies en «Mi acuario» | tableta | 820x1180 | claro | correcto | [03_seleccion_especies__tableta__claro.jpg](evidencias/03_seleccion_especies__tableta__claro.jpg) | Mi acuario: 200 L, arrecife, mis mediciones; Pez payaso + 3 Cardenales de Banggai |
| Resultado de precaución | tableta | 820x1180 | claro | correcto | [04_resultado_precaucion__tableta__claro.jpg](evidencias/04_resultado_precaucion__tableta__claro.jpg) | riesgos de comportamiento, varios ejemplares y temperatura medida fuera de rango |
| «¿Qué puedo hacer ahora?» | tableta | 820x1180 | claro | correcto | [05_que_puedo_hacer_ahora__tableta__claro.jpg](evidencias/05_que_puedo_hacer_ahora__tableta__claro.jpg) | — |
| Detalles científicos desplegados | tableta | 820x1180 | claro | correcto | [06_detalles_desplegados__tableta__claro.jpg](evidencias/06_detalles_desplegados__tableta__claro.jpg) | — |
| Fuentes y comparaciones en que se usan | tableta | 820x1180 | claro | correcto | [07_fuentes__tableta__claro.jpg](evidencias/07_fuentes__tableta__claro.jpg) | — |
| Resultado de incompatibilidad documentada | tableta | 820x1180 | claro | correcto | [08_resultado_incompatible__tableta__claro.jpg](evidencias/08_resultado_incompatible__tableta__claro.jpg) | Pez león + Camarón limpiador: relación documentada (Saltwaterfish y Quality Marine) |
| Resultado de información insuficiente | tableta | 820x1180 | claro | correcto | [09_resultado_sin_datos__tableta__claro.jpg](evidencias/09_resultado_sin_datos__tableta__claro.jpg) | Pez payaso + Pez fuego: sin conflictos, pero sin evidencia de convivencia |
| Resultado con información contradictoria | tableta | 820x1180 | claro | correcto | [10_resultado_contradiccion__tableta__claro.jpg](evidencias/10_resultado_contradiccion__tableta__claro.jpg) | Cirujano polvo azul + Gramma real: evidencia positiva y riesgos a la vez |
| Vista inicial | movil | 390x844 | claro | correcto | [01_vista_inicial__movil__claro.jpg](evidencias/01_vista_inicial__movil__claro.jpg) | — |
| Evaluación de parámetros (R4) con explicación | movil | 390x844 | claro | correcto | [02_parametros_resultado__movil__claro.jpg](evidencias/02_parametros_resultado__movil__claro.jpg) | temperatura 29 °C, pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Selección de especies en «Mi acuario» | movil | 390x844 | claro | correcto | [03_seleccion_especies__movil__claro.jpg](evidencias/03_seleccion_especies__movil__claro.jpg) | Mi acuario: 200 L, arrecife, mis mediciones; Pez payaso + 3 Cardenales de Banggai |
| Resultado de precaución | movil | 390x844 | claro | correcto | [04_resultado_precaucion__movil__claro.jpg](evidencias/04_resultado_precaucion__movil__claro.jpg) | riesgos de comportamiento, varios ejemplares y temperatura medida fuera de rango |
| «¿Qué puedo hacer ahora?» | movil | 390x844 | claro | correcto | [05_que_puedo_hacer_ahora__movil__claro.jpg](evidencias/05_que_puedo_hacer_ahora__movil__claro.jpg) | — |
| Detalles científicos desplegados | movil | 390x844 | claro | correcto | [06_detalles_desplegados__movil__claro.jpg](evidencias/06_detalles_desplegados__movil__claro.jpg) | — |
| Fuentes y comparaciones en que se usan | movil | 390x844 | claro | correcto | [07_fuentes__movil__claro.jpg](evidencias/07_fuentes__movil__claro.jpg) | — |
| Resultado de incompatibilidad documentada | movil | 390x844 | claro | correcto | [08_resultado_incompatible__movil__claro.jpg](evidencias/08_resultado_incompatible__movil__claro.jpg) | Pez león + Camarón limpiador: relación documentada (Saltwaterfish y Quality Marine) |
| Resultado de información insuficiente | movil | 390x844 | claro | correcto | [09_resultado_sin_datos__movil__claro.jpg](evidencias/09_resultado_sin_datos__movil__claro.jpg) | Pez payaso + Pez fuego: sin conflictos, pero sin evidencia de convivencia |
| Resultado con información contradictoria | movil | 390x844 | claro | correcto | [10_resultado_contradiccion__movil__claro.jpg](evidencias/10_resultado_contradiccion__movil__claro.jpg) | Cirujano polvo azul + Gramma real: evidencia positiva y riesgos a la vez |
| Vista inicial | movil | 390x844 | oscuro | correcto | [01_vista_inicial__movil__oscuro.jpg](evidencias/01_vista_inicial__movil__oscuro.jpg) | — |
| Evaluación de parámetros (R4) con explicación | movil | 390x844 | oscuro | correcto | [02_parametros_resultado__movil__oscuro.jpg](evidencias/02_parametros_resultado__movil__oscuro.jpg) | temperatura 29 °C, pH 8.4, amoníaco 0.6, nitritos 0.1, sin nitratos |
| Selección de especies en «Mi acuario» | movil | 390x844 | oscuro | correcto | [03_seleccion_especies__movil__oscuro.jpg](evidencias/03_seleccion_especies__movil__oscuro.jpg) | Mi acuario: 200 L, arrecife, mis mediciones; Pez payaso + 3 Cardenales de Banggai |
| Resultado de precaución | movil | 390x844 | oscuro | correcto | [04_resultado_precaucion__movil__oscuro.jpg](evidencias/04_resultado_precaucion__movil__oscuro.jpg) | riesgos de comportamiento, varios ejemplares y temperatura medida fuera de rango |
| «¿Qué puedo hacer ahora?» | movil | 390x844 | oscuro | correcto | [05_que_puedo_hacer_ahora__movil__oscuro.jpg](evidencias/05_que_puedo_hacer_ahora__movil__oscuro.jpg) | — |
| Detalles científicos desplegados | movil | 390x844 | oscuro | correcto | [06_detalles_desplegados__movil__oscuro.jpg](evidencias/06_detalles_desplegados__movil__oscuro.jpg) | — |
| Fuentes y comparaciones en que se usan | movil | 390x844 | oscuro | correcto | [07_fuentes__movil__oscuro.jpg](evidencias/07_fuentes__movil__oscuro.jpg) | — |
| Resultado de incompatibilidad documentada | movil | 390x844 | oscuro | correcto | [08_resultado_incompatible__movil__oscuro.jpg](evidencias/08_resultado_incompatible__movil__oscuro.jpg) | Pez león + Camarón limpiador: relación documentada (Saltwaterfish y Quality Marine) |
| Resultado de información insuficiente | movil | 390x844 | oscuro | correcto | [09_resultado_sin_datos__movil__oscuro.jpg](evidencias/09_resultado_sin_datos__movil__oscuro.jpg) | Pez payaso + Pez fuego: sin conflictos, pero sin evidencia de convivencia |
| Resultado con información contradictoria | movil | 390x844 | oscuro | correcto | [10_resultado_contradiccion__movil__oscuro.jpg](evidencias/10_resultado_contradiccion__movil__oscuro.jpg) | Cirujano polvo azul + Gramma real: evidencia positiva y riesgos a la vez |

## 6. Problemas pendientes

| Prioridad | Tema | Responsable |
|---|---|---|
| Alta | Revisar las 13 relaciones de convivencia y las 3 fuentes nuevas añadidas al catálogo | Brayan y Yair |
| Alta | `chiloscyllium-punctatum.jpg`: metadatos de Wikimedia en una imagen declarada «generada con IA» | Brayan |
| Media | ~50 afirmaciones de convivencia dependen de LiveAquaria (HTTP 429): verificarlas a mano | Brayan |
| Media | Salinidad no comparable (gravedad específica frente a ppt) | Equipo |
| Media | El globo de la mascota puede cubrir texto del panel durante unos segundos (no tapa controles; se pliega al desplazarse o a los 6 s). Valorar si debe apartarse del panel de resultados | Paola / mascota |
| Media | Decisiones de `motor/REFERENCIAS.md` §9 | Equipo |
| Baja | `chat/pruebas/test_servidor.py:170` intermitente en Windows (también en `main`) | José |
| Baja | Pie de página «AIRI v0.6» | Paola |

**No verificado:** chat real con Gemini (solo el simulado), voz y micrófono con una persona, producción.

## 7. Cómo abrir y detener AIRI

```powershell
cd $env:USERPROFILE\Proyectos\Airi-candidata
node publico\preparar-estaticos.mjs
node publico\dev\servidor-dev.mjs
```

Abre **http://127.0.0.1:8787/**. Para detenerlo: `Ctrl + C`. Sin servidor: abre `interfaz\prototipo\index.html`
directamente (todo funciona salvo el chat). Para el chat simulado, usa el código ficticio `PRUEB-AFICT-ICIA0-00001`.

## 8. Archivos de esta iteración

| Archivo | Módulo | Cambio |
|---|---|---|
| `interfaz/explicaciones/airi-explicaciones.js`, `explicaciones.css` | Nuevo (José) | Explicaciones y presentación de primer nivel |
| `interfaz/prototipo/compatibilidad.js` | Paola | «Mi acuario», ejemplares, tres niveles, rótulo real/ficticio |
| `interfaz/prototipo/index.html` | Paola | Campos de «Mi acuario»; carga del módulo y sus estilos |
| `interfaz/motor/analisis-prototipo.js` | José | Resumen y «Detalles técnicos» plegables |
| `especies/datos/catalogo_inicial.json`, `especies/fichas/{chelmon-rostratus,pterois-volitans}.md`, `interfaz/prototipo/fichas/airi-fichas-datos.js` | Brayan | 6 relaciones y 3 fuentes nuevas (regenerado con su generador) |
| `publico/preparar-estaticos.mjs` | José | El sitio del piloto incluye `interfaz/explicaciones` |
| `integracion/pruebas/explicaciones.test.js`, `e2e_explicaciones.py` | José | Pruebas nuevas |
| `integracion/pruebas/e2e_candidata.py`, `interfaz/motor/pruebas/e2e_analisis.py`, `interfaz/mascota/pruebas/e2e_mascota.py` | José | Adaptadas a los paneles plegables y al módulo nuevo |

El evaluador de Yair (`compatibilidad/airi-compatibilidad.js`), el componente de fichas de Brayan (`fichas.js`, `fichas.css`)
y el motor (`airi-motor.js`, `motor/airi_motor/`) **no se modificaron** en esta iteración.
