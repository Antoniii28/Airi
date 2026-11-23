/* ═══ AIRI · Capacidades reales (José, candidata v2) ═════════════════════════════════════════════════
   FUENTE ÚNICA de lo que AIRI hace, hace con límites, no hace todavía o no hará nunca. La ayuda de la mascota
   («¿Qué puedes hacer?», «¿Qué funciones llegarán después?», ayuda de cada sección) y los mensajes de cada pestaña se
   GENERAN a partir de esta lista: así no hay varias listas que puedan contradecirse (antes había seis, y algunas decían
   que AIRI «no evalúa compatibilidad» cuando ya lo hace).

   Cada capacidad está verificada contra el código que la implementa (campo «modulo»). Si cambia una función, se cambia
   aquí y las pruebas (interfaz/mascota/pruebas/capacidades.test.js) comprueban que ningún texto la contradiga.
   Sin dependencias; window.AIRICapacidades o module.exports. No se genera con IA.
*/
(function (raiz, fabrica) {
  var api = fabrica(raiz);
  if (typeof module === "object" && module.exports) { module.exports = api; }
  else { raiz.AIRICapacidades = api; }
})(typeof window !== "undefined" ? window : globalThis, function (raiz) {
  "use strict";

  var VERSION = "1.1.0";   // el resumen integral pasa de «prevista» a «disponible»

  // estado: «disponible» | «limitada» (funciona, con un límite explícito) | «prevista» (no existe aún) | «nunca»
  var CAPACIDADES = [
    { id: "agua_validacion", seccion: "agua", estado: "disponible", modulo: "interfaz/motor/airi-motor.js",
      texto: "reviso que las seis mediciones del agua estén completas y tengan un formato válido (también convierto °F a °C)" },
    { id: "agua_referencias", corto: "analizar tus mediciones del agua (pH, amoníaco total y nitritos, con referencias documentadas)", seccion: "agua", estado: "disponible", modulo: "interfaz/motor/airi-motor.js",
      texto: "comparo el pH, el amoníaco total y los nitritos con referencias del Manual Veterinario MSD y te explico el resultado con recomendaciones prudentes" },
    { id: "agua_sin_referencia", seccion: "agua", estado: "limitada", modulo: "interfaz/motor/airi-motor.js",
      texto: "la temperatura, la salinidad y los nitratos aparecen «sin referencia» en el análisis general, porque no tienen una referencia general verificada" },
    { id: "fichas", corto: "mostrarte {N} fichas de especies con sus fuentes", seccion: "especies", estado: "disponible", modulo: "interfaz/prototipo/fichas/fichas.js",
      texto: "te muestro {N} fichas de especies marinas con rangos de temperatura y pH, temperamento, comportamiento y sus fuentes" },
    { id: "compatibilidad", corto: "comparar la compatibilidad entre especies (también con los datos de tu acuario)", seccion: "compatibilidad", estado: "disponible", modulo: "compatibilidad/airi-compatibilidad.js",
      texto: "comparo de 2 a 6 especies (o varios ejemplares de una) y te digo si son compatibles según las fichas, si conviene tener precaución, si hay un conflicto documentado o si falta información, siempre con sus motivos y fuentes" },
    { id: "compatibilidad_acuario", seccion: "compatibilidad", estado: "limitada", modulo: "compatibilidad/airi-compatibilidad.js",
      texto: "con «Mi acuario» comparo tu temperatura y tu pH validados con los rangos de cada ficha; la salinidad todavía no se compara y no calculo si los animales caben en tu acuario" },
    { id: "chat", corto: "responder preguntas generales en el chat experimental", seccion: "chat", estado: "limitada", modulo: "interfaz/chat/chat.js",
      texto: "respondo preguntas generales en el chat (experimental, con Gemini); esas respuestas son orientativas y no sustituyen a las evaluaciones de las otras secciones" },
    { id: "voz", seccion: null, estado: "disponible", modulo: "interfaz/mascota/voz.js",
      texto: "puedo leer mis mensajes en voz alta con las voces de tu navegador" },
    { id: "resumen_integral", corto: "reunir en un resumen tus resultados de agua y compatibilidad", seccion: "inicio", estado: "disponible", modulo: "interfaz/explicaciones/airi-resumen.js",
      texto: "reúno en «Resumen de tu acuario» (en Inicio) los últimos resultados de Parámetros del agua y Compatibilidad de esta sesión, sin volver a evaluarlos, con los próximos pasos y lo que todavía no puedo evaluar" },
    { id: "fotografias", corto: "identificar peces por fotografía (con tu permiso y confirmación humana)", seccion: "futuro", estado: "prevista", modulo: null,
      texto: "identificar peces por fotografía, con tu permiso y confirmación humana" },
    { id: "app_movil", corto: "una posible aplicación móvil", seccion: "futuro", estado: "prevista", modulo: null,
      texto: "una posible aplicación móvil" },
    { id: "diagnostico", seccion: null, estado: "nunca", modulo: null,
      texto: "no diagnostico enfermedades, no garantizo que el agua o los animales estén bien, no observo un acuario real y no hago acciones físicas: las decisiones las toma siempre una persona" }
  ];

  function catalogo() {
    var c = raiz && raiz.AIRIFichasDatos;
    return c && Array.isArray(c.especies) ? c.especies.length : null;
  }
  function texto(id, breve) {
    var c = CAPACIDADES.filter(function (x) { return x.id === id; })[0];
    if (!c) throw new Error("Capacidad desconocida: " + id);
    var n = catalogo();
    return ((breve && c.corto) || c.texto).replace("{N} fichas", n ? n + " fichas" : "las fichas");
  }
  /** Lista en lenguaje natural con las formas breves («a, b y c»). */
  function lista(ids) {
    var l = ids.map(function (id) { return texto(id, true); });
    return l.length > 1 ? l.slice(0, -1).join(", ") + " y " + l[l.length - 1] : l[0];
  }
  function mayuscula(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function deEstado(estado) { return CAPACIDADES.filter(function (c) { return c.estado === estado; }).map(function (c) { return c.id; }); }

  // ── Textos derivados (los usan ayuda.js y mascota.js) ────────────────────────────────────────────────
  var TEXTOS = {
    /** «¿Qué puedes hacer?» */
    proyecto: function () {
      return "Soy AIRI. En esta versión de prueba puedo " + lista(["agua_referencias", "fichas", "compatibilidad", "chat"]) +
        ". Además, puedo " + texto("resumen_integral", true) + " (en Inicio). No diagnostico enfermedades ni garantizo que el agua o los " +
        "animales estén bien; las decisiones las toma siempre una persona. En cada sección puedo explicarte más.";
    },
    /** «¿Qué funciones llegarán después?» */
    futuro: function () {
      return "Ya puedo " + lista(["agua_referencias", "fichas", "compatibilidad", "chat"]) + ". También puedo " + texto("resumen_integral", true) + " y leer mis mensajes en voz alta. " +
        "Están previstas, pero todavía no disponibles: " + lista(["fotografias", "app_movil"]) + ".";
    },
    agua: function () {
      return "En Parámetros del agua escribe seis valores: temperatura en °C, pH, salinidad en ppt, amoníaco total en mg/L, " +
        "nitritos en mg/L y nitratos en mg/L, y pulsa «Validar entradas». Primero " + texto("agua_validacion") +
        "; después " + texto("agua_referencias") + ". " + mayuscula(texto("agua_sin_referencia")) +
        ". Que un valor esté dentro de la referencia no garantiza que el agua sea adecuada.";
    },
    especies: function () {
      return "En Fichas de especies " + texto("fichas") + ". Escribe en el buscador un nombre común, como «payaso», o " +
        "científico, como «Amphiprion». Las fichas no recomiendan introducir animales; para saber si dos especies pueden " +
        "convivir, usa Compatibilidad.";
    },
    compatibilidad: function () {
      return "En Compatibilidad " + texto("compatibilidad") + ". Elige un escenario, busca las especies, indica el número de " +
        "ejemplares y pulsa «Comparar selección». " + mayuscula(texto("compatibilidad_acuario")) +
        ". El resultado es orientativo: «compatible» nunca garantiza la convivencia.";
    },
    /** Mensajes breves al entrar en cada pestaña */
    pestanaInicio: function () {
      return "¡Hola! Soy AIRI. Comparo tus mediciones con referencias documentadas, te muestro fichas de especies y " +
        "reviso su compatibilidad; no observo un acuario real ni hago diagnósticos. Tócame para ver qué puedo hacer.";
    },
    pestanaAgua: function () {
      return "Escribe las mediciones y pulsa «Validar entradas». Reviso el formato y comparo el pH, el amoníaco total y los " +
        "nitritos con referencias documentadas; temperatura, salinidad y nitratos aparecen «sin referencia».";
    },
    pestanaCompatibilidad: function () {
      return "Aquí puedes comparar especies marinas y revisar posibles riesgos de convivencia. Elige un escenario, " +
        "busca las especies y pulsa «Comparar selección». Te resumo el resultado; el detalle queda en la página.";
    },
    pestanaEspecies: function () {
      return "Busca por nombre común o científico. Las fichas informan; para saber si dos especies pueden convivir, usa Compatibilidad.";
    }
  };

  return { VERSION: VERSION, CAPACIDADES: CAPACIDADES, texto: texto, lista: lista, TEXTOS: TEXTOS, deEstado: deEstado };
});
