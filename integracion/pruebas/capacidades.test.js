// AIRI · Coherencia entre lo que AIRI DICE que hace y lo que el código HACE (José, candidata v2).
// node --test integracion/pruebas/capacidades.test.js
// AIRICapacidades es la única lista de capacidades; estas pruebas comprueban (1) que cada afirmación es cierta ejecutando
// el módulo que la implementa y (2) que ningún otro texto (mascota, ayuda, HTML, chat) la contradiga.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.join(__dirname, "..", "..");
const CAP = require(path.join(RAIZ, "interfaz/explicaciones/airi-capacidades.js"));
const Ayuda = require(path.join(RAIZ, "interfaz/mascota/ayuda.js"));
const Mascota = require(path.join(RAIZ, "interfaz/mascota/mascota.js"));
const Motor = require(path.join(RAIZ, "interfaz/motor/airi-motor.js"));
const C = require(path.join(RAIZ, "compatibilidad/airi-compatibilidad.js"));
const CAT = JSON.parse(fs.readFileSync(path.join(RAIZ, "especies/datos/catalogo_inicial.json"), "utf8"));
const leer = (r) => fs.readFileSync(path.join(RAIZ, r), "utf8");
const sinEtiquetas = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

// Negaciones de funciones que SÍ existen (los textos de v0.2–v0.4 decían esto).
// («No determina compatibilidad», dicho del CATÁLOGO en Especies, es cierto: lo hace el módulo de compatibilidad.)
const NIEGA_DISPONIBLE = /no (evalúo|evalúa|analizo|comparo) (la )?compatibilidad|no analizo el agua|todavía no analizo|aún no evalúo si los valores|seis fichas|fichas (son )?preliminares/i;

test("cada capacidad tiene estado válido, texto y, si existe, el módulo que la implementa", () => {
  const ids = new Set();
  for (const c of CAP.CAPACIDADES) {
    assert.ok(!ids.has(c.id), "id repetido " + c.id); ids.add(c.id);
    assert.ok(["disponible", "limitada", "prevista", "nunca"].includes(c.estado), c.id);
    assert.ok(c.texto.length > 20, c.id);
    if (c.estado === "disponible" || c.estado === "limitada") assert.ok(fs.existsSync(path.join(RAIZ, c.modulo)), c.id + " → " + c.modulo);
    else assert.equal(c.modulo, null, c.id + ": una función prevista no puede citar un módulo");
  }
});

test("análisis del agua: lo que se afirma coincide con el motor (pH/amoníaco/nitritos con referencia; el resto sin referencia; °F→°C)", () => {
  const r = Motor.evaluar({ temperatura: { valor: "79", unidad: "°F" }, ph: { valor: "8.2", unidad: "pH" }, salinidad: { valor: "35", unidad: "ppt" },
    amoniaco: { valor: "0", unidad: "mg/L TAN-N" }, nitritos: { valor: "0", unidad: "mg/L NO2-N" }, nitratos: { valor: "2", unidad: "mg/L NO3-N" } });
  const e = Object.fromEntries(r.resultados.map((x) => [x.parametro, x]));
  for (const p of ["temperatura", "salinidad", "nitratos"]) assert.equal(e[p].estado, "EP3", p + " debe quedar «sin referencia»");
  for (const p of ["ph", "amoniaco", "nitritos"]) assert.ok(!["EP2", "EP3"].includes(e[p].estado), p + " se compara con una referencia: " + e[p].estado);
  assert.equal(e.temperatura.unidad_canonica, "°C"); assert.ok(Math.abs(e.temperatura.valor_canonico - 26.11) < 0.01);
  assert.match(CAP.texto("agua_referencias"), /pH, el amoníaco total y los nitritos/);
  assert.match(CAP.texto("agua_sin_referencia"), /temperatura, la salinidad y los nitratos/);
});

test("compatibilidad: existe, admite 2–6 especies y «Mi acuario» compara temperatura y pH pero no la salinidad", () => {
  assert.equal(typeof C.evaluar, "function");
  const cond = Motor.condicionesMedidas(Motor.evaluar({ temperatura: { valor: "26", unidad: "°C" }, ph: { valor: "8.2", unidad: "pH" },
    salinidad: { valor: "35", unidad: "ppt" } }));
  const a = C.evaluar({ especies: ["amphiprion_ocellaris"], acuario: { volumen_l: 300, tipo: "arrecife", condiciones: cond } }, CAT).acuario[0];
  const crit = Object.fromEntries(a.motivos.map((m) => [m.criterio, m.efecto]));
  assert.ok("agua_temperatura" in crit && "agua_ph" in crit);
  assert.equal(crit.agua_salinidad, "sin_datos");
  assert.match(CAP.texto("compatibilidad_acuario"), /temperatura y tu pH/);
  assert.match(CAP.texto("compatibilidad_acuario"), /salinidad todavía no se compara/);
  const pantalla = leer("interfaz/prototipo/compatibilidad.js");
  assert.match(pantalla, /cantidad>6/); assert.match(CAP.texto("compatibilidad"), /de 2 a 6 especies/);
});

test("el número de fichas se toma del catálogo cargado (no se escribe a mano)", () => {
  const antes = globalThis.AIRIFichasDatos;
  try {
    globalThis.AIRIFichasDatos = CAT;
    assert.match(CAP.texto("fichas"), new RegExp(CAT.especies.length + " fichas"));
  } finally { if (antes === undefined) delete globalThis.AIRIFichasDatos; else globalThis.AIRIFichasDatos = antes; }
});

test("ningún texto de la mascota, la ayuda, el HTML o el chat contradice la lista de capacidades", () => {
  const textos = {
    ...Object.fromEntries(Object.entries(Ayuda.RESPUESTAS).map(([k, v]) => ["ayuda." + k, v.texto])),
    ...Object.fromEntries(Object.entries(Mascota.MENSAJES_PESTANA).map(([k, v]) => ["pestaña." + k, v.texto])),
    "index.html": sinEtiquetas(leer("interfaz/prototipo/index.html")),
    "chat (servidor local)": leer("chat/servidor.py"),
    "chat (Worker)": leer("publico/gemini.js")
  };
  for (const [donde, t] of Object.entries(textos)) assert.doesNotMatch(t, NIEGA_DISPONIBLE, donde);
  // El chat delega la compatibilidad en el módulo, igual que el análisis del agua en el motor.
  for (const k of ["chat (servidor local)", "chat (Worker)"]) assert.match(textos[k], /módulo de compatibilidad de AIRI/, k);
});

test("las funciones previstas no se anuncian como disponibles, y la sección «Funciones previstas» solo lista previstas", () => {
  const futuro = sinEtiquetas((leer("interfaz/prototipo/index.html").match(/<section id="futuro"[\s\S]*?<\/section>/) || [""])[0]);
  assert.match(futuro, /Fotografías/); assert.match(futuro, /Aplicación móvil/);
  assert.doesNotMatch(futuro, /Compatibilidad|Parámetros|Chat/i, "una función disponible aparece como prevista");
  for (const t of [Ayuda.respuesta("proyecto").texto, Ayuda.respuesta("futuro").texto]) {
    // Candidata v2: el resumen integral ya existe (antes «Todavía no hay un resumen conjunto del acuario»).
    assert.match(t, /reunir en un resumen tus resultados de agua y compatibilidad/);
    assert.doesNotMatch(t, /no hay un resumen conjunto/i);
    assert.doesNotMatch(t, /puedo identificar|identifico peces/i);
  }
  assert.match(Ayuda.respuesta("futuro").texto, /previstas, pero todavía no disponibles: identificar peces por fotografía/);
});

test("los mensajes que se leen al entrar en una sección son breves (no tapan la interfaz)", () => {
  for (const [k, m] of Object.entries(Mascota.MENSAJES_PESTANA)) assert.ok(m.texto.length <= 230, k + ": " + m.texto.length);
  assert.ok(Ayuda.respuesta("proyecto").texto.length <= 600, "«¿Qué puedes hacer?» demasiado largo");
});
