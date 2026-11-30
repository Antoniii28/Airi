# Candidata v2 · Pendientes y decisiones bloqueadas

## Decisiones que te corresponden (no las tomé)

| # | Decisión | Por qué no la tomé |
|---|---|---|
| D1 | **Aviso pendiente en lugar de globo** cuando el globo taparía controles (casi siempre en móvil y tableta tras un resultado). El mensaje se lee al tocar a AIRI y llega al lector de pantalla, pero se ve menos. Alternativa: abrirlo siempre compacto y aceptar que tape parte del resultado (nunca un campo del formulario). | Equilibrio entre visibilidad de la mascota y no tapar controles: lo pediste explícitamente («no cubrir campos/botones»), pero la decisión de diseño es tuya. |
| D2 | **Pie «AIRI v0.6 · Motor v0.4 · Chat v0.6»**: está desactualizado. | La numeración de versión es del equipo y la comprueba `e2e_microfono.py` (chat). |
| D3 | **Fuentes de tiendas** como única evidencia positiva (confianza baja). ¿Se aceptan para la versión pública o solo para pruebas? | Criterio científico del proyecto. |
| D4 | **Foto del tiburón bambú**: mantenerla con el crédito CC BY 2.0 (y un enlace a la licencia en la ficha) o sustituirla. | Es material de Brayan; debe confirmarlo él. La ficha muestra «Foto: Steve Childs … · CC BY 2.0 · origen», pero no enlaza el texto de la licencia. |
| D5 | Integrar en `main`, publicar o desplegar. | Requiere tu aprobación personal. |

## Revisión por integrantes

- **Brayan:** 13 relaciones nuevas y la procedencia de la imagen en su catálogo.
- **Yair:** ejemplo r01 y prueba adaptados, ejemplos r06 y r07 nuevos (el evaluador no cambia).
- **Paola:** selector de ejemplares, aviso de desactualizado, ayuda, instrucciones y rótulo «Arriba» en su pantalla.

## Trabajo pendiente

- Resumen integral:
  - Solo dura la sesión y se pierde al recargar. Conservarlo exigiría guardar datos del acuario; es una decisión
    tuya.
  - Los «Verificado» del agua dependen de las tres referencias del motor (pH, amoníaco y nitritos).

- Unos 50 pares pacíficos siguen sin evidencia (LiveAquaria bloqueado por HTTP 429). Hay que reforzarlos con
  literatura especializada.
- Salinidad: no se compara (las fichas no tienen rangos con fuente en la misma unidad).
- No se probó con lectores de pantalla reales ni en Firefox o Safari.
- Voz: los mensajes nuevos usan la voz existente. No se probó la voz real (solo el simulador de las pruebas).
- `e2e_voz_chat.py`, «movimiento reducido: indica que habla»: falló 1 de 3 veces en la v2; 0 de 11 el 2026-11-28.
  Sin causa confirmada (la prueba espera 150 ms tras pulsar «Escuchar»).
- `e2e_analisis.py`: un clic esperó 30 s una vez; 0 fallos en 6 ejecuciones el 2026-11-28 (1 en 13 en total). Si se
  repite, conviene investigarlo con una traza de Playwright.
- Con poca memoria libre (menos de ~700 MB) conviene ejecutar las E2E de una en una: la batería completa en paralelo
  se detuvo una vez por falta de memoria.
- «Detroit: Become Human» se usó solo como referencia conceptual (la mascota comunica su estado sin palabras: brillo y señal). No se copió
  ningún elemento.

## Cierre (2026-11-29/30)

- **Bloqueante para integrar:** la regresión E2E sobre el código final (véase `PRUEBAS.md`, quinta revisión).
- Antes de un despliegue, subir `publico/version.mjs`: la interfaz cambió (candidata v2 y cierre) y la versión sigue en
  0.7.4.
- La mascota no exporta su `VERSION`: Soporte la omite.
- Instrucciones del chat: no prohíben de forma expresa los cálculos de dosificación, que son un error frecuente de
  los chatbots según los foros de aficionados. Cambiarlas exige validarlo con Gemini real.
- El menú conserva `aria-selected` junto a `aria-current` (lo usan los estilos de Paola). Lo ideal sería usar solo
  `aria-current`.
- En móvil, la mascota flotante y «Arriba» quedan sobre el texto mientras se desplaza la página (diseño ya existente).
