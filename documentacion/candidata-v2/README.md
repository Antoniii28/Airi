# AIRI · Versión candidata v2 (prueba local, pendiente de tu aprobación)

- Rama: `integracion/airi-candidata-v2` (local, sin publicar), creada desde la candidata v1.1 (`c07633a`).
- Carpeta de trabajo: `%USERPROFILE%\Proyectos\Airi-candidata` (worktree aparte).
- No se modificaron `main`, las ramas personales, los secretos, los controles de acceso ni las restricciones del
  piloto. No hubo push, PR, fusión ni despliegue.

## Qué cambia para quien usa AIRI

1. **Compatibilidad con evidencia real**: 11 pares ya son «compatibles» con fuente citada (antes ninguno), y una
   contradicción entre fuentes se muestra como tal (`COMPATIBILIDAD_CIENTIFICA.md`).
2. **Número de ejemplares** claro: etiqueta visible, − / +, campo editable y explicación de por qué importa.
3. **AIRI explica Compatibilidad** al entrar e **interpreta el resultado real**: compatible, precaución,
   incompatible, insuficiente, contradicción o error. No reevalúa nada y nunca asegura la convivencia.
4. **Resultado desactualizado**: si cambias algo después de comparar, la pantalla lo indica.
5. **El globo no tapa controles**: compacto, o aviso pendiente sobre AIRI; preferencia «Avisos de sección».
6. **Accesibilidad**: contraste del botón pulsado, foco visible y tamaño táctil de los controles nuevos.
7. Ayuda rápida opcional, instrucciones breves por sección y rótulo «Arriba».
8. **Defectos corregidos**: prueba intermitente del chat (causa real en el servidor) y procedencia de la imagen
   del tiburón bambú.
9. **Mensajes coherentes con lo que AIRI hace**: una sola lista de capacidades. AIRI ya no dice que «no evalúa
   compatibilidad».
10. **Resumen de tu acuario** (Inicio): reúne los últimos resultados de Agua y Compatibilidad en verificado, alertas,
    precaución, información insuficiente y no evaluable todavía, con próximos pasos. Avisa si un resultado quedó
    desactualizado. AIRI lo resume con «Resúmeme mi acuario», por escrito y con voz si está activada. No reevalúa
    ni diagnostica.

## Documentos

| Documento | Contenido |
|---|---|
| `AUDITORIA.md` | Línea base, matriz de hallazgos (problema, evidencia, gravedad, módulo, solución y prueba) y memoria |
| `CAMBIOS.md` | Cambios por módulo y responsable; adaptaciones de integración y su motivo |
| `COMPATIBILIDAD_CIENTIFICA.md` | Criterios, fuentes, citas literales, efecto en los 3081 pares y contradicción |
| `PRUEBAS.md` | Resultados de todas las suites y de la batería E2E |
| `PENDIENTES.md` | Decisiones bloqueadas para ti y trabajo pendiente |
| `REVISION_USUARIO.md` | Guía de revisión personal en 19 puntos |
| `CAPACIDADES_Y_DIAGNOSTICO.md` | Coherencia de los mensajes sobre capacidades y resumen integral (implementados): qué existía, cómo se conecta y cómo se clasifica |
| `evidencias/` | Capturas JPEG de la E2E v2 y `resultados_e2e_v2.json` |

## Vista previa local

Desde PowerShell:

```powershell
cd $env:USERPROFILE\Proyectos\Airi-candidata
node publico\preparar-estaticos.mjs
node publico\dev\servidor-dev.mjs          # → http://127.0.0.1:8787/  (Ctrl+C para detenerlo)
```

Si se lanzó en segundo plano, para detenerlo:

```powershell
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'servidor-dev' } | ForEach-Object { Stop-Process -Id $_.ProcessId }
```

El servidor usa unos 40 MB. Con poca memoria libre, no ejecutes las pruebas E2E mientras revisas (véase
`AUDITORIA.md` §3).
