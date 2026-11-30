# Candidata v2 · Coherencia de mensajes y propuesta de diagnóstico integral

Fecha: 2026-11-22 (propuesta) y 2026-11-23 (implementación). Rama `integracion/airi-candidata-v2`. **Las dos partes
están implementadas.** La parte 2 se implementó tras tu autorización del 2026-11-23; véase «Parte 3».

## Parte 1 · Auditoría de los mensajes sobre capacidades (implementada)

### Dónde se describía lo que AIRI hace

| # | Lugar | Qué decía | Problema |
|---|---|---|---|
| 1 | `interfaz/mascota/ayuda.js` (textos base) | «Todavía no analizo el agua, **no evalúo compatibilidad**…»; «seis fichas preliminares» | Obsoleto desde v0.4 y la v1 |
| 2 | `interfaz/motor/analisis-prototipo.js` (**sobrescribía** en tiempo de ejecución los textos de 1 y 3) | «¿Qué puedes hacer?» → «…**no evalúo compatibilidad entre especies**…»; «¿Qué funciones llegarán después?» → compatibilidad «planeada» | **Origen del mensaje que viste.** Era una segunda lista de capacidades |
| 3 | `interfaz/mascota/mascota.js` (`MENSAJES_PESTANA`) | Inicio: «todavía no analizo el agua»; Agua: «aún no evalúo si los valores son adecuados»; Especies: «fichas preliminares» | Obsoleto (se tapaba en parte con 2) |
| 4 | `index.html`, tarjeta de Inicio | «Seis fichas iniciales» | Hay 79; no menciona la compatibilidad |
| 5 | Instrucciones del chat (`chat/servidor.py` y `publico/gemini.js`, idénticas) | Delegaban el agua en el motor, pero no decían nada de la compatibilidad | Gemini podía «declarar» especies compatibles como si fuera AIRI |
| 6 | Pruebas unitarias (`voz.test.js`, `mascota.test.js`) | Exigían «no evalúo», «no indico si un valor es adecuado», «no determinan compatibilidad» | **Fijaban los textos falsos** (y no veían la sobrescritura de 2) |

Sin cambios, porque ya eran correctos: sección «Funciones previstas» (fotografías y aplicación móvil), «No
determina compatibilidad» dicho del **catálogo** en Especies (justo debajo se remite a Compatibilidad), mensajes de
resultados (`AIRIExplicaciones`) y mensajes del chat sobre el servidor.

### Corrección: una sola lista

- **`interfaz/explicaciones/airi-capacidades.js` (nuevo, José)**: `AIRICapacidades`, la **única** lista. Cada
  capacidad tiene un estado (`disponible`, `limitada`, `prevista` o `nunca`), el módulo que la implementa, una frase
  y una forma breve. El número de fichas se toma del catálogo cargado.
- **De ella se generan** las respuestas del menú (`ayuda.js`) y los mensajes de pestaña (`mascota.js`). Sin el
  módulo no se afirma ninguna capacidad, solo se orienta.
- **Se eliminó la sobrescritura** de `analisis-prototipo.js`.
- **Ayuda nueva**: «Explícame la compatibilidad», recomendada en esa sección.
- **Chat**: la misma regla para la compatibilidad que para el agua (la paridad entre el servidor local y el Worker
  sigue comprobándose).
- **Lo que la persona pide se muestra completo.** Antes, la respuesta a «¿Qué puedes hacer?» podía salir compacta
  o como aviso pendiente. La regla de no tapar controles solo se aplica a los avisos automáticos.
- **Defecto corregido de paso**: al quitar el aviso pendiente se restauraba una etiqueta antigua del avatar
  («Mostrar u ocultar…») en vez de «Abrir el menú de AIRI».

Cómo se verificó cada afirmación (en `integracion/pruebas/capacidades.test.js`, ejecutando el código real):

| Afirmación | Verificación |
|---|---|
| El motor compara pH, amoníaco total y nitritos | Su estado no es «sin referencia» ni «inválido» |
| Temperatura, salinidad y nitratos quedan sin referencia | EP3 |
| Convierte °F a °C | 79 °F → 26,11 °C |
| «Mi acuario» compara temperatura y pH, no salinidad | Motivos `agua_temperatura` y `agua_ph`; `agua_salinidad: sin_datos` |
| De 2 a 6 especies | Límite de la pantalla |
| N fichas | Longitud del catálogo |
| Ningún texto lo contradice | Ayuda, mensajes de pestaña, HTML y las dos instrucciones del chat |
| Funciones previstas | No citan módulo; «Funciones previstas» solo lista previstas |

## Parte 2 · Diagnóstico y resumen (propuesta original; implementada, véase la parte 3)

### Qué existe hoy

| Módulo | Qué produce (real, ya implementado) |
|---|---|
| Motor (`airi-motor.js` / Python) | Por parámetro: EP1 faltante · EP2 inválido · EP3 sin referencia · EP4 en rango · EP5 anomalía. Global: R1–R4 (R3 y R4 nunca se presentan como «todo bien»); `alertas` con severidad y fuentes; `recomendaciones` por parámetro; `solicitudes` (datos que faltan o sin referencia); `condicionesMedidas()` para compatibilidad |
| Explicaciones (`airi-explicaciones.js`) | `explicarAgua` / `explicarCompatibilidad`: qué significa, por qué (motivos con fuente), qué falta, qué hacer ahora; mensaje breve para la mascota |
| Compatibilidad (Yair) | `estado_global`, pares y especie↔acuario, motivos con fuentes y confianza, contradicciones, datos faltantes, intervalo común de temperatura y pH |
| Fichas (Brayan) | Datos de consulta (rangos, temperamento, fuentes); no producen un diagnóstico propio |
| Chat | Respuestas generales; **no** es fuente de diagnóstico |

**No existe un diagnóstico integral.** Hay resultados independientes. La única unión real es «Mi acuario», donde la
compatibilidad usa las mediciones validadas del motor (`condicionesMedidas`). Los resultados se pierden al recargar,
y la compatibilidad no se guarda en ningún sitio común: solo se emite el evento `airi:compatibilidad`.

### Qué falta desarrollar

1. Un **registro de los últimos resultados** de la sesión: el informe del motor (ya en `airiAnalisis.ultimo`) y el
   resultado de compatibilidad (hoy solo un evento). Se guardan en memoria, sin `localStorage` ni datos personales.
2. Un **componente de resumen**, `AIRIResumen.resumir({agua, compatibilidad})`, que **solo agrupa y ordena** lo que
   ya calcularon los módulos, con un estado por elemento:
   - **Verificado**: dentro de la referencia documentada; compatible con evidencia.
   - **Alerta**: alertas del motor; incompatibilidad documentada.
   - **Precaución**: fuera de la referencia de una ficha; precauciones de convivencia; contradicciones.
   - **Insuficiente**: faltan datos o no se ha ejecutado esa sección.
   - **No evaluable todavía**: temperatura, salinidad y nitratos sin referencia general; salinidad en
     compatibilidad; capacidad del acuario. Sale de `AIRICapacidades` (estado `limitada` o `prevista`).
3. **Próximos pasos**: las recomendaciones del motor y el «¿Qué puedo hacer ahora?» de compatibilidad, sin
   duplicados y priorizados por severidad, más un enlace a la sección que falta («Valida tus mediciones», «Compara
   tus especies»).
4. **Coherencia y caducidad**: si el resultado de compatibilidad se calculó con otras mediciones, el resumen lo marca
   como desactualizado; ya existe la firma de la v2.

### Cómo se conectan sin duplicar lógica

```
Motor.evaluar ──► airiAnalisis.ultimo ─┐
                                       ├─► AIRIResumen.resumir() ──► vista «Resumen» + mensaje breve de la mascota (+ voz)
Compat.evaluar ─► airi:compatibilidad ─┘        (solo agrupa)          AIRIExplicaciones da los textos
                                                                       AIRICapacidades da lo «no evaluable»
```

- `AIRIResumen` **no evalúa nada**: no llama a `Motor.evaluar` ni a `AIRICompatibilidad.evaluar`. Lee los
  resultados ya guardados.
- Los textos salen de `AIRIExplicaciones`, que ya está probado sobre los 3081 pares. Lo «no evaluable» sale de
  `AIRICapacidades`, la única lista.
- Pruebas propuestas:
  - **Propiedades**: cada elemento del resumen remite a un resultado real; no aparece ningún «verificado» sin un EP4
    o un «compatible» detrás; nada desaparece.
  - **E2E**: recalcular en la página y comparar.

### Cambios propuestos en la interfaz y la mascota

- **Interfaz**: una tarjeta «Resumen de tu acuario» en Inicio, que es donde se aterriza. Muestra:
  - un estado por bloque (Agua, Especies y convivencia, No evaluable todavía);
  - «Próximos pasos»;
  - un enlace al detalle de cada sección.

  Sin resultados, enseña qué hacer primero en lugar de un resumen vacío. No es una sección nueva del menú.
- **Mascota**:
  - Una acción «Resúmeme mi acuario» en su menú, que aparece solo cuando hay al menos un resultado.
  - Un mensaje breve (≤ 300 caracteres) con lo más importante y la invitación a ver el detalle.
  - Voz: la voz existente lee ese mensaje solo si ya está activada.
  - No se anuncia sola: es una respuesta pedida, así que se muestra completa.
  - En Inicio, si hay resultados nuevos desde la última visita, un único aviso breve; nunca repetido.
- **No incluye**: diagnóstico de enfermedades, calidad global «buena o mala» del agua, capacidad del acuario ni
  nada que no salga de un resultado real.

Esfuerzo estimado: un módulo nuevo pequeño (José), la tarjeta en Inicio (adaptación en la pantalla de Paola), una
acción en la ayuda, y pruebas unitarias y E2E. Ninguna regla científica nueva.

## Parte 3 · Implementación del resumen integral (2026-11-23)

### Qué se construyó

| Pieza | Archivo | Qué hace |
|---|---|---|
| `AIRIResumen` (nuevo, José) | `interfaz/explicaciones/airi-resumen.js` | `resumir({agua, compatibilidad})` agrupa los resultados ya calculados en 5 categorías, ordena los próximos pasos y prepara el mensaje de la mascota. **No evalúa nada.** Funciona en Node y en el navegador |
| Tarjeta «Resumen de tu acuario» (nuevo, José) | `interfaz/explicaciones/resumen-prototipo.js` y estilos en `explicaciones.css` | En Inicio, antes de las tarjetas informativas: estado de cada bloque, categorías, próximos pasos con botones «Ir a…» y advertencia. Sin resultados, indica por dónde empezar |
| Último resultado del agua y su vigencia | `interfaz/motor/analisis-prototipo.js` | Guarda lo validado y expone `airiAnalisis.desactualizado()` (el formulario cambió después de validar). «Limpiar» emite `airi:analisis-limpio` |
| Última comparación propia y su vigencia (adaptación en la pantalla de Paola) | `interfaz/prototipo/compatibilidad.js` | Expone `airiCompat.ultima()`: la salida del evaluador tal cual, si usó tus mediciones y si está desactualizada (por la selección o por las mediciones). Los ejemplos de demostración no cuentan |
| Mascota | `interfaz/mascota/ayuda.js`, `interaccion.js`, `integracion-prototipo.js` | Acción «Resúmeme mi acuario» (solo con resultados); un aviso único al volver a Inicio cuando hay resultados nuevos |
| Lista de capacidades | `interfaz/explicaciones/airi-capacidades.js` (v1.1.0) | `resumen_integral` pasa de «prevista» a «disponible»; «¿Qué puedes hacer?» y «¿Qué funciones llegarán después?» lo mencionan |
| Explicaciones | `interfaz/explicaciones/airi-explicaciones.js` (v1.2.0) | Devuelve también `comparaciones` (cada comparación tal como la dio el evaluador) para que el resumen no repita esa lógica |

No hay una copia propia de los resultados ni `localStorage`: el resumen lee `airiAnalisis.ultimo` y `airiCompat.ultima()`
cada vez que se pinta. Al recargar la página empieza vacío.

### Cómo se clasifica (sin reglas nuevas)

| Origen | Estado real | Categoría |
|---|---|---|
| Motor, por parámetro | EP4 en rango | Verificado |
| | EP5 anomalía (alertas del motor, con su severidad) | Alerta |
| | EP1 faltante · EP2 inválido | Información insuficiente |
| | EP3 sin referencia | No evaluable todavía |
| Evaluador, por comparación (pares y especie↔acuario) | compatible | Verificado |
| | incompatible | Alerta |
| | precaución | Precaución |
| | sin datos | Información insuficiente |
| | contradicción entre fuentes | Precaución (elemento aparte) |
| Datos que faltan (`AIRIExplicaciones.falta`) | aportables o del catálogo | Información insuficiente |
| `AIRICapacidades` | `agua_sin_referencia` (si no hay agua) y `compatibilidad_acuario` (salinidad, capacidad) | No evaluable todavía |
| Sesión | sección sin resultados | Información insuficiente + paso «Valida…» o «Compara…» |

**Próximos pasos**: los de «¿Qué puedo hacer ahora?» de cada sección (recomendaciones del motor y del evaluador), sin
duplicados, ordenados así: 0 desactualizado · 1 alerta (y la advertencia de no hacer cambios bruscos) · 2 precaución
o contradicción · 3 completar datos o secciones · 4 seguimiento. Se ven 5; el resto, en «Ver N paso(s) más».

**Desactualizado**:
- Agua: el formulario o el origen cambió después de validar. La tarjeta lo indica y el primer paso es volver a validar.
- Compatibilidad: cambió la selección, las cantidades o el escenario, o cambiaron las mediciones que usó («Mi
  acuario» con «Usar mis mediciones»), o se pulsó «Limpiar». La tarjeta indica el motivo.
- Al actualizar (validar o comparar de nuevo, o volver a la selección comparada), el aviso desaparece.

**Mascota**:
- «Resúmeme mi acuario» aparece en su menú solo cuando hay algún resultado propio. Nunca es la opción recomendada.
- Mensaje ≤ 300 caracteres: conteos, lo primero que revisar, si algo está desactualizado y «No es un diagnóstico».
  Ejemplo real: «Resumen de esta sesión: 1 alerta, 2 resultados verificados y 3 datos insuficientes. Lo primero: pH
  (alerta). No es un diagnóstico. El detalle está en Inicio, «Resumen de tu acuario».»
- Es una respuesta pedida: se muestra completa. Se lee en voz alta solo si la voz está activada.
- Al volver a Inicio con resultados nuevos, un único aviso breve; no se repite hasta que haya otro resultado nuevo, y
  si ya pediste el resumen no aparece. Con «Avisos de sección: no» se actualiza el texto sin abrir el globo.

### Diferencias con la propuesta

- **Sin registro propio de resultados.** Se leen los que ya guardan el análisis y la compatibilidad, para no
  duplicar estado.
- **Los ejemplos de demostración no entran en el resumen**, porque no son tu acuario. La propuesta no lo decía.
- **La tarjeta es un `<div role="region">`**, no un `<section>`. El prototipo oculta todos los `<section>` de `<main>`
  al cambiar de pestaña; la primera versión desaparecía por eso (lo detectó la E2E).

### Limitaciones que siguen

- El resumen es de **esta sesión** y no se conserva al recargar (no se guardan datos del acuario).
- La salinidad no se compara y AIRI no calcula si los animales caben. Aparece en «No evaluable todavía».
- No hay veredicto global del acuario: es intencionado.
