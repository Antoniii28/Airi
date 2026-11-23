# Candidata v2 · Guía de revisión personal

Abrir la vista previa local (véase `README.md`) en `http://127.0.0.1:8787/`. Para el chat del piloto, usa el código
ficticio de prueba que indica `publico/dev/servidor-dev.mjs`; nunca un código personal real. La pantalla de
compatibilidad no necesita código.

Marca cada punto como ✅ / ❌ y anota lo que no te convenza.

| # | Qué probar | Cómo | Qué deberías ver |
|---|---|---|---|
| 1 | Navegación completa | Menú → cada sección | Cada sección empieza con una línea que explica qué hacer |
| 2 | AIRI al entrar en Compatibilidad | Menú → Compatibilidad | «Aquí puedes comparar especies marinas…». Al volver otra vez, no se repite |
| 3 | Selector de cantidad | Busca «payaso» y «limpiador»; usa − / + y escribe un número | «Número de ejemplares» visible; − desactivado en 1, + desactivado en 20; explicación de por qué importa |
| 4 | Compatible documentado | Comparación entre especies: payaso común + camarón limpiador | «Compatible»; AIRI: «…evidencia documentada… Es orientativo, no una garantía…» |
| 5 | Precaución | payaso común + cirujano amarillo | «Precaución»; AIRI: «Conviene revisar 2 riesgos documentados (temperamento y territorialidad)…» |
| 6 | Incompatibilidad documentada | estrella *Linckia* azul + tiburón bambú | «Incompatible»; AIRI: «Encontré un conflicto documentado…» |
| 7 | Información insuficiente | payaso común + pez fuego | AIRI: «…Que no haya conflictos no significa que sean compatibles.» |
| 8 | Contradicción científica | solo camarón limpiador con 2 ejemplares | «Precaución» + recuadro de información contradictoria; AIRI empieza con «Las fuentes no coinciden…» |
| 9 | Datos no válidos | «Mi acuario», volumen −5; o 25 ejemplares | Mensaje claro en la pantalla y en AIRI; el foco vuelve al campo |
| 10 | Resultado desactualizado | Tras comparar, cambia una cantidad y vuelve a dejarla | Aparece «Resultado desactualizado» y desaparece al volver |
| 11 | «¿Qué puedo hacer ahora?» | En cualquier resultado | Desplegado, con acciones concretas y prudentes |
| 12 | Mascota minimizada/expandida | En móvil: «Ver mensaje completo», punto naranja sobre AIRI, «×» | Nunca tapa un campo o botón; al tocar a AIRI se lee entero |
| 13 | Avisos de sección | Abre el globo de AIRI → «Avisos de sección: sí/no» | Con «no», cambiar de sección no abre el globo |
| 14 | «Volver arriba» | Baja en Especies | Burbuja con el rótulo «Arriba», junto a AIRI y sin solaparse |
| 15 | Modo claro/oscuro | Botón del encabezado | Todo legible en los dos |
| 16 | Móvil | Herramientas de desarrollo del navegador → 390 px (el servidor solo escucha en 127.0.0.1) | Sin desplazamiento horizontal |
| 17 | Ayuda rápida | «¿Es tu primera vez? Ayuda rápida» | Cerrada por defecto; explica cada concepto en una línea |
| 18 | Ficha del tiburón bambú | Especies → «Chiloscyllium» | «Foto: Steve Childs … CC BY 2.0» en lugar de «generada con IA» |
| 19 | «¿Qué puedes hacer?» | Toca a AIRI → «¿Qué puedes hacer?»; en Compatibilidad, «Explícame la compatibilidad» | Menciona la compatibilidad y el número real de fichas; se muestra completa |

Las capturas de referencia están en `evidencias/` (los nombres indican caso, vista y tema).
