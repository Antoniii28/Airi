# Candidata v2 Â· Compatibilidad cientÃ­fica

## Criterios (los mismos que en la v1, mÃ¡s estrictos en lo positivo)

1. Solo se registra una relaciÃ³n si la pÃ¡gina se leyÃ³ en la fecha indicada (HTTP 200) y la **cita literal** estÃ¡ en
   el catÃ¡logo (`cita`), junto con la fecha (`verificada`), la confianza y una nota con sus limitaciones.
2. Los foros, los comentarios de clientes y las reseÃ±as **no** cuentan como evidencia. En la pÃ¡gina del camarÃ³n
   pimienta, una reseÃ±a dice que Â«tear apart other soft coralsÂ»; no se registrÃ³.
3. Las frases con salvedades (Â«*Certain* dwarf angelfish speciesâ€¦Â», Â«*Some* species of dwarf angelfishâ€¦Â», Â«*Certain
   species* of blenniesâ€¦Â» en la pÃ¡gina del limpiador) **no** se convierten en relaciones positivas: no dicen quÃ©
   especies. Quedan pendientes.
4. Cuando dos fuentes se contradicen, se registran **las dos**. El evaluador de Yair aplica la mÃ¡s restrictiva y
   marca la contradicciÃ³n. No se elige la que conviene.
5. No se fuerza ningÃºn resultado. Una relaciÃ³n positiva solo da Â«compatibleÂ» si ademÃ¡s no hay motivos en contra
   (temperamento, territorialidad, agua, tipo de acuario, etc.).
6. Las fuentes de tiendas tienen **confianza baja**: son listas de recomendaciones de mantenimiento, no estudios.

## Fuentes nuevas o reutilizadas (consultadas el 2026-11-22)

| Id en el catÃ¡logo | Organismo | TÃ­tulo | URL | Especie de la pÃ¡gina |
|---|---|---|---|---|
| `saltwaterfish_lysmata_amboinensis` (ya existÃ­a) | Saltwaterfish.com (tienda) | Cleaner Shrimp | https://www.saltwaterfish.com/product-cleaner-shrimp | *Lysmata amboinensis* |
| `saltwaterfish_lysmata_wurdemanni` (ya existÃ­a) | Saltwaterfish.com (tienda) | Peppermint Shrimp | https://www.saltwaterfish.com/product-peppermint-shrimp | *Lysmata wurdemanni* |
| `saltwaterfish_nassarius_atlantic` (**nueva**) | Saltwaterfish.com (tienda) | Nassarius Snail (Atlantic) | https://www.saltwaterfish.com/product-nassarius-snail-atlantic | *Nassarius* sp. |
| `qualitymarine_lysmata_amboinensis_articulo` (**nueva**) | Quality Marine (mayorista) | The Kind of Skunk You Want | https://www.qualitymarine.com/news/the-kind-of-skunk-you-want/ | *Lysmata amboinensis* |

Ya existÃ­a una fuente `saltwaterfish_nassarius_sp`, pero apunta a otra pÃ¡gina
(`product-nassarius-snail-55535`). Por eso se registrÃ³ una fuente distinta en lugar de cambiar la URL de Brayan.

## ContradicciÃ³n documentada

| AfirmaciÃ³n | Fuente |
|---|---|
| Â«They are very peaceful and can be kept with their own speciesÂ» | Saltwaterfish, Cleaner Shrimp |
| Â«They are very peaceful with just about everything, with the sole exception of other Skunk ShrimpÂ» | Quality Marine |

Resultado con 2 camarones limpiadores: **precauciÃ³n**, con el aviso Â«informaciÃ³n contradictoria entre fuentesÂ». La
mascota empieza diciendo Â«Las fuentes no coinciden en algÃºn puntoÂ».

## Efecto en el evaluador (3081 pares del catÃ¡logo)

| | Antes (v1.1) | DespuÃ©s (v2) |
|---|---|---|
| compatible | 0 | **11** |
| precauciÃ³n | 1829 | 1829 |
| incompatible | 29 | 29 |
| sin datos | 1223 | 1212 |
| con contradicciÃ³n | 36 | 41 |

Los 11 pares compatibles tienen **todos** una relaciÃ³n positiva con fuente y ningÃºn motivo en contra. Lo comprueba
`integracion.test.js` sobre los 3081 pares:

payaso comÃºn + camarÃ³n limpiador Â· payaso comÃºn + camarÃ³n pimienta Â· pez fuego + camarÃ³n limpiador Â· gramma real +
camarÃ³n limpiador Â· gobio de seis manchas + camarÃ³n pimienta Â· camarÃ³n limpiador + nassarius Â· camarÃ³n limpiador +
camarÃ³n pimienta Â· ermitaÃ±o patas rojas + nassarius Â· blenio midas + camarÃ³n pimienta Â· nassarius + camarÃ³n pimienta Â·
gobio vigÃ­a (*Cryptocentrus cinctus*) + camarÃ³n pimienta.

Ejemplos de que **no se fuerza** el positivo:

- Â«Clownfish (*Amphiprion* spp.)Â» selecciona tres especies, pero solo *A. ocellaris* resulta compatible. *A. frenatus*
  (semiagresivo) y *A. biaculeatus* (agresivo) dan **precauciÃ³n con contradicciÃ³n**, porque su temperamento contradice
  la afirmaciÃ³n general de la tienda.
- Â«Banggai CardinalfishÂ» (*Pterapogon kauderni*) + camarÃ³n pimienta: **precauciÃ³n con contradicciÃ³n**, porque la ficha
  de Brayan lo registra como semiagresivo y territorial.
- El pez fuego figura con la familia Â«Gobiidae (WoRMS)Â». El selector Â«familia GobiidaeÂ» no lo incluye, y no se
  cambiÃ³ el dato de Brayan para que coincidiera.

## Todas las relaciones del catÃ¡logo (26)

Las 13 primeras son de la v1, verificadas el mismo dÃ­a. Las 13 nuevas de la v2 son las de *Lysmata* y *Nassarius*.

| # | Ficha (especie) | Con | Efecto | Fuente (organismo, título) | Cita literal | Confianza | Verificada |
|---|---|---|---|---|---|---|---|
| 1 | Pez mariposa bandas de cobre (`chelmon_rostratus`) | id=sabellastarte_sp | **precaucion** | [Quality Marine — A Copper Show Stopper](https://www.qualitymarine.com/news/a-copper-show-stopper/) | «they can also eat some desirable reef inhabitants like tubeworms, clams, and other small invertebrates» | baja | 2026-11-22 |
| 2 | Pez mariposa bandas de cobre (`chelmon_rostratus`) | grupo=almeja | **precaucion** | [Quality Marine — A Copper Show Stopper](https://www.qualitymarine.com/news/a-copper-show-stopper/) | «they can also eat some desirable reef inhabitants like tubeworms, clams, and other small invertebrates» | baja | 2026-11-22 |
| 3 | Pez mariposa bandas de cobre (`chelmon_rostratus`) | familia=Chaetodontidae | **precaucion** | [Quality Marine — A Copper Show Stopper](https://www.qualitymarine.com/news/a-copper-show-stopper/) | «Butterfly fish can be aggressive towards other similar fish» | baja | 2026-11-22 |
| 4 | Cirujano de Bahía (`acanthurus_bahianus`) | familia=Acanthuridae | **precaucion** | [Quality Marine — Ocean Tang](https://www.qualitymarine.com/quality-marine/fish/tangs/acanthurus/ocean-surgeon-31571/) | «Acanthurus Tangs have been known to be aggressive towards similarly shaped Tangs.» | baja | 2026-11-22 |
| 5 | Estrella chocochip (`protoreaster_nodosus`) | id=['briareum_violaceum', 'capnella_sp', 'xenia_elongata', 'clavularia_sp', 'sabellastarte_sp'] | **incompatible** | [Saltwaterfish — Chocolate Chip Starfish](https://www.saltwaterfish.com/product-chocolate-chip-starfish) | «They should not be paired with predatory fish or with soft corals, tubeworms, and clams» | baja | 2026-11-22 |
| 6 | Estrella chocochip (`protoreaster_nodosus`) | grupo=almeja | **incompatible** | [Saltwaterfish — Chocolate Chip Starfish](https://www.saltwaterfish.com/product-chocolate-chip-starfish) | «They should not be paired with predatory fish or with soft corals, tubeworms, and clams» | baja | 2026-11-22 |
| 7 | Camarón limpiador (`lysmata_amboinensis`) | id=lysmata_wurdemanni | **compatible** | [Quality Marine — The Kind of Skunk You Want](https://www.qualitymarine.com/news/the-kind-of-skunk-you-want/) | «They get along well with peppermint shrimp (Lysmata wurdemanni), usually not noticing them at all.» | baja | 2026-11-22 |
| 8 | Camarón limpiador (`lysmata_amboinensis`) | misma_especie=True | **precaucion** | [Quality Marine — The Kind of Skunk You Want](https://www.qualitymarine.com/news/the-kind-of-skunk-you-want/) | «They are very peaceful with just about everything, with the sole exception of other Skunk Shrimp» | baja | 2026-11-22 |
| 9 | Camarón limpiador (`lysmata_amboinensis`) | misma_especie=True | **compatible** | [Saltwaterfish — Cleaner Shrimp](https://www.saltwaterfish.com/product-cleaner-shrimp) | «They are very peaceful and can be kept with their own species» | baja | 2026-11-22 |
| 10 | Camarón limpiador (`lysmata_amboinensis`) | genero=Amphiprion | **compatible** | [Saltwaterfish — Cleaner Shrimp](https://www.saltwaterfish.com/product-cleaner-shrimp) | «Five Compatible Tank Mates for the Cleaner Shrimp: […] Peaceful and popular, clownfish are excellent tank mates for the Cleaner Shrimp.» | baja | 2026-11-22 |
| 11 | Camarón limpiador (`lysmata_amboinensis`) | id=nemateleotris_magnifica | **compatible** | [Saltwaterfish — Cleaner Shrimp](https://www.saltwaterfish.com/product-cleaner-shrimp) | «Five Compatible Tank Mates for the Cleaner Shrimp: […] Firefish (Nemateleotris magnifica) share a compatible tank environment with the shrimp.» | baja | 2026-11-22 |
| 12 | Camarón limpiador (`lysmata_amboinensis`) | id=gramma_loreto | **compatible** | [Saltwaterfish — Cleaner Shrimp](https://www.saltwaterfish.com/product-cleaner-shrimp) | «Five Compatible Tank Mates for the Cleaner Shrimp: […] Royal Gramma (Gramma loreto)» | baja | 2026-11-22 |
| 13 | Zoántidos (`zoanthus_sp`) | grupo=coral | **precaucion** | [Quality Marine — Mean Green Colony Polyp (Zoanthus)](https://www.qualitymarine.com/quality-marine/coral/polyps-button-zoanthid/zoanthid/zoa-purple-mouth-green-ring-skirt-mean-green-55616/) | «Zoanthus Polyps will spread out and reproduce easily, be sure to allow enough space between other corals.» | baja | 2026-11-22 |
| 14 | Pólipos de clavo (`clavularia_sp`) | grupo=coral | **precaucion** | [Quality Marine — Green Clove Polyp (Clavularia sp.)](https://www.qualitymarine.com/quality-marine/coral/polyps-button-zoanthid/clavularia/clove-green-55575/) | «Clove Polyps will spread out and reproduce easily, be sure to allow enough space between other corals.» | baja | 2026-11-22 |
| 15 | Caracol Nassarius (`nassarius_sp`) | id=paguristes_cadenati | **compatible** | [Saltwaterfish — Nassarius Snail (Atlantic)](https://www.saltwaterfish.com/product-nassarius-snail-atlantic) | «Here are five compatible species to consider: […] Scarlet Hermit Crab (Paguristes cadenati): These hermit crabs are excellent companions for Nassarius Snails» | baja | 2026-11-22 |
| 16 | Caracol Nassarius (`nassarius_sp`) | id=lysmata_wurdemanni | **compatible** | [Saltwaterfish — Nassarius Snail (Atlantic)](https://www.saltwaterfish.com/product-nassarius-snail-atlantic) | «Here are five compatible species to consider: […] Peppermint Shrimp (Lysmata wurdemanni)» | baja | 2026-11-22 |
| 17 | Caracol Nassarius (`nassarius_sp`) | genero=Lysmata | **compatible** | [Saltwaterfish — Nassarius Snail (Atlantic)](https://www.saltwaterfish.com/product-nassarius-snail-atlantic) | «Cleaner Shrimp (Lysmata spp.): […] can peacefully coexist with Nassarius Snails.» | baja | 2026-11-22 |
| 18 | Cirujano polvo azul (`acanthurus_leucosternon`) | familia=Acanthuridae | **precaucion** | [Saltwaterfish — Powder Blue Tang](https://www.saltwaterfish.com/product-powder-blue-tang) | «it will aggressively defend its territory against other Surgeonfish and Tangs» | baja | 2026-11-22 |
| 19 | Cirujano polvo azul (`acanthurus_leucosternon`) | temperamento=pacifico | **compatible** | [Saltwaterfish — Powder Blue Tang](https://www.saltwaterfish.com/product-powder-blue-tang) | «it will get along with most other peaceful tank mates» | baja | 2026-11-22 |
| 20 | Cirujano pimienta (`prionurus_punctatus`) | familia=Acanthuridae | **precaucion** | [Quality Marine — Yellowtail Tang (Prionurus punctatus)](https://www.qualitymarine.com/quality-marine/fish/tangs/prionurus/sawtail-yellowtail-31542/) | «Prionurs Tangs have been known to be aggressive towards similarly shaped Tangs.» | baja | 2026-11-22 |
| 21 | Tiburón bambú (`chiloscyllium_punctatum`) | grupo=['crustáceo', 'caracol', 'erizo de mar', 'estrella de mar', 'gusano', 'almeja', 'pepino de mar'] | **incompatible** | [Saltwaterfish — Brown Banded Bamboo Shark](https://www.saltwaterfish.com/product-brown-banded-bamboo-shark) | «They should not be kept with smaller, prized fish or invertebrates.» | baja | 2026-11-22 |
| 22 | Camarón pimienta (`lysmata_wurdemanni`) | genero=Amphiprion | **compatible** | [Saltwaterfish — Peppermint Shrimp](https://www.saltwaterfish.com/product-peppermint-shrimp) | «Clownfish (Amphiprion spp.): Clownfish are peaceful and can coexist with Peppermint Shrimp in a reef environment.» | baja | 2026-11-22 |
| 23 | Camarón pimienta (`lysmata_wurdemanni`) | familia=Blenniidae, temperamento=pacifico | **compatible** | [Saltwaterfish — Peppermint Shrimp](https://www.saltwaterfish.com/product-peppermint-shrimp) | «Blennies (e.g., Tailspot Blenny): Peaceful blennies can cohabitate with Peppermint Shrimp, adding diversity to the tank.» | baja | 2026-11-22 |
| 24 | Camarón pimienta (`lysmata_wurdemanni`) | familia=Gobiidae, temperamento=pacifico | **compatible** | [Saltwaterfish — Peppermint Shrimp](https://www.saltwaterfish.com/product-peppermint-shrimp) | «Gobies (e.g., Yellow Watchman Goby): These small, peaceful fish can share the tank with Peppermint Shrimp.» | baja | 2026-11-22 |
| 25 | Camarón pimienta (`lysmata_wurdemanni`) | id=pterapogon_kauderni | **compatible** | [Saltwaterfish — Peppermint Shrimp](https://www.saltwaterfish.com/product-peppermint-shrimp) | «Cardinalfish (e.g., Banggai Cardinalfish): Peaceful and visually appealing, cardinalfish can make compatible tank mates.» | baja | 2026-11-22 |
| 26 | Pez león (`pterois_volitans`) | grupo=crustáceo | **incompatible** | [Saltwaterfish — Lionfish For Sale (guía de la categoría)](https://www.saltwaterfish.com/category-saltwater-fish_lionfish); [Quality Marine — The Indian Ocean Volitan Lionfish](https://www.qualitymarine.com/news/the-indian-ocean-volitan-lionfish/) | «Lionfish are not safe tank mates for shrimp or crabs.» | baja | 2026-11-22 |

## Pendiente (no se inventa ningÃºn positivo)

- Unos 50 pares de especies pacÃ­ficas y no territoriales siguen como Â«informaciÃ³n insuficienteÂ». Su evidencia
  depende sobre todo de LiveAquaria, que respondiÃ³ HTTP 429 (lÃ­mite de peticiones). No se intentÃ³ eludir el bloqueo
  con copias de archivo.
- 37 especies dependen solo de LiveAquaria.
- Las frases con salvedades sobre peces Ã¡ngel enanos y blenios.
- La salinidad sigue sin compararse: las fichas no tienen rangos con fuente compatibles con la unidad medida.
- Todas las relaciones nuevas proceden de tiendas: conviene sustituirlas o reforzarlas con literatura especializada
  (por ejemplo, Fenner, *The Conscientious Marine Aquarist*; Michael, *Reef Fishes*), que no estÃ¡ accesible en lÃ­nea.

Los datos son de **Brayan** (catÃ¡logo) y el esquema de **Yair** (evaluador). Los dos deberÃ­an revisarlos antes de
integrar.
