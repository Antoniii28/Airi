/* ═══ AIRI · «Resumen de tu acuario» en Inicio (José, candidata v2) ═══════════════════════════════════
   Lee los últimos resultados que YA calcularon las secciones y los presenta con AIRIResumen:
     - window.airiAnalisis.ultimo.informe   (Parámetros del agua; desactualizado() si cambió el formulario)
     - window.airiCompat.ultima()           (Compatibilidad, solo comparaciones propias; no los ejemplos)
   No guarda una copia propia de los resultados ni usa localStorage: si se recarga la página, el resumen empieza vacío.
   Expone window.airiResumen para la mascota («Resúmeme mi acuario» y el aviso único de Inicio).
   Si algo falla, el resto de AIRI sigue igual. */
(function () {
  "use strict";
  var R = window.AIRIResumen;
  var inicio = document.getElementById("inicio");
  if (!R || !inicio) return;

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var VISIBLES_PASOS = 5;

  // ── Estado de la sesión (leído de los módulos, nunca recalculado) ──────────────────────────────────
  function entrada() {
    var a = window.airiAnalisis, c = window.airiCompat;
    var agua = a && a.ultimo && a.ultimo.informe
      ? { informe: a.ultimo.informe, desactualizado: typeof a.desactualizado === "function" && a.desactualizado() } : null;
    var compat = c && typeof c.ultima === "function" ? c.ultima() : null;
    return { agua: agua, compatibilidad: compat };
  }
  function resumen() { return R.resumir(entrada()); }

  // Novedades: un número que sube con cada resultado nuevo; la mascota avisa una sola vez por novedad.
  var version = 0, anunciada = 0;

  // ── Tarjeta ──────────────────────────────────────────────────────────────────────────────────────
  // Un <div role="region"> y no un <section>: el prototipo oculta todos los <section> de <main> al cambiar de pestaña.
  var tarjeta = document.createElement("div");
  tarjeta.setAttribute("role", "region");
  tarjeta.id = "airi-resumen";
  tarjeta.className = "airi-r";
  tarjeta.setAttribute("aria-labelledby", "airi-r-titulo");
  var grid = inicio.querySelector(":scope > .grid");
  inicio.insertBefore(tarjeta, grid || null);

  function botonIr(seccion, texto) {
    return '<button type="button" class="airi-r-ir" data-ir="' + esc(seccion) + '">' + esc(texto) + "</button>";
  }
  function bloque(nombre, seccion, b, vacio) {
    var h = '<div class="airi-r-bloque" data-bloque="' + seccion + '"><h4>' + esc(nombre) + "</h4>";
    if (!b) return h + '<p class="airi-r-sin">' + esc(vacio) + "</p>" + botonIr(seccion, "Ir a " + R.SECCION[seccion]) + "</div>";
    h += '<p><span class="airi-r-estado airi-x-' + esc(b.estado) + '">' + esc(b.etiqueta) + "</span>" +
      (b.desactualizado ? ' <span class="airi-r-viejo">Desactualizado</span>' : "") + "</p>";
    if (b.especies) h += '<p class="airi-r-especies">' + esc(b.especies.join(" + ")) + (b.usaMediciones ? " · con tus mediciones" : "") + "</p>";
    return h + botonIr(seccion, "Ver detalle en " + R.SECCION[seccion]) + "</div>";
  }
  function elemento(el) {
    return '<li data-categoria="' + el.categoria + '" data-seccion="' + el.seccion + '"><strong>' + esc(el.titulo) + "</strong> " +
      '<span class="airi-r-sec">' + esc(R.SECCION[el.seccion] || "") + "</span>" +
      (el.desactualizado ? ' <span class="airi-r-viejo">Desactualizado</span>' : "") + "<br>" + esc(el.texto) + "</li>";
  }
  function paso(p) {
    return '<li data-prioridad="' + p.prioridad + '">' + esc(p.texto) + " " + botonIr(p.seccion, "Ir a " + R.SECCION[p.seccion]) + "</li>";
  }

  function pintar() {
    var r;
    try { r = resumen(); } catch (e) {
      if (window.console) console.warn("AIRI: no se pudo preparar el resumen; cada sección conserva su resultado.", e);
      tarjeta.innerHTML = '<h3 id="airi-r-titulo">Resumen de tu acuario</h3><p class="airi-r-sin">No se pudo preparar el resumen. Cada sección conserva su propio resultado.</p>';
      return null;
    }
    var h = ['<h3 id="airi-r-titulo">Resumen de tu acuario</h3>'];
    h.push('<p class="airi-r-que">Reúne los últimos resultados de esta sesión de «Parámetros del agua» y «Compatibilidad». No vuelve a evaluar nada y no es un diagnóstico.</p>');
    if (!r.hayResultados) {
      h.push('<p class="airi-r-sin">Todavía no hay resultados tuyos. Para empezar:</p><ol class="airi-r-pasos">' +
        r.proximos_pasos.map(paso).join("") + "</ol>");
      tarjeta.setAttribute("data-estado", "vacio");
      tarjeta.innerHTML = h.join("");
      return r;
    }
    var viejos = [];
    if (r.bloques.agua && r.bloques.agua.desactualizado) viejos.push("el agua");
    if (r.bloques.compatibilidad && r.bloques.compatibilidad.desactualizado) viejos.push("la compatibilidad");
    if (viejos.length) h.push('<p class="airi-r-aviso-viejo" role="note"><strong>Resultado desactualizado:</strong> ' +
      (viejos.length > 1 ? "los datos de " + viejos.join(" y de ") + " cambiaron" : "los datos de " + viejos[0] + " cambiaron") +
      " después de calcularse. Lo que ves abajo corresponde a los datos anteriores.</p>");
    h.push('<div class="airi-r-bloques">' +
      bloque("Parámetros del agua", "agua", r.bloques.agua, "Todavía no has validado mediciones.") +
      bloque("Especies y convivencia", "compatibilidad", r.bloques.compatibilidad, "Todavía no has comparado tus especies.") + "</div>");
    R.CATEGORIAS.forEach(function (c) {
      var l = r.por_categoria[c];
      if (!l.length) return;
      var abierto = c === "alerta" || c === "precaucion" ? " open" : "";
      h.push('<details class="airi-r-cat airi-r-cat-' + c + '" data-categoria="' + c + '"' + abierto + "><summary>" +
        esc(R.NOMBRE_CATEGORIA[c]) + ' <span class="airi-r-num">(' + l.length + ")</span></summary><ul>" + l.map(elemento).join("") + "</ul></details>");
    });
    h.push('<h4 class="airi-r-pasos-t">Próximos pasos</h4><ol class="airi-r-pasos">' + r.proximos_pasos.slice(0, VISIBLES_PASOS).map(paso).join("") + "</ol>");
    if (r.proximos_pasos.length > VISIBLES_PASOS) h.push('<details class="airi-r-mas"><summary>Ver ' + (r.proximos_pasos.length - VISIBLES_PASOS) +
      ' paso(s) más</summary><ol class="airi-r-pasos" start="' + (VISIBLES_PASOS + 1) + '">' + r.proximos_pasos.slice(VISIBLES_PASOS).map(paso).join("") + "</ol></details>");
    h.push('<p class="airi-r-aviso">' + esc(r.aviso) + "</p>");
    tarjeta.setAttribute("data-estado", "con-resultados");
    tarjeta.innerHTML = h.join("");
    return r;
  }

  tarjeta.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ir]");
    if (!b) return;
    var tab = document.querySelector('#menu-principal [data-tab="' + b.getAttribute("data-ir") + '"]');
    if (!tab) return;
    tab.click();
    var destino = document.getElementById(b.getAttribute("data-ir"));
    if (destino) {
      var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, destino.getBoundingClientRect().top + window.scrollY - 90), behavior: reducido ? "auto" : "smooth" });
      var titulo = destino.querySelector("h2");
      if (titulo) { titulo.setAttribute("tabindex", "-1"); titulo.focus({ preventScroll: true }); }
    }
  });

  // ── Cuándo se actualiza ───────────────────────────────────────────────────────────────────────────
  document.addEventListener("airi:analisis", function () { version++; pintar(); });
  document.addEventListener("airi:analisis-limpio", function () { pintar(); });
  document.addEventListener("airi:compatibilidad", function (ev) {
    var d = ev.detail || {};
    if (d.origen === "comparacion") { version++; pintar(); }
  });
  // Al volver a Inicio se recalcula la vigencia (pudo cambiar el formulario o la selección en otra sección).
  document.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () { if (b.getAttribute("data-tab") === "inicio") pintar(); });
  });
  pintar();

  window.airiResumen = {
    resumen: resumen,
    pintar: pintar,
    hayResultados: function () { try { return resumen().hayResultados; } catch (e) { return false; } },
    /** Mensaje breve para «Resúmeme mi acuario» (≤ 300 caracteres). */
    mensaje: function () {
      try { anunciada = version; return resumen().mensaje; }
      catch (e) { return { estado: "error", tipo: "error", texto: "No pude preparar el resumen. Cada sección conserva su propio resultado." }; }
    },
    /** Aviso único al volver a Inicio cuando hay resultados nuevos; null si no hay novedad. Marca la novedad como anunciada. */
    avisoNovedad: function () {
      if (version <= anunciada || !this.hayResultados()) return null;
      anunciada = version;
      return { estado: "resultado", tipo: "informativo",
        texto: "Actualicé el «Resumen de tu acuario» con tus últimos resultados; está aquí abajo. Si quieres que te lo cuente, tócame y elige «Resúmeme mi acuario»." };
    }
  };
})();
