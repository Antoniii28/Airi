// AIRI · Pruebas del resumen integral (José, candidata v2). node --test integracion/pruebas/resumen.test.js
// Comprueban PROPIEDADES sobre resultados reales del motor y del evaluador, no frases concretas:
//   - el resumen no evalúa nada (no llama al motor ni al evaluador);
//   - cada elemento remite a un resultado real y en la categoría que corresponde a su estado;
//   - no se pierde ningún resultado; no hay «verificado» sin un EP4 o un «compatible» detrás;
//   - los próximos pasos son los de AIRIExplicaciones, sin duplicados y ordenados por prioridad;
//   - lo «no evaluable» sale de AIRICapacidades; el mensaje de la mascota es breve y coherente.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.join(__dirname, "..", "..");
const R = require(path.join(RAIZ, "interfaz/explicaciones/airi-resumen.js"));
const X = require(path.join(RAIZ, "interfaz/explicaciones/airi-explicaciones.js"));
const CAP = require(path.join(RAIZ, "interfaz/explicaciones/airi-capacidades.js"));
const Motor = require(path.join(RAIZ, "interfaz/motor/airi-motor.js"));
const C = require(path.join(RAIZ, "compatibilidad/airi-compatibilidad.js"));
const CAT = JSON.parse(fs.readFileSync(path.join(RAIZ, "especies/datos/catalogo_inicial.json"), "utf8"));
const IDS = CAT.especies.map((e) => e.id);

const AGUA = { EP4: "verificado", EP5: "alerta", EP1: "insuficiente", EP2: "insuficiente", EP3: "no_evaluable" };
const COMPAT = { compatible: "verificado", incompatible: "alerta", precaucion: "precaucion", sin_datos: "insuficiente" };
// Lo que AIRI nunca debe afirmar (mismo criterio que explicaciones.test.js) y ningún veredicto global del acuario.
const PROHIBIDO = /(?<!no )(?<!sin )garantiza (la|que|el)|(es|son|está|están) segur[oa]s?\b|sin ningún riesgo|totalmente compatible|dosifica|sube el ph|baja el ph/i;
const VEREDICTO = /\b(tu )?(agua|acuario) (está|es) (bien|sano|saludable|buena|mala|en buen estado)\b|acuario (sano|saludable)/i;

const u = (v) => ({ valor: v, unidad: null });
const med = (t, ph, nh, no2, sal, no3) => ({
  temperatura: { valor: t, unidad: "°C" }, ph: { valor: ph, unidad: "pH" }, salinidad: { valor: sal ?? "", unidad: "ppt" },
  amoniaco: { valor: nh ?? "", unidad: "mg/L TAN-N" }, nitritos: { valor: no2 ?? "", unidad: "mg/L NO2-N" }, nitratos: { valor: no3 ?? "", unidad: "mg/L NO3-N" }
});
// Informes reales del motor que cubren R1–R4 y todos los estados por parámetro (EP1–EP5).
const INFORMES = [
  med("", "", "", "", "", ""),                       // todo falta
  med("26", "8.1", "0", "0", "35", "5"),             // R1 + EP3
  med("31", "7.2", "0.5", "0.2", "", ""),            // alertas + faltantes (R4)
  med("26", "8.1", "abc", "-1", "35", "2"),          // inválidos
  med("27", "8.4", "0", "0.05", "34", "")            // fuera por arriba
].map((m) => Motor.evaluar(m));
// Un informe con °F, como lo convertiría el motor.
INFORMES.push(Motor.evaluar({ temperatura: { valor: "79", unidad: "°F" }, ph: u("8.2") }));

function comprobar(entrada, etiqueta) {
  const r = R.resumir(entrada);
  const inf = entrada.agua && entrada.agua.informe, sal = entrada.compatibilidad && entrada.compatibilidad.salida;
  assert.equal(r.hayResultados, !!(inf || sal), etiqueta);
  // 1. Cada elemento está en la lista de su categoría y nada más.
  const enCategorias = R.CATEGORIAS.flatMap((c) => r.por_categoria[c].map((el) => { assert.equal(el.categoria, c); return el; }));
  assert.equal(enCategorias.length, r.elementos.length, etiqueta + ": elementos fuera de categoría");
  // 2. Agua: un elemento por parámetro, con la categoría de su estado real.
  const deMotor = r.elementos.filter((e) => e.origen.modulo === "motor");
  if (inf) {
    assert.equal(deMotor.length, inf.resultados.length, etiqueta + ": se perdió un parámetro");
    for (const res of inf.resultados) {
      const el = deMotor.find((e) => e.origen.parametro === res.parametro);
      assert.ok(el, etiqueta + ": falta " + res.parametro);
      assert.equal(el.origen.estado, res.estado, etiqueta + " " + res.parametro);
      assert.equal(el.categoria, AGUA[res.estado], etiqueta + " " + res.parametro);
    }
    assert.equal(r.bloques.agua.clasificacion, inf.clasificacion);
  } else assert.equal(deMotor.length, 0);
  // 3. Compatibilidad: un elemento por comparación (pares y especie↔acuario) con la categoría de su estado.
  const comps = sal ? [...(sal.pares || []), ...(sal.acuario || [])] : [];
  const deCompat = r.elementos.filter((e) => e.origen.modulo === "compatibilidad" && e.origen.indice !== undefined && !e.origen.contradiccion);
  assert.equal(deCompat.length, comps.length, etiqueta + ": se perdió una comparación");
  deCompat.forEach((el) => {
    const real = comps[el.origen.indice];
    assert.equal(el.origen.estado, real.estado, etiqueta);
    assert.equal(el.categoria, COMPAT[real.estado], etiqueta);
    assert.ok(el.texto.startsWith(real.resumen), etiqueta + ": el texto no es el del evaluador");
  });
  const contradicciones = r.elementos.filter((e) => e.origen.contradiccion);
  assert.equal(contradicciones.length, comps.filter((c) => c.contradiccion).length, etiqueta + ": contradicciones");
  contradicciones.forEach((e) => assert.equal(e.categoria, "precaucion"));
  if (sal) {
    assert.equal(r.bloques.compatibilidad.estado, sal.estado_global);
    // Ningún dato que falta se pierde (la salinidad la cubre «No evaluable todavía», desde las capacidades).
    for (const f of X.explicarCompatibilidad(sal).falta) {
      if (f.clave === "salinidad") { assert.ok(r.elementos.some((e) => e.origen.id === "compatibilidad_acuario"), etiqueta); continue; }
      assert.ok(r.por_categoria.insuficiente.some((e) => e.origen.falta === f.clave && e.texto.startsWith(f.texto)), etiqueta + ": se perdió el dato que falta «" + f.clave + "»");
    }
  }
  // 4. Ningún «verificado» sin un EP4 del motor o un «compatible» del evaluador.
  for (const v of r.por_categoria.verificado) {
    assert.ok((v.origen.modulo === "motor" && v.origen.estado === "EP4") || (v.origen.modulo === "compatibilidad" && v.origen.estado === "compatible"),
      etiqueta + ": verificado sin respaldo → " + JSON.stringify(v.origen));
  }
  // 5. Lo no evaluable de AIRI sale de la lista de capacidades, palabra por palabra.
  for (const e of r.elementos.filter((x) => x.origen.modulo === "capacidades")) {
    assert.equal(e.categoria, "no_evaluable");
    assert.ok(e.texto.toLowerCase().startsWith(CAP.texto(e.origen.id).toLowerCase()), etiqueta + ": " + e.origen.id);
  }
  // 6. Próximos pasos: todos los de AIRIExplicaciones, sin duplicados, ordenados por prioridad.
  const textos = r.proximos_pasos.map((p) => p.texto);
  assert.equal(new Set(textos).size, textos.length, etiqueta + ": pasos repetidos");
  for (let i = 1; i < r.proximos_pasos.length; i++) assert.ok(r.proximos_pasos[i - 1].prioridad <= r.proximos_pasos[i].prioridad, etiqueta + ": orden");
  if (inf) for (const h of X.explicarAgua(inf).que_hacer) assert.ok(textos.includes(h.texto), etiqueta + ": falta el paso " + h.texto);
  if (sal) for (const h of X.explicarCompatibilidad(sal).que_hacer) assert.ok(textos.includes(h.texto), etiqueta + ": falta el paso " + h.texto);
  if (!inf) assert.ok(r.proximos_pasos.some((p) => p.seccion === "agua" && p.origen.base === "falta_agua"));
  if (!sal) assert.ok(r.proximos_pasos.some((p) => p.seccion === "compatibilidad" && p.origen.base === "falta_compatibilidad"));
  const viejo = (entrada.agua && entrada.agua.desactualizado) || (entrada.compatibilidad && entrada.compatibilidad.desactualizado);
  if (viejo) assert.equal(r.proximos_pasos[0].prioridad, 0, etiqueta + ": lo desactualizado va primero");
  else assert.ok(r.proximos_pasos.every((p) => p.prioridad > 0));
  if (r.por_categoria.alerta.length && !viejo) assert.equal(r.proximos_pasos[0].prioridad, 1, etiqueta + ": con alertas, su paso va primero");
  // 7. Mensaje de la mascota: breve, coherente con las categorías y sin afirmaciones prohibidas.
  const m = r.mensaje;
  assert.ok(m.texto.length <= R.MAX_MENSAJE, etiqueta + ": mensaje de " + m.texto.length);
  assert.equal(m.estado, r.por_categoria.alerta.length ? "alerta" : r.por_categoria.precaucion.length ? "precaucion"
    : !r.hayResultados ? "espera" : r.por_categoria.verificado.length ? "resultado" : "insuficiente", etiqueta);
  if (r.hayResultados) assert.match(m.texto, /No es un diagnóstico/);
  if (viejo) assert.match(m.texto, /desactualizado/);
  const todo = [m.texto, r.aviso, ...textos, ...r.elementos.map((e) => e.texto)].join(" | ");
  assert.doesNotMatch(todo, PROHIBIDO, etiqueta + ": " + (todo.match(PROHIBIDO) || [])[0]);
  assert.doesNotMatch(todo, VEREDICTO, etiqueta + ": veredicto global");
  return r;
}

test("el resumen no evalúa: no usa el motor ni el evaluador (solo AIRIExplicaciones y AIRICapacidades)", () => {
  for (const archivo of ["interfaz/explicaciones/airi-resumen.js", "interfaz/explicaciones/resumen-prototipo.js"]) {
    const src = fs.readFileSync(path.join(RAIZ, archivo), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    assert.doesNotMatch(src, /AIRIMotor|AIRICompatibilidad|\.evaluar\s*\(|condicionesMedidas/, archivo);
    assert.doesNotMatch(src, /localStorage|sessionStorage|indexedDB/, archivo + ": no debe guardar resultados");
  }
  // Y en ejecución: si alguien llamara al motor o al evaluador, la prueba fallaría.
  const [ev, ec] = [Motor.evaluar, C.evaluar];
  const inf = INFORMES[2], sal = C.evaluar({ especies: IDS.slice(0, 3) }, CAT);
  Motor.evaluar = C.evaluar = () => { throw new Error("el resumen no debe evaluar"); };
  try { R.resumir({ agua: { informe: inf }, compatibilidad: { salida: sal } }); } finally { Motor.evaluar = ev; C.evaluar = ec; }
});

test("sin resultados: no inventa nada, indica por dónde empezar y lo que todavía no se puede evaluar", () => {
  const r = comprobar({}, "vacío");
  assert.equal(r.por_categoria.verificado.length + r.por_categoria.alerta.length + r.por_categoria.precaucion.length, 0);
  assert.deepEqual(r.proximos_pasos.map((p) => p.seccion), ["agua", "compatibilidad"]);
  assert.ok(r.por_categoria.no_evaluable.length >= 2);
});

test("solo agua y solo compatibilidad: cada sección se resume por separado y la otra aparece como pendiente", () => {
  for (const [i, inf] of INFORMES.entries()) comprobar({ agua: { informe: inf } }, "agua#" + i);
  comprobar({ compatibilidad: { salida: C.evaluar({ especies: ["amphiprion_ocellaris", "lysmata_amboinensis"] }, CAT) } }, "compat");
});

test("los 3081 pares reales, combinados con informes del motor, cumplen todas las propiedades", () => {
  const vistos = {};
  let k = 0;
  for (let i = 0; i < IDS.length; i++) for (let j = i + 1; j < IDS.length; j++) {
    const sal = C.evaluar({ especies: [IDS[i], IDS[j]] }, CAT);
    const r = comprobar({ agua: k % 3 ? { informe: INFORMES[k % INFORMES.length] } : null, compatibilidad: { salida: sal } }, IDS[i] + "+" + IDS[j]);
    vistos[r.bloques.compatibilidad.estado] = (vistos[r.bloques.compatibilidad.estado] || 0) + 1;
    k++;
  }
  assert.ok(vistos.compatible && vistos.incompatible && vistos.precaucion && vistos.sin_datos, JSON.stringify(vistos));
});

test("«Mi acuario» con las mediciones del motor, varios ejemplares y 6 especies", () => {
  let n = 0;
  for (const inf of INFORMES) for (const tipo of ["arrecife", "solo_peces", null]) for (const vol of [40, 300, null]) {
    const acuario = { condiciones: Motor.condicionesMedidas(inf) };
    if (tipo) acuario.tipo = tipo; if (vol) acuario.volumen_l = vol;
    const especies = [IDS[n % IDS.length], { id: IDS[(n * 7 + 3) % IDS.length], cantidad: 3 }];
    comprobar({ agua: { informe: inf }, compatibilidad: { salida: C.evaluar({ especies, acuario }, CAT), usaMediciones: true } }, "acuario#" + n++);
  }
  comprobar({ compatibilidad: { salida: C.evaluar({ especies: IDS.slice(10, 16) }, CAT) } }, "seis especies");
});

test("resultados desactualizados: se marcan, su paso va primero y el mensaje lo dice", () => {
  const sal = C.evaluar({ especies: ["amphiprion_ocellaris", "lysmata_amboinensis"], acuario: { condiciones: Motor.condicionesMedidas(INFORMES[1]) } }, CAT);
  const casos = [
    { agua: { informe: INFORMES[2], desactualizado: true } },
    { agua: { informe: INFORMES[1] }, compatibilidad: { salida: sal, usaMediciones: true, desactualizado: true, motivo: "mediciones" } },
    { agua: { informe: INFORMES[1], desactualizado: true }, compatibilidad: { salida: sal, desactualizado: true, motivo: "seleccion" } }
  ];
  casos.forEach((c, i) => {
    const r = comprobar(c, "viejo#" + i);
    if (c.agua.desactualizado) {
      assert.ok(r.bloques.agua.desactualizado);
      assert.ok(r.elementos.filter((e) => e.origen.modulo === "motor").every((e) => e.desactualizado));
    }
    if (c.compatibilidad) {
      assert.ok(r.bloques.compatibilidad.desactualizado);
      assert.match(r.proximos_pasos.find((p) => p.origen.base === "compat_desactualizada").texto,
        c.compatibilidad.motivo === "mediciones" ? /mediciones que ya cambiaron/ : /Cambiaste la selección/);
    }
  });
});

test("el mensaje de la mascota nunca supera 300 caracteres, ni siquiera con muchos resultados", () => {
  const sal = C.evaluar({ especies: IDS.slice(0, 6), acuario: { volumen_l: 40, tipo: "arrecife", condiciones: Motor.condicionesMedidas(INFORMES[2]) } }, CAT);
  const r = comprobar({ agua: { informe: INFORMES[2], desactualizado: true }, compatibilidad: { salida: sal, desactualizado: true, motivo: "mediciones" } }, "máximo");
  assert.ok(r.mensaje.texto.length <= 300, r.mensaje.texto.length);
  assert.match(r.mensaje.texto, /Resumen de esta sesión/);
});
