# AIRI · Versión candidata v1 — Problemas pendientes (22-11-2026)

| Prioridad | Tema | Detalle | Responsable |
|---|---|---|---|
| **Alta** | Imagen con posible origen de terceros | `especies/imagenes/chiloscyllium-punctatum.jpg` tiene en sus metadatos «File source: http://commons.wikimedia.org/wiki/File:Bamboo_Shark.jpg», pero el catálogo la declara «generada con IA» sin licencia. Confirmar su origen; si es de Wikimedia, poner autor y licencia o sustituirla | Brayan |
| **Alta** | Revisión de las relaciones de convivencia | 7 relaciones añadidas a datos de Brayan con el esquema de Yair (`COMPATIBILIDAD_CIENTIFICA.md`). Deben aprobarlas antes de la integración definitiva | Brayan y Yair |
| Media | Relaciones pendientes de verificar | ~50 afirmaciones citan LiveAquaria, que bloquea consultas automáticas (HTTP 429). Verificarlas a mano y copiar la frase exacta en `cita` | Brayan |
| Media | Ningún par real es «compatible» | Es correcto con la evidencia actual (contrato de Yair). Para que aparezca hacen falta relaciones positivas con fuente y sin motivos en contra | Yair y Brayan |
| Media | Resultado de compatibilidad muy largo | 6 especies generan una página de ~38 000 px de alto en escritorio (15 pares con motivos y notas). Propuesta: plegar cada par o las notas de convivencia | Paola |
| Media | Salinidad no comparable | Las fichas usan gravedad específica y el motor ppt; no se convierte sin método y referencia | Equipo |
| Media | Decisiones de `motor/REFERENCIAS.md` §9 | Nitratos, perfiles por especie para temperatura y salinidad, y base química del amoníaco en el formulario | Equipo |
| Media | Saltos de línea | El repositorio no tiene `.gitattributes`; los generadores ya no dependen de CRLF/LF, pero conviene fijar `eol=lf` para datos y código | José |
| Baja | Prueba intermitente | `chat/pruebas/test_servidor.py:170` (`ConnectionAbortedError` en Windows): 1 de 3 ejecuciones falla, también en `main` | José |
| Baja | Ramas personales desactualizadas | Las de Brayan y Yair van 20 commits por detrás de `main`; en la candidata ya están integradas | Brayan y Yair |
| Baja | Versión visible | El pie de página dice «AIRI v0.6 · Motor v0.4»; actualizarlo cuando se decida la numeración de esta versión | Paola |

## No verificado en esta fase

- **Chat real con Gemini:** no se hicieron peticiones al servicio público. El chat se probó con el servidor **simulado** (`e2e_piloto.py`, 37/37) y en la candidata solo se abre la sección.
- **Voz y micrófono reales:** dependen del navegador y del hardware; sus pruebas automáticas (mascota y chat) pasan, pero no se probó con una persona hablando.
- **Producción (Cloudflare):** no se desplegó ni se tocó nada.
