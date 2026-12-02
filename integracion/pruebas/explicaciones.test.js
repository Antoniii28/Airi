// AIRI · Pruebas del módulo de explicaciones (José). Comprueban PROPIEDADES sobre todos los resultados posibles, no
// frases concretas: el estado es el del módulo, cada motivo es un motivo real, no se pierde ningún dato faltante, las
// recomendaciones no contradicen el estado y no hay afirmaciones de seguridad ni correcciones químicas.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.join(__dirname, "..", "..");
const X = require(path.join(RAIZ, "interfaz/explicaciones/airi-explicaciones.js"));
const C = require(path.join(RAIZ, "compatibilidad/airi-compatibilidad.js"));
const Motor = require(path.join(RAIZ, "interfaz/motor/airi-motor.js"));
const CAT = JSON.parse(fs.readFileSync(path.join(RAIZ, "especies/datos/catalogo_inicial.json"), "utf8"));
const IDS = CAT.especies.map((e) => e.id);

// Afirmaciones que AIRI nunca debe hacer (las negaciones «no garantiza…» sí están permitidas).
const PROHIBIDO = /(?<!no )(?<!sin )garantiza (la|que|el)|(es|son|está|están) segur[oa]s?\b|sin ningún riesgo|totalmente compatible|puedes juntarlas sin|añade (un|una|el|la)? ?(producto|químico|buffer|bicarbonato)|dosifica|sube el ph|baja el ph|cambio de agua del \d+/i;

function motivosDe(salida) {
  return [...(salida.pares || []), ...(salida.acuario || [])].flatMap((r) => r.motivos || []);
}
function comprobarCompat(salida, etiqueta) {
  const x = X.explicarCompatibilidad(salida);
  assert.equal(x.estado, salida.estado_global, etiqueta);
  assert.equal(x.etiqueta, salida.etiqueta_global, etiqueta);
  const motivos = motivosDe(salida);
  for (const p of x.por_que) {   // trazabilidad: cada motivo explicado existe tal cual en el resultado del evaluador
    assert.ok(motivos.some((m) => m.texto === p.texto && m.efecto === p.efecto && JSON.stringify(m.fuentes) === JSON.stringify(p.fuentes)), etiqueta + ": " + p.texto);
    for (const f of p.fuentes) assert.ok(salida.fuentes[f], etiqueta + ": fuente " + f);
  }
  const relevantes = motivos.filter((m) => ["incompatible", "precaucion", "compatible"].includes(m.efecto));
  assert.equal(x.por_que.length, relevantes.length, etiqueta + ": no se omite ningún motivo");
  const campos = new Set((salida.datos_faltantes || []).map((d) => d.campo));
  for (const c of campos) assert.ok(x.falta.length, etiqueta + ": falta «" + c + "» sin explicar");
  assert.ok(x.que_hacer.length > 0, etiqueta + ": sin «¿Qué puedo hacer ahora?»");
  const todo = [x.que_significa, ...x.que_hacer.map((h) => h.texto)].join(" | ");
  assert.ok(!PROHIBIDO.test(todo), etiqueta + ": afirmación no permitida → " + (todo.match(PROHIBIDO) || [])[0]);
  if (x.estado !== "compatible") assert.ok(!/\bson compatibles\b/i.test(todo), etiqueta);
  if (x.estado === "incompatible") assert.ok(x.que_hacer.every((h) => h.base !== "compatible"), etiqueta + ": recomienda algo positivo en un resultado incompatible");
  if (x.estado === "sin_datos") assert.ok(/no (la|lo)? ?des por hech[ao]|no des por hecho/.test(todo), etiqueta + ": debe advertir que no se confirma la convivencia");
  if (x.contradiccion) assert.equal(x.que_hacer[0].base, "contradiccion", etiqueta);
  return x;
}

test("compatibilidad: los 3081 pares reales cumplen las propiedades de la explicación", () => {
  const vistos = {};
  for (let i = 0; i < IDS.length; i++) for (let j = i + 1; j < IDS.length; j++) {
    const x = comprobarCompat(C.evaluar({ especies: [IDS[i], IDS[j]] }, CAT), IDS[i] + "+" + IDS[j]);
    vistos[x.estado] = (vistos[x.estado] || 0) + 1;
  }
  assert.ok(vistos.incompatible && vistos.precaucion && vistos.sin_datos, JSON.stringify(vistos));
});

test("compatibilidad: escenarios de acuario (volumen, tipo, mediciones del motor, varios ejemplares, datos inválidos)", () => {
  const cond = (t, ph) => Motor.condicionesMedidas(Motor.evaluar({ temperatura: { valor: t, unidad: "°C" }, ph: { valor: ph, unidad: "pH" } }));
  const escenarios = [
    { volumen_l: 300, tipo: "arrecife", condiciones: cond("25", "8.2") },
    { volumen_l: 40, tipo: "arrecife", condiciones: cond("29", "7.6") },
    { volumen_l: 600, tipo: "solo_peces", condiciones: cond("24", "8.1") },
    { volumen_l: 200 }, {}, { volumen_l: -5 }, { volumen_l: "abc" }, { condiciones: cond("abc", "") }
  ];
  // Un tipo de acuario no previsto es un error de entrada para el evaluador (TypeError): la pantalla lo valida antes.
  assert.throws(() => C.evaluar({ especies: ["gramma_loreto"], acuario: { tipo: "otro" } }, CAT), TypeError);
  const grupos = [["pterois_volitans", "lysmata_amboinensis"], ["amphiprion_ocellaris", { id: "zebrasoma_flavescens", cantidad: 3 }],
    ["chiloscyllium_punctatum", "linckia_laevigata", "zoanthus_sp"], [{ id: "gramma_loreto", cantidad: 2 }], ["especie_inexistente", "gramma_loreto"]];
  for (const a of escenarios) for (const g of grupos) comprobarCompat(C.evaluar({ especies: g, acuario: a }, CAT), JSON.stringify([g, a]));
});

test("compatibilidad: ejemplos ficticios (compatible y contradicción) y casos documentados", () => {
  const ctx = {};
  new Function("window", fs.readFileSync(path.join(RAIZ, "compatibilidad/ejemplos/airi-compat-ejemplos.js"), "utf8"))(ctx);
  for (const [k, v] of Object.entries(ctx.AIRICompatEjemplos)) comprobarCompat(v.salida, k);
  const comp = X.explicarCompatibilidad(ctx.AIRICompatEjemplos["01_compatible_sustentado.json"].salida);
  assert.equal(comp.estado, "compatible");
  assert.ok(comp.que_hacer.some((h) => /No es una garantía/.test(h.texto)));
  const leon = X.explicarCompatibilidad(C.evaluar({ especies: ["pterois_volitans", "lysmata_amboinensis"] }, CAT));
  assert.equal(leon.estado, "incompatible");
  assert.ok(leon.por_que[0].texto.includes("crustáceos") && leon.por_que[0].fuentes.includes("saltwaterfish_lionfish_categoria"));
  const azul = X.explicarCompatibilidad(C.evaluar({ especies: ["acanthurus_leucosternon", "gramma_loreto"] }, CAT));
  assert.equal(azul.contradiccion, true);
});

test("compatibilidad: los datos faltantes se clasifican (aportables por la persona o del catálogo)", () => {
  const x = X.explicarCompatibilidad(C.evaluar({ especies: ["amphiprion_ocellaris", "gramma_loreto"], acuario: {} }, CAT));
  const textos = x.falta.map((f) => f.texto).join(" ");
  assert.match(textos, /volumen de tu acuario/);
  assert.match(textos, /tipo de acuario/);
  assert.match(textos, /temperatura/);
  assert.ok(x.falta.find((f) => f.clave === "salinidad" && !f.aportable), "la salinidad es una limitación de AIRI, no un dato de la persona");
});

// ── Parámetros del agua ────────────────────────────────────────────────────────────────────────────
const CASOS = JSON.parse(fs.readFileSync(path.join(RAIZ, "motor/casos_conformidad.json"), "utf8")).casos;
function comprobarAgua(inf, etiqueta) {
  const x = X.explicarAgua(inf);
  assert.equal(x.clasificacion, inf.clasificacion, etiqueta);
  assert.equal(x.que_significa, inf.resumen, etiqueta);
  assert.deepEqual(x.por_que.map((p) => p.texto), inf.alertas.map((a) => a.motivo), etiqueta);
  for (const r of inf.recomendaciones) assert.ok(x.que_hacer.some((h) => h.texto.includes(r.texto)), etiqueta + ": falta la recomendación del motor");
  for (const s of inf.solicitudes.filter((s) => s.tipo !== "sin_referencia"))
    assert.ok(x.falta.some((f) => f.clave === s.parametro), etiqueta + ": falta " + s.parametro);
  if (inf.solicitudes.some((s) => s.tipo === "sin_referencia")) assert.ok(x.falta.some((f) => f.clave === "sin_referencia" && !f.aportable));
  const todo = [x.que_significa, ...x.que_hacer.map((h) => h.texto)].join(" | ");
  assert.ok(!PROHIBIDO.test(todo), etiqueta + ": " + (todo.match(PROHIBIDO) || [])[0]);
  if (inf.alertas.length) assert.ok(x.que_hacer.some((h) => h.base === "prudencia"), etiqueta + ": falta la advertencia de no hacer cambios bruscos");
  return x;
}

test("agua: todos los casos de conformidad del motor (R1–R4, inválidos, faltantes, intervalos)", () => {
  const vistas = new Set();
  for (const c of CASOS) vistas.add(comprobarAgua(Motor.evaluar(c.mediciones, c.perfil || null), c.id).clasificacion);
  assert.deepEqual([...vistas].sort(), ["R1", "R2", "R3", "R4"]);
});

test("agua: entradas del formulario (vacío, inválido, anomalías)", () => {
  const u = { temperatura: "°C", ph: "pH", salinidad: "ppt", amoniaco: "mg/L (NH₃/NH₄⁺ total)", nitritos: "mg/L (NO₂⁻)", nitratos: "mg/L (NO₃⁻)" };
  const med = (v) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, { valor: x, unidad: u[k] }]));
  comprobarAgua(Motor.evaluar({}), "vacío");
  comprobarAgua(Motor.evaluar(med({ temperatura: "abc", ph: "-1", amoniaco: "" })), "inválidos");
  const x = comprobarAgua(Motor.evaluar(med({ temperatura: "26", ph: "8.4", salinidad: "35", amoniaco: "0.6", nitritos: "0.1" })), "anomalías");
  assert.equal(x.clasificacion, "R4");
  assert.ok(x.que_hacer[0].texto.startsWith("pH") || x.que_hacer[0].texto.startsWith("Amon"));
});

// ── Presentación ───────────────────────────────────────────────────────────────────────────────────
test("renderResumen: cuatro preguntas, «¿Qué puedo hacer ahora?» desplegable y abierto, y texto escapado", () => {
  const salida = C.evaluar({ especies: ["pterois_volitans", "lysmata_amboinensis"] }, CAT);
  salida.pares[0].motivos.find((m) => m.efecto === "incompatible").texto = "<img src=x onerror=alert(1)>";
  const html = X.renderResumen(X.explicarCompatibilidad(salida), { id: "t" });
  for (const t of ["Resultado principal", "¿Qué significa?", "¿Por qué AIRI llegó a esta conclusión?", "¿Qué puedo hacer ahora?"]) assert.ok(html.includes(t), t);
  assert.match(html, /<details class="airi-x-hacer" open>/);
  assert.ok(!html.includes("<img src=x") && html.includes("&lt;img"));
});

test("entradas que no son resultados → TypeError (sin inventar una explicación)", () => {
  for (const x of [null, {}, { estado_global: undefined }, "R4"]) assert.throws(() => X.explicarCompatibilidad(x), TypeError);
  for (const x of [null, {}, { resultados: [] }]) assert.throws(() => X.explicarAgua(x), TypeError);
});

// ── Candidata v2: mensaje breve de la mascota (A4) ─────────────────────────────────────────────────────────
// Se deriva de la explicación (no reevalúa). Propiedades sobre TODOS los pares reales y casos con acuario.
test("mensaje de la mascota: coherente con el resultado en los 3081 pares, breve y sin afirmar seguridad", () => {
  const ESTADO = { compatible: "resultado", precaucion: "precaucion", incompatible: "conflicto", sin_datos: "insuficiente" };
  const vistos = new Set();
  const revisar = (salida, k) => {
    const x = X.explicarCompatibilidad(salida), m = X.mensajeMascota(x);
    vistos.add(x.estado);
    assert.equal(m.estado, ESTADO[salida.estado_global], k);
    assert.ok(m.texto.length > 40 && m.texto.length <= 300, k + ": " + m.texto.length + " caracteres");
    assert.ok(!PROHIBIDO.test(m.texto), k + ": " + m.texto);
    assert.equal(/^Las fuentes no coinciden/.test(m.texto), !!x.contradiccion, k);
    if (salida.estado_global === "compatible") assert.match(m.texto, /orientativo, no una garantía/, k);
    if (salida.estado_global === "sin_datos") assert.match(m.texto, /no significa que sean compatibles/, k);
    if (salida.estado_global !== "compatible") assert.ok(!/evidencia documentada de convivencia/.test(m.texto), k);
    assert.ok(!/^Ejemplo de demostración/.test(m.texto), k);
  };
  for (let i = 0; i < IDS.length; i++) for (let j = i + 1; j < IDS.length; j++)
    revisar(C.evaluar({ especies: [IDS[i], IDS[j]] }, CAT), IDS[i] + "+" + IDS[j]);
  for (const id of IDS.slice(0, 20)) revisar(C.evaluar({ especies: [id], acuario: { volumen_l: 300, tipo: "arrecife" } }, CAT), id + " arrecife");
  assert.deepEqual([...vistos].sort(), ["compatible", "incompatible", "precaucion", "sin_datos"]);
});

test("mensaje de la mascota: ejemplo ficticio rotulado, errores recuperables y entradas no válidas", () => {
  const ej = X.explicarCompatibilidad(C.evaluar({ especies: ["amphiprion_ocellaris", "zebrasoma_flavescens"] }, CAT));
  assert.match(X.mensajeMascota(ej, { ficticio: true }).texto, /^Ejemplo de demostración: /);
  const e = X.mensajeMascotaError("El volumen debe ser un número de litros mayor que 0 (por ejemplo, 300).");
  assert.equal(e.estado, "error"); assert.equal(e.tipo, "error");
  assert.match(e.texto, /^No pude completar la comparación\. El volumen .* El resto de AIRI sigue funcionando\.$/);
  for (const x of [null, {}, X.explicarAgua(Motor.evaluar({ temperatura: { valor: "26", unidad: "°C" } }))])
    assert.throws(() => X.mensajeMascota(x), TypeError);
});

// ── Defectos encontrados en la demostración del 2026-12-02 ────────────────────────────────────────────────────
const UNIDADES = { temperatura: "°C", ph: "pH", salinidad: "ppt", amoniaco: "mg/L (NH₃/NH₄⁺ total)", nitritos: "mg/L (NO₂⁻)", nitratos: "mg/L (NO₃⁻)" };
const medir = (v) => Object.fromEntries(Object.keys(UNIDADES).map((k) => [k, { valor: v[k] == null ? "" : String(v[k]), unidad: UNIDADES[k] }]));

test("agua: «¿Qué puedo hacer ahora?» nunca queda vacío, aunque todo lo evaluado esté en rango", () => {
  const casos = [
    { temperatura: 25, ph: 8.2, salinidad: 35, amoniaco: 0, nitritos: 0, nitratos: 10 },   // R3 solo por «sin referencia»
    { ph: 8.2, amoniaco: 0, nitritos: 0 },                                                  // faltan los demás
    { temperatura: 25, ph: 8.2, salinidad: 35, amoniaco: 0.8, nitritos: 0.1, nitratos: 10 } // alertas
  ];
  for (const v of casos) {
    const inf = Motor.evaluar(medir(v), null, "MANUAL"), x = X.explicarAgua(inf);
    assert.ok(x.que_hacer.length > 0, inf.clasificacion + " sin pasos: " + JSON.stringify(v));
    for (const h of x.que_hacer) assert.doesNotMatch(h.texto, PROHIBIDO);
  }
  // «Mi acuario» compara la temperatura, no la salinidad ni los nitratos: el paso no debe decir lo contrario
  const x = X.explicarAgua(Motor.evaluar(medir(casos[0]), null, "MANUAL"));
  assert.match(x.que_hacer[0].texto, /temperatura puede compararse/i);
  assert.doesNotMatch(x.que_hacer[0].texto, /salinidad|nitratos/i);
});

test("el panel no dibuja un «¿Qué puedo hacer ahora?» vacío", () => {
  const x = X.explicarAgua(Motor.evaluar(medir({ ph: 8.2, amoniaco: 0, nitritos: 0 }), null, "MANUAL"));
  const vacio = Object.assign({}, x, { que_hacer: [] });
  assert.doesNotMatch(X.renderResumen(vacio, { sinAviso: true }), /airi-x-hacer/);
  assert.match(X.renderResumen(x, { sinAviso: true }), /<details class="airi-x-hacer" open>.*<li>/s);
});

test("compatibilidad: el aviso solo menciona tus datos cuando la comparación usó un acuario", () => {
  const solo = X.explicarCompatibilidad(C.evaluar({ especies: [IDS[0], IDS[1]] }, CAT));
  const conAcuario = X.explicarCompatibilidad(C.evaluar({ especies: [IDS[0]], acuario: { volumen_l: 300 } }, CAT));
  assert.doesNotMatch(solo.aviso, /mediciones|tu acuario/);
  assert.match(conAcuario.aviso, /datos de tu acuario/);
});
