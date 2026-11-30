# AIRI · Versión candidata v1 (para revisión del propietario)

**Estado:** versión integrada y probada localmente. **No está fusionada en `main`, no se ha publicado la rama ni se ha
desplegado.** Rama local: `integracion/airi-candidata-v1` · carpeta: `%USERPROFILE%\Proyectos\Airi-candidata`
(un `git worktree` independiente de `Airi-oficial`).

| Documento | Contenido |
|---|---|
| [DIAGNOSTICO.md](DIAGNOSTICO.md) | Estado de Git, PR, contratos y problemas confirmados antes de cambiar nada |
| [CAMBIOS.md](CAMBIOS.md) | Trabajo integrado, conflictos, cada cambio con causa, módulo y prueba, mejora de «volver arriba» |
| [COMPATIBILIDAD_CIENTIFICA.md](COMPATIBILIDAD_CIENTIFICA.md) | Relaciones verificadas y pendientes, fuentes, método y limitaciones |
| [PRUEBAS.md](PRUEBAS.md) | Pruebas automatizadas, de navegador y 72 capturas con escenario, resolución y tema |
| [PENDIENTES.md](PENDIENTES.md) | Problemas abiertos, responsables y lo que no se pudo verificar |
| [capturas/](capturas/) | Evidencia visual de esta versión |

## 1. Cómo abrir AIRI

### Opción A — Vista previa del piloto (recomendada: incluye el chat con respuestas simuladas)

En una terminal (PowerShell):

```powershell
cd $env:USERPROFILE\Proyectos\Airi-candidata
node publico\preparar-estaticos.mjs
node publico\dev\servidor-dev.mjs
```

Abre **http://127.0.0.1:8787/** (redirige a la interfaz). Para detenerlo: `Ctrl + C` en esa terminal.

- Todo lo externo está **simulado**: Gemini, cuotas, país y la verificación del servidor. No se usan cuentas, claves ni el
  servicio público de AIRI. El navegador carga el widget de Turnstile desde Cloudflare con su **clave de prueba pública**.
- Para probar el chat, usa el código **ficticio** de las pruebas: `PRUEB-AFICT-ICIA0-00001`. No es un código personal real;
  solo funciona en esta vista previa.

### Opción B — Sin servidor

Abre directamente `%USERPROFILE%\Proyectos\Airi-candidata\interfaz\prototipo\index.html` en el navegador. Funciona todo
menos el chat, que necesita el servidor.

## 2. Qué puedes probar

| Sección | Qué probar | Módulo |
|---|---|---|
| Menú (☰ Menú) y Modo oscuro | Abrir/cerrar (también con Escape), cambiar de tema, recargar | Paola |
| Parámetros del agua | Dejar vacío, escribir valores inválidos («abc», «-1») y valores con anomalías (pH 8.4, amoníaco 0.6) | José |
| Fichas de especies | 79 especies; buscar «payaso» (4), «Zebrasoma», «idolo»; abrir una ficha (también con Enter), «Notas y fuentes» con enlaces, cerrar con Escape | Brayan |
| Compatibilidad | Elegir escenario; buscar y añadir especies (p. ej. «chiloscyllium» + «linckia» → incompatible); quitar especies; comparar hasta 6; ejemplos de demostración | Yair (evaluador) y Paola (pantalla) |
| Volver arriba | Bajar en una página larga: aparece una burbuja junto al pez; al pulsarla sube y el pez reacciona. Prueba también con «Ocultar mascota» y con «Reducir animaciones» | Paola (función) y José (integración con la mascota) |
| Mascota | Mensajes por sección, ocultar/mostrar, reducir animaciones, voz (si el navegador la ofrece) | — |
| Chat (Opción A) | Introduce el código ficticio y pregunta algo: la respuesta es simulada | — |

## 3. Archivos modificados por módulo (respecto a `main`)

| Módulo | Aportado por su responsable (fusionado) | Cambiado en la integración (José) |
|---|---|---|
| Fichas (Brayan) | `especies/**` (catálogo, 79 fichas, imágenes, contrato, generador), `interfaz/prototipo/fichas/**` | `generar_fichas.py` (CRLF y argumentos), `catalogo_inicial.json` (+`convivencia.relaciones` en 6 especies), `airi-fichas-datos.js` (regenerado), `fichas.js` (lista de fuentes) |
| Compatibilidad (Yair) | `compatibilidad/**` (evaluador, contrato, ejemplos, pruebas) | `generar_ejemplos.js` (CRLF y paquete), `ejemplos/airi-compat-ejemplos.js` (nuevo, generado) |
| Interfaz (Paola) | `interfaz/prototipo/index.html`, `interfaz/prototipo/compatibilidad.js`, `interfaz/mascota/integracion-prototipo.js`, `documentacion/GUIA_USO_INTERFAZ.md`, `README.md` | `compatibilidad.js` (recursos locales), `index.html` (fusión, «volver arriba», colores) |
| Motor y piloto (José) | — | `interfaz/motor/analisis.css` (contraste), `publico/preparar-estaticos.mjs`, pruebas E2E y del Worker, `integracion/pruebas/**` (nuevo), esta documentación |

## 4. Cambios que requieren revisión humana

1. **Relaciones de convivencia** añadidas al catálogo de Brayan (7, con cita literal): Brayan y Yair.
2. **Imagen `chiloscyllium-punctatum.jpg`**: sus metadatos apuntan a Wikimedia, pero figura como «generada con IA».
3. **Retirada de la lista de 6 especies y la galería** de Paola (decisión de diseño ya acordada) y cambios en su `compatibilidad.js` y en `index.html`: Paola.
4. **«Volver arriba» con la mascota** y ajustes de color: tu valoración (se puede revertir, ver `CAMBIOS.md` §4).
5. Cambios en pruebas existentes (menú lateral, «payaso» → «ocellaris», copias de carpetas): justificados en `CAMBIOS.md`.

## 5. Reproducir las pruebas

```powershell
cd $env:USERPROFILE\Proyectos\Airi-candidata
python -m unittest discover -s motor/pruebas
node --test interfaz/motor/pruebas/motor.test.js interfaz/chat/pruebas/habla.test.js interfaz/chat/pruebas/markdown.test.js
node --test interfaz/mascota/pruebas/mascota.test.js interfaz/mascota/pruebas/pensando.test.js interfaz/mascota/pruebas/voz.test.js interfaz/mascota/pruebas/voz_personalidad.test.js
node --test compatibilidad/pruebas/compatibilidad.test.js integracion/pruebas/integracion.test.js
python especies/herramientas/generar_fichas.py --comprobar
node compatibilidad/herramientas/generar_ejemplos.js --comprobar
cd publico; node --test; cd ..
python integracion/pruebas/e2e_candidata.py --chrome "C:/Program Files/Google/Chrome/Application/chrome.exe"
```
