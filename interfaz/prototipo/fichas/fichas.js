/* AIRI · Apartado «Fichas de especies» del prototipo.
   Dibuja una tarjeta por especie con los nueve campos estandarizados (bloque `ficha_airi`)
   de window.AIRIFichasDatos, generado desde especies/datos/catalogo_inicial.json.
   Responsable: Brayan (fichas de especies). No determina compatibilidad entre especies. */
(function () {
  "use strict";

  var datos = window.AIRIFichasDatos;
  var buscador = document.getElementById("buscar");
  var contenedor = document.getElementById("catalogo");
  if (!buscador || !contenedor) return;

  var ETIQUETAS = {
    pacifico: "Pacífico", semiagresivo: "Semiagresivo", agresivo: "Agresivo",
    territorial: "Territorial", solitario: "Solitario", sociable: "Sociable",
    si: "Sí", no: "No", con_precaucion: "Con precaución",
    herbivoro: "Herbívoro", carnivoro: "Carnívoro", omnivoro: "Omnívoro", fotosintetico: "Fotosintético", filtrador: "Filtrador"
  };
  var NO_VERIFICADO = '<span class="ficha-nulo">Dato no verificado</span>';

  function safe(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function etiqueta(v) { return v == null ? null : (ETIQUETAS[v] || v); }
  function chip(v, clase) { return '<span class="ficha-chip ' + (clase || "") + '">' + safe(etiqueta(v)) + "</span>"; }

  if (!datos || !datos.especies) {
    contenedor.innerHTML = '<p class="status warn">No se pudieron cargar las fichas de especies.</p>';
    return;
  }

  function normalizar(s) {  // minúsculas y sin tildes: «idolo» encuentra «Ídolo»
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function textoBusqueda(e) {
    return normalizar([e.nombre_comun, e.nombre_cientifico].concat(e.otros_nombres || []).join(" "));
  }

  // enBoton: dentro de un <button> solo caben elementos en línea, así que se usan <span>.
  function imagenHtml(e, enBoton) {
    var img = e.imagen;
    var fig = enBoton ? "span" : "figure", pie = enBoton ? "span" : "figcaption";
    if (!img || !img.ruta_web) {
      return "<" + fig + ' class="ficha-figura"><span class="ficha-sin-imagen" role="img" aria-label="Imagen pendiente">Imagen pendiente</span></' + fig + ">";
    }
    var credito = img.origen === "ia" ? "Imagen ilustrativa generada con IA" : "Foto: " + img.autor + " · " + img.licencia;
    if (img.especie_confirmada === false) credito += " · especie de la imagen no confirmada";
    return "<" + fig + ' class="ficha-figura"><img src="' + safe(img.ruta_web) + '" alt="' + (enBoton ? "" : safe(e.nombre_comun) +
      " (" + safe(e.nombre_cientifico) + ")") + '" loading="' + (enBoton ? "lazy" : "eager") + '" width="800" height="800">' +
      "<" + pie + ' class="ficha-credito">' + safe(credito) + "</" + pie + "></" + fig + ">";
  }

  // Un dato corto del mosaico: etiqueta pequeña arriba y valor debajo.
  function dato(titulo, valorHtml) {
    return '<div class="ficha-dato"><dt>' + safe(titulo) + "</dt><dd>" + (valorHtml || NO_VERIFICADO) + "</dd></div>";
  }

  // Seis datos cortos en una cuadrícula de dos columnas.
  function mosaico(f) {
    var tem = f.temperamento, arr = f.adecuado_arrecife, ali = f.alimentacion;
    var t = f.temperatura_c, l = f.litraje_recomendado_l, z = f.tamano_adulto_cm;
    return '<dl class="ficha-mosaico">' +
      dato("Temperamento", tem && tem.valor ? chip(tem.valor, "ficha-chip-" + tem.valor) : null) +
      dato("Arrecife", arr && arr.valor ? chip(arr.valor, "ficha-chip-arrecife-" + arr.valor) : null) +
      dato("Alimentación", ali && ali.tipo ? chip(ali.tipo) : null) +
      dato("Temperatura", t && t.min != null ? "<strong>" + t.min + "–" + t.max + " °C</strong>" : null) +
      dato("Litraje mín.", l && l.min != null ? "<strong>" + l.min + " L</strong>" : null) +
      dato("Tamaño adulto", z && z.max != null ? "<strong>" + z.max + " cm</strong>" : null) +
      "</dl>";
  }

  // Comportamiento y alimentos: texto corrido a todo el ancho.
  function descripcion(f) {
    var com = f.comportamiento, ali = f.alimentacion, html = "";
    if (com && com.etiquetas) {
      html += '<p class="ficha-linea">' + com.etiquetas.map(function (x) { return chip(x, "ficha-chip-sm"); }).join("") +
        " " + safe(com.descripcion) + "</p>";
    }
    if (ali && ali.alimentos && ali.alimentos.length) {
      html += '<p class="ficha-linea"><strong>Come:</strong> ' + safe(ali.alimentos.join(", ")) + ".</p>";
    }
    return html;
  }

  // Notas, explicaciones y diferencias entre fuentes: en un desplegable cerrado.
  function notas(f) {
    var tem = f.temperamento, arr = f.adecuado_arrecife, ali = f.alimentacion;
    var t = f.temperatura_c, l = f.litraje_recomendado_l, z = f.tamano_adulto_cm;
    var venta = z && z.tamano_venta_cm, items = [];
    function agregar(titulo, texto) { if (texto) items.push("<li><strong>" + safe(titulo) + ":</strong> " + safe(texto) + "</li>"); }
    agregar("Temperamento", tem && tem.nota);
    agregar("Arrecife", arr && arr.explicacion);
    agregar("Alimentación", ali && ali.nota);
    agregar("Temperatura", t && t.nota);
    if (l) agregar("Litraje", (l.min != null ? l.min + " L (" + l.galones_us + " gal EE. UU.). " : "") + (l.justificacion || "") + " " + (l.nota || ""));
    if (z) {
      var extra = [];
      if (venta) extra.push("Al comprarlo (juvenil o subadulto): " + (venta.min != null ? venta.min + "–" + venta.max : "hasta " + venta.max) + " cm.");
      if (z.talla_madurez_cm) extra.push("Madura desde " + z.talla_madurez_cm + " cm.");
      if (z.medida) extra.push("Medida: " + z.medida + ".");
      if (z.nota) extra.push(z.nota);
      agregar("Tamaño", extra.join(" "));
    }
    // Versión candidata v1: el apartado se llama «Notas y fuentes» pero no listaba las fuentes. Se añaden, enlazadas,
    // las que citan los datos de esta ficha (ids de ficha_airi → datos.fuentes), en la misma lista y con el mismo estilo.
    var ids = [], registro = (datos && datos.fuentes) || {};
    ["temperamento", "comportamiento", "adecuado_arrecife", "alimentacion", "temperatura_c", "litraje_recomendado_l", "tamano_adulto_cm"]
      .forEach(function (k) { ((f[k] && f[k].fuentes) || []).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
    var enlaces = ids.filter(function (id) { return registro[id]; }).map(function (id) {
      var r = registro[id], url = /^https:\/\//.test(r.url || "") ? r.url : "";
      return url ? '<a href="' + safe(url) + '" target="_blank" rel="noopener noreferrer">' + safe(r.titulo || id) + "</a>" : safe(r.titulo || id);
    });
    if (enlaces.length) items.push("<li><strong>Fuentes:</strong> " + enlaces.join(" · ") + "</li>");
    if (!items.length) return "";
    return '<details class="ficha-notas"><summary>Notas y fuentes</summary><ul>' + items.join("") + "</ul></details>";
  }

  var GRUPOS = { "pez": "Pez", "estrella de mar": "Estrella de mar", "crustáceo": "Crustáceo", "coral": "Coral", "anémona": "Anémona", "caracol": "Caracol", "erizo de mar": "Erizo de mar", "gusano": "Gusano", "pepino de mar": "Pepino de mar", "almeja": "Almeja" };

  // Tarjeta de la cuadrícula: solo imagen, nombre y nombre científico. Toda la tarjeta abre la ficha.
  function tarjeta(e) {
    var f = e.ficha_airi || {};
    var nombre = f.nombre_comun || e.nombre_comun;
    return '<article class="card ficha">' +
      '<button type="button" class="ficha-abrir" data-id="' + safe(e.id) + '" aria-haspopup="dialog" aria-label="Ver ficha de ' + safe(nombre) + '">' +
      imagenHtml(e, true) +
      '<span class="ficha-cuerpo"><span class="ficha-titulo">' + safe(nombre) + "</span>" +
      '<span class="ficha-cientifico"><em>' + safe(f.nombre_cientifico || e.nombre_cientifico) + "</em></span>" +
      '<span class="ficha-ver">' + safe(GRUPOS[e.grupo] || "") + '<span aria-hidden="true">Ver ficha ›</span></span>' +
      "</span></button></article>";
  }

  // Ventana (diálogo) con la ficha completa. Se crea una sola vez.
  var dialogo = document.createElement("dialog");
  dialogo.className = "ficha-dialogo";
  dialogo.setAttribute("aria-labelledby", "ficha-dialogo-titulo");
  document.body.appendChild(dialogo);
  var abridor = null;
  // Cierre (galería y recorrido): especies visibles con la búsqueda actual, en el orden del catálogo, y la abierta.
  var visibles = [], actual = null;

  function porId(id) { return datos.especies.filter(function (x) { return x.id === id; })[0]; }
  function nombreDe(e) { return (e.ficha_airi && e.ficha_airi.nombre_comun) || e.nombre_comun; }
  // Posición circular dentro de las especies visibles (de la última se pasa a la primera y viceversa).
  function vecina(id, paso) {
    var i = visibles.indexOf(id);
    if (i < 0 || !visibles.length) return null;
    return visibles[(i + paso + visibles.length) % visibles.length];
  }

  // Imagen de la ficha como botón que abre la galería (el crédito sigue en el pie, fuera del botón).
  function imagenFicha(e) {
    var html = imagenHtml(e);
    if (!e.imagen || !e.imagen.ruta_web) return html;
    return html.replace(/(<img [^>]*>)/, '<button type="button" class="ficha-ampliar" aria-haspopup="dialog" aria-label="Ampliar la imagen de ' +
      safe(nombreDe(e)) + '">$1<span class="ficha-ampliar-icono" aria-hidden="true">⤢</span></button>');
  }

  // Recorrido entre especies dentro de la ficha: anterior / siguiente y posición.
  function navegacion(id) {
    if (visibles.length < 2) return "";
    var ant = porId(vecina(id, -1)), sig = porId(vecina(id, 1));
    return '<div class="ficha-navegar" role="group" aria-label="Recorrer las fichas">' +
      '<button type="button" class="ficha-nav" data-paso="-1" aria-label="Especie anterior: ' + safe(nombreDe(ant)) + '">' +
      '<span aria-hidden="true">‹</span> <span class="ficha-nav-texto">' + safe(nombreDe(ant)) + "</span></button>" +
      '<span class="ficha-posicion">Especie ' + (visibles.indexOf(id) + 1) + " de " + visibles.length + "</span>" +
      '<button type="button" class="ficha-nav" data-paso="1" aria-label="Especie siguiente: ' + safe(nombreDe(sig)) + '">' +
      '<span class="ficha-nav-texto">' + safe(nombreDe(sig)) + '</span> <span aria-hidden="true">›</span></button></div>';
  }

  function abrirFicha(id, enfocar) {
    var e = porId(id);
    if (!e) return;
    var f = e.ficha_airi || {};
    actual = id;
    dialogo.innerHTML =
      '<button type="button" class="ficha-cerrar" aria-label="Cerrar ficha">×</button>' +
      imagenFicha(e) +
      '<div class="ficha-cuerpo">' +
      navegacion(id) +
      '<h3 id="ficha-dialogo-titulo" tabindex="-1">' + safe(f.nombre_comun || e.nombre_comun) + "</h3>" +
      '<p class="ficha-cientifico"><em>' + safe(f.nombre_cientifico || e.nombre_cientifico) + "</em> " + safe(e.autoridad || "") +
      (GRUPOS[e.grupo] ? ' · ' + safe(GRUPOS[e.grupo]) : "") + "</p>" +
      mosaico(f) + descripcion(f) + notas(f) + "</div>" +
      '<p class="ficha-anuncio" aria-live="polite"></p>';
    dialogo.querySelector(".ficha-cerrar").addEventListener("click", function () { dialogo.close(); });
    if (!dialogo.open) {
      if (typeof dialogo.showModal === "function") dialogo.showModal(); else dialogo.setAttribute("open", "");
    }
    dialogo.scrollTop = 0;
    if (enfocar) {
      var b = dialogo.querySelector(enfocar);
      if (b) b.focus();
    }
  }

  // Cambia a la especie anterior (-1) o siguiente (+1) sin cerrar la ventana, y lo anuncia a los lectores de pantalla.
  function cambiarEspecie(paso, enfocar) {
    var id = vecina(actual, paso);
    if (!id) return;
    abrirFicha(id, enfocar || "#ficha-dialogo-titulo");   // el contenido se vuelve a pintar: el foco no se pierde
    var anuncio = dialogo.querySelector(".ficha-anuncio");
    if (anuncio) anuncio.textContent = "Especie " + (visibles.indexOf(id) + 1) + " de " + visibles.length + ": " + nombreDe(porId(id));
  }

  // Cerrar al pulsar fuera de la ficha (sobre el fondo oscuro).
  dialogo.addEventListener("click", function (ev) {
    if (ev.target === dialogo) { dialogo.close(); return; }
    var nav = ev.target.closest && ev.target.closest(".ficha-nav");
    if (nav) { var p = Number(nav.getAttribute("data-paso")); cambiarEspecie(p, '.ficha-nav[data-paso="' + p + '"]'); return; }
    if (ev.target.closest && ev.target.closest(".ficha-ampliar")) abrirGaleria(actual);
  });
  // Al cerrar, devolver el foco a la tarjeta de la especie que se estaba viendo (accesibilidad con teclado).
  dialogo.addEventListener("close", function () {
    if (galeria.open) galeria.close();
    var tarjetaActual = actual && contenedor.querySelector('.ficha-abrir[data-id="' + actual + '"]');
    var destino = tarjetaActual || abridor;
    if (destino && document.body.contains(destino)) {
      destino.focus();
      if (tarjetaActual && tarjetaActual !== abridor && tarjetaActual.scrollIntoView) tarjetaActual.scrollIntoView({ block: "nearest" });
    }
  });

  // ── Galería (vista ampliada): recorre las imágenes de las especies visibles, en el orden del catálogo ──
  var galeria = document.createElement("dialog");
  galeria.className = "ficha-galeria";
  galeria.setAttribute("aria-label", "Galería de imágenes de especies");
  galeria.innerHTML =
    '<div class="galeria-escenario">' +
    '<button type="button" class="galeria-cerrar" aria-label="Cerrar galería">×</button>' +
    '<button type="button" class="galeria-flecha galeria-anterior" aria-label="Imagen anterior"><span aria-hidden="true">‹</span></button>' +
    '<figure class="galeria-figura"><img class="galeria-img" alt=""><figcaption class="galeria-pie">' +
    '<span class="galeria-nombre"></span> <span class="galeria-cientifico"></span>' +
    '<span class="galeria-credito"></span></figcaption></figure>' +
    '<button type="button" class="galeria-flecha galeria-siguiente" aria-label="Imagen siguiente"><span aria-hidden="true">›</span></button>' +
    '<p class="galeria-posicion" aria-live="polite"></p></div>';
  document.body.appendChild(galeria);
  var galeriaId = null;

  function mostrarImagen(id) {
    var e = porId(id);
    if (!e || !e.imagen || !e.imagen.ruta_web) return;
    galeriaId = id;
    var img = e.imagen, f = e.ficha_airi || {};
    var credito = img.origen === "ia" ? "Imagen ilustrativa generada con IA" : "Foto: " + img.autor + " · " + img.licencia;
    if (img.especie_confirmada === false) credito += " · especie de la imagen no confirmada";
    var el = galeria.querySelector(".galeria-img");
    el.src = img.ruta_web;
    el.alt = nombreDe(e) + " (" + (f.nombre_cientifico || e.nombre_cientifico) + ")";
    el.setAttribute("data-especie", id);
    galeria.querySelector(".galeria-nombre").textContent = nombreDe(e);
    galeria.querySelector(".galeria-cientifico").textContent = f.nombre_cientifico || e.nombre_cientifico;
    galeria.querySelector(".galeria-credito").textContent = credito;
    var conImagen = visibles.filter(function (v) { var x = porId(v); return x && x.imagen && x.imagen.ruta_web; });
    galeria.querySelector(".galeria-posicion").textContent = "Imagen " + (conImagen.indexOf(id) + 1) + " de " + conImagen.length;
    var varias = conImagen.length > 1;
    galeria.querySelectorAll(".galeria-flecha").forEach(function (b) { b.hidden = !varias; });
    // Precarga de las vecinas para que el cambio sea fluido
    [vecinaConImagen(id, 1), vecinaConImagen(id, -1)].forEach(function (v) {
      var x = v && porId(v);
      if (x && x.imagen && x.imagen.ruta_web) { var pre = new Image(); pre.src = x.imagen.ruta_web; }
    });
  }
  function vecinaConImagen(id, paso) {
    var v = id;
    for (var n = 0; n < visibles.length; n++) {
      v = vecina(v, paso);
      var x = v && porId(v);
      if (x && x.imagen && x.imagen.ruta_web) return v;
    }
    return null;
  }
  function cambiarImagen(paso) {
    var v = vecinaConImagen(galeriaId, paso);
    if (v) mostrarImagen(v);
  }
  function abrirGaleria(id) {
    mostrarImagen(id);
    if (typeof galeria.showModal === "function") galeria.showModal(); else galeria.setAttribute("open", "");
    galeria.querySelector(".galeria-cerrar").focus();
  }

  galeria.addEventListener("click", function (ev) {
    var t = ev.target;
    if (t.closest(".galeria-anterior")) { cambiarImagen(-1); return; }
    if (t.closest(".galeria-siguiente")) { cambiarImagen(1); return; }
    if (t.closest(".galeria-cerrar")) { galeria.close(); return; }
    // Fuera de la imagen, del pie y de los controles: cierra
    if (!t.closest(".galeria-figura") && !t.closest("button")) galeria.close();
  });
  // Al cerrar la galería, la ficha muestra la especie de la última imagen vista y el foco vuelve a su imagen.
  galeria.addEventListener("close", function () {
    if (!dialogo.open) return;
    if (galeriaId && galeriaId !== actual) abrirFicha(galeriaId, ".ficha-ampliar");
    else { var b = dialogo.querySelector(".ficha-ampliar"); if (b) b.focus(); }
  });

  // Teclado: con la galería abierta, ← → cambian de imagen; con solo la ficha abierta, cambian de especie.
  // No se interceptan cuando el foco está en un campo o control que usa esas teclas, ni con modificadores.
  function usaFlechas(el) {
    if (!el || el === document.body) return false;
    if (el.isContentEditable) return true;
    var tag = el.tagName;
    if (tag === "TEXTAREA" || tag === "SELECT") return true;
    if (tag === "INPUT" && !/^(button|submit|reset|checkbox|radio|image|file|color)$/i.test(el.type || "")) return true;
    return !!(el.closest && el.closest('[role="slider"],[role="listbox"],[role="combobox"],[role="spinbutton"],[role="tablist"],[role="menu"],[role="radiogroup"],[role="tree"],[role="grid"]'));
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.defaultPrevented) return;
    var paso = ev.key === "ArrowLeft" ? -1 : 1;
    if (galeria.open) { ev.preventDefault(); cambiarImagen(paso); return; }
    if (dialogo.open && !usaFlechas(ev.target)) { ev.preventDefault(); cambiarEspecie(paso); }
  });

  contenedor.addEventListener("click", function (ev) {
    var boton = ev.target.closest && ev.target.closest(".ficha-abrir");
    if (!boton) return;
    abridor = boton;
    abrirFicha(boton.getAttribute("data-id"));
  });

  function pintar() {
    var q = normalizar(buscador.value.trim());
    var lista = datos.especies.filter(function (e) { return textoBusqueda(e).indexOf(q) !== -1; });
    visibles = lista.map(function (e) { return e.id; });
    var html = lista.map(tarjeta).join("");
    contenedor.innerHTML = html || "<p>No hay coincidencias.</p>";
  }

  buscador.addEventListener("input", pintar);
  pintar();
})();
