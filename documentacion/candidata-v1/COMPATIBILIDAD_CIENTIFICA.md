# AIRI · Informe de compatibilidad científica — versión candidata v1 (22-11-2026)

**Objetivo:** completar `convivencia.relaciones` (esquema de Yair, `compatibilidad/CONTRATO.md` §5) **solo** con relaciones
respaldadas por una fuente verificable, sin inventar relaciones ni rellenar combinaciones.

## 1. Método

1. Se extrajeron las 79 fichas de Brayan (catálogo v0.8): textos `convivencia.condiciones` y `convivencia.riesgos`, con sus
   fuentes. Hay unas 60 afirmaciones que podrían convertirse en relaciones (agresión entre cirujanos, depredación de
   camarones o invertebrados, peces que pican corales, ejemplares únicos, compañeros recomendados).
2. **Regla de verificación:** una afirmación se añade como relación solo si se leyó **literalmente** en la fuente citada
   (consulta del 22-11-2026). La frase leída se guarda en el campo `cita` y la fecha en `verificada`.
3. **Regla de traducción a efecto** (anclada al texto, nunca a coincidencias de temperatura o pH):
   - exclusión explícita en la fuente («should not be kept with», «sin…») → `incompatible`;
   - riesgo descrito («may», «can be aggressive», «allow space») → `precaucion`;
   - convivencia afirmada («will get along with…») → `compatible`.
   El evaluador de Yair decide después combinando estos datos con temperamento, rangos y el resto de criterios.
4. Se distinguen: agresión intra/interespecífica, depredación, interacción entre corales y compatibilidad con arrecife
   (esta última ya está en `adecuado_arrecife` y no se duplica).

## 2. Fuentes consultadas y acceso

| Fuente | Acceso el 22-11-2026 | Uso |
|---|---|---|
| Quality Marine (fichas de producto) | HTTP 200 | Verificadas 4 páginas con texto aplicable |
| SaltwaterFish (fichas de producto) | HTTP 200 | Verificadas 2 páginas con texto aplicable |
| FishBase / SeaLifeBase (institucionales) | HTTP 200 | Comprobada una ficha: describen biología y hábitat, **no** compatibilidad en acuario |
| LiveAquaria (fuente de ~50 especies) | **HTTP 429** (bloquea consultas automáticas) | No verificable: relaciones **pendientes** |

No se usaron copias de terceros (archivos web) para eludir el bloqueo de LiveAquaria.

**Limitación de las fuentes comerciales:** son tiendas, no literatura científica; sus afirmaciones de convivencia son
recomendaciones de mantenimiento. Por eso todas las relaciones tienen `confianza: "baja"`. No se encontró en las fuentes
institucionales consultadas información de convivencia en acuario que pudiera sustituirlas.

## 3. Relaciones verificadas y agregadas (7, en 6 especies)

| Especie (ficha) | Con | Efecto | Cita literal (fuente) |
|---|---|---|---|
| `acanthurus_bahianus` | familia Acanthuridae | precaución | «Acanthurus Tangs have been known to be aggressive towards similarly shaped Tangs.» (Quality Marine) |
| `prionurus_punctatus` | familia Acanthuridae | precaución | «Prionurs Tangs have been known to be aggressive towards similarly shaped Tangs.» (Quality Marine; errata de la fuente) |
| `acanthurus_leucosternon` | familia Acanthuridae | precaución | «it will aggressively defend its territory against other Surgeonfish and Tangs» (SaltwaterFish) |
| `acanthurus_leucosternon` | temperamento pacífico | compatible | «it will get along with most other peaceful tank mates» (SaltwaterFish) |
| `chiloscyllium_punctatum` | invertebrados móviles* | incompatible | «They should not be kept with smaller, prized fish or invertebrates.» (SaltwaterFish) |
| `zoanthus_sp` | grupo coral | precaución | «Zoanthus Polyps will spread out and reproduce easily, be sure to allow enough space between other corals.» (Quality Marine) |
| `clavularia_sp` | grupo coral | precaución | «Clove Polyps will spread out and reproduce easily, be sure to allow enough space between other corals.» (Quality Marine) |

\* Grupos `crustáceo`, `caracol`, `erizo de mar`, `estrella de mar`, `gusano`, `almeja`, `pepino de mar`. Corales y anémonas
no se incluyen porque ya los cubre «adecuado para arrecife: no». «Peces más pequeños» **no** se codificó: el catálogo no
permite comparar tamaños con una fuente.

Notas de interpretación (guardadas en el campo `nota` de cada relación):
- «Cirujanos de forma parecida» se aplica a toda la familia **como precaución**, no como incompatibilidad.
- La página de Quality Marine del zoántido muestra el producto «Mean Green Colony Polyp» (el nombre no coincide con la URL).

## 4. Efecto en los resultados (79 especies, 3081 pares)

| Estado del par | Antes | Después |
|---|---|---|
| `incompatible` | 0 | **18** (tiburón bambú frente a invertebrados móviles) |
| `precaucion` | 1824 | 1831 |
| `sin_datos` | 1257 | 1232 |
| `compatible` | 0 | 0 |

89 pares adicionales muestran la relación como motivo. **Ningún par real es `compatible`:** la única relación positiva (cirujano
polvo azul con especies pacíficas) choca con su propio temperamento semiagresivo; el evaluador aplica lo más restrictivo y
marca `contradiccion: true`. Es el comportamiento prudente previsto por el contrato de Yair («compatible» exige evidencia
positiva **y** ausencia de motivos en contra).

## 5. Relaciones pendientes (no agregadas)

| Motivo | Afirmaciones (ejemplos de la ficha) |
|---|---|
| Fuente LiveAquaria no verificable (HTTP 429) | agresión entre cirujanos (*Zebrasoma*, *Acanthurus achilles*, *A. triostegus*…), «un solo ejemplar», peces halcón y león que comen camarones, estrellas que comen corales e invertebrados, peces ángel y mariposa que pican corales, «compañeros pacíficos» (cardenal de Banggai, camarón limpiador, pepino de mar…) |
| Página leída sin texto aplicable | raya de manchas azules (Quality Marine): no menciona crustáceos ni moluscos; tiburón bambú (Quality Marine) |
| Requiere comparar tamaños o rasgos no codificados | «peces más pequeños», «peces tímidos», «compañeros de forma y color distintos» |
| Interpretación de grupos genéricos | «invertebrados sésiles», «invertebrados pequeños» |

Para completarlas: consultar LiveAquaria manualmente (o con permiso de la tienda) y copiar la frase exacta al campo `cita`;
buscar literatura de comportamiento (FishBase «Biology», artículos revisados) para dar más confianza que una tienda.

## 6. Contradicciones e incertidumbre

- Cirujano polvo azul: la misma fuente afirma convivencia con pacíficos y agresión territorial con cirujanos; el temperamento
  del catálogo es semiagresivo. Se conservan ambas relaciones y el evaluador muestra la contradicción.
- «Reef safe» de Quality Marine para cirujanos «pero pueden picar invertebrados si no están bien alimentados»: condicional,
  no se codificó como relación.

## 7. Cambios en el catálogo y pruebas

- `especies/datos/catalogo_inicial.json`: solo se **añade** `convivencia.relaciones` a 6 especies (122 líneas, ningún campo
  existente cambia). `interfaz/prototipo/fichas/airi-fichas-datos.js` regenerado con el generador de Brayan.
- No se convirtió la salinidad (gravedad específica ↔ ppt): sigue sin compararse.
- Pruebas: `integracion/pruebas/integracion.test.js` comprueba que cada relación tiene `cita`, fecha, fuente registrada con
  URL https, selector que encuentra especies reales, efecto esperado en el evaluador, y que ningún par es `compatible` sin una
  relación positiva con fuente. Las 26 pruebas de Yair siguen pasando.

**Las relaciones son datos del módulo de Brayan con el esquema de Yair: requieren su revisión antes de la integración definitiva.**
