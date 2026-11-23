/* ═══ AIRI · Ayuda contextual v0.2 (textos de la candidata v2) ═════════════════
   Textos PREDEFINIDOS. Desde la candidata v2 se generan con AIRICapacidades
   (interfaz/explicaciones/airi-capacidades.js), la única lista de lo que AIRI hace.
   No se generan con IA. Expone window.AIRIAyuda (o module.exports en Node).

   Fuentes de verificación:
   - interfaz/prototipo/index.html: seis parámetros con sus unidades, validación
     de dato faltante / formato numérico / negativos / pH > 14, buscador de seis
     fichas preliminares y pestaña de funciones previstas.
   - documentacion/01_descripcion_agente.md y docs de planificación: funciones
     futuras (compatibilidad, fotografías, aplicación móvil, motor de reglas).
*/
(function (raiz, fabrica) {
  // Candidata v2: los textos salen de AIRICapacidades (fuente única). En Node se carga con require.
  var cap = raiz.AIRICapacidades || null;
  if (!cap && typeof require === "function") { try { cap = require("../explicaciones/airi-capacidades.js"); } catch (e) { cap = null; } }
  var api = fabrica(cap);
  if (typeof module === "object" && module.exports) { module.exports = api; }
  else { raiz.AIRIAyuda = api; }
})(typeof window !== "undefined" ? window : globalThis, function (cap) {
  "use strict";

  // Sin el módulo de capacidades no se afirma ninguna función: solo se orienta (no se mantiene una segunda lista).
  var SIN_CAPACIDADES = "Usa el menú para ir a cada sección; cada una explica qué hace y qué no. Las decisiones sobre el acuario siempre las toma una persona.";
  function t(id) { return cap && cap.TEXTOS[id] ? cap.TEXTOS[id]() : SIN_CAPACIDADES; }
  function respuestaDe(id) { return { estado: id === "compatibilidad" ? "ayuda" : "espera", tipo: "informativo", texto: t(id) }; }

  // Se recalculan al pedirlas (el número de fichas depende del catálogo cargado).
  var IDS = ["proyecto", "agua", "especies", "compatibilidad", "futuro"];
  var RESPUESTAS = {};
  IDS.forEach(function (id) {
    Object.defineProperty(RESPUESTAS, id, { enumerable: true, get: function () { return respuestaDe(id); } });
  });

  // Menú de acciones. «pestana» marca la opción recomendada en cada pantalla.
  var ACCIONES = [
    { id: "proyecto", texto: "¿Qué puedes hacer?", pestana: "inicio" },
    // Candidata v2 (resumen integral): solo aparece cuando hay algún resultado propio que resumir.
    // El texto lo da window.airiResumen (interfaz/explicaciones/resumen-prototipo.js) a partir de AIRIResumen.
    { id: "resumen", texto: "Resúmeme mi acuario", requiere: "resultados" },
    { id: "agua", texto: "Ayúdame con los parámetros del agua", pestana: "agua" },
    { id: "especies", texto: "Explícame las fichas de especies", pestana: "especies" },
    { id: "compatibilidad", texto: "Explícame la compatibilidad", pestana: "compatibilidad" },   // candidata v2
    { id: "futuro", texto: "¿Qué funciones llegarán después?", pestana: "futuro" },
    { id: "repetir", texto: "Repetir mensaje" },
    { id: "silenciar", texto: "Silenciar AIRI" },
    { id: "ajustes", texto: "Ajustes de voz" }          // v0.3
  ];

  var MENSAJES_VOZ = {
    activada: { estado: "espera", tipo: "informativo", texto: "Voz activada. Leeré en voz alta mis mensajes." },
    silenciada: { estado: "espera", tipo: "informativo",
      texto: "Voz desactivada. Seguiré mostrando mis mensajes por escrito." },
    noDisponible: { estado: "espera", tipo: "informativo",
      texto: "Este navegador no permite la síntesis de voz. Seguiré mostrando mis mensajes por escrito." },
    guardada: { estado: "bienvenida", tipo: "informativo",
      texto: "¡Listo! Guardé mi nueva voz. Así sonaré a partir de ahora." },
    guardadaSilenciada: { estado: "espera", tipo: "informativo",
      texto: "Guardé los ajustes de voz. Pulsa «Activar voz» cuando quieras escucharme." }
  };

  /** Acciones ordenadas: primero la que corresponde a la pestaña actual. contexto.resultados: hay algo que resumir. */
  function accionesPara(pestana, contexto) {
    contexto = contexto || {};
    var visibles = ACCIONES.filter(function (a) { return a.requiere !== "resultados" || contexto.resultados === true; });
    var recomendada = visibles.filter(function (a) { return a.pestana === pestana; });
    var resto = visibles.filter(function (a) { return a.pestana !== pestana; });
    return recomendada.concat(resto).map(function (a) {
      return { id: a.id, texto: a.texto, recomendada: a.pestana === pestana };
    });
  }

  function respuesta(id) { return RESPUESTAS[id] || null; }

  return { RESPUESTAS: RESPUESTAS, ACCIONES: ACCIONES, MENSAJES_VOZ: MENSAJES_VOZ,
           accionesPara: accionesPara, respuesta: respuesta };
});
