/* ═══ AIRI · Sección «Soporte» (candidata v2, cierre) ═══════════════════════════════════════════════
   La guía, las preguntas frecuentes y la solución de problemas están escritas en index.html (se leen aunque falle
   este archivo). Aquí solo se completa lo que NO debe escribirse a mano para no contradecir al resto de AIRI:
     - «Lo que AIRI puede y no puede hacer»: se genera con AIRICapacidades, la fuente única de capacidades.
     - Versiones: se leen de cada módulo cargado (motor, mascota, capacidades, explicaciones, resumen).
     - Mensaje de la mascota al abrir Soporte (mismo mecanismo que usa chat.js para su sección).
     - Botones «Ir a…» que abren otra sección con el menú.
   Sin dependencias ni datos guardados. Si algo falla, el contenido escrito sigue visible. */
(function () {
  "use strict";
  var seccion = document.getElementById("soporte");
  if (!seccion) return;

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var mayuscula = function (t) { t = String(t); return t.charAt(0).toUpperCase() + t.slice(1); };

  // ── Capacidades (generadas, nunca escritas a mano) ─────────────────────────────────────────────────
  var GRUPOS = [
    { estado: "disponible", titulo: "Lo que AIRI hace" },
    { estado: "limitada", titulo: "Lo que hace con límites" },
    { estado: "prevista", titulo: "Previsto, todavía no disponible" },
    { estado: "nunca", titulo: "Lo que AIRI no hace" }
  ];
  function pintarCapacidades() {
    var destino = document.getElementById("soporte-capacidades");
    var C = window.AIRICapacidades;
    if (!destino || !C) return;
    try {
      destino.innerHTML = GRUPOS.map(function (g) {
        var ids = C.deEstado(g.estado);
        if (!ids.length) return "";
        return '<div class="soporte-cap soporte-cap-' + g.estado + '" data-estado="' + g.estado + '"><h4>' + esc(g.titulo) +
          "</h4><ul>" + ids.map(function (id) { return "<li>" + esc(mayuscula(C.texto(id))) + ".</li>"; }).join("") + "</ul></div>";
      }).join("");
      destino.setAttribute("data-generado", "capacidades " + C.VERSION);
    } catch (e) {
      if (window.console) console.warn("AIRI: no se pudo mostrar la lista de capacidades.", e);
    }
  }

  // ── Versiones de los módulos cargados ─────────────────────────────────────────────────────────────
  var MODULOS = [
    ["Motor de análisis del agua", "AIRIMotor"],
    ["Mascota", "AIRIMascota"],
    ["Capacidades", "AIRICapacidades"],
    ["Explicaciones", "AIRIExplicaciones"],
    ["Resumen de tu acuario", "AIRIResumen"]
  ];
  function pintarVersiones() {
    var destino = document.getElementById("soporte-versiones");
    if (!destino) return;
    var filas = MODULOS.filter(function (m) { return window[m[1]] && window[m[1]].VERSION; }).map(function (m) {
      return "<li>" + esc(m[0]) + ": <strong>" + esc(window[m[1]].VERSION) + "</strong></li>";
    });
    if (window.AIRIFichasDatos && Array.isArray(window.AIRIFichasDatos.especies)) {
      filas.push("<li>Fichas de especies: <strong>" + window.AIRIFichasDatos.especies.length + "</strong></li>");
    }
    destino.innerHTML = filas.join("");
  }

  // ── «Ir a…» ──────────────────────────────────────────────────────────────────────────────────────
  seccion.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ir]");
    if (!b) return;
    var tab = document.querySelector('#menu-principal [data-tab="' + b.getAttribute("data-ir") + '"]');
    if (!tab) return;
    tab.click();
    var destino = document.getElementById(b.getAttribute("data-ir"));
    var titulo = destino && destino.querySelector("h2");
    if (destino) window.scrollTo({ top: 0, behavior: "auto" });
    if (titulo) { titulo.setAttribute("tabindex", "-1"); titulo.focus({ preventScroll: true }); }
  });

  // ── Mensaje de la mascota al abrir Soporte ────────────────────────────────────────────────────────
  if (window.AIRIMascota && window.AIRIMascota.MENSAJES_PESTANA) {
    window.AIRIMascota.MENSAJES_PESTANA.soporte = { estado: "ayuda", tipo: "informativo",
      texto: "Aquí tienes la guía de uso, las preguntas frecuentes y qué hacer si algo no funciona. También puedes tocarme y preguntarme qué puedo hacer." };
  }

  pintarCapacidades();
  pintarVersiones();
  window.airiSoporte = { pintarCapacidades: pintarCapacidades, pintarVersiones: pintarVersiones };
})();
