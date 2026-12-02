/* Presentación de ejemplos y comparación de especies · Interfaz de Paola
   La evaluación real se delega a AIRICompatibilidad; esta pantalla no contiene reglas biológicas. */
(() => {
  /* Versión candidata (integración): todo se carga de archivos locales y versionados, sin ramas remotas de GitHub.
     - Módulo de Yair: ../../compatibilidad/airi-compatibilidad.js (cargado en index.html; aquí solo como respaldo).
     - Catálogo: window.AIRIFichasDatos, generado desde especies/datos/catalogo_inicial.json (fichas de Brayan).
     - Ejemplos: window.AIRICompatEjemplos (compatibilidad/ejemplos/airi-compat-ejemplos.js), funciona también con file://. */
  const moduloUrl="../../compatibilidad/airi-compatibilidad.js";
  function leerEjemplo(file){
    const datos=window.AIRICompatEjemplos;
    if(!datos)return Promise.reject(new Error("No se cargaron los ejemplos de compatibilidad (airi-compat-ejemplos.js)."));
    const json=datos[file];
    return json?Promise.resolve(json):Promise.reject(new Error("No existe el ejemplo «"+file+"»."));
  }
  const ejemplos=[
    {file:"01_compatible_sustentado.json",label:"Compatible (orientativo)",ficticio:true},
    {file:"02_incompatible_rangos.json",label:"Incompatible por rangos",ficticio:true},
    {file:"03_contradiccion.json",label:"Evidencia contradictoria",ficticio:true},
    {file:"04_sin_datos.json",label:"Información insuficiente",ficticio:true},
    {file:"05_precaucion_misma_especie.json",label:"Precaución: misma especie",ficticio:true},
    {file:"06_acuario_con_motor.json",label:"Acuario y datos del motor",ficticio:true},
    {file:"catalogo_real/r01_sin_conflictos_sin_evidencia.json",label:"Sin conflictos y sin evidencia",ficticio:false},
    {file:"catalogo_real/r02_precaucion_temperamento.json",label:"Precaución por temperamento",ficticio:false},
    {file:"catalogo_real/r03_precaucion_misma_especie.json",label:"Precaución: misma especie (catálogo real)",ficticio:false},
    {file:"catalogo_real/r04_sin_ph_documentado.json",label:"pH sin documentar",ficticio:false},
    {file:"catalogo_real/r05_acuario_arrecife.json",label:"Evaluación de acuario de arrecife",ficticio:false},
    {file:"catalogo_real/r06_compatible_documentado.json",label:"Compatibilidad documentada (pez payaso + camarón limpiador)",ficticio:false},
    {file:"catalogo_real/r07_contradiccion_misma_especie.json",label:"Fuentes contradictorias (2 camarones limpiadores)",ficticio:false}
  ];
  const select=document.getElementById("compat-ejemplo"), escenario=document.getElementById("compat-escenario"), salida=document.getElementById("compat-resultado");
  const buscar=document.getElementById("compat-buscar"), sugerencias=document.getElementById("compat-sugerencias");
  const etiquetas=document.getElementById("compat-especies-seleccionadas"), comparar=document.getElementById("compat-comparar");
  const estadoSeleccion=document.getElementById("compat-seleccion-estado");
  if(!select||!escenario||!salida||!buscar||!sugerencias||!etiquetas||!comparar)return;
  // Versión candidata v1.1 (José): escenario «Mi acuario» y explicación en lenguaje sencillo (AIRIExplicaciones).
  const miAcuario=document.getElementById("compat-mi-acuario"), volumenIn=document.getElementById("compat-volumen"),
    tipoIn=document.getElementById("compat-tipo"), usarMed=document.getElementById("compat-usar-mediciones"),
    miEstado=document.getElementById("compat-mi-acuario-estado");
  const X=window.AIRIExplicaciones;

  const estilos=document.createElement("style");
  estilos.textContent=
  '#compatibilidad .compat-intro{line-height:1.65;max-width:850px}'+
  '#compatibilidad .compat-selector,#compatibilidad .compat-bloque{background:#f0f8fc;border:1px solid #c4dce8;border-radius:12px;padding:15px;margin:12px 0;color:#09284d}'+
  '#compatibilidad .compat-selector h3,#compatibilidad .compat-bloque h3{margin:0 0 8px;color:#09284d}'+
  '#compatibilidad .compat-bloque p,#compatibilidad .compat-bloque li,#compatibilidad .compat-bloque small,#compatibilidad .compat-bloque h4{color:#173b56}'+
  '#compatibilidad .compat-estado{display:inline-block;padding:7px 11px;border-radius:9px;font-weight:750;margin:7px 0}'+
  '#compatibilidad .compat-compatible{background:#d8f1df;color:#185b32}#compatibilidad .compat-precaucion{background:#ffedcf;color:#754300}#compatibilidad .compat-incompatible{background:#fbdedc;color:#86251f}#compatibilidad .compat-sin_datos{background:#dce8ee;color:#29485a}'+
  '#compatibilidad .compat-motivo{border-left:3px solid #78b8ce;padding:9px 12px;margin:10px 0;background:#e3f0f6;color:#09284d;border-radius:0 8px 8px 0}#compatibilidad .compat-motivo p,#compatibilidad .compat-motivo small{color:#173b56}'+
  '#compatibilidad .compat-notas{margin-top:16px;padding:12px;border:1px solid #b9d5e2;border-radius:10px;background:#f7fbfd}'+
  '#compatibilidad .compat-notas h4{margin:0 0 6px}#compatibilidad .compat-notas-aviso{margin:0 0 10px;font-size:13px}'+
  '#compatibilidad .compat-nota{padding:10px 0;border-top:1px solid #c4dce8}#compatibilidad .compat-nota:first-of-type{border-top:0}'+
  '#compatibilidad .compat-nota-cabecera{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
  '#compatibilidad .compat-nota-tipo{display:inline-block;padding:4px 8px;border-radius:7px;font-size:12px;font-weight:700}'+
  '#compatibilidad .compat-nota-condicion{background:#dceef7;color:#174e70}#compatibilidad .compat-nota-riesgo{background:#ffedcf;color:#754300}'+
  '#compatibilidad .compat-nota p{margin:7px 0}'+
  '#compatibilidad .compat-faltante{display:inline-block;background:#ffedcf;color:#754300;border-radius:7px;padding:5px 8px;margin:4px;font-size:13px}'+
  '#compatibilidad .compat-aviso{background:#e1eff7;border:1px solid #a9cbdc;border-radius:10px;padding:13px;line-height:1.55;color:#123b56}'+
  '#compatibilidad .compat-tabla{width:100%;border-collapse:collapse;margin-top:8px}#compatibilidad .compat-tabla th,#compatibilidad .compat-tabla td{text-align:left;padding:8px;border-bottom:1px solid #c4dce8;font-size:14px;color:#173b56}#compatibilidad .compat-tabla th{color:#09284d}'+
  '#compatibilidad .compat-error{padding:12px;border-radius:9px;background:#fbdedc;color:#86251f}#compatibilidad .compat-cargando{color:#47667b;padding:12px}'+
  '#compatibilidad .compat-aviso{background:#e1eff7;border:1px solid #a9cbdc;border-radius:10px;padding:13px;line-height:1.55;color:#123b56}'+
  'html[data-theme="dark"] #compatibilidad .compat-selector,html[data-theme="dark"] #compatibilidad .compat-bloque{background:#22364a;border-color:#405970;color:#e5edf5}'+
  'html[data-theme="dark"] #compatibilidad .compat-selector h3,html[data-theme="dark"] #compatibilidad .compat-bloque h3,html[data-theme="dark"] #compatibilidad .compat-bloque p,html[data-theme="dark"] #compatibilidad .compat-bloque li,html[data-theme="dark"] #compatibilidad .compat-bloque small,html[data-theme="dark"] #compatibilidad .compat-bloque h4{color:#e5edf5}'+
  'html[data-theme="dark"] #compatibilidad .compat-motivo{background:#172a3d;color:#e5edf5;border-left-color:#65b8df}html[data-theme="dark"] #compatibilidad .compat-motivo p,html[data-theme="dark"] #compatibilidad .compat-motivo small{color:#d3e1ec}'+
  'html[data-theme="dark"] #compatibilidad .compat-notas{background:#1b3044;border-color:#405970}'+
  'html[data-theme="dark"] #compatibilidad .compat-nota{border-color:#405970}'+
  'html[data-theme="dark"] #compatibilidad .compat-nota-condicion{background:#29485f;color:#d8efff}'+
  'html[data-theme="dark"] #compatibilidad .compat-nota-riesgo{background:#594326;color:#ffe4b7}'+
  'html[data-theme="dark"] #compatibilidad .compat-aviso{background:#263f55;border-color:#496b87;color:#e5edf5}html[data-theme="dark"] #compatibilidad .compat-tabla th,html[data-theme="dark"] #compatibilidad .compat-tabla td{color:#e5edf5;border-color:#405970}'+
  '@media(max-width:640px){#compatibilidad .compat-tabla th,#compatibilidad .compat-tabla td{padding:6px;font-size:12px}}';
  document.head.appendChild(estilos);

  const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const estadoClass=estado=>["compatible","precaucion","incompatible","sin_datos"].includes(estado)?estado:"sin_datos";
  const estadoLabel=estado=>({compatible:"Compatible (orientativo)",precaucion:"Precaución",incompatible:"Incompatible",sin_datos:"Información insuficiente"})[estado]||"Estado no especificado";
  const sourceLinks=(ids,sources)=>(ids||[]).map(id=>{
    const source=sources?.[id];if(!source)return "<span>"+esc(id)+" (fuente no registrada)</span>";
    const url=String(source.url||""),safeUrl=/^https?:\/\//i.test(url)?url:"";
    return safeUrl?'<a href="'+esc(safeUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(source.titulo||id)+'</a>':'<span>'+esc(source.titulo||id)+'</span>';
  }).join(" · ")||"Sin fuentes asociadas.";

  function renderFaltantes(items){if(!items?.length)return "";return '<div class="compat-bloque"><h3>Datos faltantes</h3>'+items.map(x=>'<span class="compat-faltante">'+esc(x.especie||"Acuario")+': '+esc(x.campo)+'</span>').join("")+'</div>';}
  function renderMotivos(motivos,sources){
    if(!motivos?.length)return '<p class="muted">No hay motivos detallados para este resultado.</p>';
    return motivos.map(m=>'<div class="compat-motivo"><strong>'+esc(m.nombre||m.criterio||"Motivo")+'</strong>'+
      (m.efecto?' <span class="tag">'+esc(m.efecto)+'</span>':'')+'<p>'+esc(m.texto||"Sin descripción.")+'</p>'+
      '<small>Confianza: '+esc(m.confianza||"No indicada")+' · Fuentes: '+sourceLinks(m.fuentes,sources)+'</small></div>').join("");
  }
  function renderNotasConvivencia(notas,sources,names){
    if(!Array.isArray(notas)||!notas.length)return "";
    return '<section class="compat-notas"><h4>Condiciones y riesgos de convivencia</h4>'+
      '<p class="compat-notas-aviso">Información tomada de las fichas. Estas notas son informativas y no modifican el estado de compatibilidad.</p>'+
      notas.map(n=>{
        const riesgo=n.tipo==="riesgo",tipo=riesgo?"Riesgo":n.tipo==="condicion"?"Condición":"Nota";
        const especie=names.get(n.especie)||n.especie||"Especie";
        return '<div class="compat-nota"><div class="compat-nota-cabecera"><span class="compat-nota-tipo compat-nota-'+(riesgo?"riesgo":"condicion")+'">'+tipo+'</span><strong>'+esc(especie)+'</strong></div>'+
          '<p>'+esc(n.texto||"Sin descripción disponible.")+'</p>'+
          '<small>Confianza: '+esc(n.confianza||"No indicada")+' · Fuentes: '+sourceLinks(n.fuentes,sources)+'</small></div>';
      }).join("")+'</section>';
  }
  function renderResultado(data,sources,names){
    const n=Array.isArray(data.especies)?data.especies.map(id=>names.get(id)||id).join(" + "):(names.get(data.especie)||data.especie||"Evaluación");
    const contradiction=data.contradiccion?'<p class="compat-error"><strong>Atención:</strong> hay evidencia contradictoria. El módulo aplicó el resultado más restrictivo; requiere revisión humana.</p>':"";
    return '<article class="compat-bloque"><h3>'+esc(n)+'</h3><span class="compat-estado compat-'+estadoClass(data.estado)+'">'+esc(data.etiqueta||estadoLabel(data.estado))+'</span>'+
      '<p>'+esc(data.resumen||"Sin resumen disponible.")+'</p>'+contradiction+'<h4>Motivos</h4>'+renderMotivos(data.motivos,sources)+
      renderNotasConvivencia(data.notas_convivencia,sources,names)+
      (data.datos_faltantes?.length?'<h4>Datos faltantes en esta evaluación</h4>'+data.datos_faltantes.map(x=>'<span class="compat-faltante">'+esc(x.especie||"Acuario")+': '+esc(x.campo)+'</span>').join(""):"")+'</article>';
  }
  /* Versión candidata v1.1: divulgación progresiva.
     Nivel 1 (visible): resultado principal, qué significa, por qué, qué falta y «¿Qué puedo hacer ahora?» (AIRIExplicaciones).
     Nivel 2 (desplegable): cada comparación con sus motivos, notas, intervalos y datos faltantes (contenido de Paola, sin cambios).
     Nivel 3 (desplegable): fuentes completas y en qué comparaciones se usan. */
  // Candidata v2 (José): la mascota interpreta el resultado YA calculado. Se emite «airi:compatibilidad» con un
  // mensaje breve que AIRIExplicaciones construye a partir de la misma explicación que se muestra (sin reevaluar).
  function avisar(detalle){try{document.dispatchEvent(new CustomEvent("airi:compatibilidad",{detail:detalle}));}catch(e){}}
  function avisarError(texto){
    const m=X&&typeof X.mensajeMascotaError==="function"?X.mensajeMascotaError(texto):{estado:"error",tipo:"error",texto:String(texto)};
    avisar({estado:"error",mensaje:m});
  }
  function render(json,ficticio,origen){
    const data=json.salida||{},sources=data.fuentes||{},species=data.especies||[],names=new Map(species.map(s=>[s.id,s.nombre_comun||s.id]));
    const resultados=[...(data.pares||[]).map(x=>({x,t:(x.especies||[]).map(id=>names.get(id)||id).join(" + ")})),
      ...(data.acuario||[]).map(x=>({x,t:(names.get(x.especie)||x.especie)+" en el acuario"}))];
    let html=ficticio
      ?'<p class="compat-origen compat-origen-demo"><strong>Demostración ficticia:</strong> especies y fuentes inventadas para mostrar cómo se presentan los resultados. No es información biológica real.</p>'
      :'<p class="compat-origen"><strong>Evaluación con datos reales</strong> del catálogo de fichas '+esc(data.catalogo_version||"")+' (módulo de compatibilidad '+esc(data.version||"")+').</p>';
    let explicado=false,explicacion=null;
    if(X&&typeof X.explicarCompatibilidad==="function"){
      try{
        explicacion=X.explicarCompatibilidad(data);
        html+=X.renderResumen(explicacion,{id:"compat-x",fuente:ids=>ids&&ids.length?'<span class="airi-x-fuentes">Fuentes: '+sourceLinks(ids,sources)+'</span>':""});
        explicado=true;
      }catch(error){
        html+='<p class="compat-error" role="alert">No se pudo preparar la explicación en lenguaje sencillo. Los detalles de la evaluación siguen disponibles abajo.</p>';
      }
    }
    if(!explicado)html+='<div class="compat-bloque"><span class="compat-estado compat-'+estadoClass(data.estado_global)+'">'+esc(data.etiqueta_global||estadoLabel(data.estado_global))+'</span><p><strong>Resultado general</strong></p><p>'+esc(data.aviso||"Sin aviso disponible.")+'</p></div>';
    // Nivel 2
    html+='<details class="airi-nivel compat-detalles"><summary>Detalles de la evaluación ('+resultados.length+(resultados.length===1?" comparación":" comparaciones")+')</summary>';
    html+='<p><small>Versión del módulo: '+esc(data.version||"No indicada")+' · Catálogo: '+esc(data.catalogo_version||"No indicado")+'</small></p><p>'+esc(data.aviso||"")+'</p>';
    html+='<div class="compat-bloque"><h3>Especies evaluadas</h3><ul>'+species.map(s=>'<li><strong>'+esc(s.nombre_comun||s.id)+'</strong>'+(s.nombre_cientifico?' <em>('+esc(s.nombre_cientifico)+')</em>':"")+' · Cantidad: '+esc(s.cantidad??1)+(s.encontrada===false?' · No encontrada en el catálogo':"")+'</li>').join("")+'</ul></div>';
    resultados.forEach(({x,t})=>{
      html+='<details class="airi-nivel compat-comparacion"><summary>'+esc(t)+' <span class="airi-nivel-estado airi-x-'+estadoClass(x.estado)+'">'+esc(x.etiqueta||estadoLabel(x.estado))+'</span>'+
        (x.contradiccion?' <span class="airi-nivel-estado airi-x-incompatible">Información contradictoria</span>':"")+'</summary>'+renderResultado(x,sources,names)+'</details>';
    });
    const interval=data.intervalo_comun;
    if(interval){const fmt=x=>x?esc(x.min)+" – "+esc(x.max):"Sin intervalo común disponible";html+='<div class="compat-bloque"><h3>Intervalos comunes documentados</h3><p>Temperatura: '+fmt(interval.temperatura_c)+' °C · pH: '+fmt(interval.ph)+'</p><small>'+esc(interval.nota||"")+'</small></div>';}
    html+=renderFaltantes(data.datos_faltantes);
    html+='</details>';
    // Nivel 3: fuentes y en qué comparaciones sustentan conclusiones
    const usos=new Map();
    resultados.forEach(({x,t})=>[...(x.motivos||[]),...(x.notas_convivencia||[])].forEach(m=>(m.fuentes||[]).forEach(f=>{if(!usos.has(f))usos.set(f,new Set());usos.get(f).add(t);})));
    html+='<details class="airi-nivel compat-fuentes"><summary>Fuentes ('+Object.keys(sources).length+')</summary><ul>'+Object.entries(sources).map(([id,s])=>'<li>'+sourceLinks([id],sources)+' <small>('+esc(s.tipo||"tipo no indicado")+(s.no_registrada?", no registrada":"")+')'+(usos.has(id)?' · usada en: '+esc([...usos.get(id)].join("; ")):"")+'</small></li>').join("")+(Object.keys(sources).length?"":"<li>No se registraron fuentes.</li>")+'</ul></details>';
    html+=ficticio?'<p class="compat-aviso"><strong>Importante:</strong> este es un escenario ficticio de demostración. No representa información biológica real ni una recomendación para introducir organismos.</p>':'<p class="compat-aviso"><strong>Importante:</strong> resultado orientativo basado en las fichas y fuentes disponibles. No garantiza la convivencia ni el bienestar de los organismos. Revisa los motivos, la confianza y las fuentes; la decisión final requiere revisión humana.</p>';
    salida.innerHTML=html;salida.setAttribute("aria-busy","false");
    salida.removeAttribute("data-desactualizado");
    if(explicacion&&typeof X.mensajeMascota==="function")
      return {estado:explicacion.estado,origen:origen||"ejemplo",ficticio:!!ficticio,mensaje:X.mensajeMascota(explicacion,{ficticio:!!ficticio})};
    return null;
  }
  function mostrarCarga(m){salida.innerHTML='<p class="compat-cargando" role="status">'+esc(m)+'</p>';salida.setAttribute("aria-busy","true");}
  function cargarScript(url){return new Promise((resolve,reject)=>{if(window.AIRICompatibilidad)return resolve();const script=document.createElement("script");script.src=url;script.onload=resolve;script.onerror=()=>reject(new Error("No se pudo cargar el módulo de compatibilidad."));document.head.appendChild(script);});}
  let catalogoPromise=null;
  function obtenerCatalogo(){if(!catalogoPromise)catalogoPromise=Promise.resolve().then(()=>{const c=window.AIRIFichasDatos;if(!c||!Array.isArray(c.especies))throw new Error("No se cargó el catálogo de especies (fichas/airi-fichas-datos.js).");return c;}).catch(error=>{catalogoPromise=null;throw error;});return catalogoPromise;}

  let listaEspecies=[];
  let catalogoDisponible=false;
  const seleccionadas=new Map();
  // Candidata v2 (A2): lista ordenada (orden de selección) con «Número de ejemplares» visible, botones − / + y
  // campo editable (1–20, el límite que valida esta pantalla). Se conservan data-cantidad y data-quitar.
  const MIN_EJ=1,MAX_EJ=20;
  function pintarEtiquetas(){
    etiquetas.innerHTML=seleccionadas.size?'<ol class="compat-lista">'+Array.from(seleccionadas.values()).map(e=>{
      const c=Number(e.cantidad??1),id=esc(e.id),n=esc(e.nombre),cid="compat-cant-"+id;
      return '<li class="compat-etiqueta"><span class="compat-nombre">'+n+(e.cientifico?' <em>('+esc(e.cientifico)+')</em>':"")+'</span>'+
        '<span class="compat-cantidad" role="group" aria-label="Número de ejemplares de '+n+'">'+
        '<label class="compat-cantidad-et" for="'+cid+'">Número de ejemplares</label>'+
        '<button type="button" class="compat-paso" data-menos="'+id+'" aria-label="Un ejemplar menos de '+n+'"'+(c<=MIN_EJ?' disabled':'')+'>−</button>'+
        '<input id="'+cid+'" type="number" min="'+MIN_EJ+'" max="'+MAX_EJ+'" step="1" inputmode="numeric" value="'+esc(e.cantidad??1)+'" data-cantidad="'+id+'" aria-label="Número de ejemplares de '+n+'" aria-describedby="compat-cantidad-ayuda">'+
        '<button type="button" class="compat-paso" data-mas="'+id+'" aria-label="Un ejemplar más de '+n+'"'+(c>=MAX_EJ?' disabled':'')+'>+</button></span>'+
        '<button type="button" class="compat-quitar" data-quitar="'+id+'" aria-label="Quitar '+n+'"><span aria-hidden="true">×</span> Quitar</button></li>';
    }).join("")+'</ol><p id="compat-cantidad-ayuda" class="compat-cantidad-ayuda"><small>El número de ejemplares importa: varios individuos de la misma especie pueden competir o pelear entre sí, y AIRI lo revisa con las fichas. AIRI <strong>no</strong> calcula si caben en tu acuario.</small></p>'
      :'<span class="muted">Aún no has seleccionado especies.</span>';
  }
  function botonesPaso(id,c){
    const menos=etiquetas.querySelector('[data-menos="'+CSS.escape(id)+'"]'),mas=etiquetas.querySelector('[data-mas="'+CSS.escape(id)+'"]');
    if(menos)menos.disabled=!(c>MIN_EJ);if(mas)mas.disabled=Number.isFinite(c)&&c>=MAX_EJ;
  }
  function fijarCantidad(id,valor){
    const e=seleccionadas.get(id);if(!e)return;
    const c=Math.min(MAX_EJ,Math.max(MIN_EJ,Math.round(Number(valor)||MIN_EJ)));
    e.cantidad=c;
    const campo=etiquetas.querySelector('[data-cantidad="'+CSS.escape(id)+'"]');if(campo)campo.value=String(c);
    botonesPaso(id,c);
    estadoSeleccion.textContent=e.nombre+": "+c+(c===1?" ejemplar.":" ejemplares.");
    actualizarBoton();revisarVigencia();
  }
  function pintarSugerencias(){
    // Demostración (2026-12-02): sin distinguir tildes, igual que el buscador de «Fichas de especies» («camaron» encuentra «Camarón»).
    const sinTildes=s=>String(s).toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    const q=sinTildes(buscar.value.trim());
    const coincidencias=listaEspecies.filter(e=>!seleccionadas.has(e.id)&&(!q||sinTildes(e.nombre+" "+e.cientifico).includes(q)));
    sugerencias.innerHTML=coincidencias.map(e=>'<button type="button" role="option" aria-selected="false" class="compat-sugerencia" data-especie="'+esc(e.id)+'">'+esc(e.nombre)+(e.cientifico?' <em>('+esc(e.cientifico)+')</em>':"")+'</button>').join("")||'<p class="muted">No hay más coincidencias.</p>';
    sugerencias.hidden=!q||!coincidencias.length;buscar.setAttribute("aria-expanded",String(!sugerencias.hidden));
  }
  buscar.addEventListener("input",pintarSugerencias);
  buscar.addEventListener("focus",pintarSugerencias);
  sugerencias.addEventListener("click",ev=>{
    const boton=ev.target.closest("[data-especie]");if(!boton)return;
    const e=listaEspecies.find(x=>x.id===boton.dataset.especie);if(!e)return;
    seleccionadas.set(e.id,{...e,cantidad:1});pintarEtiquetas();buscar.value="";sugerencias.hidden=true;buscar.setAttribute("aria-expanded","false");buscar.focus();
    estadoSeleccion.textContent=seleccionadas.size+" especie(s) seleccionada(s)."+faltaParaComparar();
    actualizarBoton();revisarVigencia();
  });
  etiquetas.addEventListener("click",ev=>{
    const paso=ev.target.closest("[data-menos],[data-mas]");
    if(paso){const id=paso.dataset.menos||paso.dataset.mas,e=seleccionadas.get(id);if(e)fijarCantidad(id,(Number(e.cantidad)||MIN_EJ)+(paso.dataset.mas?1:-1));return;}
    const boton=ev.target.closest("[data-quitar]");if(!boton)return;
    const quitada=seleccionadas.get(boton.dataset.quitar);
    seleccionadas.delete(boton.dataset.quitar);pintarEtiquetas();
    estadoSeleccion.textContent=(quitada?quitada.nombre+" retirada. ":"")+"Quedan "+seleccionadas.size+" especie(s)."+faltaParaComparar();
    (etiquetas.querySelector("[data-quitar]")||buscar).focus();   // el foco no se pierde al quitar
    actualizarBoton();revisarVigencia();
  });
  etiquetas.addEventListener("input",ev=>{
    const campo=ev.target.closest("[data-cantidad]");if(!campo)return;
    // Mientras se escribe se guarda tal cual (la validación de «Comparar» explica el error si no es 1–20).
    const e=seleccionadas.get(campo.dataset.cantidad);if(e)e.cantidad=campo.value;
    botonesPaso(campo.dataset.cantidad,Number(campo.value));
    actualizarBoton();revisarVigencia();
  });
  document.addEventListener("click",ev=>{if(!ev.target.closest("#compatibilidad .compat-selector")){sugerencias.hidden=true;buscar.setAttribute("aria-expanded","false");}});
  pintarEtiquetas();
  const gruposEjemplos=[
    {label:"Escenarios ficticios de demostración",ficticio:true},
    {label:"Ejemplos con el catálogo real",ficticio:false}
  ];
  gruposEjemplos.forEach(grupo=>{
    const optgroup=document.createElement("optgroup");
    optgroup.label=grupo.label;
    ejemplos.filter(e=>e.ficticio===grupo.ficticio).forEach(e=>{
      const option=document.createElement("option");
      option.value=e.file;
      option.textContent=e.label;
      option.dataset.ficticio=String(e.ficticio);
      optgroup.appendChild(option);
    });
    select.appendChild(optgroup);
  });

  // Con un acuario (o varios ejemplares de una especie) basta una especie; sin acuario hacen falta dos.
  function minimoEspecies(){
    const varios=Array.from(seleccionadas.values()).some(e=>Number(e.cantidad)>1);
    return (escenario.value&&escenario.value!=="solo_especies")||varios?1:2;
  }
  // Demostración (2026-12-02): el botón desactivado no explicaba por qué; esto dice qué falta.
  function faltaParaComparar(){
    if(!escenario.value)return " Para comparar, elige un escenario en el paso 2.";
    const min=minimoEspecies();
    if(seleccionadas.size<min)return min===2?" Elige al menos dos especies (o varios ejemplares de una).":" Elige al menos una especie.";
    return "";
  }
  function actualizarBoton(){
    const cantidad=seleccionadas.size;
    comparar.disabled=!catalogoDisponible||!escenario.value||cantidad<minimoEspecies()||cantidad>6;
  }
  function informeAgua(){return window.airiAnalisis&&window.airiAnalisis.ultimo&&window.airiAnalisis.ultimo.informe||null;}
  function actualizarMiAcuario(){
    if(!miAcuario)return;
    miAcuario.hidden=escenario.value!=="mi_acuario";
    const inf=informeAgua();
    if(miEstado)miEstado.textContent=inf
      ?"Hay mediciones validadas en «Parámetros del agua» (resultado "+inf.clasificacion+"). Si marcas la casilla, se compararán con los rangos de cada ficha."
      :"Aún no has validado mediciones en «Parámetros del agua». Puedes comparar sin ellas: aparecerán como información que falta.";
  }
  document.addEventListener("airi:analisis",()=>{actualizarMiAcuario();revisarVigencia();});
  // Candidata v2 (A6): si cambia la selección, las cantidades, el escenario o los datos del acuario después de comparar,
  // el resultado anterior se marca como desactualizado (no se borra, para poder compararlo) hasta volver a pulsar Comparar.
  let firmaEvaluada=null;
  function firmaActual(){
    const conMed=escenario.value==="mi_acuario"&&usarMed&&usarMed.checked;
    return JSON.stringify([escenario.value,Array.from(seleccionadas.values()).map(e=>[e.id,String(e.cantidad??1)]),
      escenario.value==="mi_acuario"?[volumenIn&&volumenIn.value,tipoIn&&tipoIn.value,!!conMed,conMed?(informeAgua()||null):null]:null]);
  }
  function revisarVigencia(){
    if(firmaEvaluada===null||!salida.querySelector(".airi-x, .compat-bloque"))return;
    const vieja=firmaActual()!==firmaEvaluada;
    let aviso=salida.querySelector(".compat-desactualizado");
    if(vieja&&!aviso){
      aviso=document.createElement("p");aviso.className="compat-desactualizado";aviso.setAttribute("role","status");
      aviso.innerHTML='<strong>Resultado desactualizado:</strong> cambiaste la selección, las cantidades, el escenario o los datos del acuario. Pulsa «Comparar selección» para actualizarlo.';
      salida.insertBefore(aviso,salida.firstChild);salida.setAttribute("data-desactualizado","1");
    }else if(!vieja&&aviso){aviso.remove();salida.removeAttribute("data-desactualizado");}
  }
  [volumenIn,tipoIn,usarMed].forEach(c=>c&&c.addEventListener(c.type==="checkbox"||c.tagName==="SELECT"?"change":"input",revisarVigencia));
  // Candidata v2 (resumen integral, José): se conserva la ÚLTIMA comparación propia (no los ejemplos de demostración)
  // para que «Resumen de tu acuario» la lea. No se reevalúa: se guarda la salida tal como la dio el evaluador, junto
  // con su firma, para saber si sigue vigente aunque después se consulte un ejemplo.
  let ultimaComparacion=null;
  window.airiCompat={
    ultima(){
      if(!ultimaComparacion)return null;
      const u=ultimaComparacion,cambioAgua=u.usaMediciones&&JSON.stringify(informeAgua()||null)!==u.agua;
      const desactualizado=firmaActual()!==u.firma||cambioAgua;
      return {salida:u.salida,usaMediciones:u.usaMediciones,desactualizado,motivo:desactualizado?(cambioAgua?"mediciones":"seleccion"):null};
    }
  };
  // Demostración (2026-12-02): la ayuda bajo el selector hablaba siempre del arrecife de ejemplo.
  const ayudaEscenario=document.getElementById("compat-escenario-ayuda");
  const AYUDA_ESCENARIO={"":ayudaEscenario?ayudaEscenario.textContent:"",
    solo_especies:"Compara las especies solo con sus fichas y fuentes; no usa datos de ningún acuario.",
    arrecife_300:"El escenario de arrecife incorpora el volumen, tipo de acuario y condiciones de agua del ejemplo real. La evaluación se realizará con las especies que selecciones.",
    mi_acuario:"Usa el volumen y el tipo que indiques y, si lo marcas, tus mediciones validadas en «Parámetros del agua»."};
  escenario.addEventListener("change",()=>{
    if(ayudaEscenario)ayudaEscenario.textContent=AYUDA_ESCENARIO[escenario.value]||AYUDA_ESCENARIO[""];
    estadoSeleccion.textContent=escenario.value
      ?(escenario.value==="solo_especies"?"Escenario seleccionado. Ahora elige al menos dos especies (o varios ejemplares de una).":"Escenario seleccionado. Elige una o más especies.")
      :"Selecciona un escenario y al menos dos especies.";
    actualizarMiAcuario();
    actualizarBoton();revisarVigencia();
  });
  async function cargarListaEspecies(){
    try{
      const catalogo=await obtenerCatalogo();
      if(!Array.isArray(catalogo.especies))throw new Error("El catálogo no contiene una lista válida de especies.");
      listaEspecies=catalogo.especies
        .filter(e=>e&&typeof e.id==="string"&&e.id.trim())
        .map(e=>({
          id:e.id,
          nombre:e.nombre_comun||e.ficha_airi?.nombre_comun||e.id,
          cientifico:e.nombre_cientifico||e.ficha_airi?.nombre_cientifico||""
        }));
      catalogoDisponible=true;
      estadoSeleccion.textContent="Catálogo cargado: "+listaEspecies.length+" especies disponibles.";
      pintarSugerencias();
    }catch(error){
      catalogoDisponible=false;
      estadoSeleccion.textContent="No se pudo cargar el catálogo: "+error.message;
    }
    actualizarBoton();
  }
  async function obtenerAcuarioEscenario(){
    if(escenario.value==="solo_especies")return null;
    if(escenario.value==="arrecife_300"){
      const ejemplo=await leerEjemplo("catalogo_real/r05_acuario_arrecife.json");
      if(!ejemplo.entrada||!ejemplo.entrada.acuario)throw new Error("El escenario de arrecife no contiene una configuración de acuario válida.");
      return ejemplo.entrada.acuario;
    }
    if(escenario.value==="mi_acuario"){
      // Solo se envía lo que la persona indica; lo que falte lo señala el evaluador como dato faltante.
      const acuario={tipo:tipoIn&&(tipoIn.value==="arrecife"||tipoIn.value==="solo_peces")?tipoIn.value:null};
      const v=volumenIn?volumenIn.value.trim():"";
      if(v){
        const n=Number(v.replace(",","."));
        if(!Number.isFinite(n)||n<=0||n>100000)throw new Error("El volumen debe ser un número de litros mayor que 0 (por ejemplo, 300).");
        acuario.volumen_l=n;
      }
      if(usarMed&&usarMed.checked){
        const inf=informeAgua(), M=window.AIRIMotor;
        if(!inf||!M||typeof M.condicionesMedidas!=="function")
          throw new Error("Primero valida tus mediciones en «Parámetros del agua», o desmarca «Usar mis mediciones».");
        acuario.condiciones=M.condicionesMedidas(inf);
      }
      return acuario;
    }
    throw new Error("Selecciona un escenario de evaluación válido.");
  }

  async function cargarEjemplo(){
    const file=select.value;if(!file){salida.innerHTML='<p class="muted">Selecciona un ejemplo de demostración para consultar un resultado preparado.</p>';salida.setAttribute("aria-busy","false");return;}
    mostrarCarga("Cargando escenario de demostración…");
    firmaEvaluada=null;   // un ejemplo no depende de la selección: no se marca como desactualizado
    try{const json=await leerEjemplo(file);if(!json.salida||!json.entrada)throw new Error("El archivo no tiene la estructura esperada.");const d=render(json,select.selectedOptions[0]?.dataset.ficticio==="true","ejemplo");if(d)avisar(d);}
    catch(error){avisarError(error.message);salida.innerHTML='<p class="compat-error" role="alert">'+esc(error.message)+'</p><p class="muted">El resto de AIRI sigue funcionando. Recarga la página; si persiste, comprueba que exista compatibilidad/ejemplos/airi-compat-ejemplos.js.</p>';salida.setAttribute("aria-busy","false");}
  }
  select.addEventListener("change",cargarEjemplo);

  comparar.addEventListener("click",async()=>{
    const ids=Array.from(seleccionadas.keys()), sel=Array.from(seleccionadas.values());
    const invalido=t=>{estadoSeleccion.textContent=t;avisarError(t);};
    if(!escenario.value){invalido("Selecciona un escenario antes de comparar.");return;}
    if(ids.length<minimoEspecies()){invalido("Selecciona al menos dos especies (o varios ejemplares de una) para realizar la comparación.");return;}
    if(ids.length>6){invalido("Puedes seleccionar hasta seis especies.");return;}
    const malo=sel.find(e=>{const c=Number(e.cantidad??1);return !Number.isInteger(c)||c<MIN_EJ||c>MAX_EJ;});
    if(malo){invalido("El número de ejemplares de "+malo.nombre+" debe ser un número entero entre "+MIN_EJ+" y "+MAX_EJ+".");etiquetas.querySelector('[data-cantidad="'+CSS.escape(malo.id)+'"]')?.focus();return;}
    estadoSeleccion.textContent="Preparando la comparación…";
    mostrarCarga("Consultando el módulo, el catálogo y el escenario seleccionado…");
    comparar.disabled=true;
    try{
      await cargarScript(moduloUrl);
      const catalogo=await obtenerCatalogo();
      if(!window.AIRICompatibilidad||typeof window.AIRICompatibilidad.evaluar!=="function")throw new Error("El módulo de compatibilidad no está disponible.");
      const entrada={especies:sel.map(e=>Number(e.cantidad)>1?{id:e.id,cantidad:Number(e.cantidad)}:e.id)};
      const acuario=await obtenerAcuarioEscenario();
      if(acuario)entrada.acuario=acuario;
      const firma=firmaActual();
      const resultado=window.AIRICompatibilidad.evaluar(entrada,catalogo);
      const detalle=render({salida:resultado},false,"comparacion");
      firmaEvaluada=firma;
      const conMed=!!(acuario&&acuario.condiciones);
      ultimaComparacion={salida:resultado,firma,usaMediciones:conMed,agua:conMed?JSON.stringify(informeAgua()||null):null};
      estadoSeleccion.textContent=escenario.value==="arrecife_300"
        ?"Evaluación generada con las especies seleccionadas y la configuración del acuario de arrecife de ejemplo."
        :escenario.value==="mi_acuario"?"Evaluación generada con las especies seleccionadas y los datos de tu acuario."
        :"Evaluación generada para la convivencia entre las especies seleccionadas.";
      const suave=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      salida.querySelector(".airi-x")?.scrollIntoView({block:"start",behavior:suave?"smooth":"auto"});
      // La mascota habla cuando termina el desplazamiento (si no, el propio desplazamiento cerraría su globo).
      // Se espera a que la posición deje de cambiar (≈150 ms quieta; máximo 2,5 s): «scrollend» no existe en todos los navegadores.
      if(detalle){let ultimo=-1,quieto=0;const t0=performance.now();
        const mirar=()=>{const y=window.scrollY;quieto=y===ultimo?quieto+1:0;ultimo=y;
          if(quieto>=9||performance.now()-t0>2500)avisar(detalle);else requestAnimationFrame(mirar);};
        if(suave)requestAnimationFrame(mirar);else avisar(detalle);}
    }catch(error){
      firmaEvaluada=null;avisarError(error.message);
      salida.innerHTML='<p class="compat-error" role="alert">'+esc(error.message)+'</p><p class="muted">El resto de AIRI sigue funcionando. Recarga la página; si persiste, comprueba que el módulo de compatibilidad y el catálogo de fichas estén en la versión instalada.</p>';
      salida.setAttribute("aria-busy","false");
      estadoSeleccion.textContent="No fue posible completar la evaluación.";
    }finally{
      actualizarBoton();
    }
  });
  cargarListaEspecies();
  actualizarBoton();
  cargarEjemplo();
})();