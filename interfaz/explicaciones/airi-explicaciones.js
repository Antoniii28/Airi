/* ═══ AIRI · Explicaciones en lenguaje sencillo y «¿Qué puedo hacer ahora?» (José, versión candidata v1.1) ═══
   Convierte los resultados REALES de los módulos en un resumen comprensible:
     - explicarCompatibilidad(salida)  ← salida de AIRICompatibilidad.evaluar (Yair)
     - explicarAgua(informe)           ← informe de AIRIMotor.evaluar (José)
   Reglas de diseño (comprobadas por integracion/pruebas/explicaciones.test.js):
     1. No calcula nada nuevo ni cambia el estado: el estado es el del módulo.
     2. Cada motivo y cada recomendación proviene de un campo del resultado (motivo del evaluador, recomendación del
        motor, dato faltante…). Las plantillas solo añaden conectores fijos; no añaden hechos científicos.
     3. No usa IA generativa. No afirma seguridad ni bienestar; no propone correcciones químicas ni cambios bruscos.
     4. Separa: datos registrados (fichas/mediciones) · resultado calculado · explicación · recomendación orientativa.
   Sin dependencias; funciona en el navegador (window.AIRIExplicaciones) y en Node (require). */
(function (raiz, fabrica) {
  var api = fabrica();
  if (typeof module === "object" && module.exports) module.exports = api;
  else raiz.AIRIExplicaciones = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  var VERSION = "1.2.0";   // candidata v2: mensajeMascota, mensajeMascotaError y «comparaciones» (para AIRIResumen)
  var AVISO = "Orientación basada en datos documentados y en tus mediciones. No es un diagnóstico ni garantiza la " +
    "convivencia o el bienestar de los organismos: la decisión la toma una persona.";
  // Demostración (2026-12-02): la comparación solo con fichas no usa mediciones; el aviso no debe decir que sí.
  var AVISO_ESPECIES = "Orientación basada en las fichas y sus fuentes. No es un diagnóstico ni garantiza la " +
    "convivencia o el bienestar de los organismos: la decisión la toma una persona.";
  var AVISO_ACUARIO = "Orientación basada en las fichas, sus fuentes y los datos de tu acuario. No es un diagnóstico ni garantiza la " +
    "convivencia o el bienestar de los organismos: la decisión la toma una persona.";

  function lista(x) { return Array.isArray(x) ? x : []; }
  function unicos(arr, clave) {
    var vistos = {}, out = [];
    arr.forEach(function (x) { var k = clave(x); if (!vistos[k]) { vistos[k] = true; out.push(x); } });
    return out;
  }
  function unirNombres(n) {
    n = n.filter(Boolean);
    return n.length <= 1 ? (n[0] || "") : n.slice(0, -1).join(", ") + " y " + n[n.length - 1];
  }

  // ── Compatibilidad ───────────────────────────────────────────────────────────────────────────────
  var SIGNIFICA = {
    compatible: "Las fichas documentan evidencia positiva de convivencia y AIRI no encontró ningún conflicto. Es una " +
      "orientación: no garantiza que la convivencia funcione en tu acuario.",
    precaucion: "AIRI encontró riesgos documentados o condiciones que conviene revisar antes de decidir. No es una " +
      "prohibición, pero tampoco una confirmación de que puedan convivir.",
    incompatible: "Las fichas documentan al menos un conflicto entre las especies o con tu acuario. Según la información " +
      "disponible, esta combinación no es recomendable.",
    sin_datos: "No hay información suficiente para saber si pueden convivir. Que AIRI no encuentre conflictos no significa " +
      "que sean compatibles."
  };
  var EFECTO_ORDEN = { incompatible: 0, precaucion: 1, compatible: 2, sin_datos: 3, sin_conflicto: 4 };
  var CAMPO_ESPECIE = {
    temperatura: "el rango de temperatura", ph: "el rango de pH", temperamento: "el temperamento",
    comportamiento: "el comportamiento (territorial, solitario…)", volumen_minimo: "el volumen mínimo recomendado",
    adecuado_arrecife: "si es adecuada para arrecife"
  };

  function nombresDe(salida) {
    var m = {};
    lista(salida.especies).forEach(function (e) { m[e.id] = e.nombre_comun || e.id; });
    return function (id) { return m[id] || id; };
  }

  function resultadosDe(salida) {   // [{titulo, r}] de pares y de evaluaciones frente al acuario
    var nom = nombresDe(salida), out = [];
    lista(salida.pares).forEach(function (p) {
      var e = lista(p.especies), titulo = e[0] === e[1] ? "Varios ejemplares de " + nom(e[0]) : e.map(nom).join(" + ");
      out.push({ titulo: titulo, r: p, tipo: "par" });
    });
    lista(salida.acuario).forEach(function (a) { out.push({ titulo: nom(a.especie) + " en tu acuario", r: a, tipo: "acuario" }); });
    return out;
  }

  function faltaCompat(salida) {
    var nom = nombresDe(salida), out = [];
    lista(salida.datos_faltantes).forEach(function (d) {
      var c = String(d.campo || ""), esp = d.especie ? nom(d.especie) : null;
      if (c === "acuario.volumen_l") out.push({ clave: c, texto: "El volumen de tu acuario (litros).", ayuda: "Permite compararlo con el mínimo orientativo de cada ficha.", aportable: true });
      else if (c === "acuario.tipo") out.push({ clave: c, texto: "El tipo de acuario (arrecife o solo peces).", ayuda: "Permite revisar si cada especie es adecuada para un arrecife.", aportable: true });
      else if (c === "acuario.condiciones.temperatura") out.push({ clave: c, texto: "Una medición de temperatura en «Parámetros del agua».", ayuda: "Permite compararla con los rangos documentados de cada especie.", aportable: true });
      else if (c === "acuario.condiciones.ph") out.push({ clave: c, texto: "Una medición de pH en «Parámetros del agua».", ayuda: "Permite compararla con los rangos documentados de cada especie.", aportable: true });
      else if (c === "acuario.condiciones.salinidad" || c === "salinidad_ppt") out.push({ clave: "salinidad", texto: "La comparación de la salinidad.", ayuda: "AIRI todavía no puede compararla: las fichas usan gravedad específica y el motor ppt, y no hay una conversión acordada con fuente. No depende de ti.", aportable: false });
      else if (c === "ficha") out.push({ clave: c + d.especie, texto: "La especie «" + d.especie + "» no está en el catálogo.", ayuda: "Sin ficha no se puede evaluar.", aportable: false });
      else if (c === "convivencia.relaciones.fuentes") out.push({ clave: c + d.especie, texto: "Una relación de la ficha de " + esp + " cita fuentes no registradas.", ayuda: "No se usa como evidencia hasta registrar la fuente en el catálogo.", aportable: false });
      else if (CAMPO_ESPECIE[c]) out.push({ clave: c + d.especie, texto: "La ficha de " + esp + " no documenta " + CAMPO_ESPECIE[c] + ".", ayuda: "Es un dato del catálogo de especies: no lo puedes aportar tú.", aportable: false });
      else out.push({ clave: c + d.especie, texto: (esp ? esp + ": " : "") + c + ".", ayuda: "Dato no disponible.", aportable: false });
    });
    return unicos(out, function (x) { return x.clave; });
  }

  // Recomendaciones: acciones breves que remiten al motivo (visible en «¿Por qué…?»). El texto completo solo se repite
  // cuando ES la evidencia (relación documentada o conflicto). Se agrupan para no repetir la misma acción.
  // Devuelve {clave, texto} o null. Nunca contradice el estado.
  function sinAcuario(titulo) { return titulo.replace(/ en tu acuario$/, ""); }
  function hacerPorMotivo(titulo, m) {
    var t = m.texto, c = m.criterio, e = m.efecto;
    if (e === "incompatible") {
      if (c === "arrecife") return { clave: "arrecife-no:" + titulo, texto: "No incluyas " + sinAcuario(titulo) + " en un acuario de arrecife: su ficha indica que no es adecuada (" + t + ")" };
      if (c === "temperatura" || c === "ph") return { clave: "rango:" + titulo, texto: "Las fichas de " + titulo + " no comparten un rango común: " + t + " Considera otra combinación; ninguna alternativa queda garantizada." };
      return { clave: "conflicto:" + titulo + t, texto: "Evita esta combinación (" + titulo + ") o revisa otras alternativas, sin darlas por seguras. Conflicto documentado: " + t };
    }
    if (e === "precaucion") {
      if (c === "temperamento" || c === "territorialidad") return { clave: "comportamiento:" + titulo, texto: "Revisa en las fichas el comportamiento de " + titulo + " (temperamento y territorialidad) y consulta a una persona con experiencia antes de juntarlas." };
      if (c === "misma_especie") return { clave: "varios:" + titulo, texto: titulo + ": revisa en la ficha («Condiciones y riesgos de convivencia» en Detalles) qué indican las fuentes sobre mantener varios ejemplares." };
      if (c === "volumen") return { clave: "volumen:" + titulo, texto: "Revisa si el volumen de tu acuario es suficiente para " + sinAcuario(titulo) + ": está por debajo del mínimo orientativo de su ficha." };
      if (c === "arrecife") return { clave: "arrecife:" + titulo, texto: "Revisa en la ficha de " + sinAcuario(titulo) + " su explicación sobre arrecifes antes de incluirla." };
      if (c === "agua_temperatura" || c === "agua_ph") return { clave: c, agua: c === "agua_temperatura" ? "temperatura" : "pH", especie: sinAcuario(titulo) };
      return { clave: "riesgo:" + titulo + t, texto: "Revisa este riesgo documentado (" + titulo + "): " + t };
    }
    if (e === "compatible") return { clave: "positivo:" + titulo + t, texto: "Revisa las condiciones de las fichas aunque haya evidencia positiva (" + titulo + "): " + t + " No es una garantía." };
    return null;
  }

  function explicarCompatibilidad(salida) {
    if (!salida || typeof salida !== "object" || !salida.estado_global) throw new TypeError("explicarCompatibilidad espera la salida de AIRICompatibilidad.evaluar");
    var estado = salida.estado_global, res = resultadosDe(salida);
    var contradiccion = res.some(function (x) { return x.r.contradiccion; });
    var porQue = [];
    res.forEach(function (x) {
      lista(x.r.motivos).forEach(function (m, i) {
        if (m.efecto === "sin_conflicto" || m.efecto === "sin_datos") return;
        porQue.push({ titulo: x.titulo, texto: m.texto, efecto: m.efecto, criterio: m.criterio, nombre: m.nombre,
          fuentes: lista(m.fuentes).slice(), confianza: m.confianza || null, origen: { tipo: x.tipo, especies: x.r.especies || [x.r.especie], motivo: i } });
      });
    });
    porQue.sort(function (a, b) { return EFECTO_ORDEN[a.efecto] - EFECTO_ORDEN[b.efecto]; });
    var falta = faltaCompat(salida);
    var hacer = [];
    if (contradiccion) hacer.push({ texto: "Las fuentes no coinciden en al menos una comparación: revisa en «Detalles» los motivos a favor y en contra antes de decidir. AIRI aplicó el resultado más restrictivo.", base: "contradiccion" });
    var agua = {};   // mediciones fuera de rango: una acción por parámetro con todas las especies afectadas
    porQue.forEach(function (p) {
      // Solo motivos coherentes con el estado: en «incompatible» se priorizan los conflictos, etc.
      if (estado === "incompatible" && p.efecto !== "incompatible") return;
      if (estado === "precaucion" && p.efecto === "compatible" && !contradiccion) return;
      var a = hacerPorMotivo(p.titulo, p);
      if (!a) return;
      if (a.agua) { (agua[a.agua] = agua[a.agua] || []).push(a.especie); return; }
      hacer.push({ clave: a.clave, texto: a.texto, base: p.criterio, fuentes: p.fuentes });
    });
    Object.keys(agua).forEach(function (param) {
      hacer.push({ clave: "agua:" + param, base: param === "pH" ? "agua_ph" : "agua_temperatura",
        texto: "Repite la medición de " + param + " y revisa las condiciones de tu acuario, sin hacer cambios bruscos: está fuera del rango documentado de " +
          unirNombres(agua[param].filter(function (v, i, arr) { return arr.indexOf(v) === i; })) + "." });
    });
    hacer = unicos(hacer, function (h) { return h.clave || h.texto; });
    var aportables = falta.filter(function (f) { return f.aportable; });
    if (aportables.length) hacer.push({ texto: "Completa estos datos y vuelve a comparar: " + aportables.map(function (f) { var t = f.texto.replace(/\.$/, ""); return t.charAt(0).toLowerCase() + t.slice(1); }).join("; ") + ".", base: "datos_faltantes" });
    if (estado === "sin_datos" && !aportables.length)
      hacer.push({ texto: "Los datos que faltan dependen del catálogo de especies: consulta las fuentes de las fichas o a una persona con experiencia. Mientras tanto, no des por hecho que pueden convivir.", base: "datos_faltantes" });
    if (estado === "sin_datos" && aportables.length)
      hacer.push({ texto: "Mientras falten estos datos, AIRI no puede confirmar la convivencia: no la des por hecha.", base: "datos_faltantes" });
    hacer = unicos(hacer, function (h) { return h.texto; });
    var etiqueta = salida.etiqueta_global || estado;
    // v1.2 (candidata v2): cada comparación tal como la dio el evaluador (la usa AIRIResumen; aquí no se evalúa nada).
    var comparaciones = res.map(function (x, i) {
      var principal = lista(x.r.motivos).filter(function (m) { return m.efecto === x.r.estado; })[0] || null;
      return { indice: i, tipo: x.tipo, titulo: x.titulo, estado: x.r.estado, etiqueta: x.r.etiqueta || x.r.estado,
        resumen: x.r.resumen || "", contradiccion: !!x.r.contradiccion,
        motivo: principal ? { texto: principal.texto, fuentes: lista(principal.fuentes).slice() } : null };
    });
    return { tipo: "compatibilidad", version: VERSION, estado: estado, etiqueta: etiqueta,
      que_significa: SIGNIFICA[estado] || "", contradiccion: contradiccion,
      por_que: porQue, falta: falta, que_hacer: hacer, aviso: lista(salida.acuario).length ? AVISO_ACUARIO : AVISO_ESPECIES,
      evaluaciones: res.length, comparaciones: comparaciones };
  }

  // ── Parámetros del agua (motor) ──────────────────────────────────────────────────────────────────
  var ETIQUETA_AGUA = { R1: "Dentro de las referencias evaluadas", R2: "Valores fuera de referencia",
    R3: "Información insuficiente", R4: "Valores fuera de referencia y datos insuficientes" };
  var ESTADO_AGUA = { R1: "en_rango", R2: "fuera_de_referencia", R3: "sin_datos", R4: "fuera_de_referencia" };

  function explicarAgua(inf) {
    if (!inf || !Array.isArray(inf.resultados) || !inf.clasificacion) throw new TypeError("explicarAgua espera el informe de AIRIMotor.evaluar");
    var porId = {};
    inf.resultados.forEach(function (r) { porId[r.parametro] = r; });
    var recom = {};
    lista(inf.recomendaciones).forEach(function (x) { recom[x.parametro] = x.texto; });
    var porQue = lista(inf.alertas).map(function (a) {
      return { titulo: a.nombre, texto: a.motivo, efecto: a.severidad, nombre: a.severidad_nombre, fuentes: lista(a.fuentes).slice(),
        confianza: null, origen: { parametro: a.parametro } };
    });
    var sinRef = inf.resultados.filter(function (r) { return r.estado === "EP3"; }).map(function (r) { return r.nombre; });
    var falta = [];
    lista(inf.solicitudes).forEach(function (s) {
      var r = porId[s.parametro] || {};
      if (s.tipo === "faltante") falta.push({ clave: s.parametro, texto: "La medición de " + r.nombre + ".", ayuda: "Sin ella, ese parámetro no se evalúa.", aportable: true });
      else if (s.tipo === "invalido") falta.push({ clave: s.parametro, texto: r.nombre + ": " + r.motivo, ayuda: "Corrige el valor para que se pueda evaluar.", aportable: true });
    });
    if (sinRef.length) falta.push({ clave: "sin_referencia", texto: unirNombres(sinRef) + ": AIRI no tiene todavía una referencia verificada para este perfil.",
      ayuda: "Se muestran tus valores, pero no se comparan con nada. No depende de ti.", aportable: false });
    var hacer = lista(inf.alertas).map(function (a) {
      // La diferencia respecto de la referencia ya está en «¿Por qué…?» (motivo del motor): aquí solo la acción.
      return { texto: a.nombre + ": " + (recom[a.parametro] || "Repite la medición y consulta con una persona con experiencia antes de decidir."),
        base: "alerta:" + a.parametro, fuentes: lista(a.fuentes).slice() };
    });
    var corregir = lista(inf.solicitudes).filter(function (s) { return s.tipo === "invalido"; }).map(function (s) { return porId[s.parametro].nombre; });
    var medir = lista(inf.solicitudes).filter(function (s) { return s.tipo === "faltante"; }).map(function (s) { return porId[s.parametro].nombre; });
    if (corregir.length) hacer.push({ texto: "Corrige " + unirNombres(corregir) + " y vuelve a validar.", base: "invalido" });
    if (medir.length) hacer.push({ texto: "Si puedes, mide " + unirNombres(medir) + " y vuelve a validar para completar la evaluación.", base: "faltante" });
    if (lista(inf.alertas).length) hacer.push({ texto: "No hagas correcciones químicas ni cambios bruscos solo por este resultado: primero confirma la medición.", base: "prudencia" });
    if (inf.clasificacion === "R1") hacer.push({ texto: "Conserva estas mediciones para compararlas con las próximas. Estar dentro de las referencias no garantiza la salud del acuario.", base: "R1" });
    // Demostración (2026-12-02): con todo lo evaluado en rango y solo parámetros sin referencia (R3), la lista quedaba vacía.
    if (!hacer.length && sinRef.length) hacer.push({ texto: "Conserva estas mediciones para compararlas con las próximas." +
      (porId.temperatura && porId.temperatura.estado === "EP3" ? " Tu temperatura puede compararse con los rangos de tus especies en «Compatibilidad», con «Mi acuario»." : "") +
      " Estar dentro de las referencias no garantiza la salud del acuario.", base: "sin_referencia" });
    return { tipo: "agua", version: VERSION, estado: ESTADO_AGUA[inf.clasificacion], clasificacion: inf.clasificacion,
      etiqueta: ETIQUETA_AGUA[inf.clasificacion], que_significa: inf.resumen, contradiccion: false,
      por_que: porQue, falta: falta, que_hacer: unicos(hacer, function (h) { return h.texto; }), aviso: inf.aviso || AVISO };
  }

  // ── Presentación común (primer nivel). Los detalles y las fuentes los añade cada pantalla. ─────────
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  var VISIBLES = 3;   // motivos visibles en el resumen; el resto, desplegable
  function renderResumen(x, opciones) {
    opciones = opciones || {};
    var id = opciones.id || ("airi-x-" + Math.random().toString(36).slice(2, 8));
    var fuentes = opciones.fuente || function () { return ""; };
    var h = ['<section class="airi-x airi-x-' + esc(x.tipo) + '" aria-labelledby="' + id + '-t">'];
    h.push('<p class="airi-x-cabecera"><span class="airi-x-rotulo" id="' + id + '-t">Resultado principal</span> ' +
      '<span class="airi-x-estado airi-x-' + esc(x.estado) + '">' + esc(x.etiqueta) + "</span></p>");
    if (opciones.origen) h.push('<p class="airi-x-origen">' + esc(opciones.origen) + "</p>");
    h.push('<h4>¿Qué significa?</h4><p class="airi-x-significa">' + esc(x.que_significa) + "</p>");
    if (x.contradiccion) h.push('<p class="airi-x-contradiccion" role="note"><strong>Atención:</strong> hay información contradictoria entre fuentes. AIRI aplicó el resultado más restrictivo.</p>');
    if (x.por_que.length) {
      var item = function (p) { return '<li><strong>' + esc(p.titulo) + ':</strong> ' + esc(p.texto) +
        (p.nombre ? ' <span class="airi-x-etiqueta">' + esc(p.nombre) + "</span>" : "") + fuentes(p.fuentes) + "</li>"; };
      h.push('<h4>¿Por qué AIRI llegó a esta conclusión?</h4><ul class="airi-x-motivos">' + x.por_que.slice(0, VISIBLES).map(item).join("") + "</ul>");
      if (x.por_que.length > VISIBLES) h.push('<details class="airi-x-mas"><summary>Ver ' + (x.por_que.length - VISIBLES) +
        " motivo(s) más</summary><ul class=\"airi-x-motivos\">" + x.por_que.slice(VISIBLES).map(item).join("") + "</ul></details>");
    } else {
      h.push('<h4>¿Por qué AIRI llegó a esta conclusión?</h4><p>' + esc(x.tipo === "agua" ? "Ningún parámetro evaluado está fuera de referencia." :
        "AIRI no encontró motivos documentados a favor ni en contra.") + "</p>");
    }
    if (x.falta.length) h.push('<h4>¿Qué información falta?</h4><ul class="airi-x-falta">' + x.falta.map(function (f) {
      return "<li>" + esc(f.texto) + ' <span class="airi-x-ayuda">' + esc(f.ayuda) + "</span></li>"; }).join("") + "</ul>");
    // Sin pasos ni aviso no se dibuja un desplegable vacío
    if (x.que_hacer.length || !opciones.sinAviso)
      h.push('<details class="airi-x-hacer" open><summary>¿Qué puedo hacer ahora?</summary>' + (x.que_hacer.length ? '<ul>' + x.que_hacer.map(function (r) {
        return "<li>" + esc(r.texto) + "</li>"; }).join("") + "</ul>" : "") + (opciones.sinAviso ? "" : '<p class="airi-x-aviso">' + esc(x.aviso) + "</p>") + "</details>");
    h.push("</section>");
    return h.join("");
  }

  // ── Mensaje breve para la mascota (v1.2) ─────────────────────────────────────────────────────────
  // Se construye SOLO a partir de la explicación ya calculada (que a su vez sale del resultado real): nunca vuelve a
  // evaluar. Anuncia lo importante en pocas palabras; la explicación completa queda en el panel.
  var ESTADO_MASCOTA = { compatible: "resultado", precaucion: "precaucion", incompatible: "conflicto", sin_datos: "insuficiente" };
  function mensajeMascota(x, opciones) {
    opciones = opciones || {};
    if (!x || x.tipo !== "compatibilidad") throw new TypeError("mensajeMascota espera una explicación de compatibilidad");
    var demo = opciones.ficticio ? "Ejemplo de demostración: " : "";
    var p = x.por_que.filter(function (m) { return m.efecto === x.estado; })[0] || x.por_que[0];
    var aportables = x.falta.filter(function (f) { return f.aportable; }).length;
    var texto;
    if (x.estado === "compatible")
      texto = "Encontré evidencia documentada de convivencia (" + (p ? p.titulo : "") + ") y ningún conflicto. Es orientativo, no una garantía: revisa las condiciones en el resultado.";
    else if (x.estado === "incompatible")
      texto = "Encontré un conflicto documentado (" + (p ? p.titulo : "") + "): según las fichas, no es recomendable. El motivo y las fuentes están en el resultado.";
    else if (x.estado === "precaucion")
      (function () {
        var riesgos = x.por_que.filter(function (m) { return m.efecto === "precaucion"; });
        // Nombres de los criterios, sin repetir (p. ej. «temperamento y territorialidad»).
        var nombres = [];
        riesgos.forEach(function (m) {
          var t = m.criterio === "relacion" ? "advertencias de las fichas" : String(m.nombre || m.titulo || "").toLowerCase();
          if (t && nombres.indexOf(t) < 0) nombres.push(t);
        });
        var lista = nombres.length > 1 ? nombres.slice(0, -1).join(", ") + " y " + nombres[nombres.length - 1] : nombres[0];
        texto = "Conviene revisar " + (riesgos.length === 1 ? "1 riesgo documentado" : riesgos.length + " riesgos documentados") +
          (lista ? " (" + lista + ")" : "") +
          ". En el resultado tienes qué puedes hacer ahora.";
      })();
    else
      texto = "No hay información suficiente para saber si pueden convivir" + (aportables ? "; puedes completar " + aportables + " dato(s) del acuario" : "") +
        ". Que no haya conflictos no significa que sean compatibles.";
    if (x.contradiccion) texto = "Las fuentes no coinciden en algún punto. " + texto;
    return { estado: ESTADO_MASCOTA[x.estado] || "espera", tipo: x.estado === "incompatible" || x.estado === "precaucion" ? "advertencia" : "informativo",
      texto: demo + texto };
  }
  function mensajeMascotaError(mensaje) {
    return { estado: "error", tipo: "error", texto: "No pude completar la comparación. " + String(mensaje || "Error desconocido").replace(/\.$/, "") +
      ". El resto de AIRI sigue funcionando." };
  }

  return { VERSION: VERSION, AVISO: AVISO, explicarCompatibilidad: explicarCompatibilidad, explicarAgua: explicarAgua,
    renderResumen: renderResumen, mensajeMascota: mensajeMascota, mensajeMascotaError: mensajeMascotaError };
});
