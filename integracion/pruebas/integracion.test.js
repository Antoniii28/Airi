// AIRI · Pruebas de INTEGRACIÓN de la versión candidata (José). node --test integracion/pruebas/
// Comprueban los contratos ENTRE módulos (motor ↔ compatibilidad ↔ fichas ↔ interfaz). Las pruebas propias de cada
// módulo siguen en su carpeta (motor/pruebas, compatibilidad/pruebas, especies/herramientas --comprobar, …).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const RAIZ = path.join(__dirname, "..", "..");
const CAT = JSON.parse(fs.readFileSync(path.join(RAIZ, "especies/datos/catalogo_inicial.json"), "utf8"));
const WEB = require(path.join(RAIZ, "interfaz/prototipo/fichas/airi-fichas-datos.js"));
const C = require(path.join(RAIZ, "compatibilidad/airi-compatibilidad.js"));
const Motor = require(path.join(RAIZ, "interfaz/motor/airi-motor.js"));
const leer = (r) => fs.readFileSync(path.join(RAIZ, r), "utf8");
const IDS = CAT.especies.map((e) => e.id);
const porId = Object.fromEntries(CAT.especies.map((e) => [e.id, e]));
const par = (a, b, cat = CAT) => C.evaluar({ especies: [a, b] }, cat);

// ── Relaciones de convivencia (datos de Brayan, esquema de Yair) ─────────────────────────────────────
const RELACIONES = CAT.especies.flatMap((e) => ((e.convivencia || {}).relaciones || []).map((r) => [e, r]));
const CLAVES_CON = new Set(["id", "genero", "familia", "grupo", "temperamento", "misma_especie"]);

test("cada relación está completa, verificada y cita fuentes registradas con URL https", () => {
  assert.ok(RELACIONES.length > 0, "la candidata incluye relaciones verificadas");
  for (const [e, r] of RELACIONES) {
    const k = e.id + " → " + JSON.stringify(r.con);
    assert.ok(["compatible", "precaucion", "incompatible"].includes(r.efecto), k);
    assert.ok(Object.keys(r.con).length && Object.keys(r.con).every((c) => CLAVES_CON.has(c)), k);
    assert.ok(Array.isArray(r.fuentes) && r.fuentes.length, k);
    for (const f of r.fuentes) assert.match(String((CAT.fuentes[f] || {}).url), /^https:\/\//, k + " fuente " + f);
    assert.ok(typeof r.cita === "string" && r.cita.length > 15, k + ": falta la cita literal de la fuente");
    assert.match(String(r.verificada), /^\d{4}-\d{2}-\d{2}$/, k + ": falta la fecha de verificación");
    assert.ok(["alta", "media", "baja"].includes(r.confianza), k);
    assert.ok(r.motivo && r.motivo.length > 10, k);
  }
});

test("cada selector de relación encuentra al menos una especie real (no hay relaciones muertas)", () => {
  const norm = (e) => ({ id: e.id, genero: e.nombre_cientifico.split(/\s+/)[0], familia: (e.taxonomia || {}).familia,
    grupo: e.grupo, temperamento: ((e.ficha_airi || {}).temperamento || {}).valor });
  for (const [e, r] of RELACIONES) {
    if (r.con.misma_especie) continue;
    const ok = CAT.especies.some((o) => o.id !== e.id && Object.entries(r.con).every(([k, v]) =>
      (Array.isArray(v) ? v : [v]).includes(norm(o)[k])));
    assert.ok(ok, e.id + " → " + JSON.stringify(r.con) + " no selecciona ninguna especie del catálogo");
  }
});

test("las relaciones verificadas producen el efecto esperado en el evaluador", () => {
  const tiburon = par("linckia_laevigata", "chiloscyllium_punctatum");
  assert.equal(tiburon.estado_global, "incompatible");
  assert.ok(tiburon.pares[0].motivos.some((m) => m.criterio === "relacion" && m.efecto === "incompatible"));
  const corales = par("zoanthus_sp", "clavularia_sp").pares[0];
  assert.ok(corales.motivos.some((m) => m.criterio === "relacion" && m.efecto === "precaucion"));
  const cirujanos = par("acanthurus_bahianus", "zebrasoma_flavescens").pares[0];
  assert.ok(cirujanos.motivos.some((m) => m.criterio === "relacion" && m.efecto === "precaucion"));
  // Evidencia positiva + temperamento distinto → lo más restrictivo y contradicción señalada (nunca «compatible»).
  const pb = par("acanthurus_leucosternon", "gramma_loreto").pares[0];
  assert.equal(pb.estado, "precaucion");
  assert.equal(pb.contradiccion, true);
});

test("con las 79 especies, ningún par es «compatible» sin una relación positiva con fuente", () => {
  let total = 0;
  for (let i = 0; i < IDS.length; i++) for (let j = i + 1; j < IDS.length; j++) {
    const r = par(IDS[i], IDS[j]); total++;
    if (r.estado_global === "compatible")
      assert.ok(r.pares[0].motivos.some((m) => m.criterio === "relacion" && m.efecto === "compatible"), IDS[i] + "+" + IDS[j]);
    for (const [f, v] of Object.entries(r.fuentes)) assert.ok(!v.no_registrada, "fuente no registrada " + f);
  }
  assert.equal(total, IDS.length * (IDS.length - 1) / 2);
});

// ── Datos que usa la interfaz = datos de los módulos ──────────────────────────────────────────────────
test("el catálogo web (airi-fichas-datos.js) da los mismos resultados que el JSON en todos los pares con relaciones", () => {
  for (const [e, r] of RELACIONES) for (const o of IDS.filter((x) => x !== e.id).slice(0, 79))
    if (o.length) assert.deepEqual(par(e.id, o, WEB), par(e.id, o, CAT), e.id + "+" + o);
});

test("generadores al día: fichas (Brayan) y ejemplos + paquete para la interfaz (Yair)", () => {
  execFileSync("python", [path.join(RAIZ, "especies/herramientas/generar_fichas.py"), "--comprobar"], { stdio: "pipe", env: { ...process.env, PYTHONIOENCODING: "utf-8" } });
  execFileSync(process.execPath, [path.join(RAIZ, "compatibilidad/herramientas/generar_ejemplos.js"), "--comprobar"], { stdio: "pipe" });
});

test("el paquete de ejemplos contiene los 11 ejemplos con entrada y salida", () => {
  const ctx = {};
  new Function("window", leer("compatibilidad/ejemplos/airi-compat-ejemplos.js"))(ctx);
  const ej = ctx.AIRICompatEjemplos;
  assert.equal(Object.keys(ej).length, 13);   // v2: + r06 (compatible documentado) y r07 (contradicción)
  for (const [k, v] of Object.entries(ej)) assert.ok(v.entrada && v.salida && v.salida.estado_global, k);
});

// ── Interfaz: recursos locales y orden de carga ───────────────────────────────────────────────────────
test("la interfaz no carga código, datos ni imágenes de ramas remotas ni de Wikimedia", () => {
  for (const r of ["interfaz/prototipo/index.html", "interfaz/prototipo/compatibilidad.js", "interfaz/prototipo/fichas/fichas.js"]) {
    const t = leer(r);
    assert.ok(!/raw\.githubusercontent\.com|commons\.wikimedia\.org|upload\.wikimedia\.org/.test(t), r);
    assert.ok(!/<script[^>]+src="https?:/i.test(t), r + ": script externo");
  }
});

test("orden de carga: fichas → motor → módulo de compatibilidad → ejemplos → pantalla de compatibilidad", () => {
  const html = leer("interfaz/prototipo/index.html");
  const pos = (s) => { const i = html.indexOf('<script src="' + s + '"'); assert.ok(i > 0, "falta " + s); return i; };
  const orden = ["fichas/airi-fichas-datos.js", "fichas/fichas.js", "../motor/airi-motor.js",
    "../../compatibilidad/airi-compatibilidad.js", "../../compatibilidad/ejemplos/airi-compat-ejemplos.js", "compatibilidad.js"].map(pos);
  assert.deepEqual([...orden].sort((a, b) => a - b), orden);
  for (const f of ["fichas/airi-fichas-datos.js", "fichas/fichas.js"]) assert.ok(fs.existsSync(path.join(RAIZ, "interfaz/prototipo", f)));
});

test("sin la lista preliminar de 6 especies ni su galería: las fichas son el componente de Brayan", () => {
  const html = leer("interfaz/prototipo/index.html");
  assert.ok(!html.includes("const especies=["));
  assert.ok(html.includes('<link rel="stylesheet" href="fichas/fichas.css">'));
});

// ── Motor ↔ compatibilidad ────────────────────────────────────────────────────────────────────────────
test("condicionesMedidas del motor llega al evaluador sin conversiones ni recálculos; la salinidad no se compara", () => {
  const sp = "amphiprion_ocellaris", t = porId[sp].ficha_airi.temperatura_c;
  const cond = Motor.condicionesMedidas(Motor.evaluar({ temperatura: { valor: String(t.max + 3), unidad: "°C" },
    ph: { valor: "8.2", unidad: "pH" }, salinidad: { valor: "35", unidad: "ppt" } }));
  const r = C.evaluar({ especies: [sp], acuario: { volumen_l: 300, tipo: "arrecife", condiciones: cond } }, CAT).acuario[0];
  assert.notEqual(r.estado, "compatible");
  assert.ok(r.motivos.some((m) => m.criterio === "agua_temperatura" && m.efecto === "precaucion"));
  assert.ok(!r.motivos.some((m) => m.criterio === "agua_salinidad" && m.efecto !== "sin_datos"));
  const f = Motor.condicionesMedidas(Motor.evaluar({ temperatura: { valor: "77", unidad: "°F" } }));
  assert.equal(f.condiciones.temperatura.valor, 25);   // la conversión la hace el motor
});

test("sitio del piloto: incluye solo el módulo y el paquete de compatibilidad (sin pruebas, herramientas ni datos de prueba)", () => {
  const p = leer("publico/preparar-estaticos.mjs");
  assert.ok(p.includes('"compatibilidad/airi-compatibilidad.js"') && p.includes('"compatibilidad/ejemplos/airi-compat-ejemplos.js"'));
  assert.ok(!/"compatibilidad"\s*[,\]]/.test(p), "no se publica la carpeta completa");
});
