/* ═══ AIRI · Resumen de tu acuario (José, candidata v2) ═════════════════════════════════════════════════
   Reúne en un solo resumen los ÚLTIMOS resultados reales de la sesión:
     - el informe del motor (Parámetros del agua)          → AIRIMotor.evaluar, ya calculado
     - la salida del evaluador (Compatibilidad, «Comparar») → AIRICompatibilidad.evaluar, ya calculada
   Reglas (comprobadas por integracion/pruebas/resumen.test.js):
     1. NO EVALÚA NADA: no llama al motor ni al evaluador, no compara valores ni añade reglas científicas.
        Solo clasifica lo que ya dijeron los módulos en cinco categorías:
          verificado · alerta · precaucion · insuficiente · no_evaluable
     2. Cada elemento remite a su origen (parámetro y estado del motor, comparación del evaluador o capacidad).
        No hay «verificado» sin un EP4 del motor o un «compatible» del evaluador detrás. No se pierde ningún resultado.
     3. Los textos salen de los módulos (motivos del motor y del evaluador), de AIRIExplicaciones («¿Qué puedo hacer
        ahora?») y de AIRICapacidades (lo que todavía no se puede evaluar). Aquí solo hay conectores fijos.
     4. No da un veredicto global («bueno/malo»), no diagnostica y no calcula la capacidad del acuario.
   Sin dependencias obligatorias; window.AIRIResumen o module.exports. */
(function (raiz, fabrica) {
  var dep = function (global, ruta) {
    if (raiz[global]) return raiz[global];
    if (typeof require === "function") { try { return require(ruta); } catch (e) { return null; } }
    return null;
  };
  var api = fabrica(function () {
    return { X: dep("AIRIExplicaciones", "./airi-explicaciones.js"), cap: dep("AIRICapacidades", "./airi-capacidades.js") };
  });
  if (typeof module === "object" && module.exports) module.exports = api;
  else raiz.AIRIResumen = api;
})(typeof window !== "undefined" ? window : globalThis, function (dependencias) {
  "use strict";

  var VERSION = "1.0.0";
  var CATEGORIAS = ["alerta", "precaucion", "insuficiente", "verificado", "no_evaluable"];   // orden de presentación
  var NOMBRE_CATEGORIA = { verificado: "Verificado", alerta: "Alertas", precaucion: "Precaución",
    insuficiente: "Información insuficiente", no_evaluable: "No evaluable todavía" };
  var CATEGORIA_AGUA = { EP4: "verificado", EP5: "alerta", EP1: "insuficiente", EP2: "insuficiente", EP3: "no_evaluable" };
  var CATEGORIA_COMPAT = { compatible: "verificado", incompatible: "alerta", precaucion: "precaucion", sin_datos: "insuficiente" };
  var SECCION = { agua: "Parámetros del agua", compatibilidad: "Compatibilidad" };
  var AVISO = "Este resumen solo reúne los resultados que ya calcularon las secciones de AIRI en esta sesión. No es un " +
    "diagnóstico, no garantiza que el agua o los animales estén bien y no sustituye la revisión de una persona.";
  var MAX_MENSAJE = 300;

  function lista(x) { return Array.isArray(x) ? x : []; }
  function plural(n, uno, varios) { return n + " " + (n === 1 ? uno : varios); }
  function unirNombres(n) { return n.length <= 1 ? (n[0] || "") : n.slice(0, -1).join(", ") + " y " + n[n.length - 1]; }

  // ── Parámetros del agua: un elemento por parámetro del informe ─────────────────────────────────────
  function elementosAgua(inf, desactualizado) {
    var alertas = {};
    lista(inf.alertas).forEach(function (a) { alertas[a.parametro] = a; });
    return inf.resultados.map(function (r) {
      var cat = CATEGORIA_AGUA[r.estado], a = alertas[r.parametro], texto;
      if (r.estado === "EP5") texto = (a ? a.motivo : r.motivo) + (a && a.severidad_nombre ? " (" + a.severidad_nombre + ")" : "");
      else if (r.estado === "EP1") texto = "Falta la medición.";
      else texto = r.motivo;
      return { categoria: cat, seccion: "agua", titulo: r.nombre, texto: texto,
        fuentes: (r.estado === "EP4" || r.estado === "EP5") ? lista(a ? a.fuentes : r.fuentes).slice() : [],
        desactualizado: !!desactualizado, origen: { modulo: "motor", parametro: r.parametro, estado: r.estado } };
    });
  }

  // ── Compatibilidad: un elemento por comparación; contradicciones y datos que faltan ────────────────
  function elementosCompat(x, desactualizado) {
    var out = [];
    lista(x.comparaciones).forEach(function (c) {
      var texto = c.resumen + (c.motivo && c.motivo.texto && c.estado !== "sin_datos" ? " " + c.motivo.texto : "");
      out.push({ categoria: CATEGORIA_COMPAT[c.estado] || "insuficiente", seccion: "compatibilidad", titulo: c.titulo,
        texto: texto.trim(), fuentes: c.motivo ? c.motivo.fuentes.slice() : [], desactualizado: !!desactualizado,
        origen: { modulo: "compatibilidad", indice: c.indice, tipo: c.tipo, estado: c.estado } });
      if (c.contradiccion) out.push({ categoria: "precaucion", seccion: "compatibilidad", titulo: c.titulo,
        texto: "Las fuentes no coinciden; AIRI aplicó el resultado más restrictivo.", fuentes: [], desactualizado: !!desactualizado,
        origen: { modulo: "compatibilidad", indice: c.indice, tipo: c.tipo, estado: c.estado, contradiccion: true } });
    });
    lista(x.falta).forEach(function (f) {
      if (f.clave === "salinidad") return;   // es una limitación de AIRI: la cubre «No evaluable todavía» (capacidades)
      out.push({ categoria: "insuficiente", seccion: "compatibilidad", titulo: f.aportable ? "Dato que falta (puedes aportarlo)" : "Dato que falta en las fichas",
        texto: f.texto + " " + f.ayuda, fuentes: [], desactualizado: !!desactualizado,
        origen: { modulo: "compatibilidad", falta: f.clave, aportable: !!f.aportable } });
    });
    return out;
  }

  // ── Lo que AIRI todavía no puede evaluar (de la lista única de capacidades) ────────────────────────
  function elementosCapacidades(cap, hayAgua) {
    if (!cap) return [];
    var out = [];
    if (!hayAgua) out.push({ categoria: "no_evaluable", seccion: "agua", titulo: "Referencias del agua", texto: may(cap.texto("agua_sin_referencia")) + ".",
      fuentes: [], desactualizado: false, origen: { modulo: "capacidades", id: "agua_sin_referencia" } });
    out.push({ categoria: "no_evaluable", seccion: "compatibilidad", titulo: "Límites de «Mi acuario»", texto: may(cap.texto("compatibilidad_acuario")) + ".",
      fuentes: [], desactualizado: false, origen: { modulo: "capacidades", id: "compatibilidad_acuario" } });
    return out;
  }
  function may(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  // ── Próximos pasos: los de AIRIExplicaciones, sin duplicados y ordenados por prioridad ─────────────
  // 0 = resultado desactualizado · 1 = alerta · 2 = precaución · 3 = completar datos o secciones · 4 = seguimiento
  function prioridadAgua(base) {
    if (/^alerta:/.test(base) || base === "prudencia") return 1;
    if (base === "invalido" || base === "faltante") return 3;
    return 4;
  }
  function prioridadCompat(base, estado) {
    if (base === "datos_faltantes") return 3;
    if (base === "contradiccion") return 2;
    return estado === "incompatible" ? 1 : estado === "precaucion" ? 2 : 4;
  }

  /**
   * @param {object} e
   *   e.agua:           { informe, desactualizado } | null    (informe de AIRIMotor.evaluar)
   *   e.compatibilidad: { salida, desactualizado, motivo, usaMediciones } | null    (salida de AIRICompatibilidad.evaluar)
   */
  function resumir(e) {
    e = e || {};
    var d = dependencias(), X = d.X, cap = d.cap;
    if (!X) throw new Error("AIRIResumen necesita AIRIExplicaciones");
    var agua = e.agua && e.agua.informe ? e.agua : null;
    var compat = e.compatibilidad && e.compatibilidad.salida ? e.compatibilidad : null;
    var xa = agua ? X.explicarAgua(agua.informe) : null;
    var xc = compat ? X.explicarCompatibilidad(compat.salida) : null;

    var elementos = [];
    if (agua) elementos = elementos.concat(elementosAgua(agua.informe, agua.desactualizado));
    if (compat) elementos = elementos.concat(elementosCompat(xc, compat.desactualizado));
    elementos = elementos.concat(elementosCapacidades(cap, !!agua));
    if (!agua) elementos.push({ categoria: "insuficiente", seccion: "agua", titulo: "Parámetros del agua",
      texto: "Todavía no has validado mediciones en esta sesión.", fuentes: [], desactualizado: false, origen: { modulo: "sesion", falta: "agua" } });
    if (!compat) elementos.push({ categoria: "insuficiente", seccion: "compatibilidad", titulo: "Compatibilidad",
      texto: "Todavía no has comparado tus especies en esta sesión (los ejemplos de demostración no cuentan).", fuentes: [], desactualizado: false, origen: { modulo: "sesion", falta: "compatibilidad" } });

    var por = {};
    CATEGORIAS.forEach(function (c) { por[c] = []; });
    elementos.forEach(function (el) { por[el.categoria].push(el); });

    // Próximos pasos
    var pasos = [];
    if (agua && agua.desactualizado) pasos.push({ texto: "Cambiaste las mediciones después de validarlas: pulsa de nuevo «Validar entradas» para actualizar el resultado del agua.",
      seccion: "agua", prioridad: 0, origen: { modulo: "sesion", base: "agua_desactualizada" } });
    if (compat && compat.desactualizado) pasos.push({ texto: (compat.motivo === "mediciones"
        ? "La comparación usó mediciones que ya cambiaron"
        : "Cambiaste la selección o el escenario después de comparar") + ": pulsa de nuevo «Comparar selección» para actualizarla.",
      seccion: "compatibilidad", prioridad: 0, origen: { modulo: "sesion", base: "compat_desactualizada" } });
    if (xa) xa.que_hacer.forEach(function (h) {
      pasos.push({ texto: h.texto, seccion: "agua", prioridad: prioridadAgua(h.base), origen: { modulo: "explicaciones", tipo: "agua", base: h.base } });
    });
    if (xc) xc.que_hacer.forEach(function (h) {
      pasos.push({ texto: h.texto, seccion: "compatibilidad", prioridad: prioridadCompat(h.base, xc.estado), origen: { modulo: "explicaciones", tipo: "compatibilidad", base: h.base } });
    });
    if (!agua) pasos.push({ texto: "Valida tus mediciones en «Parámetros del agua».", seccion: "agua", prioridad: 3, origen: { modulo: "sesion", base: "falta_agua" } });
    if (!compat) pasos.push({ texto: "Compara tus especies en «Compatibilidad»" + (agua ? " (con «Mi acuario» puedes usar tus mediciones)" : "") + ".",
      seccion: "compatibilidad", prioridad: 3, origen: { modulo: "sesion", base: "falta_compatibilidad" } });
    var vistos = {};
    pasos = pasos.filter(function (p) { if (vistos[p.texto]) return false; vistos[p.texto] = true; return true; });
    pasos = pasos.map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return a.p.prioridad - b.p.prioridad || a.i - b.i; }).map(function (x) { return x.p; });

    var bloques = {
      agua: agua ? { estado: xa.estado, clasificacion: xa.clasificacion, etiqueta: xa.etiqueta, desactualizado: !!agua.desactualizado } : null,
      compatibilidad: compat ? { estado: xc.estado, etiqueta: xc.etiqueta, contradiccion: xc.contradiccion,
        especies: lista(compat.salida.especies).map(function (s) { return s.nombre_comun || s.id; }),
        usaMediciones: !!compat.usaMediciones, desactualizado: !!compat.desactualizado, motivo: compat.motivo || null } : null
    };
    var r = { tipo: "resumen", version: VERSION, hayResultados: !!(agua || compat), bloques: bloques,
      elementos: elementos, por_categoria: por, proximos_pasos: pasos, aviso: AVISO };
    r.mensaje = mensaje(r);
    return r;
  }

  // ── Mensaje breve para la mascota (≤ 300 caracteres) ──────────────────────────────────────────────
  // Se construye con los conteos y el primer elemento más importante del propio resumen; nunca evalúa.
  function mensaje(r) {
    if (!r.hayResultados) return { estado: "espera", tipo: "informativo",
      texto: "Aún no tengo resultados tuyos para resumir. Valida tus mediciones en «Parámetros del agua» o compara tus especies en «Compatibilidad»." };
    var por = r.por_categoria, partes = [];
    var cuentas = [];
    if (por.alerta.length) cuentas.push(plural(por.alerta.length, "alerta", "alertas"));
    if (por.precaucion.length) cuentas.push(plural(por.precaucion.length, "punto de precaución", "puntos de precaución"));
    if (por.verificado.length) cuentas.push(plural(por.verificado.length, "resultado verificado", "resultados verificados"));
    if (por.insuficiente.length) cuentas.push(plural(por.insuficiente.length, "dato insuficiente", "datos insuficientes"));
    partes.push({ t: "Resumen de esta sesión: " + unirNombres(cuentas) + ".", fija: true });
    var principal = por.alerta[0] || por.precaucion[0];
    if (principal) partes.push({ t: "Lo primero: " + principal.titulo + " (" + (principal.categoria === "alerta" ? "alerta" : "precaución") + ").", fija: false });
    var viejos = [];
    if (r.bloques.agua && r.bloques.agua.desactualizado) viejos.push("el agua");
    if (r.bloques.compatibilidad && r.bloques.compatibilidad.desactualizado) viejos.push("la compatibilidad");
    if (viejos.length) partes.push({ t: "El resultado de " + unirNombres(viejos) + " está desactualizado.", fija: true });
    if (r.proximos_pasos[0] && !principal && !viejos.length) partes.push({ t: "Siguiente paso: " + r.proximos_pasos[0].texto, fija: false });
    partes.push({ t: "No es un diagnóstico. El detalle está en Inicio, «Resumen de tu acuario».", fija: true });
    var texto = partes.map(function (p) { return p.t; }).join(" ");
    while (texto.length > MAX_MENSAJE) {   // se quitan primero las partes opcionales
      var i = -1;
      for (var k = partes.length - 1; k >= 0; k--) if (!partes[k].fija) { i = k; break; }
      if (i < 0) break;
      partes.splice(i, 1);
      texto = partes.map(function (p) { return p.t; }).join(" ");
    }
    var estado = por.alerta.length ? "alerta" : por.precaucion.length ? "precaucion" : por.verificado.length ? "resultado" : "insuficiente";
    return { estado: estado, tipo: por.alerta.length || por.precaucion.length ? "advertencia" : "informativo", texto: texto };
  }

  return { VERSION: VERSION, CATEGORIAS: CATEGORIAS, NOMBRE_CATEGORIA: NOMBRE_CATEGORIA, SECCION: SECCION, AVISO: AVISO,
    MAX_MENSAJE: MAX_MENSAJE, resumir: resumir, mensaje: mensaje };
});
