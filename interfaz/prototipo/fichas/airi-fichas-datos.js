/* ═══ AIRI · Catálogo de fichas de especies (GENERADO, no editar) ═══
   Origen: especies/datos/catalogo_inicial.json · generador: especies/herramientas/generar_fichas.py
   catalogo_inicial.json  sha256 ce3ff6af09b5be1f87dcc5b0116fa7d316a63667eac83b2272ca8345d86b1833 */
(function (raiz) {
  "use strict";
  var datos = {
 "version": "0.8",
 "estado": "fichas verificadas con fuentes; pendientes de revisión del equipo. No determinan compatibilidad entre especies.",
 "fecha_consulta": "2026-11-16",
 "responsable": "Brayan (rama equipo/brayan-fichas-especies)",
 "advertencias": [
  "Los rangos de temperatura, pH y salinidad de acuario provienen de una fuente comercial (LiveAquaria) y se contrastan con referencias generales para agua salada (MSD, UF/IFAS, NOAA). No son límites veterinarios específicos de cada especie.",
  "Que dos especies compartan rangos de agua NO implica que puedan convivir.",
  "Los volúmenes mínimos son orientativos: provienen de una sola fuente comercial y otras fuentes de afición publican cifras distintas.",
  "Las conversiones de unidades (°F a °C, galones EE. UU. a litros, pulgadas a cm) son cálculos propios: 1 galón EE. UU. = 3.785 L; 1 pulgada = 2.54 cm; °C = (°F − 32) / 1.8. La gravedad específica no se convierte a ppt porque la conversión depende de la temperatura de medición."
 ],
 "niveles_confianza": {
  "alta": "Fuente taxonómica o institucional primaria (WoRMS, NOAA), o dos fuentes independientes que coinciden.",
  "media": "Una fuente científica de referencia (FishBase), o una fuente comercial que concuerda con una referencia institucional general.",
  "baja": "Una sola fuente comercial sin corroboración independiente, o fuentes que discrepan."
 },
 "parametros_generales_agua_salada": {
  "ph": {
   "msd_tabla": {
    "min": 7.8,
    "max": 8.3,
    "fuente": "msd_tabla_referencia"
   },
   "msd_capitulo": {
    "min": 7.8,
    "max": 8.5,
    "fuente": "msd_capitulo"
   },
   "nota": "Las dos referencias MSD discrepan en el límite superior. El motor de AIRI ya documenta esta discrepancia."
  },
  "salinidad": {
   "agua_de_mar_media_ppt": 35,
   "fuente": "ufifas_ph_sal_temp",
   "contexto_arrecife": {
    "min_ppt": 32,
    "max_ppt": 42,
    "fuente": "noaa_corales",
    "nota": "Requisito de la mayoría de los corales formadores de arrecife en el medio natural, no de los peces."
   }
  }
 },
 "fuentes": {
  "worms_amphiprion_ocellaris": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Amphiprion ocellaris Cuvier, 1830 (AphiaID 278400)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=278400"
  },
  "worms_pterapogon_kauderni": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Pterapogon kauderni Koumans, 1933 (AphiaID 282494)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=282494"
  },
  "worms_nemateleotris_magnifica": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Nemateleotris magnifica Fowler, 1938 (AphiaID 219611)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219611"
  },
  "worms_gramma_loreto": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Gramma loreto Poey, 1868 (AphiaID 280932)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=280932"
  },
  "worms_zebrasoma_flavescens": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zebrasoma flavescens (Bennett, 1828) (AphiaID 219683)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219683"
  },
  "worms_chrysiptera_parasema": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Chrysiptera parasema (Fowler, 1918) (AphiaID 276836)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=276836"
  },
  "fishbase_amphiprion_ocellaris": {
   "tipo": "biología",
   "titulo": "FishBase — Amphiprion ocellaris, Clown anemonefish",
   "url": "https://www.fishbase.se/summary/Amphiprion-ocellaris.html"
  },
  "fishbase_pterapogon_kauderni": {
   "tipo": "biología",
   "titulo": "FishBase — Pterapogon kauderni, Banggai cardinal fish",
   "url": "https://www.fishbase.se/summary/Pterapogon-kauderni.html"
  },
  "fishbase_nemateleotris_magnifica": {
   "tipo": "biología",
   "titulo": "FishBase — Nemateleotris magnifica, Fire goby",
   "url": "https://www.fishbase.se/summary/Nemateleotris-magnifica.html"
  },
  "fishbase_gramma_loreto": {
   "tipo": "biología",
   "titulo": "FishBase — Gramma loreto, Royal gramma",
   "url": "https://www.fishbase.se/summary/Gramma-loreto.html"
  },
  "fishbase_zebrasoma_flavescens": {
   "tipo": "biología",
   "titulo": "FishBase — Zebrasoma flavescens, Yellow tang",
   "url": "https://www.fishbase.se/summary/Zebrasoma-flavescens.html"
  },
  "fishbase_chrysiptera_parasema": {
   "tipo": "biología",
   "titulo": "FishBase — Chrysiptera parasema, Goldtail demoiselle",
   "url": "https://www.fishbase.se/summary/Chrysiptera-parasema.html"
  },
  "noaa_banggai": {
   "tipo": "institucional",
   "titulo": "NOAA Fisheries — Banggai Cardinalfish (Species Directory; actualizada el 18/10/2023)",
   "url": "https://www.fisheries.noaa.gov/species/banggai-cardinalfish"
  },
  "liveaquaria_amphiprion_ocellaris": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Ocellaris Clownfish",
   "url": "https://www.liveaquaria.com/products/ocellaris-clownfish"
  },
  "liveaquaria_pterapogon_kauderni": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Kaudern's Cardinal",
   "url": "https://www.liveaquaria.com/products/kauderns-cardinal-1"
  },
  "liveaquaria_nemateleotris_magnifica": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Firefish Goby",
   "url": "https://www.liveaquaria.com/products/firefish"
  },
  "liveaquaria_gramma_loreto": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Royal Gramma Basslet",
   "url": "https://www.liveaquaria.com/products/royal-gramma-basslet"
  },
  "liveaquaria_zebrasoma_flavescens": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Yellow Tang, Hawaii",
   "url": "https://www.liveaquaria.com/products/yellow-tang-hawaii"
  },
  "liveaquaria_chrysiptera_parasema": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Yellowtail Damselfish",
   "url": "https://www.liveaquaria.com/products/yellowtail-damselfish"
  },
  "msd_tabla_referencia": {
   "tipo": "veterinaria",
   "titulo": "MSD Veterinary Manual — “Normal” Reference Ranges for Routine Water Quality Analysis",
   "url": "https://www.msdvetmanual.com/multimedia/table/normal-reference-ranges-for-routine-water-quality-analysis",
   "fecha_consulta": "2026-11-12",
   "nota": "Reutilizada del registro del motor (motor/airi_motor/datos/fuentes.json); no se volvió a consultar para estas fichas."
  },
  "msd_capitulo": {
   "tipo": "veterinaria",
   "titulo": "MSD Veterinary Manual — Environmental Diseases of Aquatic Animals in Aquatic Systems",
   "url": "https://www.msdvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/environmental-diseases-of-aquatic-animals-in-aquatic-systems",
   "fecha_consulta": "2026-11-12",
   "nota": "Reutilizada del registro del motor (motor/airi_motor/datos/fuentes.json); no se volvió a consultar para estas fichas."
  },
  "ufifas_ph_sal_temp": {
   "tipo": "institucional",
   "titulo": "UF/IFAS — pH, Salinity and Temperature (hoja informativa)",
   "url": "https://waterwatch.ifas.ufl.edu/media/waterwatchifasufledu/FactSheet_pH_Sal_Temp.pdf",
   "fecha_consulta": "2026-11-12",
   "nota": "Reutilizada del registro del motor (motor/airi_motor/datos/fuentes.json); no se volvió a consultar para estas fichas."
  },
  "noaa_corales": {
   "tipo": "institucional",
   "titulo": "NOAA National Ocean Service — In what types of water do corals live?",
   "url": "https://oceanservice.noaa.gov/facts/coralwaters.html",
   "fecha_consulta": "2026-11-12",
   "nota": "Reutilizada del registro del motor (motor/airi_motor/datos/fuentes.json); no se volvió a consultar para estas fichas."
  },
  "worms_naso_lituratus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Naso lituratus (Forster, 1801) (AphiaID 219665)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219665"
  },
  "fishbase_naso_lituratus": {
   "tipo": "biología",
   "titulo": "FishBase — Naso lituratus (Forster, 1801)",
   "url": "https://www.fishbase.se/summary/Naso-lituratus.html"
  },
  "liveaquaria_naso_lituratus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Naso Tang",
   "url": "https://www.liveaquaria.com/products/naso-tang"
  },
  "worms_paracanthurus_hepatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Paracanthurus hepatus (Linnaeus, 1766) (AphiaID 219676)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219676"
  },
  "fishbase_paracanthurus_hepatus": {
   "tipo": "biología",
   "titulo": "FishBase — Paracanthurus hepatus (Linnaeus, 1766)",
   "url": "https://www.fishbase.se/summary/Paracanthurus-hepatus.html"
  },
  "liveaquaria_paracanthurus_hepatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Blue Tang",
   "url": "https://www.liveaquaria.com/products/blue-tang-1"
  },
  "worms_siganus_vulpinus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Siganus vulpinus (Schlegel & Müller, 1845) (AphiaID 273929)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=273929"
  },
  "fishbase_siganus_vulpinus": {
   "tipo": "biología",
   "titulo": "FishBase — Siganus vulpinus (Schlegel & Müller, 1845)",
   "url": "https://www.fishbase.se/summary/Siganus-vulpinus.html"
  },
  "liveaquaria_siganus_vulpinus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Foxface Lo",
   "url": "https://www.liveaquaria.com/products/foxface-lo"
  },
  "worms_zebrasoma_xanthurum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zebrasoma xanthurum (Blyth, 1852) (AphiaID 219681)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219681"
  },
  "fishbase_zebrasoma_xanthurum": {
   "tipo": "biología",
   "titulo": "FishBase — Zebrasoma xanthurum (Blyth, 1852)",
   "url": "https://www.fishbase.se/summary/Zebrasoma-xanthurum.html"
  },
  "liveaquaria_zebrasoma_xanthurum": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Purple Tang",
   "url": "https://www.liveaquaria.com/products/purple-tang"
  },
  "worms_zanclus_cornutus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zanclus cornutus (Linnaeus, 1758) (AphiaID 220083)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=220083"
  },
  "fishbase_zanclus_cornutus": {
   "tipo": "biología",
   "titulo": "FishBase — Zanclus cornutus (Linnaeus, 1758)",
   "url": "https://www.fishbase.se/summary/Zanclus-cornutus.html"
  },
  "liveaquaria_zanclus_cornutus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Moorish Idol (EXPERT ONLY)",
   "url": "https://www.liveaquaria.com/products/moorish-idol-expert-only"
  },
  "worms_chelmon_rostratus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Chelmon rostratus (Linnaeus, 1758) (AphiaID 218758)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=218758"
  },
  "fishbase_chelmon_rostratus": {
   "tipo": "biología",
   "titulo": "FishBase — Chelmon rostratus (Linnaeus, 1758)",
   "url": "https://www.fishbase.se/summary/Chelmon-rostratus.html"
  },
  "liveaquaria_chelmon_rostratus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Copperband Butterflyfish",
   "url": "https://www.liveaquaria.com/products/copperband-butterflyfish"
  },
  "worms_pseudocheilinus_hexataenia": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Pseudocheilinus hexataenia (Bleeker, 1857) (AphiaID 208915)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=208915"
  },
  "fishbase_pseudocheilinus_hexataenia": {
   "tipo": "biología",
   "titulo": "FishBase — Pseudocheilinus hexataenia (Bleeker, 1857)",
   "url": "https://www.fishbase.se/summary/Pseudocheilinus-hexataenia.html"
  },
  "liveaquaria_pseudocheilinus_hexataenia": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Six Line Wrasse",
   "url": "https://www.liveaquaria.com/products/six-line-wrasse"
  },
  "worms_acanthurus_olivaceus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus olivaceus Bloch & Schneider, 1801 (AphiaID 219625)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219625"
  },
  "fishbase_acanthurus_olivaceus": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus olivaceus Bloch & Schneider, 1801",
   "url": "https://www.fishbase.se/summary/Acanthurus-olivaceus.html"
  },
  "liveaquaria_acanthurus_olivaceus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Orangeshoulder Tang",
   "url": "https://www.liveaquaria.com/products/orangeshoulder-tang"
  },
  "worms_ostracion_cubicum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Ostracion cubicum Linnaeus, 1758 (AphiaID 403462)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=403462"
  },
  "fishbase_ostracion_cubicum": {
   "tipo": "biología",
   "titulo": "FishBase — Ostracion cubicum Linnaeus, 1758",
   "url": "https://www.fishbase.se/summary/Ostracion-cubicus.html"
  },
  "liveaquaria_ostracion_cubicum": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Cubicus Boxfish (EXPERT ONLY)",
   "url": "https://www.liveaquaria.com/products/cubicus-boxfish-expert-only"
  },
  "worms_synchiropus_splendidus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Synchiropus splendidus (Herre, 1927) (AphiaID 273264)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=273264"
  },
  "fishbase_synchiropus_splendidus": {
   "tipo": "biología",
   "titulo": "FishBase — Synchiropus splendidus",
   "url": "https://www.fishbase.se/summary/Synchiropus-splendidus.html"
  },
  "liveaquaria_synchiropus_splendidus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Green Mandarin",
   "url": "https://www.liveaquaria.com/products/green-mandarin"
  },
  "worms_valenciennea_sexguttata": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Valenciennea sexguttata (Valenciennes, 1837) (AphiaID 219598)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219598"
  },
  "fishbase_valenciennea_sexguttata": {
   "tipo": "biología",
   "titulo": "FishBase — Valenciennea sexguttata",
   "url": "https://www.fishbase.se/summary/Valenciennea-sexguttata.html"
  },
  "liveaquaria_valenciennea_sexguttata": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Sleeper Blue Dot Goby",
   "url": "https://www.liveaquaria.com/products/sleeper-blue-dot-goby"
  },
  "worms_linckia_laevigata": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Linckia laevigata (Linnaeus, 1758) (AphiaID 207610)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=207610"
  },
  "sealifebase_linckia_laevigata": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Linckia laevigata",
   "url": "https://www.sealifebase.se/summary/Linckia-laevigata.html"
  },
  "liveaquaria_linckia_laevigata": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Linckia Sea Star, Blue (EXPERT ONLY)",
   "url": "https://www.liveaquaria.com/products/linckia-sea-star-blue-expert-only"
  },
  "worms_fromia_milleporella": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Fromia milleporella (Lamarck, 1816) (AphiaID 213299)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=213299"
  },
  "sealifebase_fromia_milleporella": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Fromia milleporella",
   "url": "https://www.sealifebase.se/summary/Fromia-milleporella.html"
  },
  "qualitymarine_fromia_milleporella": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Red Fromia Sea Star",
   "url": "https://www.qualitymarine.com/quality-marine/invertebrates/stars/fromia/red-fromia-59026/"
  },
  "worms_astropecten_polyacanthus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Astropecten polyacanthus Müller & Troschel, 1842 (AphiaID 213245)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=213245"
  },
  "sealifebase_astropecten_polyacanthus": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Astropecten polyacanthus",
   "url": "https://www.sealifebase.se/summary/Astropecten-polyacanthus.html"
  },
  "liveaquaria_astropecten_polyacanthus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Sand Sifting Sea Star",
   "url": "https://www.liveaquaria.com/products/sand-sifting-sea-star"
  },
  "worms_protoreaster_nodosus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Protoreaster nodosus (Linnaeus, 1758) (AphiaID 213285)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=213285"
  },
  "sealifebase_protoreaster_nodosus": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Protoreaster nodosus",
   "url": "https://www.sealifebase.se/summary/Protoreaster-nodosus.html"
  },
  "liveaquaria_protoreaster_nodosus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Chocolate Chip Sea Star",
   "url": "https://www.liveaquaria.com/products/chocolate-chip-sea-star"
  },
  "worms_thor_amboinensis": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Thor amboinensis (De Man, 1888) (AphiaID 107534)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=107534"
  },
  "sealifebase_thor_amboinensis": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Thor amboinensis",
   "url": "https://www.sealifebase.se/summary/Thor-amboinensis.html"
  },
  "liveaquaria_thor_amboinensis": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Sexy Anemone Shrimp",
   "url": "https://www.liveaquaria.com/products/sexy-anemone-shrimp"
  },
  "worms_lysmata_amboinensis": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Lysmata amboinensis (De Man, 1888) (AphiaID 241289)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=241289"
  },
  "sealifebase_lysmata_amboinensis": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Lysmata amboinensis",
   "url": "https://www.sealifebase.se/summary/Lysmata-amboinensis.html"
  },
  "liveaquaria_lysmata_amboinensis": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Scarlet Skunk Cleaner Shrimp",
   "url": "https://www.liveaquaria.com/products/scarlet-skunk-cleaner-shrimp"
  },
  "worms_stenopus_hispidus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Stenopus hispidus (Olivier, 1811) (AphiaID 210370)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=210370"
  },
  "sealifebase_stenopus_hispidus": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Stenopus hispidus",
   "url": "https://www.sealifebase.se/summary/Stenopus-hispidus.html"
  },
  "liveaquaria_stenopus_hispidus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Banded Coral Shrimp",
   "url": "https://www.liveaquaria.com/products/banded-coral-shrimp"
  },
  "worms_paguristes_cadenati": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Paguristes cadenati Forest, 1954 (AphiaID 368215)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=368215"
  },
  "sealifebase_paguristes_cadenati": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Paguristes cadenati",
   "url": "https://www.sealifebase.se/summary/Paguristes-cadenati.html"
  },
  "liveaquaria_paguristes_cadenati": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Scarlet Reef Hermit Crabs",
   "url": "https://www.liveaquaria.com/products/scarlet-reef-hermit-crabs"
  },
  "worms_acanthurus_bahianus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus bahianus Castelnau, 1855 (AphiaID 159578)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=159578"
  },
  "fishbase_acanthurus_bahianus": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus bahianus",
   "url": "https://www.fishbase.se/summary/Acanthurus-bahianus.html"
  },
  "qualitymarine_acanthurus_bahianus": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Ocean Tang",
   "url": "https://www.qualitymarine.com/quality-marine/fish/tangs/acanthurus/ocean-surgeon-31571/"
  },
  "worms_oxycirrhites_typus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Oxycirrhites typus Bleeker, 1857 (AphiaID 218865)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=218865"
  },
  "fishbase_oxycirrhites_typus": {
   "tipo": "biología",
   "titulo": "FishBase — Oxycirrhites typus",
   "url": "https://www.fishbase.se/summary/Oxycirrhites-typus.html"
  },
  "liveaquaria_oxycirrhites_typus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Longnose Hawkfish",
   "url": "https://www.liveaquaria.com/products/longnose-hawkfish"
  },
  "worms_centropyge_loriculus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Centropyge loriculus (Günther, 1874) (AphiaID 402161)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=402161"
  },
  "fishbase_centropyge_loriculus": {
   "tipo": "biología",
   "titulo": "FishBase — Centropyge loriculus",
   "url": "https://www.fishbase.se/summary/Centropyge-loricula.html"
  },
  "liveaquaria_centropyge_loriculus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Flame Angelfish",
   "url": "https://www.liveaquaria.com/products/flame-angelfish"
  },
  "worms_forcipiger_flavissimus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Forcipiger flavissimus Jordan & McGregor, 1898 (AphiaID 218760)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=218760"
  },
  "fishbase_forcipiger_flavissimus": {
   "tipo": "biología",
   "titulo": "FishBase — Forcipiger flavissimus",
   "url": "https://www.fishbase.se/summary/Forcipiger-flavissimus.html"
  },
  "liveaquaria_forcipiger_flavissimus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Yellow Longnose Butterflyfish",
   "url": "https://www.liveaquaria.com/products/yellow-longnose-butterflyfish"
  },
  "worms_rhinecanthus_aculeatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Rhinecanthus aculeatus (Linnaeus, 1758) (AphiaID 219890)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219890"
  },
  "fishbase_rhinecanthus_aculeatus": {
   "tipo": "biología",
   "titulo": "FishBase — Rhinecanthus aculeatus",
   "url": "https://www.fishbase.se/summary/Rhinecanthus-aculeatus.html"
  },
  "liveaquaria_rhinecanthus_aculeatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Humu Picasso Triggerfish",
   "url": "https://www.liveaquaria.com/products/humu-picasso-triggerfish"
  },
  "worms_echidna_nebulosa": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Echidna nebulosa (Ahl, 1789) (AphiaID 217469)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=217469"
  },
  "fishbase_echidna_nebulosa": {
   "tipo": "biología",
   "titulo": "FishBase — Echidna nebulosa",
   "url": "https://www.fishbase.se/summary/Echidna-nebulosa.html"
  },
  "liveaquaria_echidna_nebulosa": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Snowflake Eel",
   "url": "https://www.liveaquaria.com/products/snowflake-eel"
  },
  "worms_balistoides_conspicillum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Balistoides conspicillum (Bloch & Schneider, 1801) (AphiaID 219876)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219876"
  },
  "fishbase_balistoides_conspicillum": {
   "tipo": "biología",
   "titulo": "FishBase — Balistoides conspicillum",
   "url": "https://www.fishbase.se/summary/Balistoides-conspicillum.html"
  },
  "liveaquaria_balistoides_conspicillum": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Clown Triggerfish",
   "url": "https://www.liveaquaria.com/products/clown-triggerfish"
  },
  "worms_acanthurus_achilles": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus achilles Shaw, 1803 (AphiaID 272957)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=272957"
  },
  "fishbase_acanthurus_achilles": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus achilles",
   "url": "https://www.fishbase.se/summary/Acanthurus-achilles.html"
  },
  "liveaquaria_acanthurus_achilles": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Achilles Tang (EXPERT ONLY)",
   "url": "https://www.liveaquaria.com/products/achilles-tang-expert-only"
  },
  "worms_neocirrhites_armatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Neocirrhites armatus Castelnau, 1873 (AphiaID 281678)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=281678"
  },
  "fishbase_neocirrhites_armatus": {
   "tipo": "biología",
   "titulo": "FishBase — Neocirrhites armatus",
   "url": "https://www.fishbase.se/summary/Neocirrhites-armatus.html"
  },
  "liveaquaria_neocirrhites_armatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Flame Hawkfish",
   "url": "https://www.liveaquaria.com/products/flame-hawkfish"
  },
  "worms_ecsenius_midas": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Ecsenius midas Starck, 1969 (AphiaID 219271)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219271"
  },
  "fishbase_ecsenius_midas": {
   "tipo": "biología",
   "titulo": "FishBase — Ecsenius midas",
   "url": "https://www.fishbase.se/summary/Ecsenius-midas.html"
  },
  "liveaquaria_ecsenius_midas": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Midas Blenny",
   "url": "https://www.liveaquaria.com/products/midas-blenny"
  },
  "worms_choerodon_fasciatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Choerodon fasciatus (Günther, 1867) (AphiaID 277268)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=277268"
  },
  "fishbase_choerodon_fasciatus": {
   "tipo": "biología",
   "titulo": "FishBase — Choerodon fasciatus",
   "url": "https://www.fishbase.se/summary/Choerodon-fasciatus.html"
  },
  "liveaquaria_choerodon_fasciatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Harlequin Tusk",
   "url": "https://www.liveaquaria.com/products/harlequin-tusk"
  },
  "worms_briareum_violaceum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Briareum violaceum (Quoy & Gaimard, 1833) (AphiaID 517640)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=517640"
  },
  "sealifebase_briareum_violaceum": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Briareum violaceum",
   "url": "https://www.sealifebase.se/summary/Briareum-violaceum.html"
  },
  "liveaquaria_briareum_violaceum": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Metallic Green Starburst Polyp (Briareum sp.)",
   "url": "https://www.liveaquaria.com/products/metallic-green-starburst-polyp"
  },
  "worms_entacmaea_quadricolor": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Entacmaea quadricolor (Leuckart in Rüppell & Leuckart, 1828) (AphiaID 289898)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=289898"
  },
  "sealifebase_entacmaea_quadricolor": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Entacmaea quadricolor",
   "url": "https://www.sealifebase.se/summary/Entacmaea-quadricolor.html"
  },
  "liveaquaria_entacmaea_quadricolor": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Rose Bubble Tip Anemone",
   "url": "https://www.liveaquaria.com/products/rose-bubble-tip-anemone"
  },
  "worms_radianthus_crispa": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Radianthus crispa (Hemprich & Ehrenberg in Ehrenberg, 1834) (AphiaID 290089)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=290089"
  },
  "sealifebase_radianthus_crispa": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Heteractis crispa",
   "url": "https://www.sealifebase.se/summary/Heteractis-crispa.html"
  },
  "liveaquaria_radianthus_crispa": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Sebae Anemone (Heteractis crispa)",
   "url": "https://www.liveaquaria.com/products/sebae-anemone"
  },
  "saltwaterfish_linckia_laevigata": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Blue Linckia Starfish",
   "url": "https://www.saltwaterfish.com/product-blue-linkia-starfish-fiji"
  },
  "saltwaterfish_fromia_milleporella": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Red (Fromia) Starfish",
   "url": "https://www.saltwaterfish.com/product-red-fromia-central-pacific"
  },
  "saltwaterfish_astropecten_polyacanthus": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Sand Sifting Starfish",
   "url": "https://www.saltwaterfish.com/product-sand-sifting-starfish"
  },
  "saltwaterfish_protoreaster_nodosus": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Chocolate Chip Starfish",
   "url": "https://www.saltwaterfish.com/product-chocolate-chip-starfish"
  },
  "saltwaterfish_thor_amboinensis": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Sexy Shrimp",
   "url": "https://www.saltwaterfish.com/product-sexy-shrimp"
  },
  "saltwaterfish_lysmata_amboinensis": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Cleaner Shrimp",
   "url": "https://www.saltwaterfish.com/product-cleaner-shrimp"
  },
  "saltwaterfish_stenopus_hispidus": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Coral Banded Shrimp",
   "url": "https://www.saltwaterfish.com/product-coral-banded-shrimp"
  },
  "saltwaterfish_paguristes_cadenati": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Scarlet Hermit Crab",
   "url": "https://www.saltwaterfish.com/product-scarlet-hermit-crab"
  },
  "saltwaterfish_briareum_violaceum": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Star Polyp: Starburst Green",
   "url": "https://www.saltwaterfish.com/product-star-polyp-starburst-green-62148"
  },
  "qualitymarine_synchiropus_splendidus": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Green Mandarin",
   "url": "https://www.qualitymarine.com/quality-marine/fish/dragonets/synchiropus/mandarin-green-18530/"
  },
  "qualitymarine_neocirrhites_armatus": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Flame Hawkfish",
   "url": "https://www.qualitymarine.com/quality-marine/fish/hawks/neocirrhites/flame-armatus-21004/"
  },
  "worms_radianthus_magnifica": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Radianthus magnifica (Quoy & Gaimard, 1833) (AphiaID 854493)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=854493"
  },
  "sealifebase_radianthus_magnifica": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Heteractis magnifica",
   "url": "https://www.sealifebase.se/summary/Heteractis-magnifica.html"
  },
  "qualitymarine_radianthus_magnifica": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Ritteri Anemone",
   "url": "https://www.qualitymarine.com/quality-marine/invertebrates/anemones/heteractis/ritteri-50017/"
  },
  "worms_capnella_sp": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Capnella Gray, 1869 (género) (AphiaID 146763)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=146763"
  },
  "liveaquaria_capnella_sp": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Kenya Tree Coral (Capnella sp.)",
   "url": "https://www.liveaquaria.com/products/kenya-tree-coral"
  },
  "saltwaterfish_capnella_sp": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Kenya Tree Coral: Mini",
   "url": "https://www.saltwaterfish.com/product-kenya-tree-coral-east-asia"
  },
  "worms_xenia_elongata": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Xenia elongata Dana, 1846 (AphiaID 287872)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=287872"
  },
  "liveaquaria_xenia_elongata": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Aquacultured Silver Branch Pumping Xenia (Xenia elongata)",
   "url": "https://www.liveaquaria.com/products/liveaquaria%C2%AE-ccgc-aquacultured-silver-branch-pumping-xenia-coral"
  },
  "saltwaterfish_xenia_elongata": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Pom Pom Xenia: Pumping",
   "url": "https://www.saltwaterfish.com/product-pom-pom-xenia-pumping-fiji"
  },
  "worms_zoanthus_sp": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zoanthus Lamarck, 1801 (género) (AphiaID 206284)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=206284"
  },
  "qualitymarine_zoanthus_sp": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Mean Green Colony Polyp (Zoanthus)",
   "url": "https://www.qualitymarine.com/quality-marine/coral/polyps-button-zoanthid/zoanthid/zoa-purple-mouth-green-ring-skirt-mean-green-55616/"
  },
  "saltwaterfish_zoanthus_sp": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Zoanthid: Blue/Green",
   "url": "https://www.saltwaterfish.com/product-blue-green-zoanthid"
  },
  "worms_caulastraea_furcata": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Caulastraea furcata Dana, 1846 (AphiaID 289577)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=289577"
  },
  "sealifebase_caulastraea_furcata": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Caulastraea furcata",
   "url": "https://www.sealifebase.se/summary/Caulastraea-furcata.html"
  },
  "liveaquaria_caulastraea_furcata": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Candy Cane Coral, Indonesia (Caulastrea furcata)",
   "url": "https://www.liveaquaria.com/products/candy-cane-coral-indonesia"
  },
  "saltwaterfish_caulastraea_furcata": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Trumpet Candy Cane Coral - Fiji",
   "url": "https://www.saltwaterfish.com/product-trumpet-candy-cane-coral-fiji-63295"
  },
  "worms_clavularia_sp": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Clavularia Blainville, 1830 (género) (AphiaID 125286)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=125286"
  },
  "qualitymarine_clavularia_sp": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Green Clove Polyp (Clavularia sp.)",
   "url": "https://www.qualitymarine.com/quality-marine/coral/polyps-button-zoanthid/clavularia/clove-green-55575/"
  },
  "saltwaterfish_clavularia_sp": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Clove (Daisy) Polyp: Green",
   "url": "https://www.saltwaterfish.com/product-clove-daisy-polyp-green-55645"
  },
  "worms_nassarius_sp": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Nassarius Duméril, 1805 (género) (AphiaID 138235)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=138235"
  },
  "liveaquaria_nassarius_sp": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Nassarius Snail (Nassarius sp.)",
   "url": "https://www.liveaquaria.com/products/nassarius-snail"
  },
  "saltwaterfish_nassarius_sp": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Nassarius Snail",
   "url": "https://www.saltwaterfish.com/product-nassarius-snail-55535"
  },
  "worms_turbo_fluctuosus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Turbo fluctuosus W. Wood, 1828 (AphiaID 413380)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=413380"
  },
  "liveaquaria_turbo_fluctuosus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Mexican Turbo Snail (Turbo fluctuosa)",
   "url": "https://www.liveaquaria.com/products/mexican-turbo-snail"
  },
  "worms_mespilia_globulus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Mespilia globulus (Linnaeus, 1758) (AphiaID 214476)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=214476"
  },
  "sealifebase_mespilia_globulus": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Mespilia globulus",
   "url": "https://www.sealifebase.se/summary/Mespilia-globulus.html"
  },
  "liveaquaria_mespilia_globulus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Tuxedo Urchin",
   "url": "https://www.liveaquaria.com/products/tuxedo-urchin"
  },
  "saltwaterfish_mespilia_globulus": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Blue Tuxedo Sea Urchin",
   "url": "https://www.saltwaterfish.com/product-royal-urchin"
  },
  "worms_diadema_setosum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Diadema setosum (Leske, 1778) (AphiaID 213372)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=213372"
  },
  "sealifebase_diadema_setosum": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Diadema setosum",
   "url": "https://www.sealifebase.se/summary/Diadema-setosum.html"
  },
  "liveaquaria_diadema_setosum": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Black Longspine Urchin",
   "url": "https://www.liveaquaria.com/products/longspine-urchin-black"
  },
  "saltwaterfish_diadema_setosum": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Black Longspine Urchin",
   "url": "https://www.saltwaterfish.com/product-diadema-long-spine-urchin"
  },
  "worms_sabellastarte_sp": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Sabellastarte Krøyer, 1856 (género) (AphiaID 206071)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=206071"
  },
  "liveaquaria_sabellastarte_sp": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Feather Duster (Sabellastarte sp.)",
   "url": "https://www.liveaquaria.com/products/feather-duster"
  },
  "saltwaterfish_sabellastarte_sp": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Feather Duster",
   "url": "https://www.saltwaterfish.com/product-feather-duster"
  },
  "worms_holothuria_atra": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Holothuria atra Jaeger, 1833 (AphiaID 1672768)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=1672768"
  },
  "sealifebase_holothuria_atra": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Holothuria atra",
   "url": "https://www.sealifebase.se/summary/Holothuria-atra.html"
  },
  "liveaquaria_holothuria_atra": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Black Sea Cucumber (EXPERT ONLY)",
   "url": "https://www.liveaquaria.com/products/sea-cucumber-black-expert-only"
  },
  "liveaquaria_zoanthus_sp": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Colony Polyp, Zoanthus Corals (Zoanthus sp.)",
   "url": "https://www.liveaquaria.com/products/colony-polyp-zoanthus-corals"
  },
  "worms_fromia_monilis": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Fromia monilis Perrier, 1869 (AphiaID 213301)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=213301"
  },
  "sealifebase_fromia_monilis": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Fromia monilis",
   "url": "https://www.sealifebase.se/summary/Fromia-monilis.html"
  },
  "liveaquaria_fromia_monilis": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Tile Sea Star, Orange/Red (Fromia monilis)",
   "url": "https://www.liveaquaria.com/products/tile-sea-star-orange-red"
  },
  "saltwaterfish_fromia_monilis": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Marble Starfish: Red (Fromia sp.)",
   "url": "https://www.saltwaterfish.com/product-marble-starfish-red"
  },
  "worms_pomacanthus_paru": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Pomacanthus paru (Bloch, 1787) (AphiaID 276025)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=276025"
  },
  "fishbase_pomacanthus_paru": {
   "tipo": "biología",
   "titulo": "FishBase — Pomacanthus paru",
   "url": "https://www.fishbase.se/summary/Pomacanthus-paru.html"
  },
  "liveaquaria_pomacanthus_paru": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — French Angelfish (Pomacanthus paru)",
   "url": "https://www.liveaquaria.com/products/french-angelfish-1"
  },
  "worms_arothron_nigropunctatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Arothron nigropunctatus (Bloch & Schneider, 1801) (AphiaID 219921)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219921"
  },
  "fishbase_arothron_nigropunctatus": {
   "tipo": "biología",
   "titulo": "FishBase — Arothron nigropunctatus",
   "url": "https://www.fishbase.se/summary/Arothron-nigropunctatus.html"
  },
  "liveaquaria_arothron_nigropunctatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Arothron Dog Face Puffer (Arothron nigropunctatus)",
   "url": "https://www.liveaquaria.com/products/arothron-dog-face-puffer"
  },
  "worms_zebrasoma_gemmatum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zebrasoma gemmatum (Valenciennes, 1835) (AphiaID 219680)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219680"
  },
  "fishbase_zebrasoma_gemmatum": {
   "tipo": "biología",
   "titulo": "FishBase — Zebrasoma gemmatum",
   "url": "https://www.fishbase.se/summary/Zebrasoma-gemmatum.html"
  },
  "liveaquaria_zebrasoma_gemmatum": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Gemmatum Tang (Zebrasoma gemmatum)",
   "url": "https://www.liveaquaria.com/products/gemmatum-tang"
  },
  "worms_zebrasoma_desjardinii": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zebrasoma desjardinii (Bennett, 1836) (AphiaID 277555)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=277555"
  },
  "fishbase_zebrasoma_desjardinii": {
   "tipo": "biología",
   "titulo": "FishBase — Zebrasoma desjardinii",
   "url": "https://www.fishbase.se/summary/Zebrasoma-desjardinii.html"
  },
  "liveaquaria_zebrasoma_desjardinii": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Desjardini Sailfin Tang (Zebrasoma desjardinii)",
   "url": "https://www.liveaquaria.com/products/sailfin-tang-desjardini"
  },
  "worms_amphiprion_frenatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Amphiprion frenatus Brevoort, 1856 (AphiaID 278394)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=278394"
  },
  "fishbase_amphiprion_frenatus": {
   "tipo": "biología",
   "titulo": "FishBase — Amphiprion frenatus",
   "url": "https://www.fishbase.se/summary/Amphiprion-frenatus.html"
  },
  "liveaquaria_amphiprion_frenatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Tomato Clownfish (Amphiprion frenatus)",
   "url": "https://www.liveaquaria.com/products/tomato-clownfish"
  },
  "worms_amphiprion_biaculeatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Amphiprion biaculeatus (Bloch, 1790) (AphiaID 1605249)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=1605249"
  },
  "fishbase_amphiprion_biaculeatus": {
   "tipo": "biología",
   "titulo": "FishBase — Premnas biaculeatus",
   "url": "https://www.fishbase.se/summary/Premnas-biaculeatus.html"
  },
  "liveaquaria_amphiprion_biaculeatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Maroon Clownfish",
   "url": "https://www.liveaquaria.com/products/maroon-clownfish"
  },
  "worms_acanthurus_pyroferus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus pyroferus Kittlitz, 1834 (AphiaID 219648)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219648"
  },
  "fishbase_acanthurus_pyroferus": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus pyroferus",
   "url": "https://www.fishbase.se/summary/Acanthurus-pyroferus.html"
  },
  "liveaquaria_acanthurus_pyroferus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Mimic Lemon Peel Tang (Acanthurus pyroferus)",
   "url": "https://www.liveaquaria.com/products/fijian-mimic-lemon-peel-tang"
  },
  "worms_ctenochaetus_tominiensis": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Ctenochaetus tominiensis Randall, 1955 (AphiaID 277562)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=277562"
  },
  "fishbase_ctenochaetus_tominiensis": {
   "tipo": "biología",
   "titulo": "FishBase — Ctenochaetus tominiensis",
   "url": "https://www.fishbase.se/summary/Ctenochaetus-tominiensis.html"
  },
  "liveaquaria_ctenochaetus_tominiensis": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Bristletooth Tomini Tang (Ctenochaetus tominiensis)",
   "url": "https://www.liveaquaria.com/products/bristletooth-tomini-tang"
  },
  "worms_acanthurus_leucosternon": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus leucosternon Bennett, 1833 (AphiaID 219628)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219628"
  },
  "fishbase_acanthurus_leucosternon": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus leucosternon",
   "url": "https://www.fishbase.se/summary/Acanthurus-leucosternon.html"
  },
  "liveaquaria_acanthurus_leucosternon": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Powder Blue Tang",
   "url": "https://www.liveaquaria.com/products/powder-blue-tang"
  },
  "saltwaterfish_acanthurus_leucosternon": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Powder Blue Tang",
   "url": "https://www.saltwaterfish.com/product-powder-blue-tang"
  },
  "worms_acanthurus_japonicus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus japonicus (Schmidt, 1931) (AphiaID 272962)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=272962"
  },
  "fishbase_acanthurus_japonicus": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus japonicus",
   "url": "https://www.fishbase.se/summary/Acanthurus-japonicus.html"
  },
  "liveaquaria_acanthurus_japonicus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Powder Brown Tang (Acanthurus japonicus)",
   "url": "https://www.liveaquaria.com/products/powder-brown-tang"
  },
  "worms_zebrasoma_scopas": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Zebrasoma scopas (Cuvier, 1829) (AphiaID 219679)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219679"
  },
  "fishbase_zebrasoma_scopas": {
   "tipo": "biología",
   "titulo": "FishBase — Zebrasoma scopas",
   "url": "https://www.fishbase.se/summary/Zebrasoma-scopas.html"
  },
  "liveaquaria_zebrasoma_scopas": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Scopas Tang (Zebrasoma scopas)",
   "url": "https://www.liveaquaria.com/products/scopas-tang"
  },
  "worms_labroides_dimidiatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Labroides dimidiatus (Valenciennes, 1839) (AphiaID 219014)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219014"
  },
  "fishbase_labroides_dimidiatus": {
   "tipo": "biología",
   "titulo": "FishBase — Labroides dimidiatus",
   "url": "https://www.fishbase.se/summary/Labroides-dimidiatus.html"
  },
  "liveaquaria_labroides_dimidiatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Bluestreak Cleaner Wrasse (Labroides dimidiatus)",
   "url": "https://www.liveaquaria.com/products/bluestreak-cleaner-wrasse"
  },
  "worms_holacanthus_ciliaris": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Holacanthus ciliaris (Linnaeus, 1758) (AphiaID 276012)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=276012"
  },
  "fishbase_holacanthus_ciliaris": {
   "tipo": "biología",
   "titulo": "FishBase — Holacanthus ciliaris",
   "url": "https://www.fishbase.se/summary/Holacanthus-ciliaris.html"
  },
  "liveaquaria_holacanthus_ciliaris": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Queen Angelfish (Holacanthus ciliaris)",
   "url": "https://www.liveaquaria.com/products/queen-angelfish"
  },
  "worms_cryptocentrus_cinctus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Cryptocentrus cinctus (Herre, 1936) (AphiaID 278326)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=278326"
  },
  "fishbase_cryptocentrus_cinctus": {
   "tipo": "biología",
   "titulo": "FishBase — Cryptocentrus cinctus",
   "url": "https://www.fishbase.se/summary/Cryptocentrus-cinctus.html"
  },
  "liveaquaria_cryptocentrus_cinctus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Spotted Watchman Goby (Cryptocentrus cinctus)",
   "url": "https://www.liveaquaria.com/products/spotted-watchman-goby"
  },
  "worms_pomacanthus_imperator": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Pomacanthus imperator (Bloch, 1787) (AphiaID 220001)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=220001"
  },
  "fishbase_pomacanthus_imperator": {
   "tipo": "biología",
   "titulo": "FishBase — Pomacanthus imperator",
   "url": "https://www.fishbase.se/summary/Pomacanthus-imperator.html"
  },
  "liveaquaria_pomacanthus_imperator": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Emperor Angelfish (Pomacanthus imperator)",
   "url": "https://www.liveaquaria.com/products/emperor-angelfish"
  },
  "worms_protoreaster_lincki": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Protoreaster lincki (Blainville, 1830) (AphiaID 213286)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=213286"
  },
  "sealifebase_protoreaster_lincki": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Protoreaster lincki",
   "url": "https://www.sealifebase.se/summary/Protoreaster-lincki.html"
  },
  "liveaquaria_protoreaster_lincki": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Red Knob Sea Star (Protoreaster linckii)",
   "url": "https://www.liveaquaria.com/products/red-knob-sea-star"
  },
  "saltwaterfish_protoreaster_lincki": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — African Red Knob (Red Tip) Starfish",
   "url": "https://www.saltwaterfish.com/product-african-red-knob-star"
  },
  "worms_lactoria_cornuta": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Lactoria cornuta (Linnaeus, 1758) (AphiaID 219904)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219904"
  },
  "fishbase_lactoria_cornuta": {
   "tipo": "biología",
   "titulo": "FishBase — Lactoria cornuta",
   "url": "https://www.fishbase.se/summary/Lactoria-cornuta.html"
  },
  "liveaquaria_lactoria_cornuta": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Longhorn Cowfish (EXPERT ONLY)",
   "url": "https://www.liveaquaria.com/products/longhorn-cowfish-expert-only"
  },
  "worms_siganus_magnificus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Siganus magnificus (Burgess, 1977) (AphiaID 273917)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=273917"
  },
  "fishbase_siganus_magnificus": {
   "tipo": "biología",
   "titulo": "FishBase — Siganus magnificus",
   "url": "https://www.fishbase.se/summary/Siganus-magnificus.html"
  },
  "liveaquaria_siganus_magnificus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Magnificent Foxface (Siganus magnificus)",
   "url": "https://www.liveaquaria.com/products/magnificent-foxface"
  },
  "worms_prionurus_punctatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Prionurus punctatus Gill, 1862 (AphiaID 282349)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=282349"
  },
  "fishbase_prionurus_punctatus": {
   "tipo": "biología",
   "titulo": "FishBase — Prionurus punctatus",
   "url": "https://www.fishbase.se/summary/Prionurus-punctatus.html"
  },
  "qualitymarine_prionurus_punctatus": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Yellowtail Tang (Prionurus punctatus)",
   "url": "https://www.qualitymarine.com/quality-marine/fish/tangs/prionurus/sawtail-yellowtail-31542/"
  },
  "worms_acanthurus_triostegus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Acanthurus triostegus (Linnaeus, 1758) (AphiaID 219630)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=219630"
  },
  "fishbase_acanthurus_triostegus": {
   "tipo": "biología",
   "titulo": "FishBase — Acanthurus triostegus",
   "url": "https://www.fishbase.se/summary/Acanthurus-triostegus.html"
  },
  "liveaquaria_acanthurus_triostegus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Convict Tang (Acanthurus triostegus)",
   "url": "https://www.liveaquaria.com/products/convict-tang"
  },
  "worms_dascyllus_trimaculatus": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Dascyllus trimaculatus (Rüppell, 1829) (AphiaID 212846)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=212846"
  },
  "fishbase_dascyllus_trimaculatus": {
   "tipo": "biología",
   "titulo": "FishBase — Dascyllus trimaculatus",
   "url": "https://www.fishbase.se/summary/Dascyllus-trimaculatus.html"
  },
  "liveaquaria_dascyllus_trimaculatus": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Three Spot Domino Damselfish (Dascyllus trimaculatus)",
   "url": "https://www.liveaquaria.com/products/three-spot-domino-damselfish"
  },
  "worms_chiloscyllium_punctatum": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Chiloscyllium punctatum Müller & Henle, 1838 (AphiaID 277833)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=277833"
  },
  "fishbase_chiloscyllium_punctatum": {
   "tipo": "biología",
   "titulo": "FishBase — Chiloscyllium punctatum",
   "url": "https://www.fishbase.se/summary/Chiloscyllium-punctatum.html"
  },
  "qualitymarine_chiloscyllium_punctatum": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Bamboo Shark (Chiloscyllium sp.)",
   "url": "https://www.qualitymarine.com/quality-marine/fish/sharks/chilocyllium/bamboo-29028/"
  },
  "saltwaterfish_chiloscyllium_punctatum": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Brown Banded Bamboo Shark",
   "url": "https://www.saltwaterfish.com/product-brown-banded-bamboo-shark"
  },
  "worms_taeniura_lymma": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Taeniura lymma (Fabricius, 1775) (AphiaID 217422)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=217422"
  },
  "fishbase_taeniura_lymma": {
   "tipo": "biología",
   "titulo": "FishBase — Taeniura lymma",
   "url": "https://www.fishbase.se/summary/Taeniura-lymma.html"
  },
  "qualitymarine_taeniura_lymma": {
   "tipo": "comercial",
   "titulo": "Quality Marine — Blue Spotted Stingray (Taeniura lymma)",
   "url": "https://www.qualitymarine.com/quality-marine/fish/rays/taeniura/blue-dot-lymma-27502/"
  },
  "worms_euphyllia_glabrescens": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Euphyllia glabrescens (Chamisso & Eysenhardt, 1821) (AphiaID 207617)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=207617"
  },
  "sealifebase_euphyllia_glabrescens": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Euphyllia glabrescens",
   "url": "https://www.sealifebase.se/summary/Euphyllia-glabrescens.html"
  },
  "liveaquaria_euphyllia_glabrescens": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Torch Coral (Euphyllia glabrescens)",
   "url": "https://www.liveaquaria.com/products/torch-coral"
  },
  "saltwaterfish_euphyllia_glabrescens": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Torch Coral: Green w/ Purple Tips - Aquacultured",
   "url": "https://www.saltwaterfish.com/product-green-torch-purple-tips"
  },
  "worms_lysmata_wurdemanni": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Lysmata wurdemanni (Gibbes, 1850) (AphiaID 158365)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=158365"
  },
  "sealifebase_lysmata_wurdemanni": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Lysmata wurdemanni",
   "url": "https://www.sealifebase.se/summary/Lysmata-wurdemanni.html"
  },
  "liveaquaria_lysmata_wurdemanni": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Peppermint Shrimp (Lysmata wurdemanni)",
   "url": "https://www.liveaquaria.com/products/peppermint-shrimp"
  },
  "saltwaterfish_lysmata_wurdemanni": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Peppermint Shrimp",
   "url": "https://www.saltwaterfish.com/product-peppermint-shrimp"
  },
  "worms_pterois_volitans": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Pterois volitans (Linnaeus, 1758) (AphiaID 159559)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=159559"
  },
  "fishbase_pterois_volitans": {
   "tipo": "biología",
   "titulo": "FishBase — Pterois volitans",
   "url": "https://www.fishbase.se/summary/Pterois-volitans.html"
  },
  "liveaquaria_pterois_volitans": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Volitan Lionfish, Colored (Pterois volitans)",
   "url": "https://www.liveaquaria.com/products/volitan-lionfish-colored"
  },
  "worms_ctenoides_scaber": {
   "tipo": "taxonomía",
   "titulo": "WoRMS — Ctenoides scaber (Born, 1778) (AphiaID 420747)",
   "url": "https://www.marinespecies.org/aphia.php?p=taxdetails&id=420747"
  },
  "sealifebase_ctenoides_scaber": {
   "tipo": "biología",
   "titulo": "SeaLifeBase — Ctenoides scaber",
   "url": "https://www.sealifebase.se/summary/Ctenoides-scaber.html"
  },
  "liveaquaria_ctenoides_scaber": {
   "tipo": "comercial",
   "titulo": "LiveAquaria — Flame Scallop (Red File Shell Clam) (Lima scabra)",
   "url": "https://www.liveaquaria.com/products/flame-scallop-expert-only"
  },
  "saltwaterfish_ctenoides_scaber": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Electric Flame Scallop (Lima sp.)",
   "url": "https://www.saltwaterfish.com/product-flame-scallop"
  },
  "saltwaterfish_lionfish_categoria": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Lionfish For Sale (guía de la categoría)",
   "url": "https://www.saltwaterfish.com/category-saltwater-fish_lionfish",
   "fecha_consulta": "2026-11-22"
  },
  "qualitymarine_pterois_volitans_articulo": {
   "tipo": "comercial",
   "titulo": "Quality Marine — The Indian Ocean Volitan Lionfish",
   "url": "https://www.qualitymarine.com/news/the-indian-ocean-volitan-lionfish/",
   "fecha_consulta": "2026-11-22"
  },
  "qualitymarine_chelmon_rostratus_articulo": {
   "tipo": "comercial",
   "titulo": "Quality Marine — A Copper Show Stopper",
   "url": "https://www.qualitymarine.com/news/a-copper-show-stopper/",
   "fecha_consulta": "2026-11-22"
  },
  "saltwaterfish_nassarius_atlantic": {
   "tipo": "comercial",
   "titulo": "Saltwaterfish — Nassarius Snail (Atlantic)",
   "url": "https://www.saltwaterfish.com/product-nassarius-snail-atlantic",
   "fecha_consulta": "2026-11-22"
  },
  "qualitymarine_lysmata_amboinensis_articulo": {
   "tipo": "comercial",
   "titulo": "Quality Marine — The Kind of Skunk You Want",
   "url": "https://www.qualitymarine.com/news/the-kind-of-skunk-you-want/",
   "fecha_consulta": "2026-11-22"
  }
 },
 "especies": [
  {
   "id": "amphiprion_ocellaris",
   "nombre_comun": "Pez payaso común",
   "otros_nombres": [
    "Clown anemonefish",
    "Ocellaris clownfish"
   ],
   "nombre_cientifico": "Amphiprion ocellaris",
   "autoridad": "Cuvier, 1830",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/amphiprion-ocellaris.jpg",
    "origen": "ia",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/amphiprion-ocellaris.jpg"
   },
   "ficha_airi": {
    "nombre_comun": "Pez payaso común",
    "nombre_cientifico": "Amphiprion ocellaris",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial"
     ],
     "descripcion": "Vive en pareja monógama; la hembra es la más grande. En la naturaleza se refugia en anémonas. Defiende sus huevos frente a otros peces.",
     "fuentes": [
      "fishbase_amphiprion_ocellaris",
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "La única fuente consultada que lo evalúa (LiveAquaria) lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "alimentos cárnicos (misis, artemia)",
      "preparados congelados herbívoros"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie; el dato de acuario no tiene corroboración independiente.",
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de LiveAquaria. Es coherente con un pez pequeño (hasta 11 cm), de nado poco amplio, que en la naturaleza permanece junto a su anémona y vive en pareja.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris",
      "fishbase_amphiprion_ocellaris"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 11.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 10.8,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 4¼ in (10.8 cm), coherente con FishBase (11 cm).",
     "fuentes": [
      "fishbase_amphiprion_ocellaris",
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "alta"
    }
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Ovalentaria (incertae sedis)",
    "familia": "Pomacentridae",
    "subfamilia": "Pomacentrinae",
    "aphia_id": 278400,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Amphiprion bicolor",
     "Amphiprion melanurus"
    ],
    "fuentes": [
     "worms_amphiprion_ocellaris",
     "fishbase_amphiprion_ocellaris"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes coralinos del Indo-Pacífico occidental, en lagunas someras y tranquilas, entre los tentáculos de anémonas grandes (Heteractis magnifica, Stichodactyla gigantea, S. mertensii). Marino, asociado a arrecifes, no migratorio.",
    "profundidad_m": {
     "min": 1,
     "max": 15
    },
    "distribucion": "Océano Índico oriental (Andamán y Nicobar, Tailandia, Malasia, noroeste de Australia) hasta Singapur, Indonesia y Filipinas; al norte hasta Taiwán y las islas Ryukyu.",
    "fuentes": [
     "fishbase_amphiprion_ocellaris"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 11.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 4¼ in (≈ 10.8 cm).",
    "fuentes": [
     "fishbase_amphiprion_ocellaris",
     "liveaquaria_amphiprion_ocellaris"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Omnívoro. En acuario acepta la mayoría de alimentos cárnicos y preparados congelados herbívoros. FishBase no describe la dieta natural en su resumen (solo nivel trófico 3.1).",
    "fuentes": [
     "liveaquaria_amphiprion_ocellaris",
     "fishbase_amphiprion_ocellaris"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie; el dato de acuario no tiene corroboración independiente."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_amphiprion_ocellaris"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de LiveAquaria. Es coherente con un pez pequeño (hasta 11 cm), de nado poco amplio, que en la naturaleza permanece junto a su anémona y vive en pareja.",
    "fuentes": [
     "liveaquaria_amphiprion_ocellaris",
     "fishbase_amphiprion_ocellaris"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Hermafrodita protándrico: la pareja es monógama y la hembra es la de mayor tamaño. Ovíparo: pone huevos adheridos al sustrato que el macho cuida y oxigena. Según LiveAquaria es pacífico y resistente, y se reproduce con facilidad en acuario. Se ha registrado que alcanzó 12 años en cautiverio.",
    "fuentes": [
     "fishbase_amphiprion_ocellaris",
     "liveaquaria_amphiprion_ocellaris"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "En la naturaleza usa anémonas como refugio. En acuario la pareja defiende la puesta frente a otros peces. Las fuentes consultadas no establecen si una anémona es imprescindible en cautiverio.",
    "fuentes": [
     "fishbase_amphiprion_ocellaris",
     "liveaquaria_amphiprion_ocellaris"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_amphiprion_ocellaris"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Puede mantenerse con otros peces payaso si se introducen en el acuario al mismo tiempo."
    ],
    "riesgos": [
     "Defiende los huevos frente a otros habitantes del acuario."
    ],
    "fuentes": [
     "liveaquaria_amphiprion_ocellaris"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/02/2021, según FishBase",
    "fuentes": [
     "fishbase_amphiprion_ocellaris"
    ]
   },
   "fuentes_verificadas": [
    "worms_amphiprion_ocellaris",
    "fishbase_amphiprion_ocellaris",
    "liveaquaria_amphiprion_ocellaris",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo"
  },
  {
   "id": "pterapogon_kauderni",
   "nombre_comun": "Cardenal de Banggai",
   "otros_nombres": [
    "Banggai cardinalfish",
    "Kaudern's cardinal"
   ],
   "nombre_cientifico": "Pterapogon kauderni",
   "autoridad": "Koumans, 1933",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/pterapogon-kauderni.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/pterapogon-kauderni.jpg"
   },
   "ficha_airi": {
    "nombre_comun": "Cardenal de Banggai",
    "nombre_cientifico": "Pterapogon kauderni",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria lo clasifica como semiagresivo; su agresión se dirige sobre todo a ejemplares de su misma especie.",
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Nadador lento y pausado. Agresivo con su propia especie: no conviene mantenerlo en grupos grandes. El macho incuba los huevos en la boca.",
     "fuentes": [
      "fishbase_pterapogon_kauderni",
      "liveaquaria_pterapogon_kauderni",
      "noaa_banggai"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "La única fuente consultada que lo evalúa (LiveAquaria) lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "copépodos y otro plancton (en la naturaleza)",
      "crustáceos pequeños",
      "alimentos cárnicos: camarón, carne marina"
     ],
     "nota": null,
     "fuentes": [
      "noaa_banggai",
      "fishbase_pterapogon_kauderni",
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase y NOAA no indican rango de temperatura.",
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria, que pide rocas con cuevas. Aunque es un pez pequeño (8.6 cm), es agresivo con su propia especie y no debe mantenerse en grupos grandes. El volumen da espacio para separar territorios.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 8.6,
     "medida": "longitud total (hembra)",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 5.1,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": 4.1,
     "nota": "NOAA: hasta 3.4 in (8.6 cm), igual que FishBase; LiveAquaria indica 3 in (7.6 cm).",
     "fuentes": [
      "fishbase_pterapogon_kauderni",
      "noaa_banggai",
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "alta"
    }
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Apogoniformes (WoRMS)",
    "familia": "Apogonidae",
    "subfamilia": "Apogoninae",
    "aphia_id": 282494,
    "estado_worms": "aceptado",
    "nota": "El orden varía según la fuente: Apogoniformes (WoRMS), Kurtiformes (FishBase) y Perciformes (NOAA). La familia Apogonidae coincide en las tres. Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_pterapogon_kauderni",
     "fishbase_pterapogon_kauderni",
     "noaa_banggai"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Endémico del archipiélago de Banggai (Indonesia). Vive en aguas someras y tranquilas, entre arrecifes coralinos y praderas marinas (Enhalus acoroides) sobre fondos de arena limosa. Se asocia al erizo de espinas largas Diadema setosum y, cuando es juvenil, también a anémonas, que usa como refugio. Ha sido introducido fuera de su área natural a través del comercio ornamental.",
    "profundidad_m": {
     "min": 0,
     "max": 16,
     "habitual": "1–2 m"
    },
    "distribucion": "Islas Banggai, Indonesia; también islotes al este de Taliabu y cerca de Luwuk.",
    "fuentes": [
     "fishbase_pterapogon_kauderni",
     "noaa_banggai"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 8.6,
    "tipo": "longitud total (hembra)",
    "contraste": "NOAA: hasta 3.4 in (≈ 8.6 cm); LiveAquaria: 3 in (≈ 7.6 cm).",
    "fuentes": [
     "fishbase_pterapogon_kauderni",
     "noaa_banggai"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívoro. En la naturaleza se alimenta sobre todo de copépodos, además de otros organismos planctónicos (NOAA); FishBase indica que probablemente come crustáceos bentónicos y planctónicos de noche. En acuario: alimentos cárnicos (camarón, carne de origen marino, larvas de mosquito).",
    "fuentes": [
     "noaa_banggai",
     "fishbase_pterapogon_kauderni",
     "liveaquaria_pterapogon_kauderni"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase y NOAA no indican rango de temperatura."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_pterapogon_kauderni"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria, que pide rocas con cuevas. Aunque es un pez pequeño (8.6 cm), es agresivo con su propia especie y no debe mantenerse en grupos grandes. El volumen da espacio para separar territorios.",
    "fuentes": [
     "liveaquaria_pterapogon_kauderni"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nadador lento y pausado. Los machos incuban los huevos en la boca y liberan juveniles ya formados, sin fase planctónica. Vive entre 2.5 y 3 años, y como máximo hasta 5. LiveAquaria lo clasifica como semiagresivo y fácil de reproducir en acuario.",
    "fuentes": [
     "noaa_banggai",
     "fishbase_pterapogon_kauderni",
     "liveaquaria_pterapogon_kauderni"
    ],
    "confianza": "alta"
   },
   "territorialidad_refugio": {
    "texto": "Es agresivo con ejemplares de su misma especie. En la naturaleza se refugia entre las espinas de los erizos Diadema; en acuario necesita rocas con cuevas.",
    "fuentes": [
     "fishbase_pterapogon_kauderni",
     "liveaquaria_pterapogon_kauderni"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_pterapogon_kauderni"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Compañeros de acuario pacíficos.",
     "No mantenerlo en grupos grandes de la misma especie."
    ],
    "riesgos": [
     "Agresión entre ejemplares de su especie."
    ],
    "fuentes": [
     "liveaquaria_pterapogon_kauderni"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "En peligro (EN, B2ab(ii,iii,iv,v)), evaluada el 01/03/2007, según FishBase",
    "otros": "Clasificado como amenazado bajo la Ley de Especies en Peligro de EE. UU. (ESA) desde 2016. Sus principales amenazas son la captura para el comercio ornamental y la destrucción del hábitat (NOAA).",
    "recomendacion_airi": "Por su estado de conservación, AIRI debe advertirlo siempre que se consulte esta especie. Se trata de una advertencia derivada de las fuentes, no de una norma legal.",
    "fuentes": [
     "fishbase_pterapogon_kauderni",
     "noaa_banggai"
    ]
   },
   "fuentes_verificadas": [
    "worms_pterapogon_kauderni",
    "fishbase_pterapogon_kauderni",
    "noaa_banggai",
    "liveaquaria_pterapogon_kauderni",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo"
  },
  {
   "id": "nemateleotris_magnifica",
   "nombre_comun": "Pez fuego",
   "otros_nombres": [
    "Fire goby",
    "Firefish goby",
    "Fire dartfish"
   ],
   "nombre_cientifico": "Nemateleotris magnifica",
   "autoridad": "Fowler, 1938",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/nemateleotris-magnifica.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/nemateleotris-magnifica.jpg"
   },
   "ficha_airi": {
    "nombre_comun": "Pez fuego",
    "nombre_cientifico": "Nemateleotris magnifica",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial"
     ],
     "descripcion": "Tímido: necesita varios refugios entre las rocas. Solo es agresivo con su propia especie; una pareja formada convive en paz. Salta fuera del acuario si se estresa, por lo que necesita tapa.",
     "fuentes": [
      "fishbase_nemateleotris_magnifica",
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "La única fuente consultada que lo evalúa (LiveAquaria) lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "zooplancton",
      "copépodos",
      "larvas de crustáceos",
      "artemia enriquecida y misis (en acuario)"
     ],
     "nota": "FishBase lo describe como planctívoro; LiveAquaria lo clasifica como carnívoro.",
     "fuentes": [
      "fishbase_nemateleotris_magnifica",
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "El rango de acuario cae dentro del rango natural indicado por FishBase.",
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de LiveAquaria. Necesita varias zonas de refugio entre rocas y una corriente moderada.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 9.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 7.6,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 9 cm; LiveAquaria 3 in (7.6 cm).",
     "fuentes": [
      "fishbase_nemateleotris_magnifica",
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "media"
    }
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Gobiiformes",
    "familia": "Gobiidae (WoRMS)",
    "subfamilia": null,
    "aphia_id": 219611,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Nemateleotris magnificus (grafía incorrecta)",
     "Nemaeleotris magnifica"
    ],
    "nota": "La familia varía según la fuente: Gobiidae (WoRMS) frente a Microdesmidae, subfamilia Ptereleotrinae (FishBase). Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_nemateleotris_magnifica",
     "fishbase_nemateleotris_magnifica"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Partes altas de las pendientes externas de arrecife en el Indo-Pacífico. Bentopelágico: se mantiene sobre el fondo de cara a la corriente. Marino, asociado a arrecifes, no migratorio.",
    "profundidad_m": {
     "min": 0,
     "max": 70,
     "habitual": "6–28 m"
    },
    "distribucion": "Indo-Pacífico, desde África oriental hasta Hawái, Marquesas y Pitcairn; al norte hasta Ryukyu, al sur hasta Nueva Caledonia y las Australes; toda Micronesia.",
    "fuentes": [
     "fishbase_nemateleotris_magnifica"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 9.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 3 in (≈ 7.6 cm).",
    "fuentes": [
     "fishbase_nemateleotris_magnifica",
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Planctívoro y carnívoro: zooplancton, copépodos y larvas de crustáceos. En acuario: artemia enriquecida, misis y alimentos marinos preparados.",
    "fuentes": [
     "fishbase_nemateleotris_magnifica",
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ],
     "confianza": "media"
    },
    "medio_natural": {
     "min_c": 22,
     "max_c": 28,
     "fuentes": [
      "fishbase_nemateleotris_magnifica"
     ]
    },
    "nota": "El rango de acuario cae dentro del rango natural indicado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_nemateleotris_magnifica"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de LiveAquaria. Necesita varias zonas de refugio entre rocas y una corriente moderada.",
    "fuentes": [
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Tímido. Se mantiene suspendido sobre el arrecife y agita su primera aleta dorsal. Varios individuos, sobre todo juveniles, pueden compartir un agujero. Es monógamo. Cuando se estresa intenta saltar fuera del acuario.",
    "fuentes": [
     "fishbase_nemateleotris_magnifica",
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "alta"
   },
   "territorialidad_refugio": {
    "texto": "Cada individuo tiene un agujero de escape al que huye si se siente amenazado. En acuario necesita varias grietas o salientes rocosos. Solo es agresivo con su propia especie; una pareja formada convive en paz.",
    "fuentes": [
     "fishbase_nemateleotris_magnifica",
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario con tapa, porque salta.",
     "Es tímido: necesita varias zonas de refugio entre las rocas.",
     "Un solo ejemplar o una pareja ya formada."
    ],
    "riesgos": [
     "Agresión hacia otros ejemplares de su especie.",
     "Salta fuera del acuario cuando se estresa."
    ],
    "fuentes": [
     "liveaquaria_nemateleotris_magnifica"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 18/08/2023, según FishBase",
    "fuentes": [
     "fishbase_nemateleotris_magnifica"
    ]
   },
   "fuentes_verificadas": [
    "worms_nemateleotris_magnifica",
    "fishbase_nemateleotris_magnifica",
    "liveaquaria_nemateleotris_magnifica",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo"
  },
  {
   "id": "gramma_loreto",
   "nombre_comun": "Gramma real",
   "otros_nombres": [
    "Royal gramma",
    "Fairy basslet"
   ],
   "nombre_cientifico": "Gramma loreto",
   "autoridad": "Poey, 1868",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/gramma-loreto.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/gramma-loreto.jpg"
   },
   "ficha_airi": {
    "nombre_comun": "Gramma real",
    "nombre_cientifico": "Gramma loreto",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial",
      "solitario"
     ],
     "descripcion": "Territorial con su propia especie, por lo que se mantiene un solo ejemplar. Pacífico con peces de tamaño y temperamento similares. Se esconde en cuevas y nada con el vientre hacia la roca.",
     "fuentes": [
      "fishbase_gramma_loreto",
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "La única fuente consultada que lo evalúa (LiveAquaria) lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "ectoparásitos de otros peces (en la naturaleza)",
      "artemia",
      "misis",
      "preparados congelados"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_gramma_loreto",
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "El rango de acuario cae dentro del rango natural indicado por FishBase.",
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria, que recomienda abundante roca con cuevas y luz tenue. El espacio permite que mantenga su territorio sin enfrentarse constantemente con otros peces.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 8.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 6.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia menor entre fuentes: FishBase 8 cm; LiveAquaria 3 in (7.6 cm).",
     "fuentes": [
      "fishbase_gramma_loreto",
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "media"
    }
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Ovalentaria (incertae sedis)",
    "familia": "Grammatidae",
    "subfamilia": null,
    "aphia_id": 280932,
    "estado_worms": "aceptado",
    "nota": "LiveAquaria escribe «Grammidae»; la grafía aceptada es Grammatidae (WoRMS, FishBase).",
    "fuentes": [
     "worms_gramma_loreto",
     "fishbase_gramma_loreto"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes del Atlántico centro-occidental. Suele vivir en cuevas o bajo salientes, nadando con el vientre orientado hacia el sustrato. Marino, asociado a arrecifes.",
    "profundidad_m": {
     "min": 1,
     "max": 60,
     "habitual": "1–40 m"
    },
    "distribucion": "Bermudas, Bahamas y Centroamérica hasta el norte de Sudamérica.",
    "fuentes": [
     "fishbase_gramma_loreto"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 8.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 3 in (≈ 7.6 cm).",
    "fuentes": [
     "fishbase_gramma_loreto",
     "liveaquaria_gramma_loreto"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carnívoro. En la naturaleza come, entre otras cosas, ectoparásitos de otros peces. En acuario: artemia, misis y preparados congelados de calidad.",
    "fuentes": [
     "fishbase_gramma_loreto",
     "liveaquaria_gramma_loreto"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ],
     "confianza": "media"
    },
    "medio_natural": {
     "min_c": 22,
     "max_c": 27,
     "fuentes": [
      "fishbase_gramma_loreto"
     ]
    },
    "nota": "El rango de acuario cae dentro del rango natural indicado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_gramma_loreto"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria, que recomienda abundante roca con cuevas y luz tenue. El espacio permite que mantenga su territorio sin enfrentarse constantemente con otros peces.",
    "fuentes": [
     "liveaquaria_gramma_loreto"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pacífico con peces de tamaño y temperamento similares. Cuando se alarma se esconde en grietas. El macho construye y cuida el nido en pequeños agujeros, y la hembra deposita allí los huevos al amanecer. Se ha criado en cautividad.",
    "fuentes": [
     "fishbase_gramma_loreto",
     "liveaquaria_gramma_loreto"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Es territorialmente agresivo con su propia especie, por lo que conviene mantenerlo como ejemplar único. Necesita cuevas en la roca.",
    "fuentes": [
     "liveaquaria_gramma_loreto",
     "fishbase_gramma_loreto"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_gramma_loreto"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Un solo ejemplar por acuario.",
     "Compañeros de tamaño y temperamento similares."
    ],
    "riesgos": [
     "Agresión territorial hacia otros ejemplares de su especie."
    ],
    "fuentes": [
     "liveaquaria_gramma_loreto"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 21/03/2011, según FishBase",
    "fuentes": [
     "fishbase_gramma_loreto"
    ]
   },
   "fuentes_verificadas": [
    "worms_gramma_loreto",
    "fishbase_gramma_loreto",
    "liveaquaria_gramma_loreto",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo"
  },
  {
   "id": "zebrasoma_flavescens",
   "nombre_comun": "Cirujano amarillo",
   "otros_nombres": [
    "Yellow tang",
    "Yellow Hawaiian tang"
   ],
   "nombre_cientifico": "Zebrasoma flavescens",
   "autoridad": "(Bennett, 1828)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/zebrasoma-flavescens.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zebrasoma-flavescens.jpg"
   },
   "ficha_airi": {
    "nombre_comun": "Cirujano amarillo",
    "nombre_cientifico": "Zebrasoma flavescens",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial",
      "solitario"
     ],
     "descripcion": "Nadador activo en movimiento casi constante. Territorial con otros peces cirujano y con su especie: uno por acuario, salvo que varios se introduzcan a la vez.",
     "fuentes": [
      "fishbase_zebrasoma_flavescens",
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "La única fuente consultada que lo evalúa (LiveAquaria) lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas filamentosas (en la naturaleza)",
      "alga marina seca",
      "algas en general, al menos 3 veces por semana"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_zebrasoma_flavescens",
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C). Se recomienda que el equipo revise este dato.",
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 378.5,
     "galones_us": 100,
     "justificacion": "Cifra de LiveAquaria. Es la especie más grande del catálogo (20 cm), nada casi sin parar y necesita mucho espacio libre para nadar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens",
      "fishbase_zebrasoma_flavescens"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 20.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 6.3,
      "max": 8.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": 6.3,
     "nota": "LiveAquaria indica 8 in (20.3 cm), coherente con FishBase (20 cm).",
     "fuentes": [
      "fishbase_zebrasoma_flavescens",
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "alta"
    }
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Acanthurinae",
    "aphia_id": 219683,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Acanthurus flavescens Bennett, 1828 (combinación original)"
    ],
    "fuentes": [
     "worms_zebrasoma_flavescens",
     "fishbase_zebrasoma_flavescens"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas ricas en coral de lagunas y arrecifes externos del Pacífico, desde debajo de la zona de oleaje hasta unos 46 m. Vive solo o en grupos laxos.",
    "profundidad_m": {
     "min": 2,
     "max": 46
    },
    "distribucion": "Océano Pacífico: islas Ryukyu, Marianas, Marshall, Marcus, Wake y Hawái. También hay registros frente a Florida.",
    "fuentes": [
     "fishbase_zebrasoma_flavescens"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 20.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 8 in (≈ 20.3 cm).",
    "fuentes": [
     "fishbase_zebrasoma_flavescens",
     "liveaquaria_zebrasoma_flavescens"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Herbívoro: ramonea algas filamentosas. En acuario necesita abundantes algas marinas (por ejemplo, alga seca sujeta a una roca o a una pinza) al menos tres veces por semana. Según LiveAquaria, esto refuerza su sistema inmunitario y reduce su agresividad.",
    "fuentes": [
     "fishbase_zebrasoma_flavescens",
     "liveaquaria_zebrasoma_flavescens"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_zebrasoma_flavescens"
     ]
    },
    "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C). Se recomienda que el equipo revise este dato."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_zebrasoma_flavescens"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 378.5,
    "galones_us": 100,
    "justificacion": "Cifra de LiveAquaria. Es la especie más grande del catálogo (20 cm), nada casi sin parar y necesita mucho espacio libre para nadar.",
    "fuentes": [
     "liveaquaria_zebrasoma_flavescens",
     "fishbase_zebrasoma_flavescens"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nadador activo, en movimiento casi constante. Desova en grupo o en parejas formadas por machos territoriales que cortejan a las hembras, con actividad en torno a la luna llena. LiveAquaria lo clasifica como semiagresivo.",
    "fuentes": [
     "fishbase_zebrasoma_flavescens",
     "liveaquaria_zebrasoma_flavescens"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Agresión territorial hacia su propia especie y hacia otros peces cirujano. Necesita roca viva y amplio espacio abierto para nadar.",
    "fuentes": [
     "liveaquaria_zebrasoma_flavescens"
    ],
    "confianza": "baja"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_zebrasoma_flavescens"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Un solo ejemplar por acuario, salvo que varios se introduzcan a la vez.",
     "Dieta rica en algas para reducir la agresividad."
    ],
    "riesgos": [
     "Agresión hacia otros peces cirujano y hacia los de su especie."
    ],
    "fuentes": [
     "liveaquaria_zebrasoma_flavescens"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/05/2010, según FishBase",
    "otros": "FishBase lo describe como el pez marino más exportado de Hawái.",
    "fuentes": [
     "fishbase_zebrasoma_flavescens"
    ]
   },
   "fuentes_verificadas": [
    "worms_zebrasoma_flavescens",
    "fishbase_zebrasoma_flavescens",
    "liveaquaria_zebrasoma_flavescens",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo"
  },
  {
   "id": "chrysiptera_parasema",
   "nombre_comun": "Damisela de cola amarilla",
   "otros_nombres": [
    "Goldtail demoiselle",
    "Yellowtail damselfish",
    "Yellowtail blue damsel"
   ],
   "nombre_cientifico": "Chrysiptera parasema",
   "autoridad": "(Fowler, 1918)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/chrysiptera-parasema.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/chrysiptera-parasema.jpg"
   },
   "ficha_airi": {
    "nombre_comun": "Damisela de cola amarilla",
    "nombre_cientifico": "Chrysiptera parasema",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria la considera menos agresiva que otras damiselas.",
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable",
      "territorial"
     ],
     "descripcion": "Vive en pequeños grupos (mejor en número impar). Algunos ejemplares son territoriales con su especie o con peces de tamaño similar; el macho se vuelve muy territorial al cuidar la puesta.",
     "fuentes": [
      "fishbase_chrysiptera_parasema",
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "La única fuente consultada que lo evalúa (LiveAquaria) lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "zooplancton",
      "algas",
      "misis",
      "camarón enriquecido"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie.",
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria. Aunque es pequeña (7 cm), se recomienda mantenerla en grupos pequeños de número impar y con varios escondites, lo que exige espacio para repartir territorios.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 7.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 6.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 2¾ in (7.0 cm), igual que FishBase (7 cm).",
     "fuentes": [
      "fishbase_chrysiptera_parasema",
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "alta"
    }
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Ovalentaria (incertae sedis)",
    "familia": "Pomacentridae",
    "subfamilia": "Pomacentrinae",
    "aphia_id": 276836,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Abudefduf parasema Fowler, 1918 (combinación original)"
    ],
    "fuentes": [
     "worms_chrysiptera_parasema",
     "fishbase_chrysiptera_parasema"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas ricas en coral de lagunas resguardadas y arrecifes costeros. Vive en pequeños grupos sobre colonias de Acropora y es diurno. Marino, asociado a arrecifes, no migratorio.",
    "profundidad_m": {
     "min": 1,
     "max": 16
    },
    "distribucion": "Pacífico occidental: Islas Salomón, norte de Papúa Nueva Guinea, Filipinas e islas Ryukyu. Hay un registro dudoso en la Gran Barrera de Coral.",
    "fuentes": [
     "fishbase_chrysiptera_parasema"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 7.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 2¾ in (≈ 7.0 cm).",
    "fuentes": [
     "fishbase_chrysiptera_parasema",
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Omnívoro. En acuario come zooplancton y algas, y conviene darle una dieta variada de alimentos cárnicos (misis, camarón enriquecido) en varias tomas pequeñas al día. FishBase no describe la dieta natural en su resumen.",
    "fuentes": [
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_chrysiptera_parasema"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria. Aunque es pequeña (7 cm), se recomienda mantenerla en grupos pequeños de número impar y con varios escondites, lo que exige espacio para repartir territorios.",
    "fuentes": [
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Diurna y gregaria en pequeños grupos. Durante la reproducción forma parejas bien definidas: los huevos quedan adheridos al sustrato y el macho los cuida y oxigena. LiveAquaria la considera semiagresiva, aunque menos agresiva que otras damiselas.",
    "fuentes": [
     "fishbase_chrysiptera_parasema",
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Prefiere tener varios escondites. Algunos ejemplares son territoriales con su especie o con peces de tamaño parecido, y el macho se vuelve muy territorial mientras cuida la puesta.",
    "fuentes": [
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "baja"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Grupos pequeños de número impar en acuarios del tamaño adecuado.",
     "Compañeros pacíficos."
    ],
    "riesgos": [
     "Territorialidad hacia peces de su especie o de tamaño similar.",
     "Agresividad del macho durante la reproducción."
    ],
    "fuentes": [
     "liveaquaria_chrysiptera_parasema"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 23/09/2021, según FishBase",
    "fuentes": [
     "fishbase_chrysiptera_parasema"
    ]
   },
   "fuentes_verificadas": [
    "worms_chrysiptera_parasema",
    "fishbase_chrysiptera_parasema",
    "liveaquaria_chrysiptera_parasema",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo"
  },
  {
   "id": "naso_lituratus",
   "nombre_comun": "Cirujano naso",
   "otros_nombres": [
    "Orangespine unicornfish",
    "Naso tang"
   ],
   "nombre_cientifico": "Naso lituratus",
   "autoridad": "(Forster, 1801)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/naso-lituratus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/naso-lituratus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Nasinae",
    "aphia_id": 219665,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Acanthurus lituratus Forster, 1801 (combinación original)"
    ],
    "nota": "FishBase indica que la población del océano Índico se considera ahora otra especie, Naso elegans.",
    "fuentes": [
     "worms_naso_lituratus",
     "fishbase_naso_lituratus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas de coral, roca o cascajo en lagunas y arrecifes externos. Los adultos suelen ir en grupos pequeños y a veces forman grandes agregaciones; los juveniles viven en arrecifes rocosos someros.",
    "profundidad_m": {
     "min": 0,
     "max": 90,
     "habitual": "5–30 m"
    },
    "distribucion": "Pacífico: de Honshu (Japón) a la Gran Barrera de Coral y Nueva Caledonia, y al este hasta Hawái, Polinesia Francesa, Pitcairn y la isla Clipperton.",
    "fuentes": [
     "fishbase_naso_lituratus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 46.0,
    "tipo": "longitud estándar",
    "contraste": "LiveAquaria: 18 in (≈ 45.7 cm). FishBase mide longitud estándar (sin la aleta caudal), así que la longitud total es mayor.",
    "fuentes": [
     "fishbase_naso_lituratus",
     "liveaquaria_naso_lituratus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Herbívoro: en la naturaleza come sobre todo algas pardas foliosas (Sargassum y Dictyota). En acuario necesita abundantes algas marinas, al menos tres veces por semana.",
    "fuentes": [
     "fishbase_naso_lituratus",
     "liveaquaria_naso_lituratus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal). Es un pez grande (hasta 46 cm de longitud estándar) y nadador activo que necesita mucho espacio libre, escondites y tapa, porque puede saltar.",
    "fuentes": [
     "liveaquaria_naso_lituratus",
     "fishbase_naso_lituratus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nadador activo. Agresivo con otros peces cirujano y pacífico con el resto (LiveAquaria). Puede saltar para escapar. Probablemente desova en parejas (FishBase).",
    "fuentes": [
     "fishbase_naso_lituratus",
     "liveaquaria_naso_lituratus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial con otros cirujanos. Necesita escondites además de espacio libre para nadar.",
    "fuentes": [
     "liveaquaria_naso_lituratus",
     "fishbase_naso_lituratus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_naso_lituratus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario grande con tapa.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresión hacia otros peces cirujano.",
     "Puede saltar fuera del acuario.",
     "FishBase lo clasifica como venenoso para las personas (muy rara vez)."
    ],
    "fuentes": [
     "liveaquaria_naso_lituratus",
     "fishbase_naso_lituratus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 06/05/2010, según FishBase",
    "fuentes": [
     "fishbase_naso_lituratus"
    ]
   },
   "fuentes_verificadas": [
    "worms_naso_lituratus",
    "fishbase_naso_lituratus",
    "liveaquaria_naso_lituratus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano naso",
    "nombre_cientifico": "Naso lituratus",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Nadador activo que necesita mucho espacio. Agresivo con otros peces cirujano y pacífico con el resto. Puede saltar: el acuario necesita tapa.",
     "fuentes": [
      "fishbase_naso_lituratus",
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas pardas foliosas (Sargassum, Dictyota)",
      "alga marina seca",
      "algas al menos 3 veces por semana"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_naso_lituratus",
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie.",
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal). Es un pez grande (hasta 46 cm de longitud estándar) y nadador activo que necesita mucho espacio libre, escondites y tapa, porque puede saltar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 46.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 22.9,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria: 18 in (≈ 45.7 cm). FishBase mide longitud estándar (sin la aleta caudal), así que la longitud total es mayor.",
     "fuentes": [
      "fishbase_naso_lituratus",
      "liveaquaria_naso_lituratus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "paracanthurus_hepatus",
   "nombre_comun": "Cirujano azul",
   "otros_nombres": [
    "Palette surgeonfish",
    "Blue tang",
    "Regal tang"
   ],
   "nombre_cientifico": "Paracanthurus hepatus",
   "autoridad": "(Linnaeus, 1766)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/paracanthurus-hepatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/paracanthurus-hepatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Acanthurinae",
    "aphia_id": 219676,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Teuthis hepatus Linnaeus, 1766 (combinación original)",
     "Acanthurus hepatus"
    ],
    "fuentes": [
     "worms_paracanthurus_hepatus",
     "fishbase_paracanthurus_hepatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Terrazas claras y con corriente de arrecifes externos, en grupos sueltos a 1–2 m sobre el fondo. Juveniles y subadultos viven en grupo cerca de cabezas del coral Pocillopora eydouxi y se esconden entre sus ramas.",
    "profundidad_m": {
     "min": 2,
     "max": 40,
     "habitual": "10–40 m"
    },
    "distribucion": "Indo-Pacífico: de África oriental (incluidas las Mascareñas) a Kiribati; al norte hasta el sur de Japón; al sur hasta la Gran Barrera de Coral, Nueva Caledonia y Samoa.",
    "fuentes": [
     "fishbase_paracanthurus_hepatus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 31.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 12 in (≈ 30.5 cm), coherente con FishBase.",
    "fuentes": [
     "fishbase_paracanthurus_hepatus",
     "liveaquaria_paracanthurus_hepatus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "FishBase indica que come zooplancton y ocasionalmente algas; LiveAquaria lo clasifica como herbívoro y recomienda abundantes algas marinas al menos tres veces por semana, además de alimentos cárnicos.",
    "fuentes": [
     "fishbase_paracanthurus_hepatus",
     "liveaquaria_paracanthurus_hepatus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal), que además recomienda acuarios de al menos 6 pies (≈ 1.8 m) de largo. Es un nadador activo de hasta 31 cm que necesita mucho espacio y escondites en la roca.",
    "fuentes": [
     "liveaquaria_paracanthurus_hepatus",
     "fishbase_paracanthurus_hepatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nadador activo que necesita espacio y escondites. Pacífico con la mayoría de los peces, pero agresivo con los de su especie. Más propenso que otros peces a enfermedades de la línea lateral, erosión de aletas e ich (LiveAquaria).",
    "fuentes": [
     "fishbase_paracanthurus_hepatus",
     "liveaquaria_paracanthurus_hepatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Agresivo con su propia especie. Necesita escondites en la roca viva.",
    "fuentes": [
     "liveaquaria_paracanthurus_hepatus",
     "fishbase_paracanthurus_hepatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_paracanthurus_hepatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Para varios ejemplares, introducirlos todos a la vez en un acuario grande.",
     "Excelente calidad del agua y dieta rica en algas."
    ],
    "riesgos": [
     "Agresión hacia otros cirujanos azules.",
     "Propenso a enfermedades de piel y aletas (ich, erosión de aletas).",
     "FishBase lo clasifica como venenoso (glándula de veneno)."
    ],
    "fuentes": [
     "liveaquaria_paracanthurus_hepatus",
     "fishbase_paracanthurus_hepatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/05/2010, según FishBase",
    "fuentes": [
     "fishbase_paracanthurus_hepatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_paracanthurus_hepatus",
    "fishbase_paracanthurus_hepatus",
    "liveaquaria_paracanthurus_hepatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano azul",
    "nombre_cientifico": "Paracanthurus hepatus",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria lo clasifica como semiagresivo, aunque lo describe como pacífico con la mayoría de los peces.",
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Nadador activo; necesita espacio y escondites. Pacífico con la mayoría de los peces, agresivo con los de su especie. Delicado: propenso al ich y a la erosión de aletas.",
     "fuentes": [
      "fishbase_paracanthurus_hepatus",
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "zooplancton",
      "algas",
      "alga marina seca",
      "alimentos cárnicos"
     ],
     "nota": "Diferencia entre fuentes: FishBase describe una dieta de zooplancton y algas; LiveAquaria lo clasifica como herbívoro.",
     "fuentes": [
      "fishbase_paracanthurus_hepatus",
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie.",
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal), que además recomienda acuarios de al menos 6 pies (≈ 1.8 m) de largo. Es un nadador activo de hasta 31 cm que necesita mucho espacio y escondites en la roca.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 31.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria: 12 in (≈ 30.5 cm), coherente con FishBase.",
     "fuentes": [
      "fishbase_paracanthurus_hepatus",
      "liveaquaria_paracanthurus_hepatus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "siganus_vulpinus",
   "nombre_comun": "Pez zorro (foxface)",
   "otros_nombres": [
    "Foxface rabbitfish",
    "Foxface Lo"
   ],
   "nombre_cientifico": "Siganus vulpinus",
   "autoridad": "(Schlegel & Müller, 1845)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/siganus-vulpinus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/siganus-vulpinus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Eupercaria incertae sedis (WoRMS)",
    "familia": "Siganidae",
    "subfamilia": null,
    "aphia_id": 273929,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Amphacanthus vulpinus Schlegel & Müller, 1845 (combinación original)",
     "Lo vulpinus"
    ],
    "nota": "El orden varía según la fuente: Eupercaria incertae sedis (WoRMS) y Acanthuriformes (FishBase). Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_siganus_vulpinus",
     "fishbase_siganus_vulpinus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas ricas en coral de lagunas y arrecifes externos, a menudo entre corales cuerno de ciervo. Suele ir solo o en parejas; juveniles y subadultos forman a veces grandes cardúmenes entre Acropora, donde comen algas.",
    "profundidad_m": {
     "min": 0,
     "max": 30,
     "habitual": "1–30 m"
    },
    "distribucion": "Pacífico occidental: oeste de Filipinas, Indonesia, Nueva Guinea, Gran Barrera de Coral, Nueva Caledonia, islas Carolinas y Marshall; registrado recientemente en Tonga.",
    "fuentes": [
     "fishbase_siganus_vulpinus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 25.0,
    "tipo": "longitud estándar",
    "contraste": "LiveAquaria: 9 in (≈ 22.9 cm). FishBase da una longitud habitual de 20 cm (longitud total).",
    "fuentes": [
     "fishbase_siganus_vulpinus",
     "liveaquaria_siganus_vulpinus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Herbívoro: en la naturaleza come algas. En acuario, verduras frescas y algas indeseables. Si no está bien alimentado puede picar pólipos de corales blandos y LPS.",
    "fuentes": [
     "fishbase_siganus_vulpinus",
     "liveaquaria_siganus_vulpinus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 473.1,
    "galones_us": 125,
    "justificacion": "Cifra de LiveAquaria (125 gal). Alcanza 22–25 cm y es un nadador de tamaño medio que necesita espacio.",
    "fuentes": [
     "liveaquaria_siganus_vulpinus",
     "fishbase_siganus_vulpinus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Muy pacífico, salvo con otros peces conejo (LiveAquaria). FishBase indica que a veces es territorial. Tiene espinas venenosas capaces de causar picaduras dolorosas; por eso sus depredadores suelen dejarlo en paz.",
    "fuentes": [
     "fishbase_siganus_vulpinus",
     "liveaquaria_siganus_vulpinus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "A veces territorial (FishBase); agresivo con otros peces conejo (LiveAquaria).",
    "fuentes": [
     "liveaquaria_siganus_vulpinus",
     "fishbase_siganus_vulpinus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_siganus_vulpinus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Puede convivir con peces más agresivos.",
     "Un solo pez conejo por acuario.",
     "Bien alimentado con algas para proteger los corales."
    ],
    "riesgos": [
     "Espinas venenosas: picaduras dolorosas para las personas.",
     "Puede picar corales blandos y LPS.",
     "Agresión hacia otros peces conejo."
    ],
    "fuentes": [
     "liveaquaria_siganus_vulpinus",
     "fishbase_siganus_vulpinus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 12/03/2015, según FishBase",
    "fuentes": [
     "fishbase_siganus_vulpinus"
    ]
   },
   "fuentes_verificadas": [
    "worms_siganus_vulpinus",
    "fishbase_siganus_vulpinus",
    "liveaquaria_siganus_vulpinus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez zorro (foxface)",
    "nombre_cientifico": "Siganus vulpinus",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial"
     ],
     "descripcion": "Pacífico, salvo con otros peces conejo; a veces territorial. Tiene espinas dorsales venenosas que causan picaduras dolorosas: manipular con cuidado.",
     "fuentes": [
      "fishbase_siganus_vulpinus",
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Si no está bien alimentado puede picar y comer pólipos de corales blandos y LPS (LiveAquaria).",
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "verduras frescas",
      "algas indeseables del acuario"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_siganus_vulpinus",
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie.",
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 473.1,
     "galones_us": 125,
     "justificacion": "Cifra de LiveAquaria (125 gal). Alcanza 22–25 cm y es un nadador de tamaño medio que necesita espacio.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 25.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 20.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria: 9 in (≈ 22.9 cm). FishBase da una longitud habitual de 20 cm (longitud total).",
     "fuentes": [
      "fishbase_siganus_vulpinus",
      "liveaquaria_siganus_vulpinus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "zebrasoma_xanthurum",
   "nombre_comun": "Cirujano púrpura",
   "otros_nombres": [
    "Purple tang",
    "Yellowtail tang"
   ],
   "nombre_cientifico": "Zebrasoma xanthurum",
   "autoridad": "(Blyth, 1852)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/zebrasoma-xanthurum.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zebrasoma-xanthurum.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Acanthurinae",
    "aphia_id": 219681,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Acanthurus xanthurus Blyth, 1852 (combinación original)"
    ],
    "fuentes": [
     "worms_zebrasoma_xanthurum",
     "fishbase_zebrasoma_xanthurum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "A menudo en grupos en zonas ricas en coral o sobre fondos rocosos (FishBase). LiveAquaria indica que suele vivir solo, aunque a veces forma cardúmenes en el sur del Mar Rojo.",
    "profundidad_m": {
     "min": 0,
     "max": 20,
     "habitual": "2–20 m"
    },
    "distribucion": "Océano Índico occidental: del Mar Rojo al golfo Pérsico; registrado en Maldivas.",
    "fuentes": [
     "fishbase_zebrasoma_xanthurum"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 36.7,
    "tipo": "longitud total",
    "contraste": "Diferencia importante entre fuentes: FishBase registra 36.7 cm de longitud total (longitud habitual 10 cm); LiveAquaria indica que los adultos llegan a 10 in (≈ 25.4 cm).",
    "fuentes": [
     "fishbase_zebrasoma_xanthurum",
     "liveaquaria_zebrasoma_xanthurum"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Herbívoro: por sus dientes faríngeos, FishBase deduce que come sobre todo algas filamentosas. En acuario necesita abundantes algas marinas, al menos tres veces por semana.",
    "fuentes": [
     "fishbase_zebrasoma_xanthurum",
     "liveaquaria_zebrasoma_xanthurum"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_zebrasoma_xanthurum"
     ]
    },
    "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C)."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de LiveAquaria (130 gal). Necesita mucho espacio libre para nadar, buena iluminación y escondites.",
    "fuentes": [
     "liveaquaria_zebrasoma_xanthurum",
     "fishbase_zebrasoma_xanthurum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Puede ser muy agresivo y no tolera compañeros de forma corporal parecida, sobre todo otros cirujanos del género Zebrasoma (LiveAquaria).",
    "fuentes": [
     "fishbase_zebrasoma_xanthurum",
     "liveaquaria_zebrasoma_xanthurum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Muy territorial con peces de forma corporal parecida, en especial otros Zebrasoma.",
    "fuentes": [
     "liveaquaria_zebrasoma_xanthurum",
     "fishbase_zebrasoma_xanthurum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_zebrasoma_xanthurum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Sin otros cirujanos Zebrasoma ni peces de forma parecida.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresión fuerte hacia otros cirujanos, en especial Zebrasoma (por ejemplo, el cirujano amarillo del catálogo)."
    ],
    "fuentes": [
     "liveaquaria_zebrasoma_xanthurum",
     "fishbase_zebrasoma_xanthurum"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/05/2010, según FishBase",
    "fuentes": [
     "fishbase_zebrasoma_xanthurum"
    ]
   },
   "fuentes_verificadas": [
    "worms_zebrasoma_xanthurum",
    "fishbase_zebrasoma_xanthurum",
    "liveaquaria_zebrasoma_xanthurum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano púrpura",
    "nombre_cientifico": "Zebrasoma xanthurum",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria lo clasifica como semiagresivo, pero advierte que puede ser muy agresivo.",
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Puede ser muy agresivo con peces de forma parecida, sobre todo otros cirujanos Zebrasoma. Necesita espacio libre para nadar y escondites.",
     "fuentes": [
      "fishbase_zebrasoma_xanthurum",
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas filamentosas",
      "alga marina seca",
      "algas al menos 3 veces por semana"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_zebrasoma_xanthurum",
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C).",
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de LiveAquaria (130 gal). Necesita mucho espacio libre para nadar, buena iluminación y escondites.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 36.7,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 17.8,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia importante entre fuentes: FishBase registra 36.7 cm de longitud total (longitud habitual 10 cm); LiveAquaria indica que los adultos llegan a 10 in (≈ 25.4 cm).",
     "fuentes": [
      "fishbase_zebrasoma_xanthurum",
      "liveaquaria_zebrasoma_xanthurum"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "zanclus_cornutus",
   "nombre_comun": "Ídolo moro",
   "otros_nombres": [
    "Moorish idol",
    "Kihikihi"
   ],
   "nombre_cientifico": "Zanclus cornutus",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/zanclus-cornutus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zanclus-cornutus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Zanclidae",
    "subfamilia": null,
    "aphia_id": 220083,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Chaetodon cornutus Linnaeus, 1758 (combinación original)",
     "Zanclus canescens"
    ],
    "nota": "Es el único miembro de la familia Zanclidae (LiveAquaria).",
    "fuentes": [
     "worms_zanclus_cornutus",
     "fishbase_zanclus_cornutus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas interiores turbias, planicies arrecifales y arrecifes rocosos y coralinos de aguas claras. Suele ir en grupos pequeños de 2 o 3, a veces solo, en parejas o en grandes cardúmenes.",
    "profundidad_m": {
     "min": 0,
     "max": 182,
     "habitual": "5–182 m"
    },
    "distribucion": "Indo-Pacífico, de África oriental a las islas Rapa y Ducie; al norte hasta el sur de Japón y Hawái; al sur hasta Lord Howe. Pacífico oriental: del sur del golfo de California a Perú.",
    "fuentes": [
     "fishbase_zanclus_cornutus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 23.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: en la naturaleza llega a 7 in (≈ 17.8 cm), pero en acuario es más probable 4 in (≈ 10.2 cm).",
    "fuentes": [
     "fishbase_zanclus_cornutus",
     "liveaquaria_zanclus_cornutus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "En la naturaleza come pequeños animales incrustantes (FishBase). En acuario es muy difícil de alimentar: roca viva con algas y esponjas para que se aclimate, y luego alimentos cárnicos picados, misis, artemia enriquecida, espirulina y algas, varias veces al día (LiveAquaria).",
    "fuentes": [
     "fishbase_zanclus_cornutus",
     "liveaquaria_zanclus_cornutus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": null,
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_zanclus_cornutus"
     ]
    },
    "nota": "LiveAquaria no publica temperatura de acuario para esta especie; FishBase indica 24–28 °C en el medio natural."
   },
   "ph": {
    "acuario": null,
    "rango_prudente": null,
    "confianza": "baja",
    "nota": "Ninguna fuente específica de la especie publica un rango de pH. Referencia general para agua salada: 7.8–8.3 (MSD)."
   },
   "salinidad": {
    "acuario": null,
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "baja"
   },
   "volumen_minimo": {
    "litros": 473.1,
    "galones_us": 125,
    "justificacion": "LiveAquaria pide al menos 125 gal por su tamaño, su naturaleza gregaria y su necesidad de espacio para nadar.",
    "fuentes": [
     "liveaquaria_zanclus_cornutus",
     "fishbase_zanclus_cornutus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Muy pacífico y gregario (LiveAquaria). FishBase advierte que, aunque es popular, rara vez sobrevive en acuario. LiveAquaria lo recomienda solo para aficionados expertos y sugiere admirarlo mejor en el mar o en un acuario público.",
    "fuentes": [
     "fishbase_zanclus_cornutus",
     "liveaquaria_zanclus_cornutus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No se describe como territorial. Necesita mucho espacio libre para nadar.",
    "fuentes": [
     "liveaquaria_zanclus_cornutus",
     "fishbase_zanclus_cornutus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_zanclus_cornutus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Solo para aficionados expertos.",
     "Roca viva con algas y esponjas.",
     "Varias comidas al día."
    ],
    "riesgos": [
     "Rara vez sobrevive en acuario (FishBase).",
     "Come pólipos y corales.",
     "Puede amenazar a invertebrados pequeños."
    ],
    "fuentes": [
     "liveaquaria_zanclus_cornutus",
     "fishbase_zanclus_cornutus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 10/03/2015, según FishBase",
    "fuentes": [
     "fishbase_zanclus_cornutus"
    ]
   },
   "fuentes_verificadas": [
    "worms_zanclus_cornutus",
    "fishbase_zanclus_cornutus",
    "liveaquaria_zanclus_cornutus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Ídolo moro",
    "nombre_cientifico": "Zanclus cornutus",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_zanclus_cornutus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "sociable"
     ],
     "descripcion": "Pacífico y gregario; necesita mucho espacio para nadar. Muy difícil de mantener: rara vez sobrevive en acuario. Solo para expertos.",
     "fuentes": [
      "fishbase_zanclus_cornutus",
      "liveaquaria_zanclus_cornutus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "Come pólipos y corales, y también puede amenazar a invertebrados pequeños (LiveAquaria).",
     "fuentes": [
      "liveaquaria_zanclus_cornutus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "pequeños animales incrustantes",
      "esponjas",
      "algas",
      "misis y artemia enriquecida",
      "espirulina"
     ],
     "nota": "FishBase describe una dieta animal; LiveAquaria recomienda en acuario una dieta mixta de alimentos cárnicos y algas.",
     "fuentes": [
      "fishbase_zanclus_cornutus",
      "liveaquaria_zanclus_cornutus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 24,
     "max": 28,
     "nota": "Rango del medio natural (FishBase); ninguna fuente consultada publica un rango para acuario.",
     "fuentes": [
      "fishbase_zanclus_cornutus"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 473.1,
     "galones_us": 125,
     "justificacion": "LiveAquaria pide al menos 125 gal por su tamaño, su naturaleza gregaria y su necesidad de espacio para nadar.",
     "nota": "LiveAquaria no publica datos rápidos de esta especie; la cifra sale de su descripción. Ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_zanclus_cornutus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 23.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 14.0,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria: en la naturaleza llega a 7 in (≈ 17.8 cm), pero en acuario es más probable 4 in (≈ 10.2 cm).",
     "fuentes": [
      "fishbase_zanclus_cornutus",
      "liveaquaria_zanclus_cornutus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "chelmon_rostratus",
   "nombre_comun": "Pez mariposa bandas de cobre",
   "otros_nombres": [
    "Copperband butterflyfish",
    "Beaked coralfish"
   ],
   "nombre_cientifico": "Chelmon rostratus",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/chelmon-rostratus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/chelmon-rostratus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Chaetodontiformes (WoRMS)",
    "familia": "Chaetodontidae",
    "subfamilia": null,
    "aphia_id": 218758,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Chaetodon rostratus Linnaeus, 1758 (combinación original)"
    ],
    "nota": "El orden varía según la fuente: Chaetodontiformes (WoRMS) y Acanthuriformes (FishBase). Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_chelmon_rostratus",
     "fishbase_chelmon_rostratus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Costas rocosas y arrecifes coralinos; también estuarios y arrecifes interiores con limo. Vive solo o en parejas; es territorial y monógamo.",
    "profundidad_m": {
     "min": 1,
     "max": 25
    },
    "distribucion": "Pacífico occidental: del mar de Andamán a las islas Ryukyu y Australia.",
    "fuentes": [
     "fishbase_chelmon_rostratus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 20.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 8 in (≈ 20.3 cm), coherente con FishBase. Vive hasta 10 años.",
    "fuentes": [
     "fishbase_chelmon_rostratus",
     "liveaquaria_chelmon_rostratus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívoro. Usa su hocico largo para buscar alimento en grietas y agujeros. Es útil para controlar la anémona plaga Aiptasia. Es tímido y difícil de alimentar: puede necesitar varios alimentos distintos para empezar a comer.",
    "fuentes": [
     "liveaquaria_chelmon_rostratus"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de LiveAquaria (130 gal), que lo recomienda para arrecifes muy grandes o acuarios comunitarios pacíficos.",
    "fuentes": [
     "liveaquaria_chelmon_rostratus",
     "fishbase_chelmon_rostratus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pacífico, tímido y de alimentación lenta. En la naturaleza es territorial y monógamo, y forma parejas para reproducirse (FishBase). Debe mantenerse solo, sin otros peces mariposa ni peces que lo estresen (LiveAquaria).",
    "fuentes": [
     "fishbase_chelmon_rostratus",
     "liveaquaria_chelmon_rostratus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial (FishBase). Un solo ejemplar por acuario, sin otros peces mariposa.",
    "fuentes": [
     "liveaquaria_chelmon_rostratus",
     "fishbase_chelmon_rostratus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_chelmon_rostratus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Un solo ejemplar, sin otros peces mariposa.",
     "Compañeros pacíficos que no lo estresen.",
     "Acuario muy grande."
    ],
    "riesgos": [
     "Puede picar anémonas y gusanos plumero.",
     "Difícil de alimentar."
    ],
    "fuentes": [
     "liveaquaria_chelmon_rostratus",
     "fishbase_chelmon_rostratus"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "id": "sabellastarte_sp"
      },
      "efecto": "precaucion",
      "motivo": "Puede comer gusanos tubícolas y otros invertebrados pequeños del arrecife.",
      "cita": "they can also eat some desirable reef inhabitants like tubeworms, clams, and other small invertebrates",
      "fuentes": [
       "qualitymarine_chelmon_rostratus_articulo"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "grupo": "almeja"
      },
      "efecto": "precaucion",
      "motivo": "Puede comer almejas.",
      "cita": "they can also eat some desirable reef inhabitants like tubeworms, clams, and other small invertebrates",
      "fuentes": [
       "qualitymarine_chelmon_rostratus_articulo"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "familia": "Chaetodontidae"
      },
      "efecto": "precaucion",
      "motivo": "Los peces mariposa pueden ser agresivos con peces parecidos.",
      "cita": "Butterfly fish can be aggressive towards other similar fish",
      "fuentes": [
       "qualitymarine_chelmon_rostratus_articulo"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 09/10/2009, según FishBase",
    "fuentes": [
     "fishbase_chelmon_rostratus"
    ]
   },
   "fuentes_verificadas": [
    "worms_chelmon_rostratus",
    "fishbase_chelmon_rostratus",
    "liveaquaria_chelmon_rostratus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez mariposa bandas de cobre",
    "nombre_cientifico": "Chelmon rostratus",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial",
      "solitario"
     ],
     "descripcion": "Pacífico y tímido; territorial con su especie y con otros peces mariposa, por lo que se mantiene un solo ejemplar. Difícil de alimentar.",
     "fuentes": [
      "fishbase_chelmon_rostratus",
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Puede picar invertebrados, sobre todo anémonas y gusanos plumero (LiveAquaria).",
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pequeños invertebrados de grietas",
      "anémonas Aiptasia",
      "alimentos cárnicos variados"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie.",
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de LiveAquaria (130 gal), que lo recomienda para arrecifes muy grandes o acuarios comunitarios pacíficos.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 20.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria: 8 in (≈ 20.3 cm), coherente con FishBase. Vive hasta 10 años.",
     "fuentes": [
      "fishbase_chelmon_rostratus",
      "liveaquaria_chelmon_rostratus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "pseudocheilinus_hexataenia",
   "nombre_comun": "Lábrido de seis líneas",
   "otros_nombres": [
    "Sixline wrasse",
    "Sixstripe wrasse"
   ],
   "nombre_cientifico": "Pseudocheilinus hexataenia",
   "autoridad": "(Bleeker, 1857)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/pseudocheilinus-hexataenia.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/pseudocheilinus-hexataenia.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Labriformes (WoRMS)",
    "familia": "Labridae",
    "subfamilia": "Cirrhilabrinae",
    "aphia_id": 208915,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Cheilinus hexataenia Bleeker, 1857 (combinación original)"
    ],
    "nota": "El orden varía según la fuente: Labriformes (WoRMS) y Eupercaria/misc (FishBase). Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_pseudocheilinus_hexataenia",
     "fishbase_pseudocheilinus_hexataenia"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes externos, entre las ramas del coral, y aguas costeras claras con coral denso en crestas o pendientes someras hasta unos 20 m. Suele ir en grupos pequeños y sueltos; es tímido y reservado.",
    "profundidad_m": {
     "min": 1,
     "max": 35,
     "habitual": "4–35 m"
    },
    "distribucion": "Indo-Pacífico: del Mar Rojo a Natal (Sudáfrica) y al este hasta las Tuamotu; al norte hasta las Ryukyu; al sur hasta Lord Howe y las Australes.",
    "fuentes": [
     "fishbase_pseudocheilinus_hexataenia"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 10.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 10 cm; LiveAquaria 3 in (≈ 7.6 cm).",
    "fuentes": [
     "fishbase_pseudocheilinus_hexataenia",
     "liveaquaria_pseudocheilinus_hexataenia"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carnívoro: come sobre todo pequeños crustáceos (FishBase). En acuario busca caracoles piramidélidos (parásitos de almejas), gusanos planos y gusanos de cerdas; se le da carne picada y preparados congelados (LiveAquaria).",
    "fuentes": [
     "fishbase_pseudocheilinus_hexataenia",
     "liveaquaria_pseudocheilinus_hexataenia"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_pseudocheilinus_hexataenia"
     ]
    },
    "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C)."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 227.1,
    "galones_us": 60,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (60 gal). Aunque es pequeño, necesita muchos escondites y roca viva donde buscar alimento.",
    "fuentes": [
     "liveaquaria_pseudocheilinus_hexataenia",
     "fishbase_pseudocheilinus_hexataenia"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Tímido y reservado en la naturaleza (FishBase), pero puede ser agresivo en acuario con lábridos pacíficos y con peces que se intimidan fácilmente (LiveAquaria). El macho intensifica sus colores durante el cortejo.",
    "fuentes": [
     "fishbase_pseudocheilinus_hexataenia",
     "liveaquaria_pseudocheilinus_hexataenia"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita muchos escondites y roca viva. Puede acosar a peces pequeños y tímidos.",
    "fuentes": [
     "liveaquaria_pseudocheilinus_hexataenia",
     "fishbase_pseudocheilinus_hexataenia"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_pseudocheilinus_hexataenia"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Muchos escondites y roca viva.",
     "Evitar lábridos pacíficos y peces tímidos."
    ],
    "riesgos": [
     "Agresión hacia lábridos pacíficos y peces que se intimidan fácilmente."
    ],
    "fuentes": [
     "liveaquaria_pseudocheilinus_hexataenia",
     "fishbase_pseudocheilinus_hexataenia"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/03/2009, según FishBase",
    "fuentes": [
     "fishbase_pseudocheilinus_hexataenia"
    ]
   },
   "fuentes_verificadas": [
    "worms_pseudocheilinus_hexataenia",
    "fishbase_pseudocheilinus_hexataenia",
    "liveaquaria_pseudocheilinus_hexataenia",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Lábrido de seis líneas",
    "nombre_cientifico": "Pseudocheilinus hexataenia",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Tímido en la naturaleza, pero puede ser agresivo con lábridos pacíficos y peces que se intimidan fácilmente. Necesita muchos escondites.",
     "fuentes": [
      "fishbase_pseudocheilinus_hexataenia",
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife y útil contra plagas de la roca viva; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pequeños crustáceos",
      "caracoles piramidélidos",
      "gusanos planos y de cerdas",
      "carne picada"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_pseudocheilinus_hexataenia",
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C).",
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 227.1,
     "galones_us": 60,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (60 gal). Aunque es pequeño, necesita muchos escondites y roca viva donde buscar alimento.",
     "nota": "Diferencia dentro de LiveAquaria: sus datos rápidos indican 60 gal y su descripción, 30 gal o más. Se adopta la cifra mayor. Ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 10.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": null,
      "max": 5.1,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 10 cm; LiveAquaria 3 in (≈ 7.6 cm).",
     "fuentes": [
      "fishbase_pseudocheilinus_hexataenia",
      "liveaquaria_pseudocheilinus_hexataenia"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "acanthurus_olivaceus",
   "nombre_comun": "Cirujano orange shoulder",
   "otros_nombres": [
    "Orangeshoulder tang",
    "Orangespot surgeonfish",
    "Orange-epaulette surgeonfish"
   ],
   "nombre_cientifico": "Acanthurus olivaceus",
   "autoridad": "Bloch & Schneider, 1801",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-olivaceus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-olivaceus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Acanthurinae",
    "aphia_id": 219625,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Acanthurus chrysosoma Bleeker, 1857",
     "Acanthurus humeralis Valenciennes"
    ],
    "fuentes": [
     "worms_acanthurus_olivaceus",
     "fishbase_acanthurus_olivaceus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes externos sobre roca desnuda o mezcla de cascajo y arena, de 9 a al menos 46 m. Los juveniles viven en bahías y lagunas protegidas desde 3 m. Los adultos van solos o en cardúmenes.",
    "profundidad_m": {
     "min": 3,
     "max": 46,
     "habitual": "9–46 m"
    },
    "distribucion": "Pacífico: de las islas Christmas y Cocos-Keeling (Índico oriental) a Hawái y las Tuamotu; al norte hasta Japón; al sur hasta Lord Howe. En el Índico lo reemplaza Acanthurus tennenti.",
    "fuentes": [
     "fishbase_acanthurus_olivaceus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 35.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria: 14 in (≈ 35.6 cm), coherente con FishBase. Vive hasta 33 años. El juvenil es amarillo; el adulto es gris con una franja naranja sobre la aleta pectoral.",
    "fuentes": [
     "fishbase_acanthurus_olivaceus",
     "liveaquaria_acanthurus_olivaceus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Herbívoro: en la naturaleza come la película de detritos, diatomeas y algas filamentosas finas de la superficie (FishBase). En acuario necesita abundantes algas marinas, al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_olivaceus",
     "liveaquaria_acanthurus_olivaceus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_acanthurus_olivaceus"
     ]
    },
    "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C)."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal). Es un cirujano grande (35 cm) que necesita mucho espacio libre para nadar.",
    "fuentes": [
     "liveaquaria_acanthurus_olivaceus",
     "fishbase_acanthurus_olivaceus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "LiveAquaria lo clasifica como semiagresivo, aunque indica que no es agresivo con otros cirujanos; para tener varios, recomienda añadir un juvenil a un acuario con un adulto. En la naturaleza va solo o en cardúmenes (FishBase).",
    "fuentes": [
     "fishbase_acanthurus_olivaceus",
     "liveaquaria_acanthurus_olivaceus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No se describe como agresivo con otros cirujanos. Necesita espacio libre para nadar.",
    "fuentes": [
     "liveaquaria_acanthurus_olivaceus",
     "fishbase_acanthurus_olivaceus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_acanthurus_olivaceus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario muy grande.",
     "Para varios ejemplares, añadir un juvenil a un acuario con un adulto.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Necesita mucho espacio: en acuarios pequeños no tiene sitio para nadar."
    ],
    "fuentes": [
     "liveaquaria_acanthurus_olivaceus",
     "fishbase_acanthurus_olivaceus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 04/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_olivaceus"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_olivaceus",
    "fishbase_acanthurus_olivaceus",
    "liveaquaria_acanthurus_olivaceus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano orange shoulder",
    "nombre_cientifico": "Acanthurus olivaceus",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria lo clasifica como semiagresivo, pero indica que no es agresivo con otros cirujanos.",
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "En la naturaleza va solo o en cardúmenes. No suele ser agresivo con otros cirujanos. Necesita mucho espacio para nadar.",
     "fuentes": [
      "fishbase_acanthurus_olivaceus",
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "detritos",
      "diatomeas",
      "algas filamentosas finas",
      "alga marina seca"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_acanthurus_olivaceus",
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (24 °C).",
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal). Es un cirujano grande (35 cm) que necesita mucho espacio libre para nadar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 35.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 20.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria: 14 in (≈ 35.6 cm), coherente con FishBase. Vive hasta 33 años. El juvenil es amarillo; el adulto es gris con una franja naranja sobre la aleta pectoral.",
     "fuentes": [
      "fishbase_acanthurus_olivaceus",
      "liveaquaria_acanthurus_olivaceus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "ostracion_cubicum",
   "nombre_comun": "Pez cofre amarillo",
   "otros_nombres": [
    "Yellow boxfish",
    "Cubicus boxfish",
    "Polka dot boxfish"
   ],
   "nombre_cientifico": "Ostracion cubicum",
   "autoridad": "Linnaeus, 1758",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/ostracion-cubicum.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/ostracion-cubicum.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Tetraodontiformes",
    "familia": "Ostraciidae",
    "subfamilia": null,
    "aphia_id": 403462,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Ostracion cubicus Linnaeus, 1758 (grafía no aceptada)",
     "Ostracion argus Rüppell, 1828",
     "Ostracion tuberculatus Linnaeus, 1758"
    ],
    "nota": "El nombre aceptado es Ostracion cubicum; «cubicus», muy usado en acuariofilia, es una grafía no aceptada (WoRMS).",
    "fuentes": [
     "worms_ostracion_cubicum",
     "fishbase_ostracion_cubicum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas y arrecifes externos semiprotegidos. Los juveniles viven entre corales Acropora y se esconden en grietas estrechas. Es solitario; se reproduce en harenes de un macho y 2–4 hembras.",
    "profundidad_m": {
     "min": 1,
     "max": 280,
     "habitual": "1–50 m"
    },
    "distribucion": "Indo-Pacífico: golfo Pérsico, Mar Rojo y África oriental hasta Hawái y las Tuamotu; al norte hasta las Ryukyu; al sur hasta Lord Howe. También en la costa sur de Sudáfrica.",
    "fuentes": [
     "fishbase_ostracion_cubicum"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 45.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 45 cm; LiveAquaria 20 in (≈ 50.8 cm). El juvenil es amarillo con puntos y el adulto se vuelve marrón.",
    "fuentes": [
     "fishbase_ostracion_cubicum",
     "liveaquaria_ostracion_cubicum"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Omnívoro: en la naturaleza come algas con microorganismos, invertebrados, moluscos, esponjas, poliquetos, crustáceos, foraminíferos y peces (FishBase). En acuario, al principio artemia viva o larvas de mosquito; después calamar, almejas y mejillones picados, y preparados herbívoros (LiveAquaria).",
    "fuentes": [
     "fishbase_ostracion_cubicum",
     "liveaquaria_ostracion_cubicum"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 946.2,
    "galones_us": 250,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (250 gal). Es un pez grande (45–50 cm) y difícil de mantener.",
    "fuentes": [
     "liveaquaria_ostracion_cubicum",
     "fishbase_ostracion_cubicum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Solitario (FishBase). Muy difícil de mantener: solo para los aficionados más experimentados. Si se estresa libera ostracitoxina por sus glándulas mucosas, un veneno que puede matar muy rápido a los demás peces del acuario (LiveAquaria).",
    "fuentes": [
     "fishbase_ostracion_cubicum",
     "liveaquaria_ostracion_cubicum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Solitario. Los juveniles se esconden en grietas estrechas.",
    "fuentes": [
     "liveaquaria_ostracion_cubicum",
     "fishbase_ostracion_cubicum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_ostracion_cubicum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Solo para aficionados expertos.",
     "Acuario muy grande y sin fuentes de estrés."
    ],
    "riesgos": [
     "Libera ostracitoxina al estresarse o morir y puede matar a todo el acuario.",
     "Mordisquea gusanos tubícolas."
    ],
    "fuentes": [
     "liveaquaria_ostracion_cubicum",
     "fishbase_ostracion_cubicum"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 18/08/2023, según FishBase",
    "otros": "FishBase lo clasifica como inofensivo para las personas, pero LiveAquaria advierte que es venenoso cuando se estresa o muere.",
    "fuentes": [
     "fishbase_ostracion_cubicum"
    ]
   },
   "fuentes_verificadas": [
    "worms_ostracion_cubicum",
    "fishbase_ostracion_cubicum",
    "liveaquaria_ostracion_cubicum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez cofre amarillo",
    "nombre_cientifico": "Ostracion cubicum",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "solitario"
     ],
     "descripcion": "Solitario y muy difícil de mantener (solo expertos). Si se estresa o muere libera ostracitoxina, un veneno que puede matar rápidamente a los demás peces.",
     "fuentes": [
      "fishbase_ostracion_cubicum",
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "Los datos rápidos de LiveAquaria lo marcan como no apto para arrecife, y su descripción advierte que suele mordisquear gusanos tubícolas.",
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "algas",
      "invertebrados y moluscos",
      "esponjas y poliquetos",
      "calamar, almejas y mejillones picados"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_ostracion_cubicum",
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura para esta especie.",
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 946.2,
     "galones_us": 250,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (250 gal). Es un pez grande (45–50 cm) y difícil de mantener.",
     "nota": "Diferencia dentro de LiveAquaria: sus datos rápidos indican 250 gal y su descripción, un mínimo de 125 gal. Se adopta la cifra mayor. Ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 45.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 12.7,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 45 cm; LiveAquaria 20 in (≈ 50.8 cm). El juvenil es amarillo con puntos y el adulto se vuelve marrón.",
     "fuentes": [
      "fishbase_ostracion_cubicum",
      "liveaquaria_ostracion_cubicum"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "acanthurus_bahianus",
   "nombre_comun": "Cirujano de Bahía",
   "otros_nombres": [
    "Ocean surgeon",
    "Ocean tang",
    "Barber surgeonfish",
    "Cirujano pardo"
   ],
   "nombre_cientifico": "Acanthurus bahianus",
   "autoridad": "Castelnau, 1855",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-bahianus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-bahianus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Acanthurinae",
    "aphia_id": 159578,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Hepatus bahianus",
     "Teuthis bahianus"
    ],
    "fuentes": [
     "worms_acanthurus_bahianus",
     "fishbase_acanthurus_bahianus"
    ],
    "confianza": "alta",
    "nota": "Su nombre viene de Bahía (Brasil). Hay desacuerdo taxonómico: FishBase considera a Acanthurus tractus (Atlántico occidental norte) una especie hermana distinta (Bernal y Rocha, 2011) y limita A. bahianus al Atlántico sur y central; WoRMS sigue usando A. bahianus para todo el Atlántico occidental."
   },
   "habitat": {
    "texto": "Fondos someros con formaciones coralinas o rocosas (WoRMS). Especie diurna asociada a arrecifes (FishBase).",
    "profundidad_m": {
     "min": 2,
     "max": 80
    },
    "distribucion": "Según FishBase: costa de Brasil, del Parcel Manuel Luiz a Santa Catarina, con las islas oceánicas de Fernando de Noronha, Atol das Rocas y Trindade, además de las islas Ascensión y Santa Elena. WoRMS le da una distribución más amplia: de Massachusetts (EE. UU.) y Bermudas al golfo de México y Brasil.",
    "fuentes": [
     "fishbase_acanthurus_bahianus",
     "worms_acanthurus_bahianus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 14.6,
    "tipo": "longitud estándar",
    "contraste": "Diferencia importante entre fuentes: FishBase registra 14.6 cm de longitud estándar; Quality Marine indica que puede llegar a casi 14 in (≈ 35.6 cm). La diferencia puede deberse a la confusión taxonómica con A. tractus.",
    "fuentes": [
     "fishbase_acanthurus_bahianus",
     "qualitymarine_acanthurus_bahianus"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Herbívoro: se alimenta de algas (WoRMS). En acuario, Quality Marine recomienda una dieta variada de alimentos a base de algas y cárnicos.",
    "fuentes": [
     "worms_acanthurus_bahianus",
     "qualitymarine_acanthurus_bahianus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 1135.5,
    "galones_us": 300,
    "justificacion": "Quality Marine recomienda un acuario mínimo de 300 gal: los cirujanos Acanthurus adultos se vuelven grandes y necesitan mucho espacio para nadar y roca para pastar y esconderse.",
    "fuentes": [
     "qualitymarine_acanthurus_bahianus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Diurno (FishBase). Quality Marine lo describe como social, pero advierte que los cirujanos Acanthurus pueden ser agresivos con cirujanos de forma similar. Tiene una espina muy afilada junto a la cola. Es poco común en el comercio de acuarios.",
    "fuentes": [
     "fishbase_acanthurus_bahianus",
     "qualitymarine_acanthurus_bahianus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Agresivo con cirujanos de forma similar. Necesita roca para pastar y esconderse.",
    "fuentes": [
     "qualitymarine_acanthurus_bahianus",
     "fishbase_acanthurus_bahianus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "qualitymarine_acanthurus_bahianus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario muy grande con espacio para nadar.",
     "Dieta variada de algas y alimentos cárnicos.",
     "Evitar cirujanos de forma similar."
    ],
    "riesgos": [
     "Espina caudal muy afilada: manipular con cuidado (Quality Marine).",
     "Agresión hacia cirujanos de forma similar.",
     "Puede picar invertebrados si está mal alimentado."
    ],
    "fuentes": [
     "qualitymarine_acanthurus_bahianus",
     "fishbase_acanthurus_bahianus"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "familia": "Acanthuridae"
      },
      "efecto": "precaucion",
      "motivo": "La fuente indica que los cirujanos Acanthurus pueden ser agresivos con cirujanos de forma parecida.",
      "cita": "Acanthurus Tangs have been known to be aggressive towards similarly shaped Tangs.",
      "nota": "La fuente habla de cirujanos «de forma parecida»; se aplica a toda la familia como precaución, no como incompatibilidad.",
      "fuentes": [
       "qualitymarine_acanthurus_bahianus"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_bahianus"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_bahianus",
    "fishbase_acanthurus_bahianus",
    "qualitymarine_acanthurus_bahianus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano de Bahía",
    "nombre_cientifico": "Acanthurus bahianus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "Clasificación de AIRI a partir de Quality Marine: social, pero agresivo con cirujanos de forma similar. La fuente no da una categoría de temperamento.",
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable",
      "territorial"
     ],
     "descripcion": "Social y diurno, pero puede ser agresivo con cirujanos de forma parecida. Tiene una espina afilada junto a la cola: manipular con cuidado.",
     "fuentes": [
      "fishbase_acanthurus_bahianus",
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Se considera apto para arrecife, pero si no está bien alimentado puede picar invertebrados pequeños, móviles o sésiles (Quality Marine).",
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "alimentos a base de algas",
      "alimentos cárnicos marinos"
     ],
     "nota": null,
     "fuentes": [
      "worms_acanthurus_bahianus",
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "FishBase no indica rango de temperatura; el rango es de Quality Marine.",
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 1135.5,
     "galones_us": 300,
     "justificacion": "Quality Marine recomienda un acuario mínimo de 300 gal: los cirujanos Acanthurus adultos se vuelven muy grandes y necesitan mucho espacio para nadar y roca para pastar y esconderse.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 14.6,
     "medida": "longitud estándar",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Diferencia importante entre fuentes: FishBase registra 14.6 cm de longitud estándar; Quality Marine indica que puede llegar a casi 14 in (≈ 35.6 cm). La diferencia puede deberse a la confusión taxonómica con A. tractus.",
     "fuentes": [
      "fishbase_acanthurus_bahianus",
      "qualitymarine_acanthurus_bahianus"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "synchiropus_splendidus",
   "nombre_comun": "Mandarín",
   "otros_nombres": [
    "Mandarinfish",
    "Green mandarin",
    "Gobio mandarín (nombre común incorrecto)"
   ],
   "nombre_cientifico": "Synchiropus splendidus",
   "autoridad": "(Herre, 1927)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/synchiropus-splendidus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/synchiropus-splendidus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Callionymiformes",
    "familia": "Callionymidae",
    "subfamilia": null,
    "aphia_id": 273264,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Callionymus splendidus Herre, 1927 (combinación original)",
     "Pterosynchiropus splendidus",
     "Neosynchiropus splendidus"
    ],
    "nota": "Aunque en acuariofilia se le llama «gobio mandarín», no es un gobio: pertenece a los dragoncillos (familia Callionymidae).",
    "fuentes": [
     "worms_synchiropus_splendidus",
     "fishbase_synchiropus_splendidus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas protegidas someras y arrecifes costeros, sobre fondos limosos con coral y cascajo. Suele vivir en grupos pequeños repartidos en un área reducida.",
    "profundidad_m": {
     "min": 1,
     "max": 18
    },
    "distribucion": "Pacífico occidental: de las islas Ryukyu a Australia.",
    "fuentes": [
     "fishbase_synchiropus_splendidus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 7.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase registra un máximo de 7 cm de longitud total, pero LiveAquaria vende ejemplares de hasta 3 in (≈ 7.6 cm).",
    "fuentes": [
     "fishbase_synchiropus_splendidus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carnívoro: en acuario come artemia viva enriquecida, gusanos negros vivos y presas naturales de la roca viva y la arena viva (LiveAquaria).",
    "fuentes": [
     "liveaquaria_synchiropus_splendidus"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_synchiropus_splendidus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura; el rango de acuario es de Quality Marine (LiveAquaria no publica datos rápidos de esta especie)."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_synchiropus_splendidus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_synchiropus_splendidus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "LiveAquaria pide un acuario bien establecido de 30 gal o más, con roca viva, arena viva y muchos escondites, porque se alimenta de presas que viven en ellos. Quality Marine también recomienda 30 gal o más.",
    "fuentes": [
     "liveaquaria_synchiropus_splendidus",
     "qualitymarine_synchiropus_splendidus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "No es muy agresivo con otros peces, salvo con los de su especie (LiveAquaria). Se ha reproducido en acuario (FishBase y LiveAquaria).",
    "fuentes": [
     "fishbase_synchiropus_splendidus",
     "liveaquaria_synchiropus_splendidus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Agresivo con su propia especie. Necesita muchos escondites.",
    "fuentes": [
     "liveaquaria_synchiropus_splendidus",
     "fishbase_synchiropus_splendidus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_synchiropus_splendidus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario bien establecido con roca viva y arena viva.",
     "Un solo ejemplar o una pareja."
    ],
    "riesgos": [
     "Puede morir de hambre si el acuario no tiene suficientes presas vivas.",
     "Agresión hacia otros mandarines."
    ],
    "fuentes": [
     "liveaquaria_synchiropus_splendidus",
     "fishbase_synchiropus_splendidus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 12/10/2018, según FishBase",
    "fuentes": [
     "fishbase_synchiropus_splendidus"
    ]
   },
   "fuentes_verificadas": [
    "worms_synchiropus_splendidus",
    "fishbase_synchiropus_splendidus",
    "liveaquaria_synchiropus_splendidus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "qualitymarine_synchiropus_splendidus"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Mandarín",
    "nombre_cientifico": "Synchiropus splendidus",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": "LiveAquaria no publica datos rápidos; su descripción indica que no es muy agresivo salvo con su especie.",
     "fuentes": [
      "liveaquaria_synchiropus_splendidus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial"
     ],
     "descripcion": "Pacífico con otros peces, pero no con los de su especie. Necesita un acuario maduro con mucha roca viva y arena viva donde cazar presas pequeñas.",
     "fuentes": [
      "fishbase_synchiropus_splendidus",
      "liveaquaria_synchiropus_splendidus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo describe como moderadamente resistente en acuarios de arrecife si recibe cuidados especiales.",
     "fuentes": [
      "liveaquaria_synchiropus_splendidus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "presas vivas de la roca y la arena (pequeños crustáceos)",
      "artemia viva enriquecida",
      "gusanos negros vivos"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_synchiropus_splendidus"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine; FishBase no indica temperatura.",
     "fuentes": [
      "qualitymarine_synchiropus_splendidus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "LiveAquaria pide un acuario bien establecido de 30 gal o más, con roca viva, arena viva y muchos escondites, porque se alimenta de presas que viven en ellos.",
     "nota": "LiveAquaria no publica datos rápidos de esta especie; la cifra sale de su descripción.",
     "fuentes": [
      "liveaquaria_synchiropus_splendidus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 7.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 7.6,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase registra un máximo de 7 cm de longitud total, pero LiveAquaria vende ejemplares de hasta 3 in (≈ 7.6 cm).",
     "fuentes": [
      "fishbase_synchiropus_splendidus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "valenciennea_sexguttata",
   "nombre_comun": "Gobio arenero de 6 puntos",
   "otros_nombres": [
    "Sixspot goby",
    "Sleeper blue dot goby",
    "Ladder goby"
   ],
   "nombre_cientifico": "Valenciennea sexguttata",
   "autoridad": "(Valenciennes, 1837)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/valenciennea-sexguttata.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/valenciennea-sexguttata.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Gobiiformes",
    "familia": "Gobiidae",
    "subfamilia": "Gobiinae",
    "aphia_id": 219598,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Eleotris sexguttata Valenciennes, 1837 (combinación original)",
     "Eleotriodes sexguttatus"
    ],
    "fuentes": [
     "worms_valenciennea_sexguttata",
     "fishbase_valenciennea_sexguttata"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas limosas o arenosas de lagunas y bahías. Suele vivir en pareja en una madriguera bajo las rocas; en lagunas de atolones forma agregaciones sobre grandes áreas.",
    "profundidad_m": {
     "min": 3,
     "max": 25
    },
    "distribucion": "Indo-Pacífico: Mar Rojo, golfo Pérsico y África oriental hasta Samoa; al norte hasta Yaeyama y Ryukyu; al sur hasta Queensland (Australia).",
    "fuentes": [
     "fishbase_valenciennea_sexguttata"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 14.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria indica 5½ in (≈ 14.0 cm), igual que FishBase.",
    "fuentes": [
     "fishbase_valenciennea_sexguttata",
     "liveaquaria_valenciennea_sexguttata"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívoro: filtra la arena a bocados y come los organismos que viven en ella. En acuario, artemia y misis vivas o congeladas, gusanos negros vivos y preparados para carnívoros, con frecuencia (LiveAquaria).",
    "fuentes": [
     "liveaquaria_valenciennea_sexguttata"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "media"
    },
    "medio_natural": {
     "min_c": 22,
     "max_c": 28,
     "fuentes": [
      "fishbase_valenciennea_sexguttata"
     ]
    },
    "nota": "Rango del medio natural según la fuente biológica."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal), que pide arena viva como sustrato y un refugio poblado conectado para que tenga alimento.",
    "fuentes": [
     "liveaquaria_valenciennea_sexguttata"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Monógamo: suele vivir en pareja en una madriguera (FishBase). Rara vez es agresivo con otros peces, pero es territorial y pelea con los de su especie salvo que sean pareja (LiveAquaria).",
    "fuentes": [
     "fishbase_valenciennea_sexguttata",
     "liveaquaria_valenciennea_sexguttata"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial; excava una madriguera bajo las rocas.",
    "fuentes": [
     "liveaquaria_valenciennea_sexguttata",
     "fishbase_valenciennea_sexguttata"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_valenciennea_sexguttata"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Arena viva como sustrato.",
     "Un solo ejemplar o una pareja.",
     "Refugio con alimento vivo."
    ],
    "riesgos": [
     "Puede pasar hambre en acuarios sin fauna en la arena.",
     "Pelea con otros de su especie."
    ],
    "fuentes": [
     "liveaquaria_valenciennea_sexguttata",
     "fishbase_valenciennea_sexguttata"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 20/06/2017, según FishBase",
    "fuentes": [
     "fishbase_valenciennea_sexguttata"
    ]
   },
   "fuentes_verificadas": [
    "worms_valenciennea_sexguttata",
    "fishbase_valenciennea_sexguttata",
    "liveaquaria_valenciennea_sexguttata",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Gobio arenero de 6 puntos",
    "nombre_cientifico": "Valenciennea sexguttata",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial"
     ],
     "descripcion": "Pacífico con otros peces, territorial con los de su especie salvo en pareja. Vive en una madriguera bajo las rocas y remueve la arena.",
     "fuentes": [
      "fishbase_valenciennea_sexguttata",
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "organismos de la arena",
      "artemia y misis",
      "gusanos negros vivos"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal), que pide arena viva como sustrato y un refugio poblado conectado para que tenga alimento.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 14.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 5½ in (≈ 14.0 cm), igual que FishBase.",
     "fuentes": [
      "fishbase_valenciennea_sexguttata",
      "liveaquaria_valenciennea_sexguttata"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "linckia_laevigata",
   "nombre_comun": "Estrella Linckia azul",
   "otros_nombres": [
    "Blue linckia",
    "Blue sea star",
    "Comet sea star"
   ],
   "nombre_cientifico": "Linckia laevigata",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "estrella de mar",
   "imagen": {
    "archivo": "imagenes/linckia-laevigata.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/linckia-laevigata.jpg"
   },
   "taxonomia": {
    "clase": "Asteroidea",
    "orden": "Valvatida",
    "familia": "Ophidiasteridae",
    "subfamilia": null,
    "aphia_id": 207610,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Asterias laevigata Linnaeus, 1758 (combinación original)",
     "Ophidiaster laevigatus"
    ],
    "fuentes": [
     "worms_linckia_laevigata",
     "sealifebase_linckia_laevigata"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas someras del arrecife sobre roca, coral muerto o cascajo, y en la pendiente arrecifal entre esponjas, macroalgas y pastos marinos. Los juveniles se esconden bajo corales y rocas.",
    "profundidad_m": {
     "min": 0,
     "max": 60
    },
    "distribucion": "Indo-Pacífico.",
    "fuentes": [
     "sealifebase_linckia_laevigata"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 40.0,
    "tipo": "diámetro",
    "contraste": "Diferencia entre fuentes: SeaLifeBase 40 cm de diámetro; LiveAquaria 1 pie (≈ 30.5 cm).",
    "fuentes": [
     "sealifebase_linckia_laevigata",
     "liveaquaria_linckia_laevigata"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Omnívora: come detritos, pequeños invertebrados de las alfombras de algas y animales muertos; probablemente también algas cespitosas y película bacteriana (SeaLifeBase). En acuario se puede complementar con trozos de almeja o tabletas (LiveAquaria).",
    "fuentes": [
     "sealifebase_linckia_laevigata",
     "liveaquaria_linckia_laevigata"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_linckia_laevigata"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_linckia_laevigata"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 94.6,
    "galones_us": 25,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 25 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_linckia_laevigata"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Generalmente solitaria, pero tolera otras estrellas y peces tranquilos. Muy sensible a cambios de oxígeno, salinidad y pH; no tolera el cobre; nunca debe exponerse al aire. Puede portar el caracol parásito Thyca crystallina (LiveAquaria).",
    "fuentes": [
     "sealifebase_linckia_laevigata",
     "liveaquaria_linckia_laevigata"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. De juvenil se esconde en cuevas pequeñas; necesita escondites en la roca y sustrato de arena o cascajo bien iluminado.",
    "fuentes": [
     "liveaquaria_linckia_laevigata",
     "sealifebase_linckia_laevigata"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_linckia_laevigata"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario maduro y estable; solo para expertos.",
     "Aclimatación por goteo, sin exponerla al aire.",
     "Revisar si porta el caracol parásito Thyca crystallina."
    ],
    "riesgos": [
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo.",
     "Muere con facilidad si los parámetros del agua cambian."
    ],
    "fuentes": [
     "liveaquaria_linckia_laevigata",
     "sealifebase_linckia_laevigata"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_linckia_laevigata"
    ]
   },
   "fuentes_verificadas": [
    "worms_linckia_laevigata",
    "sealifebase_linckia_laevigata",
    "liveaquaria_linckia_laevigata",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_linckia_laevigata"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Estrella Linckia azul",
    "nombre_cientifico": "Linckia laevigata",
    "grupo": "estrella de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "solitario"
     ],
     "descripcion": "Solitaria y pacífica. Muy delicada (solo para expertos): no tolera cambios bruscos del agua ni el cobre, y no debe sacarse del agua.",
     "fuentes": [
      "sealifebase_linckia_laevigata",
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria la considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "película de microorganismos y algas",
      "detritos",
      "pequeños invertebrados",
      "trozos de almeja (suplemento)"
     ],
     "nota": null,
     "fuentes": [
      "sealifebase_linckia_laevigata",
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 94.6,
     "galones_us": 25,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 25 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_linckia_laevigata"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 40.0,
     "medida": "diámetro",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 5.1,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: SeaLifeBase 40 cm de diámetro; LiveAquaria 1 pie (≈ 30.5 cm).",
     "fuentes": [
      "sealifebase_linckia_laevigata",
      "liveaquaria_linckia_laevigata"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "fromia_milleporella",
   "nombre_comun": "Estrella Fromia naranja",
   "otros_nombres": [
    "Red Fromia sea star",
    "Red sea star"
   ],
   "nombre_cientifico": "Fromia milleporella",
   "autoridad": "(Lamarck, 1816)",
   "grupo": "estrella de mar",
   "imagen": {
    "archivo": "imagenes/fromia-milleporella.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "especie_confirmada": false,
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real. La especie de la imagen no está confirmada: sus brazos largos y finos se parecen más a Echinaster que a Fromia milleporella. Se usa por decisión del responsable mientras se consigue otra.",
    "ruta_web": "fichas/imagenes/fromia-milleporella.jpg"
   },
   "taxonomia": {
    "clase": "Asteroidea",
    "orden": "Valvatida",
    "familia": "Goniasteridae",
    "subfamilia": null,
    "aphia_id": 213299,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Asterias milleporella Lamarck, 1816 (combinación original)",
     "Fromia pistoria",
     "Scytaster milleporellus"
    ],
    "nota": "Quality Marine la describe de color rojo a rojo anaranjado. SeaLifeBase y WoRMS la sitúan en la familia Goniasteridae.",
    "fuentes": [
     "worms_fromia_milleporella",
     "sealifebase_fromia_milleporella"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónica, en aguas tropicales someras (SeaLifeBase). Quality Marine la sitúa en aguas someras del Indo-Pacífico, incluidos el Mar Rojo y el océano Índico.",
    "profundidad_m": {
     "min": 0,
     "max": 73,
     "habitual": "0–30 m (WoRMS)"
    },
    "distribucion": "Indo-Pacífico occidental.",
    "fuentes": [
     "sealifebase_fromia_milleporella"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 15.2,
    "tipo": "diámetro",
    "contraste": "SeaLifeBase no indica tamaño máximo; Quality Marine indica que llega a unas 6 in (≈ 15.2 cm).",
    "fuentes": [
     "sealifebase_fromia_milleporella",
     "qualitymarine_fromia_milleporella"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Detritívora y carroñera: come materia orgánica, algas y partículas pequeñas del sustrato y la roca viva. Si falta alimento natural, se le dan pellets de camarón que se hundan o trocitos de pescado o mejillón (Quality Marine). SeaLifeBase la describe como comedora de depósitos.",
    "fuentes": [
     "sealifebase_fromia_milleporella",
     "qualitymarine_fromia_milleporella"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_fromia_milleporella"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_fromia_milleporella"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 37.9,
    "galones_us": 10,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_fromia_milleporella"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pacífica. Puede regenerar un brazo dañado. Sensible a los cambios de parámetros y al cobre (Quality Marine).",
    "fuentes": [
     "sealifebase_fromia_milleporella",
     "qualitymarine_fromia_milleporella"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. Necesita un lecho profundo de arena y espacio abierto.",
    "fuentes": [
     "qualitymarine_fromia_milleporella",
     "sealifebase_fromia_milleporella"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "qualitymarine_fromia_milleporella"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario bien establecido, con lecho profundo de arena.",
     "Alimento suplementario si no hay suficiente alimento natural."
    ],
    "riesgos": [
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "qualitymarine_fromia_milleporella",
     "sealifebase_fromia_milleporella"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_fromia_milleporella"
    ]
   },
   "fuentes_verificadas": [
    "worms_fromia_milleporella",
    "sealifebase_fromia_milleporella",
    "qualitymarine_fromia_milleporella",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_fromia_milleporella"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Estrella Fromia naranja",
    "nombre_cientifico": "Fromia milleporella",
    "grupo": "estrella de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífica y apta para arrecife. Necesita un acuario bien establecido con mucho alimento natural en la roca y la arena.",
     "fuentes": [
      "sealifebase_fromia_milleporella",
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Quality Marine la considera generalmente apta para arrecife y pacífica.",
     "fuentes": [
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "materia orgánica y detritos",
      "algas",
      "pellets de camarón (suplemento)",
      "trocitos de pescado o mejillón"
     ],
     "nota": null,
     "fuentes": [
      "sealifebase_fromia_milleporella",
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 37.9,
     "galones_us": 10,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial. La página de Saltwaterfish vende la estrella como Fromia sp., sin indicar la especie.",
     "fuentes": [
      "saltwaterfish_fromia_milleporella"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 15.2,
     "medida": "diámetro",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño máximo; Quality Marine indica que llega a unas 6 in (≈ 15.2 cm).",
     "fuentes": [
      "sealifebase_fromia_milleporella",
      "qualitymarine_fromia_milleporella"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "fromia_monilis",
   "nombre_comun": "Estrella mosaico",
   "otros_nombres": [
    "Tile sea star",
    "Marble starfish",
    "Peppermint sea star"
   ],
   "nombre_cientifico": "Fromia monilis",
   "autoridad": "Perrier, 1869",
   "grupo": "estrella de mar",
   "imagen": {
    "archivo": "imagenes/fromia-monilis.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/fromia-monilis.jpg"
   },
   "taxonomia": {
    "clase": "Asteroidea",
    "orden": "Valvatida",
    "familia": "Goniasteridae",
    "subfamilia": null,
    "aphia_id": 213301,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Scytaster monilis Perrier, 1869 (combinación original)",
     "Fromia japonica Perrier, 1881",
     "Fromia major Koehler, 1895"
    ],
    "nota": "LiveAquaria la sitúa en la familia Ophidiasteridae; WoRMS y SeaLifeBase, en Goniasteridae. Se toma WoRMS como referencia. LiveAquaria la vende como «Tile Sea Star» o «Marble Starfish».",
    "fuentes": [
     "worms_fromia_monilis",
     "sealifebase_fromia_monilis"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas someras del arrecife, de 1 a 35 m, sobre todo pendientes arrecifales de fondo rocoso (SeaLifeBase). LiveAquaria indica que vive sobre sustratos arenosos y rocas, y a veces trepa sobre anémonas.",
    "profundidad_m": {
     "min": 0,
     "max": 51,
     "habitual": "1–35 m"
    },
    "distribucion": "Indo-Pacífico occidental, de las islas Andamán a Australia y Japón (SeaLifeBase); WoRMS también la registra en el Mar Rojo.",
    "fuentes": [
     "sealifebase_fromia_monilis",
     "worms_fromia_monilis",
     "liveaquaria_fromia_monilis"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 12.7,
    "tipo": "diámetro",
    "contraste": "Diferencia entre fuentes: SeaLifeBase no indica tamaño; LiveAquaria 5 in (≈ 12.7 cm); Saltwaterfish 6 in (≈ 15.2 cm) para una Fromia sp.",
    "fuentes": [
     "liveaquaria_fromia_monilis"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Omnívora: come detritos, esponjas incrustantes y pequeños invertebrados (SeaLifeBase). En acuario busca constantemente microorganismos y detritos en la roca viva; se recomienda complementar con trocitos de camarón, mejillón o alimento en escamas (LiveAquaria).",
    "fuentes": [
     "sealifebase_fromia_monilis",
     "liveaquaria_fromia_monilis"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 56.8,
    "galones_us": 15,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 15 Gallons») para su «Marble Starfish: Red», vendida como Fromia sp. LiveAquaria no publica litraje.",
    "fuentes": [
     "saltwaterfish_fromia_monilis"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Busca alimento constantemente en la roca viva. Suele vivir sola, pero tolera a otras de su especie si el acuario es lo bastante grande (LiveAquaria).",
    "fuentes": [
     "liveaquaria_fromia_monilis"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. Necesita abundante roca viva donde buscar alimento.",
    "fuentes": [
     "liveaquaria_fromia_monilis"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_fromia_monilis",
     "saltwaterfish_fromia_monilis"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario maduro con abundante roca viva.",
     "Aclimatación por goteo, sin exponerla al aire."
    ],
    "riesgos": [
     "No tolera cambios bruscos de oxígeno, salinidad o pH ni medicamentos con cobre; requiere aclimatación por goteo y nunca debe exponerse al aire."
    ],
    "fuentes": [
     "liveaquaria_fromia_monilis"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_fromia_monilis"
    ]
   },
   "fuentes_verificadas": [
    "worms_fromia_monilis",
    "sealifebase_fromia_monilis",
    "liveaquaria_fromia_monilis",
    "saltwaterfish_fromia_monilis",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Estrella mosaico",
    "nombre_cientifico": "Fromia monilis",
    "grupo": "estrella de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "solitario"
     ],
     "descripcion": "Pacífica; suele vivir sola, aunque tolera a otras de su especie en acuarios grandes. Busca alimento constantemente en la roca viva. Muy delicada con los cambios del agua.",
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish la consideran apta para arrecife.",
     "fuentes": [
      "liveaquaria_fromia_monilis",
      "saltwaterfish_fromia_monilis"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "detritos y microorganismos",
      "esponjas incrustantes",
      "pequeños invertebrados",
      "trocitos de camarón o mejillón"
     ],
     "nota": null,
     "fuentes": [
      "sealifebase_fromia_monilis",
      "liveaquaria_fromia_monilis"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 56.8,
     "galones_us": 15,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 15 Gallons») para su «Marble Starfish: Red», vendida como Fromia sp. LiveAquaria no publica litraje.",
     "nota": "Es el mínimo de una sola fuente comercial y corresponde a una Fromia sp., no necesariamente a F. monilis.",
     "fuentes": [
      "saltwaterfish_fromia_monilis"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 12.7,
     "medida": "diámetro",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 8.9,
      "nota": "Tamaño habitual al comprarla, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: SeaLifeBase no indica tamaño; LiveAquaria 5 in (≈ 12.7 cm); Saltwaterfish 6 in (≈ 15.2 cm) para una Fromia sp.",
     "fuentes": [
      "liveaquaria_fromia_monilis"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "astropecten_polyacanthus",
   "nombre_comun": "Estrella arenera",
   "otros_nombres": [
    "Sand sifting sea star",
    "Brown spotted combstar"
   ],
   "nombre_cientifico": "Astropecten polyacanthus",
   "autoridad": "Müller & Troschel, 1842",
   "grupo": "estrella de mar",
   "imagen": {
    "archivo": "imagenes/astropecten-polyacanthus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/astropecten-polyacanthus.jpg"
   },
   "taxonomia": {
    "clase": "Asteroidea",
    "orden": "Paxillosida",
    "familia": "Astropectinidae",
    "subfamilia": null,
    "aphia_id": 213245,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Astropecten hystrix Müller & Troschel, 1842",
     "Astropecten samoensis Perrier, 1869"
    ],
    "nota": "LiveAquaria escribe «polycanthus» y, por error, indica la familia Hippolytidae en sus datos rápidos; WoRMS y SeaLifeBase la sitúan en Astropectinidae.",
    "fuentes": [
     "worms_astropecten_polyacanthus",
     "sealifebase_astropecten_polyacanthus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Fondos de arena: de día permanece enterrada y de noche sale a alimentarse sobre la arena.",
    "profundidad_m": {
     "min": 0,
     "max": 222,
     "habitual": "0–185 m (WoRMS)"
    },
    "distribucion": "Atlántico sudoriental y todo el Indo-Pacífico tropical, del Mar Rojo y Sudáfrica a Hawái.",
    "fuentes": [
     "sealifebase_astropecten_polyacanthus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 12.0,
    "tipo": "diámetro",
    "contraste": "Diferencia entre fuentes: SeaLifeBase 12 cm de diámetro; LiveAquaria 8 in (≈ 20.3 cm).",
    "fuentes": [
     "sealifebase_astropecten_polyacanthus",
     "liveaquaria_astropecten_polyacanthus"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carnívora: come sobre todo bivalvos, caracoles y otros invertebrados pequeños enterrados en la arena (SeaLifeBase). En acuario consume detritos y restos de comida, pero también camarones, erizos, moluscos y estrellas pequeñas; debe alimentarse activamente o morirá de hambre (LiveAquaria).",
    "fuentes": [
     "sealifebase_astropecten_polyacanthus",
     "liveaquaria_astropecten_polyacanthus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_astropecten_polyacanthus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_astropecten_polyacanthus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 37.9,
    "galones_us": 10,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_astropecten_polyacanthus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nocturna: se entierra y remueve grandes cantidades de arena buscando alimento. Pacífica con los peces, pero se come invertebrados pequeños (SeaLifeBase y LiveAquaria).",
    "fuentes": [
     "sealifebase_astropecten_polyacanthus",
     "liveaquaria_astropecten_polyacanthus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. Necesita un lecho de arena grande y profundo, de varias pulgadas.",
    "fuentes": [
     "liveaquaria_astropecten_polyacanthus",
     "sealifebase_astropecten_polyacanthus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_astropecten_polyacanthus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Lecho de arena grande y profundo.",
     "Alimentación activa además de lo que encuentre en la arena.",
     "Sin peces globo ni otros depredadores."
    ],
    "riesgos": [
     "Se come invertebrados pequeños (camarones, erizos, moluscos, estrellas pequeñas).",
     "Puede morir de hambre y descomponerse en la arena.",
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "liveaquaria_astropecten_polyacanthus",
     "sealifebase_astropecten_polyacanthus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_astropecten_polyacanthus"
    ]
   },
   "fuentes_verificadas": [
    "worms_astropecten_polyacanthus",
    "sealifebase_astropecten_polyacanthus",
    "liveaquaria_astropecten_polyacanthus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_astropecten_polyacanthus"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Estrella arenera",
    "nombre_cientifico": "Astropecten polyacanthus",
    "grupo": "estrella de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Nocturna y pacífica con los peces. Se entierra y remueve la arena. Se come invertebrados pequeños y puede morir de hambre en acuarios con poca fauna.",
     "fuentes": [
      "sealifebase_astropecten_polyacanthus",
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Los datos rápidos de LiveAquaria dicen que es apta, pero su descripción advierte que come camarones, erizos, moluscos, bivalvos y estrellas pequeñas.",
     "fuentes": [
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "bivalvos y caracoles enterrados",
      "invertebrados pequeños",
      "detritos y restos de comida"
     ],
     "nota": "LiveAquaria la llama omnívora en su descripción y carnívora en sus datos rápidos; SeaLifeBase describe una dieta animal.",
     "fuentes": [
      "sealifebase_astropecten_polyacanthus",
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 37.9,
     "galones_us": 10,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_astropecten_polyacanthus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 12.0,
     "medida": "diámetro",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 6.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: SeaLifeBase 12 cm de diámetro; LiveAquaria 8 in (≈ 20.3 cm).",
     "fuentes": [
      "sealifebase_astropecten_polyacanthus",
      "liveaquaria_astropecten_polyacanthus"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "protoreaster_nodosus",
   "nombre_comun": "Estrella chocochip",
   "otros_nombres": [
    "Chocolate chip sea star",
    "Horned sea star",
    "Nodular sea star"
   ],
   "nombre_cientifico": "Protoreaster nodosus",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "estrella de mar",
   "imagen": {
    "archivo": "imagenes/protoreaster-nodosus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/protoreaster-nodosus.jpg"
   },
   "taxonomia": {
    "clase": "Asteroidea",
    "orden": "Valvatida",
    "familia": "Oreasteridae",
    "subfamilia": null,
    "aphia_id": 213285,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Asterias nodosa Linnaeus, 1758 (combinación original)",
     "Pentaceros nodosus",
     "Oreaster turritus"
    ],
    "fuentes": [
     "worms_protoreaster_nodosus",
     "sealifebase_protoreaster_nodosus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Praderas marinas y zonas de algas, sobre todo planicies arrecifales. SeaLifeBase la considera una buena especie bioindicadora de la salud del arrecife.",
    "profundidad_m": {
     "min": 0,
     "max": 37,
     "habitual": "0–30 m (WoRMS)"
    },
    "distribucion": "Indo-Pacífico occidental, de Seychelles a Australia y Japón.",
    "fuentes": [
     "sealifebase_protoreaster_nodosus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 30.0,
    "tipo": "diámetro",
    "contraste": "Diferencia entre fuentes: SeaLifeBase 30 cm de diámetro; LiveAquaria hasta 15 in (≈ 38.1 cm).",
    "fuentes": [
     "sealifebase_protoreaster_nodosus",
     "liveaquaria_protoreaster_nodosus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "En la naturaleza se alimenta de películas de microbios y microalgas, hojas de pastos marinos vivas y en descomposición, y algas verdes filamentosas (SeaLifeBase). En acuario, LiveAquaria la clasifica como carnívora: los adultos comen corales blandos, esponjas, gusanos tubícolas, almejas y otras estrellas.",
    "fuentes": [
     "sealifebase_protoreaster_nodosus",
     "liveaquaria_protoreaster_nodosus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_protoreaster_nodosus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_protoreaster_nodosus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_protoreaster_nodosus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pacífica con los peces, pero se come corales blandos, esponjas, gusanos tubícolas, almejas y otras estrellas. Exige muy buena calidad del agua y no tolera nitratos altos (LiveAquaria). Se recolecta mucho como adorno (SeaLifeBase).",
    "fuentes": [
     "sealifebase_protoreaster_nodosus",
     "liveaquaria_protoreaster_nodosus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. Necesita un acuario grande con un lecho de arena maduro de varias pulgadas.",
    "fuentes": [
     "liveaquaria_protoreaster_nodosus",
     "sealifebase_protoreaster_nodosus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_protoreaster_nodosus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario muy grande, sin corales ni invertebrados sésiles (solo peces y roca viva).",
     "Peces tranquilos; sin peces ballesta ni peces globo."
    ],
    "riesgos": [
     "Come corales blandos, esponjas, gusanos tubícolas, almejas y otras estrellas.",
     "No tolera nitratos altos.",
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "liveaquaria_protoreaster_nodosus",
     "sealifebase_protoreaster_nodosus"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "id": [
        "briareum_violaceum",
        "capnella_sp",
        "xenia_elongata",
        "clavularia_sp",
        "sabellastarte_sp"
       ]
      },
      "efecto": "incompatible",
      "motivo": "La fuente indica que no debe mantenerse con corales blandos ni gusanos tubícolas.",
      "cita": "They should not be paired with predatory fish or with soft corals, tubeworms, and clams",
      "nota": "«Corales blandos» = octocorales del catálogo según su taxonomía (Scleralcyonacea y Malacalcyonacea); los zoántidos (Zoantharia) no se incluyen. La página se contradice: «Reef Safe: No» en la tabla y «reef-safe» en el texto. «Peces depredadores» no se codifica.",
      "fuentes": [
       "saltwaterfish_protoreaster_nodosus"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "grupo": "almeja"
      },
      "efecto": "incompatible",
      "motivo": "La fuente indica que no debe mantenerse con almejas.",
      "cita": "They should not be paired with predatory fish or with soft corals, tubeworms, and clams",
      "fuentes": [
       "saltwaterfish_protoreaster_nodosus"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_protoreaster_nodosus"
    ]
   },
   "fuentes_verificadas": [
    "worms_protoreaster_nodosus",
    "sealifebase_protoreaster_nodosus",
    "liveaquaria_protoreaster_nodosus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_protoreaster_nodosus"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Estrella chocochip",
    "nombre_cientifico": "Protoreaster nodosus",
    "grupo": "estrella de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífica con los peces, pero se come corales blandos, esponjas, almejas y otras estrellas. Exige agua de muy buena calidad.",
     "fuentes": [
      "sealifebase_protoreaster_nodosus",
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "LiveAquaria no la considera apta para arrecife: los adultos comen corales blandos, esponjas, gusanos tubícolas, almejas y otras estrellas.",
     "fuentes": [
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "películas de microbios y microalgas",
      "pastos marinos y algas",
      "invertebrados sésiles (corales blandos, esponjas, almejas)"
     ],
     "nota": "Diferencia entre fuentes: SeaLifeBase describe una dieta de microalgas y pastos marinos; LiveAquaria la clasifica como carnívora en acuario.",
     "fuentes": [
      "sealifebase_protoreaster_nodosus",
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_protoreaster_nodosus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 30.0,
     "medida": "diámetro",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: SeaLifeBase 30 cm de diámetro; LiveAquaria hasta 15 in (≈ 38.1 cm).",
     "fuentes": [
      "sealifebase_protoreaster_nodosus",
      "liveaquaria_protoreaster_nodosus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "thor_amboinensis",
   "nombre_comun": "Camarón sexy",
   "otros_nombres": [
    "Sexy anemone shrimp",
    "Squat anemone shrimp"
   ],
   "nombre_cientifico": "Thor amboinensis",
   "autoridad": "(De Man, 1888)",
   "grupo": "crustáceo",
   "imagen": {
    "archivo": "imagenes/thor-amboinensis.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/thor-amboinensis.jpg"
   },
   "taxonomia": {
    "clase": "Malacostraca",
    "orden": "Decapoda",
    "familia": "Thoridae",
    "subfamilia": null,
    "aphia_id": 107534,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Hippolyte amboinensis De Man, 1888 (combinación original)",
     "Thor discosomatis Kemp, 1916"
    ],
    "nota": "LiveAquaria lo sitúa en la familia Hippolytidae; WoRMS y SeaLifeBase, en Thoridae. Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_thor_amboinensis",
     "sealifebase_thor_amboinensis"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónico, en bahías y zonas costeras. Vive asociado a anémonas de mar como simbionte generalista, en arrecifes y praderas marinas.",
    "profundidad_m": {
     "min": 0,
     "max": 60
    },
    "distribucion": "Indo-Pacífico y océano Atlántico, en aguas tropicales y subtropicales.",
    "fuentes": [
     "sealifebase_thor_amboinensis"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 3.8,
    "tipo": "longitud",
    "contraste": "SeaLifeBase no indica tamaño. LiveAquaria se contradice: sus datos rápidos dicen ½ in (≈ 1.3 cm) y su descripción, que la mayoría llega a unas 1½ in (≈ 3.8 cm).",
    "fuentes": [
     "sealifebase_thor_amboinensis",
     "liveaquaria_thor_amboinensis"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carnívoro: en acuario come plancton y alimentos en escamas, congelados y cárnicos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_thor_amboinensis"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 18.9,
    "galones_us": 5,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 5 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_thor_amboinensis"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pacífico con los de su especie y con otros habitantes. Mueve el abdomen de un lado a otro al caminar, de ahí su nombre. Crece rápido y muda aproximadamente una vez al mes (LiveAquaria).",
    "fuentes": [
     "sealifebase_thor_amboinensis",
     "liveaquaria_thor_amboinensis"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. En la naturaleza se refugia entre los tentáculos de una anémona.",
    "fuentes": [
     "liveaquaria_thor_amboinensis",
     "sealifebase_thor_amboinensis"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_thor_amboinensis"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "En grupos pequeños.",
     "Sin peces depredadores.",
     "Yodo suficiente para que mude bien."
    ],
    "riesgos": [
     "Los peces depredadores pueden comérselo por su tamaño pequeño.",
     "No tolera nitratos altos.",
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "liveaquaria_thor_amboinensis",
     "sealifebase_thor_amboinensis"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_thor_amboinensis"
    ]
   },
   "fuentes_verificadas": [
    "worms_thor_amboinensis",
    "sealifebase_thor_amboinensis",
    "liveaquaria_thor_amboinensis",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_thor_amboinensis"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Camarón sexy",
    "nombre_cientifico": "Thor amboinensis",
    "grupo": "crustáceo",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "sociable"
     ],
     "descripcion": "Pacífico; mejor en grupos pequeños. Suele vivir entre los tentáculos de una anémona. Mueve el abdomen al caminar.",
     "fuentes": [
      "sealifebase_thor_amboinensis",
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "plancton",
      "alimentos congelados y cárnicos",
      "escamas"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 18.9,
     "galones_us": 5,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 5 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_thor_amboinensis"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 3.8,
     "medida": "longitud",
     "tamano_venta_cm": {
      "min": 0.6,
      "max": 1.9,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño. LiveAquaria se contradice: sus datos rápidos dicen ½ in (≈ 1.3 cm) y su descripción, que la mayoría llega a unas 1½ in (≈ 3.8 cm).",
     "fuentes": [
      "sealifebase_thor_amboinensis",
      "liveaquaria_thor_amboinensis"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "lysmata_amboinensis",
   "nombre_comun": "Camarón limpiador",
   "otros_nombres": [
    "Scarlet skunk cleaner shrimp",
    "Skunk cleaner shrimp",
    "Pacific cleaner shrimp"
   ],
   "nombre_cientifico": "Lysmata amboinensis",
   "autoridad": "(De Man, 1888)",
   "grupo": "crustáceo",
   "imagen": {
    "archivo": "imagenes/lysmata-amboinensis.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/lysmata-amboinensis.jpg"
   },
   "taxonomia": {
    "clase": "Malacostraca",
    "orden": "Decapoda",
    "familia": "Lysmatidae",
    "subfamilia": null,
    "aphia_id": 241289,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Hippolysmata vittata var. amboinensis De Man, 1888 (combinación original)",
     "Hippolysmata amboinensis"
    ],
    "nota": "LiveAquaria lo sitúa en la familia Hippolytidae; WoRMS y SeaLifeBase, en Lysmatidae. Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_lysmata_amboinensis",
     "sealifebase_lysmata_amboinensis"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónico; a menudo en grupos entre roca viva o coral (LiveAquaria). SeaLifeBase no describe su hábitat.",
    "profundidad_m": {
     "min": 1,
     "max": 120
    },
    "distribucion": "Indo-Pacífico.",
    "fuentes": [
     "sealifebase_lysmata_amboinensis"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 10.2,
    "tipo": "longitud",
    "contraste": "SeaLifeBase no indica tamaño; LiveAquaria indica 4 in (≈ 10.2 cm).",
    "fuentes": [
     "sealifebase_lysmata_amboinensis",
     "liveaquaria_lysmata_amboinensis"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carnívoro: limpia a los peces de ectoparásitos y tejido muerto, incluso dentro de su boca. Se complementa con alimentos liofilizados, congelados y en escamas (LiveAquaria).",
    "fuentes": [
     "liveaquaria_lysmata_amboinensis"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_lysmata_amboinensis"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Limpiador activo: se instala en la roca o el coral y espera a que los peces vengan a limpiarse. Pacífico; a menudo en grupos (LiveAquaria).",
    "fuentes": [
     "sealifebase_lysmata_amboinensis",
     "liveaquaria_lysmata_amboinensis"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. Se instala en una «estación de limpieza» en la roca o el coral.",
    "fuentes": [
     "liveaquaria_lysmata_amboinensis",
     "sealifebase_lysmata_amboinensis"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_lysmata_amboinensis"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Compañeros pacíficos.",
     "Yodo suficiente para que mude y crezca."
    ],
    "riesgos": [
     "Peces halcón, peces león y camarones o cangrejos depredadores pueden comérselo.",
     "No tolera nitratos altos.",
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "liveaquaria_lysmata_amboinensis",
     "sealifebase_lysmata_amboinensis"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "id": "lysmata_wurdemanni"
      },
      "efecto": "compatible",
      "motivo": "La fuente indica que se lleva bien con el camarón pimienta.",
      "cita": "They get along well with peppermint shrimp (Lysmata wurdemanni), usually not noticing them at all.",
      "fuentes": [
       "qualitymarine_lysmata_amboinensis_articulo"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "misma_especie": true
      },
      "efecto": "precaucion",
      "motivo": "Quality Marine indica que es pacífico con casi todo, salvo con otros camarones de su especie.",
      "cita": "They are very peaceful with just about everything, with the sole exception of other Skunk Shrimp",
      "nota": "Contradice a Saltwaterfish («can be kept with their own species»): se conservan ambas relaciones y el evaluador muestra la contradicción.",
      "fuentes": [
       "qualitymarine_lysmata_amboinensis_articulo"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "misma_especie": true
      },
      "efecto": "compatible",
      "motivo": "Saltwaterfish indica que puede mantenerse con ejemplares de su propia especie.",
      "cita": "They are very peaceful and can be kept with their own species",
      "nota": "Contradice a Quality Marine («with the sole exception of other Skunk Shrimp»): se conservan ambas relaciones.",
      "fuentes": [
       "saltwaterfish_lysmata_amboinensis"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "genero": "Amphiprion"
      },
      "efecto": "compatible",
      "motivo": "La fuente incluye a los peces payaso entre los compañeros compatibles.",
      "cita": "Five Compatible Tank Mates for the Cleaner Shrimp: […] Peaceful and popular, clownfish are excellent tank mates for the Cleaner Shrimp.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_lysmata_amboinensis"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "id": "nemateleotris_magnifica"
      },
      "efecto": "compatible",
      "motivo": "La fuente incluye al pez fuego entre los compañeros compatibles.",
      "cita": "Five Compatible Tank Mates for the Cleaner Shrimp: […] Firefish (Nemateleotris magnifica) share a compatible tank environment with the shrimp.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_lysmata_amboinensis"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "id": "gramma_loreto"
      },
      "efecto": "compatible",
      "motivo": "La fuente incluye al gramma real entre los compañeros compatibles.",
      "cita": "Five Compatible Tank Mates for the Cleaner Shrimp: […] Royal Gramma (Gramma loreto)",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_lysmata_amboinensis"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_lysmata_amboinensis"
    ]
   },
   "fuentes_verificadas": [
    "worms_lysmata_amboinensis",
    "sealifebase_lysmata_amboinensis",
    "liveaquaria_lysmata_amboinensis",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_lysmata_amboinensis"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Camarón limpiador",
    "nombre_cientifico": "Lysmata amboinensis",
    "grupo": "crustáceo",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "sociable"
     ],
     "descripcion": "Pacífico y sociable. Limpia a los peces de parásitos y tejido muerto, incluso dentro de su boca.",
     "fuentes": [
      "sealifebase_lysmata_amboinensis",
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "ectoparásitos y tejido muerto de peces",
      "alimentos congelados y liofilizados",
      "escamas"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial. La página de Saltwaterfish no muestra el nombre científico; se lista como «Skunk Cleaner».",
     "fuentes": [
      "saltwaterfish_lysmata_amboinensis"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 10.2,
     "medida": "longitud",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 8.3,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño; LiveAquaria indica 4 in (≈ 10.2 cm).",
     "fuentes": [
      "sealifebase_lysmata_amboinensis",
      "liveaquaria_lysmata_amboinensis"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "stenopus_hispidus",
   "nombre_comun": "Camarón boxeador",
   "otros_nombres": [
    "Banded coral shrimp",
    "Coral banded shrimp",
    "Boxing shrimp"
   ],
   "nombre_cientifico": "Stenopus hispidus",
   "autoridad": "(Olivier, 1811)",
   "grupo": "crustáceo",
   "imagen": {
    "archivo": "imagenes/stenopus-hispidus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/stenopus-hispidus.jpg"
   },
   "taxonomia": {
    "clase": "Malacostraca",
    "orden": "Decapoda",
    "familia": "Stenopodidae",
    "subfamilia": null,
    "aphia_id": 210370,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Palaemon hispidus Olivier, 1811 (combinación original)"
    ],
    "fuentes": [
     "worms_stenopus_hispidus",
     "sealifebase_stenopus_hispidus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Fondos rocosos y arrecifes coralinos; vive en grietas profundas y bajo salientes del arrecife. LiveAquaria indica que suele colgar boca abajo en cuevas, con solo las antenas fuera.",
    "profundidad_m": {
     "min": 1,
     "max": 200
    },
    "distribucion": "Indo-Pacífico (del Mar Rojo y Sudáfrica a las Tuamotu, Hawái e isla de Pascua) y Atlántico occidental (de Carolina del Norte y Bermudas al Caribe y São Paulo, Brasil).",
    "fuentes": [
     "sealifebase_stenopus_hispidus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 7.6,
    "tipo": "longitud del cuerpo",
    "contraste": "SeaLifeBase no indica tamaño; LiveAquaria indica que rara vez supera 3 in (≈ 7.6 cm), o 6 in (≈ 15.2 cm) con las antenas.",
    "fuentes": [
     "sealifebase_stenopus_hispidus",
     "liveaquaria_stenopus_hispidus"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carnívoro: come sobre todo pequeños artrópodos y otros invertebrados marinos. Además actúa como limpiador: retira parásitos, tejido dañado y restos de comida de los peces (SeaLifeBase).",
    "fuentes": [
     "sealifebase_stenopus_hispidus",
     "liveaquaria_stenopus_hispidus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_stenopus_hispidus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_stenopus_hispidus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 30 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_stenopus_hispidus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Activo; sostiene en alto sus pinzas grandes como un boxeador. Agresivo con otros camarones boxeadores y con camarones más pequeños, pero pacífico con peces, corales e invertebrados (LiveAquaria). Se esconde 1–2 días al mudar.",
    "fuentes": [
     "sealifebase_stenopus_hispidus",
     "liveaquaria_stenopus_hispidus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial con su especie. Se refugia en cuevas y grietas; necesita espacio para que sus antenas no toquen corales ni anémonas.",
    "fuentes": [
     "liveaquaria_stenopus_hispidus",
     "sealifebase_stenopus_hispidus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_stenopus_hispidus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Un solo ejemplar o una pareja formada.",
     "Cuevas y grietas en la roca."
    ],
    "riesgos": [
     "Agresión hacia otros camarones boxeadores y camarones más pequeños.",
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "liveaquaria_stenopus_hispidus",
     "sealifebase_stenopus_hispidus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_stenopus_hispidus"
    ]
   },
   "fuentes_verificadas": [
    "worms_stenopus_hispidus",
    "sealifebase_stenopus_hispidus",
    "liveaquaria_stenopus_hispidus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_stenopus_hispidus"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Camarón boxeador",
    "nombre_cientifico": "Stenopus hispidus",
    "grupo": "crustáceo",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Pacífico con peces y corales, pero agresivo con otros camarones boxeadores y camarones pequeños. Un solo ejemplar o una pareja formada.",
     "fuentes": [
      "sealifebase_stenopus_hispidus",
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pequeños artrópodos e invertebrados",
      "parásitos y tejido dañado de peces",
      "restos de comida"
     ],
     "nota": null,
     "fuentes": [
      "sealifebase_stenopus_hispidus",
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 30 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_stenopus_hispidus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 7.6,
     "medida": "longitud del cuerpo",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño; LiveAquaria indica que rara vez supera 3 in (≈ 7.6 cm), o 6 in (≈ 15.2 cm) con las antenas.",
     "fuentes": [
      "sealifebase_stenopus_hispidus",
      "liveaquaria_stenopus_hispidus"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "paguristes_cadenati",
   "nombre_comun": "Ermitaño patas rojas",
   "otros_nombres": [
    "Scarlet reef hermit crab",
    "Red reef hermit",
    "Red legged hermit crab"
   ],
   "nombre_cientifico": "Paguristes cadenati",
   "autoridad": "Forest, 1954",
   "grupo": "crustáceo",
   "imagen": {
    "archivo": "imagenes/paguristes-cadenati.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/paguristes-cadenati.jpg"
   },
   "taxonomia": {
    "clase": "Malacostraca",
    "orden": "Decapoda",
    "familia": "Diogenidae",
    "subfamilia": null,
    "aphia_id": 368215,
    "estado_worms": "aceptado",
    "sinonimos": [],
    "nota": "Es un cangrejo ermitaño, no un caracol: vive dentro de conchas vacías de caracol.",
    "fuentes": [
     "worms_paguristes_cadenati",
     "sealifebase_paguristes_cadenati"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónico, en fondos duros de roca y cascajo (WoRMS). LiveAquaria lo sitúa en paredes de arrecife y cascajo de coral del Caribe y el Atlántico occidental.",
    "profundidad_m": {
     "min": 1,
     "max": 52,
     "habitual": "0–100 m (WoRMS)"
    },
    "distribucion": "Atlántico occidental: Belice (SeaLifeBase); el holotipo procede de Martinica (WoRMS).",
    "fuentes": [
     "sealifebase_paguristes_cadenati"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 3.8,
    "tipo": "longitud",
    "contraste": "SeaLifeBase no indica tamaño; LiveAquaria indica 1½ in (≈ 3.8 cm).",
    "fuentes": [
     "sealifebase_paguristes_cadenati",
     "liveaquaria_paguristes_cadenati"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Omnívoro: come detritos y algas, en especial algas filamentosas, de pelo y de limo, y cianobacterias; también comida de peces. Si faltan algas, se complementa con alga seca (LiveAquaria).",
    "fuentes": [
     "liveaquaria_paguristes_cadenati"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 18.9,
    "galones_us": 5,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 5 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_paguristes_cadenati"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Muy resistente y, a diferencia de otros ermitaños, muy pacífico con sus compañeros. Necesita conchas vacías para cambiarse al crecer (LiveAquaria).",
    "fuentes": [
     "sealifebase_paguristes_cadenati",
     "liveaquaria_paguristes_cadenati"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial. Necesita conchas vacías de repuesto para mudarse al crecer.",
    "fuentes": [
     "liveaquaria_paguristes_cadenati",
     "sealifebase_paguristes_cadenati"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_paguristes_cadenati"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de arrecife establecido con algas.",
     "Conchas vacías de repuesto.",
     "Sin depredadores de invertebrados."
    ],
    "riesgos": [
     "Sin conchas vacías de repuesto no puede cambiar de concha al crecer.",
     "No tolera medicamentos con cobre ni cambios bruscos de salinidad, pH u oxígeno; requiere aclimatación por goteo."
    ],
    "fuentes": [
     "liveaquaria_paguristes_cadenati",
     "sealifebase_paguristes_cadenati"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_paguristes_cadenati"
    ]
   },
   "fuentes_verificadas": [
    "worms_paguristes_cadenati",
    "sealifebase_paguristes_cadenati",
    "liveaquaria_paguristes_cadenati",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_paguristes_cadenati"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Ermitaño patas rojas",
    "nombre_cientifico": "Paguristes cadenati",
    "grupo": "crustáceo",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico y resistente. Forma parte del «equipo de limpieza»: come algas molestas y detritos. Necesita conchas vacías de repuesto.",
     "fuentes": [
      "sealifebase_paguristes_cadenati",
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife y muy útil contra algas molestas.",
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "detritos",
      "algas filamentosas y de pelo",
      "cianobacterias",
      "alga seca y restos de comida"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 18.9,
     "galones_us": 5,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 5 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_paguristes_cadenati"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 3.8,
     "medida": "longitud",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 3.2,
      "nota": "Tamaño habitual al comprarlo (juvenil o subadulto), según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño; LiveAquaria indica 1½ in (≈ 3.8 cm).",
     "fuentes": [
      "sealifebase_paguristes_cadenati",
      "liveaquaria_paguristes_cadenati"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "oxycirrhites_typus",
   "nombre_comun": "Pez halcón de nariz larga",
   "otros_nombres": [
    "Longnose hawkfish"
   ],
   "nombre_cientifico": "Oxycirrhites typus",
   "autoridad": "Bleeker, 1857",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/oxycirrhites-typus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/oxycirrhites-typus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Centrarchiformes",
    "familia": "Cirrhitidae",
    "subfamilia": null,
    "aphia_id": 218865,
    "estado_worms": "aceptado",
    "sinonimos": [],
    "fuentes": [
     "worms_oxycirrhites_typus",
     "fishbase_oxycirrhites_typus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Pendientes externas empinadas del arrecife con corrientes fuertes, donde vive sobre gorgonias grandes y corales negros. Es común por debajo de los 25 m.",
    "profundidad_m": {
     "min": 10,
     "max": 100,
     "habitual": "desde 25 m"
    },
    "distribucion": "Indo-Pacífico occidental, del Mar Rojo y Sudáfrica a Hawái, sur de Japón y Nueva Caledonia; Pacífico oriental, del golfo de California a Colombia y Galápagos.",
    "fuentes": [
     "fishbase_oxycirrhites_typus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 13.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria indica 5 in (≈ 12.7 cm), coherente con FishBase.",
    "fuentes": [
     "fishbase_oxycirrhites_typus",
     "liveaquaria_oxycirrhites_typus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívoro: come pequeños crustáceos bentónicos o planctónicos (FishBase). En acuario, carnes marinas variadas, preparados congelados y camarones vivos (LiveAquaria).",
    "fuentes": [
     "fishbase_oxycirrhites_typus",
     "liveaquaria_oxycirrhites_typus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal), con tapa ajustada para que no escape y una gorgonia o decorado similar donde posarse.",
    "fuentes": [
     "liveaquaria_oxycirrhites_typus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Monógamo y fuertemente territorial (FishBase). Resistente y semiagresivo, aunque los peces halcón más grandes lo dominan; le gusta posarse y camuflarse en gorgonias. Es el único pez halcón con reproducción registrada en cautiverio (LiveAquaria).",
    "fuentes": [
     "fishbase_oxycirrhites_typus",
     "liveaquaria_oxycirrhites_typus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Fuertemente territorial (FishBase). Necesita un lugar alto donde posarse.",
    "fuentes": [
     "liveaquaria_oxycirrhites_typus",
     "fishbase_oxycirrhites_typus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_oxycirrhites_typus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario con tapa ajustada.",
     "Sin peces halcón más grandes."
    ],
    "riesgos": [
     "Come peces pequeños y camarones.",
     "Puede saltar fuera del acuario."
    ],
    "fuentes": [
     "liveaquaria_oxycirrhites_typus",
     "fishbase_oxycirrhites_typus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/03/2015, según FishBase",
    "fuentes": [
     "fishbase_oxycirrhites_typus"
    ]
   },
   "fuentes_verificadas": [
    "worms_oxycirrhites_typus",
    "fishbase_oxycirrhites_typus",
    "liveaquaria_oxycirrhites_typus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez halcón de nariz larga",
    "nombre_cientifico": "Oxycirrhites typus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Territorial y semiagresivo. Se posa en gorgonias para acechar. Puede comer peces pequeños y camarones.",
     "fuentes": [
      "fishbase_oxycirrhites_typus",
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria lo considera apto con precaución: come peces pequeños y camarones.",
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pequeños crustáceos",
      "carnes marinas y congelados",
      "camarones vivos"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_oxycirrhites_typus",
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal), con tapa ajustada para que no escape y una gorgonia o decorado similar donde posarse.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 13.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.9,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 5 in (≈ 12.7 cm), coherente con FishBase.",
     "fuentes": [
      "fishbase_oxycirrhites_typus",
      "liveaquaria_oxycirrhites_typus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "centropyge_loriculus",
   "nombre_comun": "Ángel llama",
   "otros_nombres": [
    "Flame angelfish",
    "Centropyge loricula (nombre comercial)"
   ],
   "nombre_cientifico": "Centropyge loriculus",
   "autoridad": "(Günther, 1874)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/centropyge-loriculus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/centropyge-loriculus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Chaetodontiformes (WoRMS)",
    "familia": "Pomacanthidae",
    "subfamilia": null,
    "aphia_id": 402161,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Holacanthus loriculus Günther, 1874 (combinación original)",
     "Centropyge loricula (grafía no aceptada, muy usada en el comercio)",
     "Centropyge flammeus"
    ],
    "nota": "El nombre aceptado es Centropyge loriculus; «loricula», que usa LiveAquaria, no es aceptado por WoRMS. El orden varía: Chaetodontiformes (WoRMS) y Acanthuriformes (FishBase).",
    "fuentes": [
     "worms_centropyge_loriculus",
     "fishbase_centropyge_loriculus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas claras y arrecifes externos, desde la zona baja de rompiente hasta 57 m. Es reservado y se mantiene cerca de refugio. Vive en harenes de 3 a 7 individuos.",
    "profundidad_m": {
     "min": 0,
     "max": 60
    },
    "distribucion": "Océano Pacífico, principalmente en aguas tropicales.",
    "fuentes": [
     "fishbase_centropyge_loriculus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 15.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 15 cm; LiveAquaria 4 in (≈ 10.2 cm).",
    "fuentes": [
     "fishbase_centropyge_loriculus",
     "liveaquaria_centropyge_loriculus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "FishBase indica que se alimenta de algas. En acuario, LiveAquaria lo clasifica como omnívoro: espirulina, algas marinas, preparados para peces ángel, misis o camarón congelado y otros alimentos cárnicos.",
    "fuentes": [
     "fishbase_centropyge_loriculus",
     "liveaquaria_centropyge_loriculus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 264.9,
    "galones_us": 70,
    "justificacion": "Cifra de LiveAquaria (70 gal), con muchos escondites y roca viva donde pastar.",
    "fuentes": [
     "liveaquaria_centropyge_loriculus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Reservado y cercano al refugio; vive en harenes (FishBase). Hermafrodita. Si se añade a una comunidad pacífica, debe ser el último pez en introducirse; es muy sensible al cobre (no debe exponerse a niveles cercanos a 0.15 ppm) (LiveAquaria).",
    "fuentes": [
     "fishbase_centropyge_loriculus",
     "liveaquaria_centropyge_loriculus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita muchos escondites. Mejor con peces de géneros distintos al suyo.",
    "fuentes": [
     "liveaquaria_centropyge_loriculus",
     "fishbase_centropyge_loriculus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_centropyge_loriculus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario establecido con roca viva.",
     "Último pez en introducirse.",
     "Peces de géneros distintos."
    ],
    "riesgos": [
     "Pica corales, invertebrados sésiles y mantos de almejas.",
     "Muy sensible al cobre (≈ 0.15 ppm)."
    ],
    "fuentes": [
     "liveaquaria_centropyge_loriculus",
     "fishbase_centropyge_loriculus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 09/10/2009, según FishBase",
    "fuentes": [
     "fishbase_centropyge_loriculus"
    ]
   },
   "fuentes_verificadas": [
    "worms_centropyge_loriculus",
    "fishbase_centropyge_loriculus",
    "liveaquaria_centropyge_loriculus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Ángel llama",
    "nombre_cientifico": "Centropyge loriculus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "Semiagresivo; conviene que sea el último pez en entrar al acuario. Vive en harenes en la naturaleza. Muy sensible al cobre.",
     "fuentes": [
      "fishbase_centropyge_loriculus",
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria advierte que suele picar corales duros y blandos, invertebrados sésiles y el manto de las almejas.",
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "algas y espirulina",
      "preparados para peces ángel",
      "misis y camarón congelado"
     ],
     "nota": "Diferencia entre fuentes: FishBase describe una dieta de algas; LiveAquaria lo clasifica como omnívoro.",
     "fuentes": [
      "fishbase_centropyge_loriculus",
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 264.9,
     "galones_us": 70,
     "justificacion": "Cifra de LiveAquaria (70 gal), con muchos escondites y roca viva donde pastar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 15.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 15 cm; LiveAquaria 4 in (≈ 10.2 cm).",
     "fuentes": [
      "fishbase_centropyge_loriculus",
      "liveaquaria_centropyge_loriculus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "forcipiger_flavissimus",
   "nombre_comun": "Pez mariposa de nariz larga",
   "otros_nombres": [
    "Yellow longnose butterflyfish",
    "Forcepsfish"
   ],
   "nombre_cientifico": "Forcipiger flavissimus",
   "autoridad": "Jordan & McGregor, 1898",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/forcipiger-flavissimus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/forcipiger-flavissimus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Chaetodontiformes (WoRMS)",
    "familia": "Chaetodontidae",
    "subfamilia": null,
    "aphia_id": 218760,
    "estado_worms": "aceptado",
    "sinonimos": [],
    "nota": "El orden varía según la fuente: Chaetodontiformes (WoRMS) y Acanthuriformes (FishBase). Se toma WoRMS como referencia.",
    "fuentes": [
     "worms_forcipiger_flavissimus",
     "fishbase_forcipiger_flavissimus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Común en arrecifes externos expuestos y también en arrecifes de laguna. Va solo o en grupos de hasta 5; los adultos suelen ir en pareja.",
    "profundidad_m": {
     "min": 0,
     "max": 145
    },
    "distribucion": "Indo-Pacífico, de África oriental y el Mar Rojo a Hawái e isla de Pascua; Pacífico oriental, del sur de Baja California a Revillagigedo y Galápagos.",
    "fuentes": [
     "fishbase_forcipiger_flavissimus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 22.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria indica 9 in (≈ 22.9 cm), coherente con FishBase. Vive hasta 18 años.",
    "fuentes": [
     "fishbase_forcipiger_flavissimus",
     "liveaquaria_forcipiger_flavissimus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívoro: come una gran variedad de presas animales y prefiere pies ambulacrales de equinodermos, pedicelarios de erizos y tentáculos de poliquetos (FishBase). En acuario, misis, carne de crustáceo y congelados (LiveAquaria).",
    "fuentes": [
     "fishbase_forcipiger_flavissimus",
     "liveaquaria_forcipiger_flavissimus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 473.1,
    "galones_us": 125,
    "justificacion": "Cifra de LiveAquaria (125 gal), con compañeros pacíficos.",
    "fuentes": [
     "liveaquaria_forcipiger_flavissimus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Monógamo; forma parejas para reproducirse (FishBase). Pacífico. Su hocico largo le sirve para sacar alimento de grietas y entre los corales (LiveAquaria).",
    "fuentes": [
     "fishbase_forcipiger_flavissimus",
     "liveaquaria_forcipiger_flavissimus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No se describe como territorial.",
    "fuentes": [
     "liveaquaria_forcipiger_flavissimus",
     "fishbase_forcipiger_flavissimus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_forcipiger_flavissimus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Compañeros pacíficos.",
     "Buena aclimatación."
    ],
    "riesgos": [
     "Puede picar corales e invertebrados sésiles."
    ],
    "fuentes": [
     "liveaquaria_forcipiger_flavissimus",
     "fishbase_forcipiger_flavissimus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 09/10/2009, según FishBase",
    "fuentes": [
     "fishbase_forcipiger_flavissimus"
    ]
   },
   "fuentes_verificadas": [
    "worms_forcipiger_flavissimus",
    "fishbase_forcipiger_flavissimus",
    "liveaquaria_forcipiger_flavissimus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez mariposa de nariz larga",
    "nombre_cientifico": "Forcipiger flavissimus",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico; los adultos suelen ir en pareja. Usa su hocico largo para sacar alimento de las grietas.",
     "fuentes": [
      "fishbase_forcipiger_flavissimus",
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria advierte que puede picar corales e invertebrados sésiles.",
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pequeñas presas de grietas (pies de equinodermos, tentáculos de gusanos)",
      "misis",
      "carne de crustáceo y congelados"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_forcipiger_flavissimus",
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 473.1,
     "galones_us": 125,
     "justificacion": "Cifra de LiveAquaria (125 gal), con compañeros pacíficos.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 22.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 16.5,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 9 in (≈ 22.9 cm), coherente con FishBase. Vive hasta 18 años.",
     "fuentes": [
      "fishbase_forcipiger_flavissimus",
      "liveaquaria_forcipiger_flavissimus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "rhinecanthus_aculeatus",
   "nombre_comun": "Pez ballesta Picasso",
   "otros_nombres": [
    "Picasso triggerfish",
    "Humu Picasso triggerfish",
    "White-banded triggerfish"
   ],
   "nombre_cientifico": "Rhinecanthus aculeatus",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/rhinecanthus-aculeatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/rhinecanthus-aculeatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Tetraodontiformes",
    "familia": "Balistidae",
    "subfamilia": null,
    "aphia_id": 219890,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Balistes aculeatus Linnaeus, 1758 (combinación original)",
     "Balistapus aculeatus"
    ],
    "fuentes": [
     "worms_rhinecanthus_aculeatus",
     "fishbase_rhinecanthus_aculeatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Planicies arrecifales submareales y lagunas someras protegidas. Los juveniles se esconden entre el cascajo; los adultos nadan a la vista pero son tímidos.",
    "profundidad_m": {
     "min": 0,
     "max": 50
    },
    "distribucion": "Indo-Pacífico, de África oriental por el norte de Australia a Hawái, Marquesas y Tuamotu; al norte hasta el sur de Japón.",
    "fuentes": [
     "fishbase_rhinecanthus_aculeatus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 30.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 30 cm (longitud habitual 15 cm); LiveAquaria 10 in (≈ 25.4 cm).",
    "fuentes": [
     "fishbase_rhinecanthus_aculeatus",
     "liveaquaria_rhinecanthus_aculeatus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Omnívoro en la naturaleza: algas, detritos, moluscos, crustáceos, gusanos, erizos, peces, corales, tunicados, foraminíferos y huevos (FishBase). En acuario, LiveAquaria recomienda alimentos cárnicos (calamar, krill, almejas, peces pequeños y camarones de caparazón duro) para desgastar sus dientes, que crecen sin parar.",
    "fuentes": [
     "fishbase_rhinecanthus_aculeatus",
     "liveaquaria_rhinecanthus_aculeatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal), con rocas y cuevas; suele reorganizar las rocas del acuario.",
    "fuentes": [
     "liveaquaria_rhinecanthus_aculeatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Territorial (FishBase); duerme de lado y hace un zumbido cuando se alarma. Las hembras son territoriales y cuidan los huevos. En acuario es agresivo, reorganiza las rocas y emite gruñidos (LiveAquaria).",
    "fuentes": [
     "fishbase_rhinecanthus_aculeatus",
     "liveaquaria_rhinecanthus_aculeatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial. Necesita rocas y cuevas.",
    "fuentes": [
     "liveaquaria_rhinecanthus_aculeatus",
     "fishbase_rhinecanthus_aculeatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_rhinecanthus_aculeatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario grande con rocas firmes y cuevas.",
     "Compañeros grandes y robustos."
    ],
    "riesgos": [
     "Come invertebrados y peces pequeños.",
     "Mueve la decoración y las rocas.",
     "FishBase registra casos de intoxicación por ciguatera al consumirlo."
    ],
    "fuentes": [
     "liveaquaria_rhinecanthus_aculeatus",
     "fishbase_rhinecanthus_aculeatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 14/01/2022, según FishBase",
    "fuentes": [
     "fishbase_rhinecanthus_aculeatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_rhinecanthus_aculeatus",
    "fishbase_rhinecanthus_aculeatus",
    "liveaquaria_rhinecanthus_aculeatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez ballesta Picasso",
    "nombre_cientifico": "Rhinecanthus aculeatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "agresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Agresivo y territorial. Mueve las rocas del acuario y emite gruñidos. Come invertebrados y peces pequeños.",
     "fuentes": [
      "fishbase_rhinecanthus_aculeatus",
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "LiveAquaria no lo considera apto para arrecife; en la naturaleza come corales e invertebrados.",
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "moluscos, crustáceos y erizos",
      "algas y detritos",
      "calamar, krill y almejas",
      "camarones de caparazón duro"
     ],
     "nota": "LiveAquaria lo clasifica como carnívoro en acuario; FishBase describe una dieta omnívora en la naturaleza.",
     "fuentes": [
      "fishbase_rhinecanthus_aculeatus",
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal), con rocas y cuevas; suele reorganizar las rocas del acuario.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 30.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 14.0,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": 14.0,
     "nota": "Diferencia entre fuentes: FishBase 30 cm (longitud habitual 15 cm); LiveAquaria 10 in (≈ 25.4 cm).",
     "fuentes": [
      "fishbase_rhinecanthus_aculeatus",
      "liveaquaria_rhinecanthus_aculeatus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "echidna_nebulosa",
   "nombre_comun": "Morena copo de nieve",
   "otros_nombres": [
    "Snowflake eel",
    "Snowflake moray",
    "Starry moray"
   ],
   "nombre_cientifico": "Echidna nebulosa",
   "autoridad": "(Ahl, 1789)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/echidna-nebulosa.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/echidna-nebulosa.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Anguilliformes",
    "familia": "Muraenidae",
    "subfamilia": "Muraeninae",
    "aphia_id": 217469,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Muraena nebulosa Ahl, 1789 (combinación original)",
     "Echidna variegata"
    ],
    "fuentes": [
     "worms_echidna_nebulosa",
     "fishbase_echidna_nebulosa"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Entre rocas y corales de planicies arrecifales intermareales, lagunas someras y arrecifes externos hasta al menos 10 m. Nocturna y solitaria; suele verse con solo la cabeza fuera.",
    "profundidad_m": {
     "min": 0,
     "max": 48,
     "habitual": "hasta 10 m"
    },
    "distribucion": "Indo-Pacífico occidental, del Mar Rojo y África oriental a las islas de la Sociedad, sur de Japón y Hawái; Pacífico oriental, del sur de Baja California al norte de Colombia.",
    "fuentes": [
     "fishbase_echidna_nebulosa"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 100.0,
    "tipo": "longitud total",
    "contraste": "FishBase: 100 cm (longitud habitual 50 cm). LiveAquaria indica en su texto 39 in (≈ 99 cm) en la naturaleza y que en acuario rara vez supera 24 in (≈ 61 cm); sus datos rápidos dicen «2 in», un error evidente de la página.",
    "fuentes": [
     "fishbase_echidna_nebulosa",
     "liveaquaria_echidna_nebulosa"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívora: come sobre todo crustáceos (FishBase). Es una depredadora nocturna que embosca peces y crustáceos; en acuario acepta krill, pescado, camarón y alimentos cárnicos (LiveAquaria).",
    "fuentes": [
     "fishbase_echidna_nebulosa",
     "liveaquaria_echidna_nebulosa"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 189.2,
    "galones_us": 50,
    "justificacion": "Cifra de LiveAquaria (50 gal), con mucha roca viva y una tapa muy bien ajustada, porque escapa con facilidad.",
    "fuentes": [
     "liveaquaria_echidna_nebulosa"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nocturna y solitaria (FishBase). Muy resistente, pero se escapa con facilidad. Puede morder de forma dolorosa si se le alimenta con la mano (LiveAquaria).",
    "fuentes": [
     "fishbase_echidna_nebulosa",
     "liveaquaria_echidna_nebulosa"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se refugia en cuevas y grietas.",
    "fuentes": [
     "liveaquaria_echidna_nebulosa",
     "fishbase_echidna_nebulosa"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_echidna_nebulosa"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Tapa muy bien sellada.",
     "Compañeros que no pueda tragar."
    ],
    "riesgos": [
     "Come crustáceos y peces que pueda tragar.",
     "Se escapa por cualquier abertura.",
     "Mordida dolorosa."
    ],
    "fuentes": [
     "liveaquaria_echidna_nebulosa",
     "fishbase_echidna_nebulosa"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 16/08/2011, según FishBase",
    "otros": "FishBase indica que puede mantenerse con peces pequeños; LiveAquaria advierte que comerá los que pueda tragar.",
    "fuentes": [
     "fishbase_echidna_nebulosa"
    ]
   },
   "fuentes_verificadas": [
    "worms_echidna_nebulosa",
    "fishbase_echidna_nebulosa",
    "liveaquaria_echidna_nebulosa",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Morena copo de nieve",
    "nombre_cientifico": "Echidna nebulosa",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "solitario"
     ],
     "descripcion": "Solitaria y nocturna. Se escapa con facilidad: necesita tapa bien sellada. Puede morder si se la alimenta con la mano.",
     "fuentes": [
      "fishbase_echidna_nebulosa",
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria indica que puede convivir con anémonas y corales, pero no con crustáceos.",
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "crustáceos",
      "peces pequeños",
      "krill, pescado y camarón"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_echidna_nebulosa",
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 189.2,
     "galones_us": 50,
     "justificacion": "Cifra de LiveAquaria (50 gal), con mucha roca viva y una tapa muy bien ajustada, porque escapa con facilidad.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 100.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 10.2,
      "max": 30.5,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "FishBase: 100 cm (longitud habitual 50 cm). LiveAquaria indica en su texto 39 in (≈ 99 cm) en la naturaleza y que en acuario rara vez supera 24 in (≈ 61 cm); sus datos rápidos dicen «2 in», un error evidente de la página.",
     "fuentes": [
      "fishbase_echidna_nebulosa",
      "liveaquaria_echidna_nebulosa"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "balistoides_conspicillum",
   "nombre_comun": "Pez ballesta payaso",
   "otros_nombres": [
    "Clown triggerfish"
   ],
   "nombre_cientifico": "Balistoides conspicillum",
   "autoridad": "(Bloch & Schneider, 1801)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/balistoides-conspicillum.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/balistoides-conspicillum.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Tetraodontiformes",
    "familia": "Balistidae",
    "subfamilia": null,
    "aphia_id": 219876,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Balistes conspicillum Bloch & Schneider, 1801 (combinación original)",
     "Balistapus conspicillum"
    ],
    "fuentes": [
     "worms_balistoides_conspicillum",
     "fishbase_balistoides_conspicillum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes de aguas claras, costeros a externos, sobre todo junto a caídas profundas. Solitario y poco común. Los juveniles se esconden en cuevas pequeñas.",
    "profundidad_m": {
     "min": 1,
     "max": 75
    },
    "distribucion": "Indo-Pacífico, de África oriental por el norte de Australia a Samoa; al norte hasta el sur de Japón.",
    "fuentes": [
     "fishbase_balistoides_conspicillum"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 50.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria indica 20 in (≈ 50.8 cm), coherente con FishBase.",
    "fuentes": [
     "fishbase_balistoides_conspicillum",
     "liveaquaria_balistoides_conspicillum"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Carnívoro: come erizos, cangrejos y otros crustáceos, moluscos y tunicados (FishBase). En acuario, calamar, krill, almejas, peces pequeños y camarones de caparazón duro para desgastar sus dientes (LiveAquaria).",
    "fuentes": [
     "fishbase_balistoides_conspicillum",
     "liveaquaria_balistoides_conspicillum"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 1135.5,
    "galones_us": 300,
    "justificacion": "Cifra de LiveAquaria (300 gal): es un pez grande (50 cm) y uno de los más agresivos que se mantienen en acuario.",
    "fuentes": [
     "liveaquaria_balistoides_conspicillum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Solitario (FishBase). Uno de los habitantes de acuario más agresivos; sus compañeros deben ser peces grandes y agresivos. Reorganiza la decoración (LiveAquaria).",
    "fuentes": [
     "fishbase_balistoides_conspicillum",
     "liveaquaria_balistoides_conspicillum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Solitario; se refugia en cuevas.",
    "fuentes": [
     "liveaquaria_balistoides_conspicillum",
     "fishbase_balistoides_conspicillum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_balistoides_conspicillum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario muy grande.",
     "Solo peces grandes y agresivos."
    ],
    "riesgos": [
     "Ataca a peces más pequeños o pacíficos.",
     "Come invertebrados.",
     "FishBase registra casos de intoxicación por ciguatera al consumirlo."
    ],
    "fuentes": [
     "liveaquaria_balistoides_conspicillum",
     "fishbase_balistoides_conspicillum"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 11/01/2022, según FishBase",
    "fuentes": [
     "fishbase_balistoides_conspicillum"
    ]
   },
   "fuentes_verificadas": [
    "worms_balistoides_conspicillum",
    "fishbase_balistoides_conspicillum",
    "liveaquaria_balistoides_conspicillum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez ballesta payaso",
    "nombre_cientifico": "Balistoides conspicillum",
    "grupo": "pez",
    "temperamento": {
     "valor": "agresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "solitario",
      "territorial"
     ],
     "descripcion": "Muy agresivo y solitario. Solo con peces grandes y agresivos. Reorganiza la decoración.",
     "fuentes": [
      "fishbase_balistoides_conspicillum",
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "LiveAquaria no lo considera apto para arrecife: come invertebrados.",
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "erizos y cangrejos",
      "moluscos y tunicados",
      "calamar, krill y almejas"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_balistoides_conspicillum",
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 1135.5,
     "galones_us": 300,
     "justificacion": "Cifra de LiveAquaria (300 gal): es un pez grande (50 cm) y uno de los más agresivos que se mantienen en acuario.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 50.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 22.9,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 20 in (≈ 50.8 cm), coherente con FishBase.",
     "fuentes": [
      "fishbase_balistoides_conspicillum",
      "liveaquaria_balistoides_conspicillum"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "acanthurus_achilles",
   "nombre_comun": "Cirujano Aquiles",
   "otros_nombres": [
    "Achilles tang",
    "Red-tailed surgeonfish"
   ],
   "nombre_cientifico": "Acanthurus achilles",
   "autoridad": "Shaw, 1803",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-achilles.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-achilles.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": "Acanthurinae",
    "aphia_id": 272957,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Hepatus achilles",
     "Teuthis achilles"
    ],
    "fuentes": [
     "worms_acanthurus_achilles",
     "fishbase_acanthurus_achilles"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes externos de aguas claras, normalmente en grupos. Se hibrida con Acanthurus nigricans (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 10,
     "habitual": "0–4 m"
    },
    "distribucion": "Pacífico occidental, de las islas oceánicas de Oceanía a Hawái y Pitcairn, más Wake, Marcus y Marianas; Pacífico centro-oriental: extremo sur de Baja California e islas cercanas.",
    "fuentes": [
     "fishbase_acanthurus_achilles"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 24.0,
    "tipo": "longitud total",
    "contraste": "Diferencia menor entre fuentes: FishBase 24 cm; LiveAquaria 8.5 in (≈ 21.6 cm).",
    "fuentes": [
     "fishbase_acanthurus_achilles",
     "liveaquaria_acanthurus_achilles"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Herbívoro: come algas filamentosas y algas carnosas pequeñas (FishBase). En acuario necesita abundantes algas marinas, al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_achilles",
     "liveaquaria_acanthurus_achilles"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal), con mucho espacio para nadar y corriente fuerte, porque vive en zonas de oleaje.",
    "fuentes": [
     "liveaquaria_acanthurus_achilles"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Monógamo; va normalmente en grupos (FishBase). Agresivo con otros cirujanos y pacífico con el resto. Solo para expertos (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_achilles",
     "liveaquaria_acanthurus_achilles"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial con otros cirujanos.",
    "fuentes": [
     "liveaquaria_acanthurus_achilles",
     "fishbase_acanthurus_achilles"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_acanthurus_achilles"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario grande con corriente fuerte.",
     "Dieta rica en algas.",
     "Sin otros cirujanos."
    ],
    "riesgos": [
     "Agresión hacia otros cirujanos.",
     "Espina caudal posiblemente venenosa (FishBase lo clasifica como traumatogénico)."
    ],
    "fuentes": [
     "liveaquaria_acanthurus_achilles",
     "fishbase_acanthurus_achilles"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_achilles"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_achilles",
    "fishbase_acanthurus_achilles",
    "liveaquaria_acanthurus_achilles",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano Aquiles",
    "nombre_cientifico": "Acanthurus achilles",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial",
      "sociable"
     ],
     "descripcion": "Agresivo con otros cirujanos y pacífico con el resto. Necesita corriente fuerte. Solo para expertos.",
     "fuentes": [
      "fishbase_acanthurus_achilles",
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife; no hay verificación independiente.",
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas filamentosas",
      "algas carnosas pequeñas",
      "alga marina seca"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_acanthurus_achilles",
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal), con mucho espacio para nadar y corriente fuerte, porque vive en zonas de oleaje.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 24.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 19.1,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia menor entre fuentes: FishBase 24 cm; LiveAquaria 8.5 in (≈ 21.6 cm).",
     "fuentes": [
      "fishbase_acanthurus_achilles",
      "liveaquaria_acanthurus_achilles"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "neocirrhites_armatus",
   "nombre_comun": "Pez halcón llama",
   "otros_nombres": [
    "Flame hawkfish",
    "Brilliant hawkfish"
   ],
   "nombre_cientifico": "Neocirrhites armatus",
   "autoridad": "Castelnau, 1873",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/neocirrhites-armatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/neocirrhites-armatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Centrarchiformes",
    "familia": "Cirrhitidae",
    "subfamilia": null,
    "aphia_id": 281678,
    "estado_worms": "aceptado",
    "sinonimos": [],
    "fuentes": [
     "worms_neocirrhites_armatus",
     "fishbase_neocirrhites_armatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Frentes arrecifales batidos por el oleaje y terrazas submarinas hasta unos 11 m, entre las ramas de corales vivos (Pocillopora, Stylophora); se esconde dentro del coral cuando se le acerca.",
    "profundidad_m": {
     "min": 1,
     "max": 10
    },
    "distribucion": "Océano Pacífico, de las Ryukyu a las islas de la Línea y Mangareva; al sur hasta la Gran Barrera y las Australes.",
    "fuentes": [
     "fishbase_neocirrhites_armatus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 9.0,
    "tipo": "longitud total",
    "contraste": "LiveAquaria no publica datos rápidos de esta especie; vende ejemplares de ½ a 3½ in (≈ 1.3–8.9 cm).",
    "fuentes": [
     "fishbase_neocirrhites_armatus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carnívoro: come pequeños crustáceos (FishBase). En acuario, carnes marinas variadas, congelados y camarones vivos (LiveAquaria).",
    "fuentes": [
     "fishbase_neocirrhites_armatus",
     "liveaquaria_neocirrhites_armatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_neocirrhites_armatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura; el rango de acuario es de Quality Marine (LiveAquaria no publica datos rápidos de esta especie)."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_neocirrhites_armatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_neocirrhites_armatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "LiveAquaria pide 30 gal o más, con mucha roca viva para posarse y esconderse. Quality Marine también recomienda 30 gal o más.",
    "fuentes": [
     "liveaquaria_neocirrhites_armatus",
     "qualitymarine_neocirrhites_armatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Monógamo (FishBase). Mayormente pacífico; pasa el tiempo posado entre las ramas de corales duros esperando alimento (LiveAquaria). FishBase advierte que necesita agua bien oxigenada y que pierde color en cautiverio.",
    "fuentes": [
     "fishbase_neocirrhites_armatus",
     "liveaquaria_neocirrhites_armatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se refugia entre las ramas de los corales.",
    "fuentes": [
     "liveaquaria_neocirrhites_armatus",
     "fishbase_neocirrhites_armatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_neocirrhites_armatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Roca viva y corales ramificados donde posarse.",
     "Sin camarones pequeños."
    ],
    "riesgos": [
     "Come camarones pequeños.",
     "Puede molestar a gobios y blenios pequeños.",
     "Pierde color en cautiverio (FishBase)."
    ],
    "fuentes": [
     "liveaquaria_neocirrhites_armatus",
     "fishbase_neocirrhites_armatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/03/2015, según FishBase",
    "fuentes": [
     "fishbase_neocirrhites_armatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_neocirrhites_armatus",
    "fishbase_neocirrhites_armatus",
    "liveaquaria_neocirrhites_armatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "qualitymarine_neocirrhites_armatus"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez halcón llama",
    "nombre_cientifico": "Neocirrhites armatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": "LiveAquaria no publica datos rápidos; su descripción lo llama «mayormente pacífico».",
     "fuentes": [
      "liveaquaria_neocirrhites_armatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Mayormente pacífico. Se posa entre corales esperando comida. Necesita agua bien oxigenada.",
     "fuentes": [
      "fishbase_neocirrhites_armatus",
      "liveaquaria_neocirrhites_armatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria lo considera bueno para arrecife siempre que no haya camarones pequeños; precaución con gobios y blenios pequeños de fondo.",
     "fuentes": [
      "liveaquaria_neocirrhites_armatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pequeños crustáceos",
      "carnes marinas y congelados",
      "camarones vivos"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_neocirrhites_armatus",
      "liveaquaria_neocirrhites_armatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine; FishBase no indica temperatura.",
     "fuentes": [
      "qualitymarine_neocirrhites_armatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "LiveAquaria pide 30 gal o más, con mucha roca viva para posarse y esconderse.",
     "nota": "LiveAquaria no publica datos rápidos de esta especie; la cifra sale de su descripción.",
     "fuentes": [
      "liveaquaria_neocirrhites_armatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 9.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 8.9,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria no publica datos rápidos de esta especie; vende ejemplares de ½ a 3½ in (≈ 1.3–8.9 cm).",
     "fuentes": [
      "fishbase_neocirrhites_armatus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "ecsenius_midas",
   "nombre_comun": "Blenio Midas",
   "otros_nombres": [
    "Midas blenny",
    "Persian blenny"
   ],
   "nombre_cientifico": "Ecsenius midas",
   "autoridad": "Starck, 1969",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/ecsenius-midas.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/ecsenius-midas.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Blenniiformes",
    "familia": "Blenniidae",
    "subfamilia": "Salariinae",
    "aphia_id": 219271,
    "estado_worms": "aceptado",
    "sinonimos": [],
    "fuentes": [
     "worms_ecsenius_midas",
     "fishbase_ecsenius_midas"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes de coral, de zonas costeras claras a paredes externas, donde la corriente es moderada; nada a 2–3 m sobre el fondo. Su fase naranja-amarilla nada en grupo con los anthias Pseudanthias squamipinnis, a los que imita, y cambia de color rápidamente.",
    "profundidad_m": {
     "min": 2,
     "max": 40
    },
    "distribucion": "Indo-Pacífico, del golfo de Áqaba y la costa sudoriental de África a las Marquesas.",
    "fuentes": [
     "fishbase_ecsenius_midas"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 13.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 13 cm; LiveAquaria 6 in (≈ 15.2 cm) y vende ejemplares de hasta 6 in.",
    "fuentes": [
     "fishbase_ecsenius_midas",
     "liveaquaria_ecsenius_midas"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Se alimenta de plancton (FishBase). A diferencia de la mayoría de los blenios, en acuario necesita una dieta cárnica (carne de crustáceo picada, misis, artemia enriquecida) junto con preparados herbívoros y algas (LiveAquaria).",
    "fuentes": [
     "fishbase_ecsenius_midas",
     "liveaquaria_ecsenius_midas"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal) con muchas rocas donde posarse; en acuarios grandes su agresividad disminuye.",
    "fuentes": [
     "liveaquaria_ecsenius_midas"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Imita a los anthias y nada en grupo con ellos (FishBase). Pacífico, aunque a veces molesta a planctívoros pequeños y se sabe que pica a peces fuego y gobios; parte de su agresividad se relaciona con acuarios pequeños (LiveAquaria).",
    "fuentes": [
     "fishbase_ecsenius_midas",
     "liveaquaria_ecsenius_midas"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita rocas donde posarse.",
    "fuentes": [
     "liveaquaria_ecsenius_midas",
     "fishbase_ecsenius_midas"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_ecsenius_midas"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Rocas donde posarse.",
     "Acuario amplio para reducir su agresividad."
    ],
    "riesgos": [
     "Puede picar a peces fuego, gobios y planctívoros pequeños."
    ],
    "fuentes": [
     "liveaquaria_ecsenius_midas",
     "fishbase_ecsenius_midas"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 25/03/2009, según FishBase",
    "fuentes": [
     "fishbase_ecsenius_midas"
    ]
   },
   "fuentes_verificadas": [
    "worms_ecsenius_midas",
    "fishbase_ecsenius_midas",
    "liveaquaria_ecsenius_midas",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Blenio Midas",
    "nombre_cientifico": "Ecsenius midas",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico, aunque puede molestar a peces fuego y gobios en acuarios pequeños. Nada como una anguila y se posa en las rocas.",
     "fuentes": [
      "fishbase_ecsenius_midas",
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera un excelente candidato para arrecife.",
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "zooplancton",
      "misis y artemia enriquecida",
      "preparados herbívoros y algas"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_ecsenius_midas",
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal) con muchas rocas donde posarse; en acuarios grandes su agresividad disminuye.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 13.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 13 cm; LiveAquaria 6 in (≈ 15.2 cm) y vende ejemplares de hasta 6 in.",
     "fuentes": [
      "fishbase_ecsenius_midas",
      "liveaquaria_ecsenius_midas"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "choerodon_fasciatus",
   "nombre_comun": "Lábrido arlequín",
   "otros_nombres": [
    "Harlequin tuskfish",
    "Harlequin tusk wrasse"
   ],
   "nombre_cientifico": "Choerodon fasciatus",
   "autoridad": "(Günther, 1867)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/choerodon-fasciatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/choerodon-fasciatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Eupercaria incertae sedis (WoRMS)",
    "familia": "Labridae",
    "subfamilia": "Hypsigenyinae",
    "aphia_id": 277268,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Xiphochilus fasciatus Günther, 1867 (combinación original)",
     "Lienardella fasciata"
    ],
    "fuentes": [
     "worms_choerodon_fasciatus",
     "fishbase_choerodon_fasciatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes externos. Solitario y territorial. Tiene 7 u 8 pares de bandas alternas rojas, azules, blancas y negruzcas.",
    "profundidad_m": {
     "min": 5,
     "max": 35
    },
    "distribucion": "Pacífico occidental, en dos zonas separadas: de las Ryukyu a Taiwán, y de Nueva Caledonia a Queensland (Australia).",
    "fuentes": [
     "fishbase_choerodon_fasciatus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 30.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 30 cm; LiveAquaria 10 in (≈ 25.4 cm).",
    "fuentes": [
     "fishbase_choerodon_fasciatus",
     "liveaquaria_choerodon_fasciatus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carnívoro: come moluscos, crustáceos, gusanos y equinodermos (FishBase); usa sus dientes azules para triturar invertebrados. En acuario, misis y artemia congeladas enriquecidas, otros alimentos cárnicos, escamas y gránulos (LiveAquaria).",
    "fuentes": [
     "fishbase_choerodon_fasciatus",
     "liveaquaria_choerodon_fasciatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 25,
     "max_c": 28,
     "fuentes": [
      "fishbase_choerodon_fasciatus"
     ]
    },
    "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (25 °C)."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 473.1,
    "galones_us": 125,
    "justificacion": "Cifra de LiveAquaria (125 gal), con mucha roca viva y peces activos y moderadamente agresivos (ángeles, cirujanos, peces ballesta pequeños).",
    "fuentes": [
     "liveaquaria_choerodon_fasciatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Solitario y territorial (FishBase). Tímido de pequeño, gana confianza al crecer. Un solo ejemplar por acuario (LiveAquaria).",
    "fuentes": [
     "fishbase_choerodon_fasciatus",
     "liveaquaria_choerodon_fasciatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Territorial; un solo ejemplar por acuario. Necesita roca viva con escondites.",
    "fuentes": [
     "liveaquaria_choerodon_fasciatus",
     "fishbase_choerodon_fasciatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_choerodon_fasciatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Un solo ejemplar.",
     "Peces activos y moderadamente agresivos."
    ],
    "riesgos": [
     "Come caracoles, cangrejos y otros crustáceos pequeños."
    ],
    "fuentes": [
     "liveaquaria_choerodon_fasciatus",
     "fishbase_choerodon_fasciatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 12/04/2008, según FishBase",
    "fuentes": [
     "fishbase_choerodon_fasciatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_choerodon_fasciatus",
    "fishbase_choerodon_fasciatus",
    "liveaquaria_choerodon_fasciatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Lábrido arlequín",
    "nombre_cientifico": "Choerodon fasciatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial",
      "solitario"
     ],
     "descripcion": "Territorial y solitario: un solo ejemplar. Tímido de joven. No molesta a los corales, pero come crustáceos y caracoles.",
     "fuentes": [
      "fishbase_choerodon_fasciatus",
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria indica que no molesta a los corales, pero come crustáceos pequeños como caracoles y cangrejos.",
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "moluscos y crustáceos",
      "gusanos y equinodermos",
      "misis y artemia congeladas"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_choerodon_fasciatus",
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Discrepancia: el límite inferior de acuario (22.2 °C) está por debajo del mínimo natural indicado por FishBase (25 °C).",
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 473.1,
     "galones_us": 125,
     "justificacion": "Cifra de LiveAquaria (125 gal), con mucha roca viva y peces activos y moderadamente agresivos (ángeles, cirujanos, peces ballesta pequeños).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 30.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 3.8,
      "max": 22.9,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 30 cm; LiveAquaria 10 in (≈ 25.4 cm).",
     "fuentes": [
      "fishbase_choerodon_fasciatus",
      "liveaquaria_choerodon_fasciatus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "briareum_violaceum",
   "nombre_comun": "Pólipo estrella verde",
   "otros_nombres": [
    "Green star polyps (GSP)",
    "Starburst polyp",
    "Pachyclavularia violacea (sinónimo)"
   ],
   "nombre_cientifico": "Briareum violaceum",
   "autoridad": "(Quoy & Gaimard, 1833)",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/briareum-violaceum.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/briareum-violaceum.jpg"
   },
   "taxonomia": {
    "clase": "Octocorallia",
    "orden": "Scleralcyonacea",
    "familia": "Briareidae",
    "subfamilia": null,
    "aphia_id": 517640,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Clavularia violacea Quoy & Gaimard, 1833 (combinación original)",
     "Pachyclavularia violacea (combinación reemplazada)"
    ],
    "nota": "WoRMS acepta Briareum violaceum; Pachyclavularia violacea es una combinación reemplazada. LiveAquaria vende los pólipos estrella verdes como Briareum sp. (antes llamados Clavularia viridis), sin indicar la especie, así que sus datos de acuario no son específicos de B. violaceum.",
    "fuentes": [
     "worms_briareum_violaceum",
     "sealifebase_briareum_violaceum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónico (SeaLifeBase). LiveAquaria lo describe como coral colonial e incrustante, con pólipos de ocho tentáculos sobre una base común.",
    "profundidad_m": {
     "min": 0,
     "max": 31
    },
    "distribucion": "Indo-Pacífico occidental.",
    "fuentes": [
     "sealifebase_briareum_violaceum"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia incrustante",
    "contraste": "Ninguna fuente indica un tamaño máximo: es una colonia que crece cubriendo la superficie disponible.",
    "fuentes": [
     "sealifebase_briareum_violaceum"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Fotosintético: alberga algas simbióticas (zooxantelas) que le dan alimento. Necesita luz moderada a alta y aportes de yodo y otros oligoelementos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_briareum_violaceum"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 30 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
    "fuentes": [
     "saltwaterfish_briareum_violaceum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Coral pacífico y fácil de mantener. Crece rápido cubriendo roca, corales y hasta el vidrio. No daña a los corales cercanos, pero los corales agresivos sí pueden dañarlo. Retrae sus pólipos para defenderse (LiveAquaria).",
    "fuentes": [
     "sealifebase_briareum_violaceum",
     "liveaquaria_briareum_violaceum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No territorial, pero invade el espacio de otros corales al crecer.",
    "fuentes": [
     "liveaquaria_briareum_violaceum",
     "sealifebase_briareum_violaceum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_briareum_violaceum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Luz moderada a alta.",
     "Corriente media a fuerte.",
     "Yodo y oligoelementos."
    ],
    "riesgos": [
     "Crece sobre otros corales y la roca si no se controla.",
     "Los corales agresivos pueden dañarlo."
    ],
    "fuentes": [
     "liveaquaria_briareum_violaceum",
     "sealifebase_briareum_violaceum"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_briareum_violaceum"
    ]
   },
   "fuentes_verificadas": [
    "worms_briareum_violaceum",
    "sealifebase_briareum_violaceum",
    "liveaquaria_briareum_violaceum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "saltwaterfish_briareum_violaceum"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada a alta",
    "corriente": "media a fuerte",
    "ubicacion": "cualquier zona, mejor media a alta",
    "suplementos": "yodo y oligoelementos",
    "fuentes": [
     "liveaquaria_briareum_violaceum"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Pólipo estrella verde",
    "nombre_cientifico": "Briareum violaceum",
    "grupo": "coral",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Coral blando pacífico y fácil. Crece muy rápido cubriendo roca, otros corales y el vidrio. Retrae sus pólipos al sentirse amenazado.",
     "fuentes": [
      "sealifebase_briareum_violaceum",
      "liveaquaria_briareum_violaceum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Es un coral de arrecife apto para principiantes; conviene controlar su crecimiento porque cubre roca y otros corales (LiveAquaria).",
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "fotosintetico",
     "alimentos": [
      "luz (zooxantelas simbióticas)",
      "yodo y oligoelementos"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_briareum_violaceum"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 30 Gallons»). LiveAquaria y las fuentes científicas consultadas no publican un litraje para esta especie.",
     "nota": "Es el mínimo de una sola fuente comercial. La página de Saltwaterfish no indica la especie exacta del pólipo estrella.",
     "fuentes": [
      "saltwaterfish_briareum_violaceum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia incrustante",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Ninguna fuente indica un tamaño máximo: es una colonia que crece cubriendo la superficie disponible.",
     "fuentes": [
      "sealifebase_briareum_violaceum"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "entacmaea_quadricolor",
   "nombre_comun": "Anémona burbuja",
   "otros_nombres": [
    "Bubble tip anemone",
    "Rose bubble tip anemone",
    "Bulb-tentacle sea anemone"
   ],
   "nombre_cientifico": "Entacmaea quadricolor",
   "autoridad": "(Leuckart in Rüppell & Leuckart, 1828)",
   "grupo": "anémona",
   "imagen": {
    "archivo": "imagenes/entacmaea-quadricolor.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/entacmaea-quadricolor.jpg"
   },
   "taxonomia": {
    "clase": "Anthozoa (Hexacorallia)",
    "orden": "Actiniaria",
    "familia": "Actiniidae",
    "subfamilia": null,
    "aphia_id": 289898,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Actinia (Entacmaea) quadricolor (combinación original)",
     "Entacmaea ramsayi",
     "Gyrostoma stuhlmanni"
    ],
    "fuentes": [
     "worms_entacmaea_quadricolor",
     "sealifebase_entacmaea_quadricolor"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Fija en el fondo de grietas, de modo que solo se ven sus tentáculos. Alberga zooxantelas que producen alimento por fotosíntesis y hospeda al pez payaso Amphiprion clarkii; se dice que la forma de burbuja de sus tentáculos se relaciona con la presencia de peces (SeaLifeBase).",
    "profundidad_m": {
     "min": 0,
     "max": 200
    },
    "distribucion": "Indo-Pacífico: de Micronesia y Melanesia a África oriental y el Mar Rojo, y de Australia a Japón.",
    "fuentes": [
     "sealifebase_entacmaea_quadricolor"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 40.0,
    "tipo": "diámetro del disco oral",
    "contraste": "Diferencia entre fuentes: SeaLifeBase hasta 40 cm de disco oral (en ejemplares solitarios de aguas profundas; en aguas someras unos 5 cm); LiveAquaria hasta 12 in (≈ 30.5 cm).",
    "fuentes": [
     "sealifebase_entacmaea_quadricolor",
     "liveaquaria_entacmaea_quadricolor"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carnívora: estira sus tentáculos para capturar alimento cuando tiene hambre (LiveAquaria). Además obtiene alimento de sus zooxantelas fotosintéticas, por lo que necesita luz moderada a alta (SeaLifeBase y LiveAquaria).",
    "fuentes": [
     "sealifebase_entacmaea_quadricolor",
     "liveaquaria_entacmaea_quadricolor"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal o más), porque puede llegar a 12 in de diámetro; recomienda un acuario más grande si convive con peces o en un arrecife mixto.",
    "fuentes": [
     "liveaquaria_entacmaea_quadricolor"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Se fija en el fondo de grietas y hospeda peces payaso (SeaLifeBase). Cuando tiene hambre estira sus tentáculos y, saciada, vuelven a su forma de burbuja. Necesita un acuario grande y establecido con muy buena calidad del agua (LiveAquaria).",
    "fuentes": [
     "sealifebase_entacmaea_quadricolor",
     "liveaquaria_entacmaea_quadricolor"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se fija en el fondo de grietas de la roca o el cascajo.",
    "fuentes": [
     "liveaquaria_entacmaea_quadricolor",
     "sealifebase_entacmaea_quadricolor"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_entacmaea_quadricolor"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario establecido con muy buena filtración.",
     "Luz moderada a alta.",
     "Corriente media."
    ],
    "riesgos": [
     "Exige agua de muy buena calidad, filtración fuerte y buen espumador."
    ],
    "fuentes": [
     "liveaquaria_entacmaea_quadricolor",
     "sealifebase_entacmaea_quadricolor"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_entacmaea_quadricolor"
    ]
   },
   "fuentes_verificadas": [
    "worms_entacmaea_quadricolor",
    "sealifebase_entacmaea_quadricolor",
    "liveaquaria_entacmaea_quadricolor",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada a alta",
    "corriente": "media",
    "ubicacion": "fondo",
    "suplementos": "yodo y oligoelementos",
    "fuentes": [
     "liveaquaria_entacmaea_quadricolor"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Anémona burbuja",
    "nombre_cientifico": "Entacmaea quadricolor",
    "grupo": "anémona",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Semiagresiva. Hospeda peces payaso. Necesita luz moderada a alta y agua de muy buena calidad.",
     "fuentes": [
      "sealifebase_entacmaea_quadricolor",
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria la marca «con precaución» en sus datos rápidos; la parte consultada de su descripción no explica el motivo.",
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "presas cárnicas pequeñas",
      "luz (zooxantelas simbióticas)"
     ],
     "nota": "Combina la captura de presas con la fotosíntesis de sus zooxantelas.",
     "fuentes": [
      "sealifebase_entacmaea_quadricolor",
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal o más), porque puede llegar a 12 in de diámetro; recomienda un acuario más grande si convive con peces o en un arrecife mixto.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 40.0,
     "medida": "diámetro del disco oral",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: SeaLifeBase hasta 40 cm de disco oral (en ejemplares solitarios de aguas profundas; en aguas someras unos 5 cm); LiveAquaria hasta 12 in (≈ 30.5 cm).",
     "fuentes": [
      "sealifebase_entacmaea_quadricolor",
      "liveaquaria_entacmaea_quadricolor"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "radianthus_crispa",
   "nombre_comun": "Anémona sebae",
   "otros_nombres": [
    "Sebae anemone",
    "Leathery sea anemone",
    "Heteractis crispa (nombre anterior)"
   ],
   "nombre_cientifico": "Radianthus crispa",
   "autoridad": "(Hemprich & Ehrenberg in Ehrenberg, 1834)",
   "grupo": "anémona",
   "imagen": {
    "archivo": "imagenes/radianthus-crispa.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/radianthus-crispa.jpg"
   },
   "taxonomia": {
    "clase": "Anthozoa (Hexacorallia)",
    "orden": "Actiniaria",
    "familia": "Stichodactylidae",
    "subfamilia": null,
    "aphia_id": 290089,
    "estado_worms": "aceptado",
    "sinonimos": [
     "Actinia (Entacmaea) crispa (combinación original)",
     "Heteractis crispa (nombre usado en acuariofilia)",
     "Radianthus crispus"
    ],
    "nota": "WoRMS acepta Radianthus crispa; SeaLifeBase y LiveAquaria siguen usando Heteractis crispa. En el comercio, «sebae» también se aplica a Heteractis malu: la página de LiveAquaria mezcla las dos especies, así que sus datos tienen confianza baja.",
    "fuentes": [
     "worms_radianthus_crispa",
     "sealifebase_radianthus_crispa"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Submareal, entre coral muerto y cascajo rocoso (SeaLifeBase).",
    "profundidad_m": null,
    "distribucion": "Indo-Pacífico occidental.",
    "fuentes": [
     "sealifebase_radianthus_crispa"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 50.8,
    "tipo": "diámetro",
    "contraste": "SeaLifeBase no indica tamaño; LiveAquaria indica 20 in (≈ 50.8 cm), en una página que mezcla dos especies.",
    "fuentes": [
     "sealifebase_radianthus_crispa",
     "liveaquaria_radianthus_crispa"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carnívora: una vez aclimatada, se le da pescado, gusanos, almejas, camarón y otros alimentos cárnicos una vez por semana. Necesita iluminación intensa (LiveAquaria).",
    "fuentes": [
     "liveaquaria_radianthus_crispa"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (30 gal).",
    "fuentes": [
     "liveaquaria_radianthus_crispa"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Su aclimatación es muy difícil: solo para aficionados muy expertos. Un pez payaso ayuda a que se adapte. Cuando está sana se vuelve muy pegajosa y es difícil despegarla sin dañarla (LiveAquaria).",
    "fuentes": [
     "sealifebase_radianthus_crispa",
     "liveaquaria_radianthus_crispa"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Elige su lugar entre zonas de arena y roca porosa.",
    "fuentes": [
     "liveaquaria_radianthus_crispa",
     "sealifebase_radianthus_crispa"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_radianthus_crispa"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Solo para expertos.",
     "Luz intensa.",
     "Arena y roca viva porosa."
    ],
    "riesgos": [
     "Aclimatación muy difícil.",
     "Se pega con fuerza a lo que toca y es difícil despegarla sin dañarla."
    ],
    "fuentes": [
     "liveaquaria_radianthus_crispa",
     "sealifebase_radianthus_crispa"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_radianthus_crispa"
    ]
   },
   "fuentes_verificadas": [
    "worms_radianthus_crispa",
    "sealifebase_radianthus_crispa",
    "liveaquaria_radianthus_crispa",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "alta",
    "corriente": "media",
    "ubicacion": "fondo",
    "suplementos": "yodo y oligoelementos",
    "fuentes": [
     "liveaquaria_radianthus_crispa"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Anémona sebae",
    "nombre_cientifico": "Radianthus crispa",
    "grupo": "anémona",
    "temperamento": {
     "valor": "agresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Agresiva y difícil de aclimatar: solo para expertos. Hospeda peces payaso. Necesita luz intensa.",
     "fuentes": [
      "sealifebase_radianthus_crispa",
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria la marca «con precaución» en sus datos rápidos y la clasifica como agresiva.",
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "pescado y camarón",
      "gusanos y almejas",
      "luz intensa"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (30 gal).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 50.8,
     "medida": "diámetro",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo, según LiveAquaria; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño; LiveAquaria indica 20 in (≈ 50.8 cm), en una página que mezcla dos especies.",
     "fuentes": [
      "sealifebase_radianthus_crispa",
      "liveaquaria_radianthus_crispa"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "radianthus_magnifica",
   "nombre_comun": "Anémona magnífica",
   "otros_nombres": [
    "Magnificent anemone",
    "Ritteri anemone",
    "Heteractis magnifica (nombre anterior)"
   ],
   "nombre_cientifico": "Radianthus magnifica",
   "autoridad": "(Quoy & Gaimard, 1833)",
   "grupo": "anémona",
   "imagen": {
    "archivo": "imagenes/radianthus-magnifica.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/radianthus-magnifica.jpg"
   },
   "taxonomia": {
    "clase": "Anthozoa (Hexacorallia)",
    "orden": "Actiniaria",
    "familia": "Stichodactylidae",
    "subfamilia": null,
    "aphia_id": 854493,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Actinia magnifica Quoy & Gaimard, 1833 (combinación original)",
     "Heteractis magnifica (nombre usado en acuariofilia)",
     "Heteractis ritteri",
     "Radianthus ritteri"
    ],
    "nota": "WoRMS acepta Radianthus magnifica; Heteractis magnifica es su nombre anterior y SeaLifeBase todavía lo usa. En el comercio también se llama «ritteri».",
    "fuentes": [
     "worms_radianthus_magnifica",
     "sealifebase_radianthus_magnifica"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Sésil y solitaria (SeaLifeBase).",
    "profundidad_m": {
     "min": 1,
     "max": 50
    },
    "distribucion": "Indo-Pacífico.",
    "fuentes": [
     "sealifebase_radianthus_magnifica"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 91.4,
    "tipo": "diámetro",
    "contraste": "SeaLifeBase no indica tamaño; Quality Marine indica que puede llegar a casi 36 in (≈ 91.4 cm) y que es la segunda anémona más grande.",
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carnívora: Quality Marine recomienda darle a mano trocitos de alimentos cárnicos. Además necesita luz intensa para alimentar a sus zooxantelas simbióticas por fotosíntesis.",
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica temperatura; el rango es de Quality Marine."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": null,
    "galones_us": null,
    "justificacion": "Quality Marine recomienda acuarios grandes por su tamaño, pero no da una cifra.",
    "fuentes": [],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Puede desplazarse con su pie hasta el lugar del acuario que más le conviene. Hospeda muchas especies de peces payaso, entre ellas A. ocellaris y A. percula. Quality Marine la clasifica como agresiva y de cuidado difícil.",
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Busca un lugar donde enterrar su pie en fondo arenoso, fangoso o de cascajo.",
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario grande y bien establecido.",
     "Luz intensa.",
     "Fondo de arena o cascajo donde fijar su pie."
    ],
    "riesgos": [
     "Cuidado difícil.",
     "Puede desplazarse por el acuario.",
     "No tolera medicamentos con cobre."
    ],
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_radianthus_magnifica"
    ]
   },
   "fuentes_verificadas": [
    "worms_radianthus_magnifica",
    "sealifebase_radianthus_magnifica",
    "qualitymarine_radianthus_magnifica",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "alta",
    "corriente": "no indicada",
    "ubicacion": "fondo de arena, fango o cascajo",
    "fuentes": [
     "qualitymarine_radianthus_magnifica"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Anémona magnífica",
    "nombre_cientifico": "Radianthus magnifica",
    "grupo": "anémona",
    "temperamento": {
     "valor": "agresivo",
     "nota": "Quality Marine indica «Behavior: Agressive».",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Agresiva y difícil (solo expertos). Puede desplazarse por el acuario. Hospeda peces payaso. Necesita luz intensa.",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Criterio de AIRI: Quality Marine no indica si es apta para arrecife, pero advierte que puede desplazarse por el acuario y la clasifica como agresiva.",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "trocitos de alimentos cárnicos",
      "luz intensa (zooxantelas simbióticas)"
     ],
     "nota": "Combina la captura de alimento con la fotosíntesis de sus zooxantelas.",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine.",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": null,
     "galones_us": null,
     "justificacion": "Quality Marine recomienda acuarios grandes por su tamaño, pero no da una cifra.",
     "nota": "Ninguna fuente consultada publica un litraje mínimo para este organismo; se deja en null en lugar de estimarlo.",
     "fuentes": [],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 91.4,
     "medida": "diámetro",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño; Quality Marine indica que puede llegar a casi 36 in (≈ 91.4 cm) y que es la segunda anémona más grande.",
     "fuentes": [
      "qualitymarine_radianthus_magnifica"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "capnella_sp",
   "nombre_comun": "Árbol de Kenia",
   "otros_nombres": [
    "Kenya tree coral",
    "Cauliflower soft coral"
   ],
   "nombre_cientifico": "Capnella sp.",
   "autoridad": "Gray, 1869 (género)",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/capnella-sp.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/capnella-sp.jpg"
   },
   "taxonomia": {
    "clase": "Octocorallia",
    "orden": "Malacalcyonacea",
    "familia": "Capnellidae",
    "subfamilia": null,
    "aphia_id": 146763,
    "estado_worms": "aceptado",
    "rango": "género",
    "sinonimos": [],
    "nota": "Ficha a nivel de género: LiveAquaria y Saltwaterfish venden el árbol de Kenia como Capnella sp., sin indicar especie; WoRMS acepta 20 especies en el género. LiveAquaria lo sitúa en la familia Nephtheidae; WoRMS lo coloca en Capnellidae.",
    "fuentes": [
     "worms_capnella_sp"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "WoRMS no describe el hábitat del género. LiveAquaria lo presenta como un coral blando arborescente, resistente y de crecimiento vigoroso.",
    "profundidad_m": null,
    "distribucion": "No indicada para el género en las fuentes consultadas.",
    "fuentes": [
     "liveaquaria_capnella_sp"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia arborescente",
    "contraste": "Ninguna fuente indica un tamaño máximo; crece con vigor una vez establecido.",
    "fuentes": [
     "liveaquaria_capnella_sp"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Saltwaterfish lo clasifica como filtrador. LiveAquaria pide luz moderada a alta y aportes de estroncio, calcio, oligoelementos, yodo y magnesio.",
    "fuentes": [
     "saltwaterfish_capnella_sp",
     "liveaquaria_capnella_sp"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_capnella_sp"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_capnella_sp"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_capnella_sp"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 189.2,
    "galones_us": 50,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons»).",
    "fuentes": [
     "saltwaterfish_capnella_sp"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Coral blando resistente que tolera condiciones no ideales; muy recomendado para principiantes. LiveAquaria lo clasifica como semiagresivo y pide dejar espacio con otros corales; algunas variedades producen sustancias nocivas, aunque normalmente no se considera una amenaza para los corales duros.",
    "fuentes": [
     "liveaquaria_capnella_sp"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita espacio libre a su alrededor.",
    "fuentes": [
     "liveaquaria_capnella_sp"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "saltwaterfish_capnella_sp",
     "liveaquaria_capnella_sp"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Luz moderada a alta.",
     "Corriente media a fuerte.",
     "Espacio respecto a otros corales."
    ],
    "riesgos": [
     "Algunas variedades producen sustancias nocivas para otros corales (LiveAquaria)."
    ],
    "fuentes": [
     "liveaquaria_capnella_sp"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No aplica (ficha de género)",
    "fuentes": [
     "worms_capnella_sp"
    ]
   },
   "fuentes_verificadas": [
    "worms_capnella_sp",
    "liveaquaria_capnella_sp",
    "saltwaterfish_capnella_sp",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada a alta",
    "corriente": "media a fuerte",
    "ubicacion": "cualquiera",
    "suplementos": "estroncio, calcio, oligoelementos, yodo y magnesio",
    "fuentes": [
     "liveaquaria_capnella_sp"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Árbol de Kenia",
    "nombre_cientifico": "Capnella sp.",
    "grupo": "coral",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria lo clasifica como semiagresivo; Saltwaterfish, como pacífico.",
     "fuentes": [
      "liveaquaria_capnella_sp"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Coral blando resistente, ideal para principiantes. Crece rápido; hay que dejarle espacio respecto a otros corales.",
     "fuentes": [
      "liveaquaria_capnella_sp"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Es un coral de arrecife; Saltwaterfish lo marca como apto. Conviene dejarle espacio porque crece con vigor (LiveAquaria).",
     "fuentes": [
      "saltwaterfish_capnella_sp",
      "liveaquaria_capnella_sp"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "filtrador",
     "alimentos": [
      "partículas en suspensión",
      "luz moderada a alta",
      "estroncio, calcio, yodo y magnesio"
     ],
     "nota": null,
     "fuentes": [
      "saltwaterfish_capnella_sp",
      "liveaquaria_capnella_sp"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_capnella_sp"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 189.2,
     "galones_us": 50,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons»).",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_capnella_sp"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia arborescente",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Ninguna fuente indica un tamaño máximo; crece con vigor una vez establecido.",
     "fuentes": [
      "liveaquaria_capnella_sp"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "xenia_elongata",
   "nombre_comun": "Xenia pulsante",
   "otros_nombres": [
    "Pulsing xenia",
    "Pumping xenia",
    "Fast pulse coral"
   ],
   "nombre_cientifico": "Xenia elongata",
   "autoridad": "Dana, 1846",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/xenia-elongata.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/xenia-elongata.jpg"
   },
   "taxonomia": {
    "clase": "Octocorallia",
    "orden": "Malacalcyonacea",
    "familia": "Xeniidae",
    "subfamilia": null,
    "aphia_id": 287872,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Loridella elongata"
    ],
    "nota": "SeaLifeBase no tiene información pública de esta especie. El litraje viene de una xenia «pom pom» de Saltwaterfish, que puede ser otra especie de Xenia.",
    "fuentes": [
     "worms_xenia_elongata"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Las fuentes consultadas no describen su hábitat natural. LiveAquaria la describe como coral colonial de pólipos de ocho tentáculos que forman tallos al crecer.",
    "profundidad_m": null,
    "distribucion": "No indicada en las fuentes consultadas.",
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia",
    "contraste": "Ninguna fuente indica un tamaño máximo.",
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Fotosintética: sus zooxantelas simbióticas le aportan la mayor parte del alimento. Necesita yodo y oligoelementos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 94.6,
    "galones_us": 25,
    "justificacion": "Cifra de Saltwaterfish para una xenia pulsante «pom pom» (25 gal).",
    "fuentes": [
     "saltwaterfish_xenia_elongata"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Sus pólipos «laten» abriéndose y cerrándose; no se sabe con certeza por qué, y dejar de hacerlo no indica necesariamente mala salud. Las xenias de acuicultura son más resistentes y se reproducen rápido (LiveAquaria).",
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se extiende rápido; necesita espacio respecto a animales sésiles.",
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "saltwaterfish_xenia_elongata",
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Luz moderada a alta.",
     "Corriente media a fuerte.",
     "Yodo y oligoelementos."
    ],
    "riesgos": [
     "Puede invadir el espacio de otros corales blandos."
    ],
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada; SeaLifeBase no tiene información pública de la especie",
    "fuentes": [
     "worms_xenia_elongata"
    ]
   },
   "fuentes_verificadas": [
    "worms_xenia_elongata",
    "liveaquaria_xenia_elongata",
    "saltwaterfish_xenia_elongata",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada (datos rápidos) a alta (descripción)",
    "corriente": "media a fuerte",
    "ubicacion": "no indicada",
    "suplementos": "yodo y oligoelementos",
    "fuentes": [
     "liveaquaria_xenia_elongata"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Xenia pulsante",
    "nombre_cientifico": "Xenia elongata",
    "grupo": "coral",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Coral blando pacífico cuyos pólipos «laten». Se reproduce rápido: hay que dejarle espacio, sobre todo respecto a otros corales blandos.",
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Coral de arrecife; Saltwaterfish lo marca como apto. Se reproduce rápido, así que conviene dejar espacio con otros corales blandos (LiveAquaria).",
     "fuentes": [
      "saltwaterfish_xenia_elongata",
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "fotosintetico",
     "alimentos": [
      "luz (zooxantelas simbióticas)",
      "yodo y oligoelementos"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 94.6,
     "galones_us": 25,
     "justificacion": "Cifra de Saltwaterfish para una xenia pulsante «pom pom» (25 gal).",
     "nota": "Es el mínimo de una sola fuente comercial y corresponde a otra variedad de xenia.",
     "fuentes": [
      "saltwaterfish_xenia_elongata"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Ninguna fuente indica un tamaño máximo.",
     "fuentes": [
      "liveaquaria_xenia_elongata"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "zoanthus_sp",
   "nombre_comun": "Zoántidos",
   "otros_nombres": [
    "Zoanthids",
    "Zoas",
    "Colony polyps",
    "Button polyps"
   ],
   "nombre_cientifico": "Zoanthus sp.",
   "autoridad": "Lamarck, 1801 (género)",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/zoanthus-sp.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zoanthus-sp.jpg"
   },
   "taxonomia": {
    "clase": "Anthozoa (Hexacorallia)",
    "orden": "Zoantharia",
    "familia": "Zoanthidae",
    "subfamilia": null,
    "aphia_id": 206284,
    "estado_worms": "aceptado",
    "rango": "género",
    "sinonimos": [],
    "nota": "Ficha a nivel de género: los zoántidos se venden por variedades de color (Zoanthus sp.), no por especie. WoRMS reconoce numerosas especies en el género.",
    "fuentes": [
     "worms_zoanthus_sp"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas de cascajo rocoso, generalmente en bahías o lagunas cerca de la superficie (Quality Marine).",
    "profundidad_m": null,
    "distribucion": "No indicada para el género en las fuentes consultadas.",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia (alfombra de pólipos)",
    "contraste": "Ninguna fuente indica un tamaño máximo: forman colonias que se extienden por la roca.",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Fotosintéticos: obtienen la mayor parte de sus nutrientes por fotosíntesis, y las tomas ocasionales de alimento planctónico les benefician. Se recomiendan calcio, estroncio, yodo, magnesio y oligoelementos (Quality Marine).",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 189.2,
    "galones_us": 50,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons»).",
    "fuentes": [
     "saltwaterfish_zoanthus_sp"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Fáciles de mantener y de propagar; buenos para principiantes. Se extienden y reproducen con facilidad (Quality Marine). LiveAquaria los clasifica como semiagresivos.",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se extienden por la roca; necesitan espacio respecto a otros corales.",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario bien establecido.",
     "Luz y corriente moderadas.",
     "Espacio respecto a otros corales."
    ],
    "riesgos": [
     "No toleran medicamentos con cobre.",
     "Pueden invadir el espacio de otros corales."
    ],
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "grupo": "coral"
      },
      "efecto": "precaucion",
      "motivo": "Se extiende con facilidad: la fuente pide dejar espacio respecto a otros corales.",
      "cita": "Zoanthus Polyps will spread out and reproduce easily, be sure to allow enough space between other corals.",
      "nota": "La página de Quality Marine muestra el producto «Mean Green Colony Polyp» (el nombre no coincide con la URL).",
      "fuentes": [
       "qualitymarine_zoanthus_sp"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "No aplica (ficha de género)",
    "fuentes": [
     "worms_zoanthus_sp"
    ]
   },
   "fuentes_verificadas": [
    "worms_zoanthus_sp",
    "qualitymarine_zoanthus_sp",
    "saltwaterfish_zoanthus_sp",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp",
    "liveaquaria_zoanthus_sp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada",
    "corriente": "moderada",
    "ubicacion": "baja a media (Saltwaterfish)",
    "suplementos": "calcio, estroncio, yodo, magnesio y oligoelementos",
    "fuentes": [
     "qualitymarine_zoanthus_sp"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Zoántidos",
    "nombre_cientifico": "Zoanthus sp.",
    "grupo": "coral",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "LiveAquaria los clasifica como semiagresivos; Saltwaterfish, como pacíficos.",
     "fuentes": [
      "liveaquaria_zoanthus_sp"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "Fáciles y aptos para principiantes. Se extienden rápido formando alfombras de colores; hay que dejarles espacio.",
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Quality Marine, LiveAquaria y Saltwaterfish los consideran aptos para arrecife.",
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "fotosintetico",
     "alimentos": [
      "luz (fotosíntesis)",
      "alimento planctónico ocasional",
      "calcio, estroncio, yodo y magnesio"
     ],
     "nota": null,
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine (LiveAquaria no lo publica).",
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 189.2,
     "galones_us": 50,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons»).",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_zoanthus_sp"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia (alfombra de pólipos)",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Ninguna fuente indica un tamaño máximo: forman colonias que se extienden por la roca.",
     "fuentes": [
      "qualitymarine_zoanthus_sp"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "caulastraea_furcata",
   "nombre_comun": "Coral candy cane",
   "otros_nombres": [
    "Candy cane coral",
    "Trumpet coral",
    "Torch coral (SeaLifeBase)"
   ],
   "nombre_cientifico": "Caulastraea furcata",
   "autoridad": "Dana, 1846",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/caulastraea-furcata.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/caulastraea-furcata.jpg"
   },
   "taxonomia": {
    "clase": "Anthozoa (Hexacorallia)",
    "orden": "Scleractinia",
    "familia": "Merulinidae",
    "subfamilia": null,
    "aphia_id": 289577,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Caulastraea distorta Dana, 1846",
     "Caulastrea furcata (grafía incorrecta)"
    ],
    "nota": "Es un coral duro de pólipo grande (LPS). LiveAquaria escribe «Caulastrea» y lo sitúa en Faviidae; WoRMS usa Caulastraea y la familia Merulinidae.",
    "fuentes": [
     "worms_caulastraea_furcata",
     "sealifebase_caulastraea_furcata"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Pendientes arrecifales protegidas con sustrato parcialmente arenoso, y lagunas (SeaLifeBase).",
    "profundidad_m": {
     "min": 0,
     "max": 40
    },
    "distribucion": "Indo-Pacífico: de Somalia y Madagascar a Samoa; al norte hasta Ryukyu; al sur hasta Nueva Caledonia.",
    "fuentes": [
     "sealifebase_caulastraea_furcata"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia",
    "contraste": "SeaLifeBase no indica tamaño máximo de la colonia; sus coralitos miden menos de 19 mm de diámetro.",
    "fuentes": [
     "liveaquaria_caulastraea_furcata"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Zooxantelado (WoRMS): obtiene alimento de sus algas simbióticas. LiveAquaria recomienda alimento adicional semanal (artemia o microplancton) y aportes de calcio, estroncio y oligoelementos.",
    "fuentes": [
     "worms_caulastraea_furcata",
     "liveaquaria_caulastraea_furcata"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 189.2,
    "galones_us": 50,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons»).",
    "fuentes": [
     "saltwaterfish_caulastraea_furcata"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Resistente y relativamente pacífico, con tentáculos barredores muy cortos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_caulastraea_furcata"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Tentáculos barredores muy cortos: casi no daña a corales vecinos.",
    "fuentes": [
     "liveaquaria_caulastraea_furcata"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "saltwaterfish_caulastraea_furcata"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Luz moderada.",
     "Corriente media.",
     "Calcio, estroncio y oligoelementos."
    ],
    "riesgos": [
     "Las fuentes consultadas no indican riesgos específicos de convivencia."
    ],
    "fuentes": [
     "liveaquaria_caulastraea_furcata"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 24/10/2023, según SeaLifeBase",
    "otros": "Incluido en el Apéndice II de CITES (SeaLifeBase): su comercio internacional está regulado.",
    "fuentes": [
     "sealifebase_caulastraea_furcata"
    ]
   },
   "fuentes_verificadas": [
    "worms_caulastraea_furcata",
    "sealifebase_caulastraea_furcata",
    "liveaquaria_caulastraea_furcata",
    "saltwaterfish_caulastraea_furcata",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada",
    "corriente": "media",
    "ubicacion": "cualquiera (LiveAquaria) o fondo (Saltwaterfish)",
    "suplementos": "calcio, estroncio y oligoelementos",
    "fuentes": [
     "liveaquaria_caulastraea_furcata"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Coral candy cane",
    "nombre_cientifico": "Caulastraea furcata",
    "grupo": "coral",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Coral duro resistente y pacífico, con tentáculos barredores muy cortos.",
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Coral de arrecife; Saltwaterfish lo marca como apto.",
     "fuentes": [
      "saltwaterfish_caulastraea_furcata"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "fotosintetico",
     "alimentos": [
      "luz (zooxantelas)",
      "artemia o microplancton semanal",
      "calcio y estroncio"
     ],
     "nota": null,
     "fuentes": [
      "worms_caulastraea_furcata",
      "liveaquaria_caulastraea_furcata"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 189.2,
     "galones_us": 50,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons»).",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_caulastraea_furcata"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica tamaño máximo de la colonia; sus coralitos miden menos de 19 mm de diámetro.",
     "fuentes": [
      "liveaquaria_caulastraea_furcata"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "clavularia_sp",
   "nombre_comun": "Pólipos de clavo",
   "otros_nombres": [
    "Clove polyps",
    "Daisy polyps",
    "Palm tree clove"
   ],
   "nombre_cientifico": "Clavularia sp.",
   "autoridad": "Blainville, 1830 (género)",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/clavularia-sp.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/clavularia-sp.jpg"
   },
   "taxonomia": {
    "clase": "Octocorallia",
    "orden": "Malacalcyonacea",
    "familia": "Clavulariidae",
    "subfamilia": null,
    "aphia_id": 125286,
    "estado_worms": "aceptado",
    "rango": "género",
    "sinonimos": [],
    "nota": "Ficha a nivel de género: Quality Marine y Saltwaterfish los venden como Clavularia sp. WoRMS reconoce muchas especies; la especie tipo es Clavularia viridis.",
    "fuentes": [
     "worms_clavularia_sp"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Generalmente cerca de las pendientes altas del arrecife (Quality Marine).",
    "profundidad_m": null,
    "distribucion": "No indicada para el género en las fuentes consultadas.",
    "fuentes": [
     "qualitymarine_clavularia_sp"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia",
    "contraste": "Ninguna fuente indica un tamaño máximo; sus pólipos varían mucho de tamaño.",
    "fuentes": [
     "qualitymarine_clavularia_sp"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Fotosintéticos: obtienen la mayor parte de sus nutrientes por fotosíntesis, y las tomas adicionales de alimento planctónico les benefician. Se recomiendan calcio, estroncio, yodo, magnesio y oligoelementos (Quality Marine).",
    "fuentes": [
     "qualitymarine_clavularia_sp"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_clavularia_sp"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Quality Marine indica 72–78 °F; Saltwaterfish indica 75–80 °F (≈ 23.9–26.7 °C). Se usa el de Quality Marine."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_clavularia_sp"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_clavularia_sp"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": null,
    "galones_us": null,
    "justificacion": "Ninguna fuente consultada publica un litraje: Saltwaterfish deja ese dato vacío.",
    "fuentes": [],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Fáciles de mantener y de propagar; buenos para principiantes. Se extienden y reproducen con facilidad (Quality Marine). Saltwaterfish los marca como pacíficos y seguros con corales e invertebrados.",
    "fuentes": [
     "qualitymarine_clavularia_sp",
     "saltwaterfish_clavularia_sp"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se extiende por la roca; necesita espacio respecto a otros corales.",
    "fuentes": [
     "qualitymarine_clavularia_sp"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "qualitymarine_clavularia_sp",
     "saltwaterfish_clavularia_sp"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario bien establecido.",
     "Corriente suave.",
     "Luz moderada a fuerte."
    ],
    "riesgos": [
     "No toleran medicamentos con cobre.",
     "Pueden invadir el espacio de otros corales."
    ],
    "fuentes": [
     "qualitymarine_clavularia_sp"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "grupo": "coral"
      },
      "efecto": "precaucion",
      "motivo": "Se extiende con facilidad: la fuente pide dejar espacio respecto a otros corales.",
      "cita": "Clove Polyps will spread out and reproduce easily, be sure to allow enough space between other corals.",
      "fuentes": [
       "qualitymarine_clavularia_sp"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "No aplica (ficha de género)",
    "fuentes": [
     "worms_clavularia_sp"
    ]
   },
   "fuentes_verificadas": [
    "worms_clavularia_sp",
    "qualitymarine_clavularia_sp",
    "saltwaterfish_clavularia_sp",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada a fuerte (Quality Marine) o moderada (Saltwaterfish)",
    "corriente": "suave",
    "ubicacion": "baja a media (Saltwaterfish)",
    "suplementos": "calcio, estroncio, yodo, magnesio y oligoelementos",
    "fuentes": [
     "qualitymarine_clavularia_sp"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Pólipos de clavo",
    "nombre_cientifico": "Clavularia sp.",
    "grupo": "coral",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "saltwaterfish_clavularia_sp"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Coral blando pacífico y fácil, para principiantes. Se extiende rápido; hay que dejarle espacio.",
     "fuentes": [
      "qualitymarine_clavularia_sp",
      "saltwaterfish_clavularia_sp"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Quality Marine y Saltwaterfish los consideran aptos para arrecife.",
     "fuentes": [
      "qualitymarine_clavularia_sp",
      "saltwaterfish_clavularia_sp"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "fotosintetico",
     "alimentos": [
      "luz (fotosíntesis)",
      "alimento planctónico",
      "calcio, estroncio, yodo y magnesio"
     ],
     "nota": null,
     "fuentes": [
      "qualitymarine_clavularia_sp"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Quality Marine 22.2–25.6 °C; Saltwaterfish 23.9–26.7 °C.",
     "fuentes": [
      "qualitymarine_clavularia_sp"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": null,
     "galones_us": null,
     "justificacion": "Ninguna fuente consultada publica un litraje: Saltwaterfish deja ese dato vacío.",
     "nota": "Ninguna fuente consultada publica un litraje mínimo para este organismo; se deja en null en lugar de estimarlo.",
     "fuentes": [],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Ninguna fuente indica un tamaño máximo; sus pólipos varían mucho de tamaño.",
     "fuentes": [
      "qualitymarine_clavularia_sp"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "nassarius_sp",
   "nombre_comun": "Caracol Nassarius",
   "otros_nombres": [
    "Nassarius snail"
   ],
   "nombre_cientifico": "Nassarius sp.",
   "autoridad": "Duméril, 1805 (género)",
   "grupo": "caracol",
   "imagen": {
    "archivo": "imagenes/nassarius-sp.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/nassarius-sp.jpg"
   },
   "taxonomia": {
    "clase": "Gastropoda",
    "orden": "Neogastropoda",
    "familia": "Nassariidae",
    "subfamilia": null,
    "aphia_id": 138235,
    "estado_worms": "aceptado",
    "rango": "género",
    "sinonimos": [],
    "nota": "Ficha a nivel de género: LiveAquaria y Saltwaterfish lo venden como Nassarius sp. WoRMS reúne cientos de especies en el género.",
    "fuentes": [
     "worms_nassarius_sp"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Las fuentes consultadas no describen su hábitat natural. En acuario se entierra en la arena con el sifón asomando (LiveAquaria).",
    "profundidad_m": null,
    "distribucion": "No indicada para el género en las fuentes consultadas.",
    "fuentes": [
     "liveaquaria_nassarius_sp"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": 1.3,
    "tipo": "longitud de la concha",
    "contraste": "Diferencia entre fuentes: LiveAquaria ½ in (≈ 1.3 cm); Saltwaterfish 1 in (≈ 2.5 cm).",
    "fuentes": [
     "liveaquaria_nassarius_sp"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Carroñero y detritívoro: come detritos, restos de comida, materia orgánica en descomposición y desechos de peces. LiveAquaria lo clasifica como carnívoro.",
    "fuentes": [
     "liveaquaria_nassarius_sp"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 18.9,
    "galones_us": 5,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 5 Gallons»).",
    "fuentes": [
     "saltwaterfish_nassarius_sp"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pequeño carroñero muy activo. Se entierra en la arena con su sifón tubular asomando; al buscar alimento evita que la arena se compacte y la airea (LiveAquaria).",
    "fuentes": [
     "liveaquaria_nassarius_sp"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se entierra en la arena; necesita un lecho de arena profundo.",
    "fuentes": [
     "liveaquaria_nassarius_sp"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_nassarius_sp",
     "saltwaterfish_nassarius_sp"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario establecido con roca viva y lecho de arena profundo.",
     "En grupos pequeños."
    ],
    "riesgos": [
     "No tolera medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_nassarius_sp"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "id": "paguristes_cadenati"
      },
      "efecto": "compatible",
      "motivo": "La fuente lo incluye entre las especies compatibles con el caracol Nassarius.",
      "cita": "Here are five compatible species to consider: […] Scarlet Hermit Crab (Paguristes cadenati): These hermit crabs are excellent companions for Nassarius Snails",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_nassarius_atlantic"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "id": "lysmata_wurdemanni"
      },
      "efecto": "compatible",
      "motivo": "La fuente lo incluye entre las especies compatibles con el caracol Nassarius.",
      "cita": "Here are five compatible species to consider: […] Peppermint Shrimp (Lysmata wurdemanni)",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_nassarius_atlantic"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "genero": "Lysmata"
      },
      "efecto": "compatible",
      "motivo": "La fuente indica que los camarones limpiadores (Lysmata) pueden convivir pacíficamente con el caracol Nassarius.",
      "cita": "Cleaner Shrimp (Lysmata spp.): […] can peacefully coexist with Nassarius Snails.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_nassarius_atlantic"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "No aplica (ficha de género)",
    "fuentes": [
     "worms_nassarius_sp"
    ]
   },
   "fuentes_verificadas": [
    "worms_nassarius_sp",
    "liveaquaria_nassarius_sp",
    "saltwaterfish_nassarius_sp",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Caracol Nassarius",
    "nombre_cientifico": "Nassarius sp.",
    "grupo": "caracol",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "sociable"
     ],
     "descripcion": "Carroñero pacífico del «equipo de limpieza». Se entierra en la arena y la remueve; mejor en grupos pequeños.",
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish lo consideran apto para arrecife.",
     "fuentes": [
      "liveaquaria_nassarius_sp",
      "saltwaterfish_nassarius_sp"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "restos de comida",
      "detritos y materia orgánica",
      "desechos de peces"
     ],
     "nota": "Saltwaterfish lo clasifica como omnívoro.",
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 18.9,
     "galones_us": 5,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 5 Gallons»).",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_nassarius_sp"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 1.3,
     "medida": "longitud de la concha",
     "tamano_venta_cm": {
      "min": 0.6,
      "max": 1.3,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: LiveAquaria ½ in (≈ 1.3 cm); Saltwaterfish 1 in (≈ 2.5 cm).",
     "fuentes": [
      "liveaquaria_nassarius_sp"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "turbo_fluctuosus",
   "nombre_comun": "Caracol turbo",
   "otros_nombres": [
    "Mexican turbo snail",
    "Turban snail",
    "Turbo fluctuosa (grafía comercial)"
   ],
   "nombre_cientifico": "Turbo fluctuosus",
   "autoridad": "W. Wood, 1828",
   "grupo": "caracol",
   "imagen": {
    "archivo": "imagenes/turbo-fluctuosus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/turbo-fluctuosus.jpg"
   },
   "taxonomia": {
    "clase": "Gastropoda",
    "orden": "Trochida",
    "familia": "Turbinidae",
    "subfamilia": null,
    "aphia_id": 413380,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Turbo fluctuatus Reeve, 1848",
     "Callopoma fluctuatum"
    ],
    "nota": "WoRMS acepta Turbo fluctuosus; LiveAquaria escribe «fluctuosa». SeaLifeBase no tiene información de la especie.",
    "fuentes": [
     "worms_turbo_fluctuosus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Vive en grietas y agujeros de los arrecifes naturales (LiveAquaria).",
    "profundidad_m": null,
    "distribucion": "Golfo de California, frente a México (LiveAquaria).",
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": 5.1,
    "tipo": "longitud de la concha",
    "contraste": "LiveAquaria indica 2 in (≈ 5.1 cm); SeaLifeBase no tiene datos.",
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Herbívoro: come grandes cantidades de algas molestas, sobre todo algas de pelo, de la roca y el vidrio. Si faltan algas, se complementa con alga seca. Necesita calcio suficiente para formar su concha (LiveAquaria).",
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": null,
    "galones_us": null,
    "justificacion": "Ninguna fuente consultada publica un litraje para esta especie.",
    "fuentes": [],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Muy activo; puede derribar rocas sueltas buscando alimento, por eso conviene fijar bien la roca. No debe convivir con compañeros agresivos que lo dominen (LiveAquaria).",
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita escondites y amplias superficies donde pastar.",
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Roca bien fijada.",
     "Algas suficientes o alga seca.",
     "Calcio adecuado."
    ],
    "riesgos": [
     "Puede derribar rocas sueltas.",
     "No tolera medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_turbo_fluctuosus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado (SeaLifeBase no tiene información de la especie)",
    "fuentes": [
     "worms_turbo_fluctuosus"
    ]
   },
   "fuentes_verificadas": [
    "worms_turbo_fluctuosus",
    "liveaquaria_turbo_fluctuosus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Caracol turbo",
    "nombre_cientifico": "Turbo fluctuosus",
    "grupo": "caracol",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Herbívoro pacífico del «equipo de limpieza»: come algas de pelo. Puede derribar rocas sueltas.",
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera apto para arrecife; conviene fijar bien la roca porque puede derribar piezas sueltas.",
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas de pelo",
      "algas de la roca y el vidrio",
      "alga seca (suplemento)"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": null,
     "galones_us": null,
     "justificacion": "Ninguna fuente consultada publica un litraje para esta especie.",
     "nota": "Ninguna fuente consultada publica un litraje mínimo para este organismo; se deja en null en lugar de estimarlo.",
     "fuentes": [],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 5.1,
     "medida": "longitud de la concha",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "LiveAquaria indica 2 in (≈ 5.1 cm); SeaLifeBase no tiene datos.",
     "fuentes": [
      "liveaquaria_turbo_fluctuosus"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "mespilia_globulus",
   "nombre_comun": "Erizo tuxedo",
   "otros_nombres": [
    "Tuxedo urchin",
    "Blue tuxedo urchin",
    "Globular sea urchin"
   ],
   "nombre_cientifico": "Mespilia globulus",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "erizo de mar",
   "imagen": {
    "archivo": "imagenes/mespilia-globulus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/mespilia-globulus.jpg"
   },
   "taxonomia": {
    "clase": "Echinoidea",
    "orden": "Camarodonta",
    "familia": "Temnopleuridae",
    "subfamilia": null,
    "aphia_id": 214476,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Echinus globulus Linnaeus, 1758 (combinación original)",
     "Mespilia whitmaei"
    ],
    "fuentes": [
     "worms_mespilia_globulus",
     "sealifebase_mespilia_globulus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas someras del arrecife, cascajo coralino y praderas marinas. Se cubre con restos que adhiere a su caparazón (SeaLifeBase).",
    "profundidad_m": {
     "min": 0,
     "max": 80
    },
    "distribucion": "Indo-Pacífico.",
    "fuentes": [
     "sealifebase_mespilia_globulus"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 5.0,
    "tipo": "diámetro",
    "contraste": "Diferencia entre fuentes: SeaLifeBase 5 cm de diámetro; LiveAquaria y Saltwaterfish 3 in (≈ 7.6 cm).",
    "fuentes": [
     "sealifebase_mespilia_globulus",
     "liveaquaria_mespilia_globulus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Herbívoro: de noche sale a pastar algas (LiveAquaria). SeaLifeBase indica que ingiere sedimento calcáreo al alimentarse de detritos. Si faltan algas, se complementa con alga seca.",
    "fuentes": [
     "liveaquaria_mespilia_globulus",
     "sealifebase_mespilia_globulus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_mespilia_globulus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_mespilia_globulus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_mespilia_globulus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de LiveAquaria y de Saltwaterfish (20 gal en ambas).",
    "fuentes": [
     "liveaquaria_mespilia_globulus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "De día se esconde entre rocas, grietas o plantas; de noche sale a pastar. Suele ir solo, aunque pueden convivir varios en un acuario grande con suficiente alimento y refugio (LiveAquaria).",
    "fuentes": [
     "liveaquaria_mespilia_globulus",
     "sealifebase_mespilia_globulus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se esconde de día en grietas y entre rocas.",
    "fuentes": [
     "liveaquaria_mespilia_globulus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_mespilia_globulus",
     "saltwaterfish_mespilia_globulus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Algas suficientes o alga seca.",
     "Escondites en la roca."
    ],
    "riesgos": [
     "Perder espinas indica mala calidad del agua.",
     "No tolera medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_mespilia_globulus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_mespilia_globulus"
    ]
   },
   "fuentes_verificadas": [
    "worms_mespilia_globulus",
    "sealifebase_mespilia_globulus",
    "liveaquaria_mespilia_globulus",
    "saltwaterfish_mespilia_globulus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Erizo tuxedo",
    "nombre_cientifico": "Mespilia globulus",
    "grupo": "erizo de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_mespilia_globulus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "solitario"
     ],
     "descripcion": "Pacífico y nocturno: de día se esconde y de noche come algas. Perder espinas indica mala calidad del agua.",
     "fuentes": [
      "liveaquaria_mespilia_globulus",
      "sealifebase_mespilia_globulus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish lo consideran apto para arrecife.",
     "fuentes": [
      "liveaquaria_mespilia_globulus",
      "saltwaterfish_mespilia_globulus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "detritos",
      "alga seca (suplemento)"
     ],
     "nota": "SeaLifeBase describe una dieta de detritos; LiveAquaria lo clasifica como herbívoro.",
     "fuentes": [
      "liveaquaria_mespilia_globulus",
      "sealifebase_mespilia_globulus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_mespilia_globulus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de LiveAquaria y de Saltwaterfish (20 gal en ambas).",
     "nota": "Dos fuentes comerciales coinciden en 20 gal.",
     "fuentes": [
      "liveaquaria_mespilia_globulus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 5.0,
     "medida": "diámetro",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 7.6,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: SeaLifeBase 5 cm de diámetro; LiveAquaria y Saltwaterfish 3 in (≈ 7.6 cm).",
     "fuentes": [
      "sealifebase_mespilia_globulus",
      "liveaquaria_mespilia_globulus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "diadema_setosum",
   "nombre_comun": "Erizo de puntas largas",
   "otros_nombres": [
    "Long spine urchin",
    "Black longspine urchin",
    "Porcupine sea urchin"
   ],
   "nombre_cientifico": "Diadema setosum",
   "autoridad": "(Leske, 1778)",
   "grupo": "erizo de mar",
   "imagen": {
    "archivo": "imagenes/diadema-setosum.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/diadema-setosum.jpg"
   },
   "taxonomia": {
    "clase": "Echinoidea",
    "orden": "Diadematoida",
    "familia": "Diadematidae",
    "subfamilia": null,
    "aphia_id": 213372,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Echinometra setosa Leske, 1778 (combinación original)",
     "Diadema saxatile"
    ],
    "fuentes": [
     "worms_diadema_setosum",
     "sealifebase_diadema_setosum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Franja sublitoral de costas rocosas protegidas; también fondos fangosos, arrecifes dominados por Porites, arrecifes coralinos y praderas marinas. Se esconde en grietas, sobre todo con luz intensa (SeaLifeBase).",
    "profundidad_m": {
     "min": 0,
     "max": 70
    },
    "distribucion": "Indo-Pacífico, del Mar Rojo a las islas del Pacífico Sur y Japón; introducido en el Mediterráneo.",
    "fuentes": [
     "sealifebase_diadema_setosum"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 10.2,
    "tipo": "diámetro del cuerpo",
    "contraste": "Saltwaterfish: cuerpo de 4 in (≈ 10.2 cm) y espinas de 10–12 in (≈ 25–30 cm). LiveAquaria indica 10 in (≈ 25.4 cm) sin aclarar si incluye las espinas. SeaLifeBase no indica tamaño.",
    "fuentes": [
     "saltwaterfish_diadema_setosum"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Herbívoro nocturno: de noche pasta algas incrustantes sobre sustratos duros y algas del coral muerto o el cascajo (SeaLifeBase). En acuario, algas y alga seca (LiveAquaria).",
    "fuentes": [
     "sealifebase_diadema_setosum",
     "liveaquaria_diadema_setosum"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_diadema_setosum"
     ],
     "confianza": "media"
    },
    "medio_natural": {
     "min_c": 16.9,
     "max_c": 30.8,
     "fuentes": [
      "sealifebase_diadema_setosum"
     ]
    },
    "nota": "SeaLifeBase registra temperaturas del agua de 16.9 a 30.8 °C en su medio natural; el rango de acuario cae dentro."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_diadema_setosum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_diadema_setosum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 283.9,
    "galones_us": 75,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 75 Gallons»).",
    "fuentes": [
     "saltwaterfish_diadema_setosum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Nocturno: de día se esconde y de noche sale a buscar alimento. Cuando un pez se acerca, orienta sus espinas hacia él para defenderse. Es un buen controlador de algas en acuarios con peces agresivos (LiveAquaria). SeaLifeBase lo clasifica como venenoso.",
    "fuentes": [
     "liveaquaria_diadema_setosum",
     "sealifebase_diadema_setosum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita escondites y espacio para desplazarse.",
    "fuentes": [
     "liveaquaria_diadema_setosum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_diadema_setosum",
     "saltwaterfish_diadema_setosum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Escondites y espacio para desplazarse.",
     "Algas suficientes."
    ],
    "riesgos": [
     "Espinas venenosas: picadura comparable a la de una abeja (LiveAquaria; SeaLifeBase lo clasifica como venenoso).",
     "Perder espinas indica muy mala calidad del agua.",
     "No tolera medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_diadema_setosum"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "otros": "Los datos rápidos de LiveAquaria indican «Venomous: No», pero su propia descripción y SeaLifeBase indican que es venenoso.",
    "fuentes": [
     "sealifebase_diadema_setosum"
    ]
   },
   "fuentes_verificadas": [
    "worms_diadema_setosum",
    "sealifebase_diadema_setosum",
    "liveaquaria_diadema_setosum",
    "saltwaterfish_diadema_setosum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Erizo de puntas largas",
    "nombre_cientifico": "Diadema setosum",
    "grupo": "erizo de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_diadema_setosum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico y nocturno, buen controlador de algas. Sus espinas largas son venenosas: su picadura se compara con la de una abeja.",
     "fuentes": [
      "liveaquaria_diadema_setosum",
      "sealifebase_diadema_setosum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish lo consideran apto para arrecife.",
     "fuentes": [
      "liveaquaria_diadema_setosum",
      "saltwaterfish_diadema_setosum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas incrustantes",
      "algas del coral muerto y el cascajo",
      "alga seca (suplemento)"
     ],
     "nota": null,
     "fuentes": [
      "sealifebase_diadema_setosum",
      "liveaquaria_diadema_setosum"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Dentro del rango natural registrado (16.9–30.8 °C).",
     "fuentes": [
      "liveaquaria_diadema_setosum"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 283.9,
     "galones_us": 75,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 75 Gallons»).",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_diadema_setosum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 10.2,
     "medida": "diámetro del cuerpo",
     "tamano_venta_cm": {
      "min": 3.8,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Saltwaterfish: cuerpo de 4 in (≈ 10.2 cm) y espinas de 10–12 in (≈ 25–30 cm). LiveAquaria indica 10 in (≈ 25.4 cm) sin aclarar si incluye las espinas. SeaLifeBase no indica tamaño.",
     "fuentes": [
      "saltwaterfish_diadema_setosum"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "sabellastarte_sp",
   "nombre_comun": "Gusano plumero",
   "otros_nombres": [
    "Feather duster",
    "Giant feather duster"
   ],
   "nombre_cientifico": "Sabellastarte sp.",
   "autoridad": "Krøyer, 1856 (género)",
   "grupo": "gusano",
   "imagen": {
    "archivo": "imagenes/sabellastarte-sp.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/sabellastarte-sp.jpg"
   },
   "taxonomia": {
    "clase": "Polychaeta",
    "orden": "Sabellida",
    "familia": "Sabellidae",
    "subfamilia": null,
    "aphia_id": 206071,
    "estado_worms": "aceptado",
    "rango": "género",
    "sinonimos": [],
    "nota": "Ficha a nivel de género: LiveAquaria lo vende como Sabellastarte sp. y Saltwaterfish como S. magnifica. WoRMS acepta 8 especies en el género.",
    "fuentes": [
     "worms_sabellastarte_sp"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Las fuentes consultadas no describen su hábitat natural. En acuario suele instalarse en el cascajo de coral del fondo e incorpora parte de él a su tubo (LiveAquaria).",
    "profundidad_m": null,
    "distribucion": "No indicada para el género en las fuentes consultadas.",
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": 17.8,
    "tipo": "diámetro de la corona",
    "contraste": "Diferencia entre fuentes: LiveAquaria indica que la corona puede llegar a 7 in (≈ 17.8 cm) en algunas localidades; Saltwaterfish indica 1 in (≈ 2.5 cm).",
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Filtrador: usa su corona de plumas (radiola) para atrapar pequeños organismos en suspensión. Depende del plancton, así que necesita un arrecife bien establecido y aportes de fitoplancton y alimentos orgánicos líquidos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 37.9,
    "galones_us": 10,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»).",
    "fuentes": [
     "saltwaterfish_sabellastarte_sp"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Vive dentro de un tubo apergaminado que él mismo segrega. Si se le molesta, retrae la corona al instante; si sufre mucho estrés puede desprenderse de ella y regenerarla después (LiveAquaria).",
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Vive fijo dentro de su tubo.",
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_sabellastarte_sp",
     "saltwaterfish_sabellastarte_sp"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Arrecife bien establecido con plancton.",
     "Fitoplancton y alimentos líquidos.",
     "Corriente media."
    ],
    "riesgos": [
     "Muy intolerante a los medicamentos con cobre.",
     "Algunos peces (por ejemplo, el pez mariposa bandas de cobre y el pez cofre del catálogo) pueden picarlo."
    ],
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No aplica (ficha de género)",
    "fuentes": [
     "worms_sabellastarte_sp"
    ]
   },
   "fuentes_verificadas": [
    "worms_sabellastarte_sp",
    "liveaquaria_sabellastarte_sp",
    "saltwaterfish_sabellastarte_sp",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "no indicada",
    "corriente": "media",
    "ubicacion": "cascajo del fondo",
    "suplementos": "calcio y oligoelementos",
    "fuentes": [
     "liveaquaria_sabellastarte_sp"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Gusano plumero",
    "nombre_cientifico": "Sabellastarte sp.",
    "grupo": "gusano",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico. Vive en un tubo y filtra plancton con su corona de plumas, que retrae al instante si se le molesta.",
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish lo consideran apto para arrecife.",
     "fuentes": [
      "liveaquaria_sabellastarte_sp",
      "saltwaterfish_sabellastarte_sp"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "filtrador",
     "alimentos": [
      "plancton",
      "fitoplancton",
      "alimentos orgánicos líquidos"
     ],
     "nota": "Los datos rápidos de LiveAquaria lo clasifican como omnívoro; su descripción y Saltwaterfish, como filtrador.",
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 37.9,
     "galones_us": 10,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»).",
     "nota": "Es el mínimo de una sola fuente comercial.",
     "fuentes": [
      "saltwaterfish_sabellastarte_sp"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 17.8,
     "medida": "diámetro de la corona",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: LiveAquaria indica que la corona puede llegar a 7 in (≈ 17.8 cm) en algunas localidades; Saltwaterfish indica 1 in (≈ 2.5 cm).",
     "fuentes": [
      "liveaquaria_sabellastarte_sp"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "holothuria_atra",
   "nombre_comun": "Pepino de mar negro",
   "otros_nombres": [
    "Black sea cucumber",
    "Lollyfish"
   ],
   "nombre_cientifico": "Holothuria atra",
   "autoridad": "Jaeger, 1833",
   "grupo": "pepino de mar",
   "imagen": {
    "archivo": "imagenes/holothuria-atra.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-16",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/holothuria-atra.jpg"
   },
   "taxonomia": {
    "clase": "Holothuroidea",
    "orden": "Holothuriida",
    "familia": "Holothuriidae",
    "subfamilia": null,
    "aphia_id": 1672768,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Halodeima atra",
     "Holothuria amboinensis Semper, 1868"
    ],
    "fuentes": [
     "worms_holothuria_atra",
     "sealifebase_holothuria_atra"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Especie común de aguas someras, rara vez por debajo de 20 m: planicies arrecifales internas y externas, lagunas someras, fondos arenoso-fangosos, praderas marinas y zonas intermareales (SeaLifeBase). Suele vivir parcialmente cubierto de arena (LiveAquaria).",
    "profundidad_m": {
     "min": 0,
     "max": 30
    },
    "distribucion": "Indo-Pacífico; LiveAquaria precisa del Mar Rojo a Hawái.",
    "fuentes": [
     "sealifebase_holothuria_atra"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 60.0,
    "tipo": "longitud total",
    "contraste": "SeaLifeBase: hasta 60 cm (longitud habitual 20 cm); LiveAquaria lo vende de 1 a 7 in.",
    "fuentes": [
     "sealifebase_holothuria_atra"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Se alimenta del alga Halimeda (SeaLifeBase). LiveAquaria lo clasifica como omnívoro.",
    "fuentes": [
     "sealifebase_holothuria_atra",
     "liveaquaria_holothuria_atra"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_holothuria_atra"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "Ninguna fuente científica consultada indica rango de temperatura para este taxón."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_holothuria_atra"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_holothuria_atra"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": null,
    "galones_us": null,
    "justificacion": "LiveAquaria no da un mínimo, pero recomienda no sobrepoblar: unas 3 in de pepino por cada 20 gal de agua.",
    "fuentes": [],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Pacífico. Si lo atacan o lo hieren, expulsa sus órganos internos, que pueden ser tóxicos para los peces; en acuario rara vez los regenera (LiveAquaria). SeaLifeBase indica que segrega un líquido rojo tóxico si se frota con fuerza su piel. Solo para expertos.",
    "fuentes": [
     "liveaquaria_holothuria_atra",
     "sealifebase_holothuria_atra"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Vive sobre el fondo arenoso, a veces parcialmente enterrado.",
    "fuentes": [
     "liveaquaria_holothuria_atra"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_holothuria_atra"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Compañeros pacíficos.",
     "Fondo de arena amplio.",
     "No sobrepoblar el acuario."
    ],
    "riesgos": [
     "Libera sustancias tóxicas para los peces si se estresa, se hiere o muere.",
     "No tolera medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_holothuria_atra"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 18/05/2010, según SeaLifeBase",
    "fuentes": [
     "sealifebase_holothuria_atra"
    ]
   },
   "fuentes_verificadas": [
    "worms_holothuria_atra",
    "sealifebase_holothuria_atra",
    "liveaquaria_holothuria_atra",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-16",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pepino de mar negro",
    "nombre_cientifico": "Holothuria atra",
    "grupo": "pepino de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_holothuria_atra"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico, vive sobre la arena. Si se estresa o muere puede liberar sustancias tóxicas para los peces. Solo para expertos.",
     "fuentes": [
      "liveaquaria_holothuria_atra",
      "sealifebase_holothuria_atra"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera apto para arrecife.",
     "fuentes": [
      "liveaquaria_holothuria_atra"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "algas (Halimeda)",
      "material del fondo arenoso"
     ],
     "nota": null,
     "fuentes": [
      "sealifebase_holothuria_atra",
      "liveaquaria_holothuria_atra"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_holothuria_atra"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": null,
     "galones_us": null,
     "justificacion": "LiveAquaria no da un mínimo, pero recomienda no sobrepoblar: unas 3 in de pepino por cada 20 gal de agua.",
     "nota": "Ninguna fuente consultada publica un litraje mínimo; LiveAquaria solo da una proporción (≈ 7.6 cm de animal por cada 75.7 L).",
     "fuentes": [],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 60.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 17.8,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": 15.5,
     "nota": "SeaLifeBase: hasta 60 cm (longitud habitual 20 cm); LiveAquaria lo vende de 1 a 7 in.",
     "fuentes": [
      "sealifebase_holothuria_atra"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "pomacanthus_paru",
   "nombre_comun": "Pez ángel francés",
   "otros_nombres": [
    "French angelfish",
    "Gallineta negra"
   ],
   "nombre_cientifico": "Pomacanthus paru",
   "autoridad": "(Bloch, 1787)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/pomacanthus-paru.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/pomacanthus-paru.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Chaetodontiformes",
    "familia": "Pomacanthidae",
    "subfamilia": null,
    "aphia_id": 276025,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Chaetodon paru Bloch, 1787 (combinación original)",
     "Chaetodon aureus Bloch, 1787",
     "Pomacanthus aureus"
    ],
    "fuentes": [
     "worms_pomacanthus_paru",
     "fishbase_pomacanthus_paru"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes someros; los adultos suelen ir en pareja, a menudo cerca de gorgonias (FishBase).",
    "profundidad_m": {
     "min": 3,
     "max": 100
    },
    "distribucion": "Atlántico occidental: de Florida y las Bahamas a Brasil, incluidos el golfo de México y el Caribe; Atlántico oriental: isla Ascensión y peñascos de San Pedro y San Pablo.",
    "fuentes": [
     "fishbase_pomacanthus_paru"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 41.1,
    "tipo": "longitud total",
    "contraste": "Diferencia menor entre fuentes: FishBase 41.1 cm; LiveAquaria 15 in (≈ 38.1 cm).",
    "fuentes": [
     "fishbase_pomacanthus_paru",
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Omnívoro: come esponjas, algas, briozoos, zoantarios, gorgonias y tunicados (FishBase). En acuario: espirulina, algas marinas, preparados para peces ángel con esponja y mysis o camarón congelado, al menos tres veces al día (LiveAquaria).",
    "fuentes": [
     "fishbase_pomacanthus_paru",
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 946.2,
    "galones_us": 250,
    "justificacion": "Cifra de LiveAquaria (250 gal), con abundante roca viva para esconderse y pastar.",
    "fuentes": [
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Los adultos suelen ir en pareja; son monógamos y las parejas reproductoras defienden con fuerza su territorio. Los juveniles atienden estaciones de limpieza para otros peces (FishBase). En acuario tiende a dominar a sus compañeros (LiveAquaria).",
    "fuentes": [
     "fishbase_pomacanthus_paru",
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Las parejas son muy territoriales (FishBase); necesita roca viva abundante para esconderse y pastar (LiveAquaria).",
    "fuentes": [
     "fishbase_pomacanthus_paru",
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 250 gal o más con abundante roca viva.",
     "Alimentarlo al menos tres veces al día."
    ],
    "riesgos": [
     "Pica corales y almejas.",
     "Tiende a dominar el acuario."
    ],
    "fuentes": [
     "liveaquaria_pomacanthus_paru"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 08/10/2009, según FishBase",
    "fuentes": [
     "fishbase_pomacanthus_paru"
    ]
   },
   "fuentes_verificadas": [
    "worms_pomacanthus_paru",
    "fishbase_pomacanthus_paru",
    "liveaquaria_pomacanthus_paru",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez ángel francés",
    "nombre_cientifico": "Pomacanthus paru",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Semiagresivo y dominante; necesita un acuario muy grande. Pica corales y almejas. Los juveniles limpian a otros peces.",
     "fuentes": [
      "fishbase_pomacanthus_paru",
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "LiveAquaria lo desaconseja: pica corales blandos y duros y el manto de las almejas.",
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "esponjas",
      "algas",
      "gorgonias y tunicados",
      "preparados para peces ángel con esponja",
      "mysis o camarón congelado"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_pomacanthus_paru",
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 946.2,
     "galones_us": 250,
     "justificacion": "Cifra de LiveAquaria (250 gal), con abundante roca viva para esconderse y pastar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 41.1,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.9,
      "max": 24.1,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": 23.3,
     "nota": "Diferencia menor entre fuentes: FishBase 41.1 cm; LiveAquaria 15 in (≈ 38.1 cm).",
     "fuentes": [
      "fishbase_pomacanthus_paru",
      "liveaquaria_pomacanthus_paru"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "arothron_nigropunctatus",
   "nombre_comun": "Pez globo cara de perro",
   "otros_nombres": [
    "Dogface puffer",
    "Blackspotted puffer"
   ],
   "nombre_cientifico": "Arothron nigropunctatus",
   "autoridad": "(Bloch & Schneider, 1801)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/arothron-nigropunctatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/arothron-nigropunctatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Tetraodontiformes",
    "familia": "Tetraodontidae",
    "subfamilia": null,
    "aphia_id": 219921,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Tetraodon nigropunctatus Bloch & Schneider, 1801 (combinación original)",
     "Arothron citrinellus (Günther, 1870)"
    ],
    "fuentes": [
     "worms_arothron_nigropunctatus",
     "fishbase_arothron_nigropunctatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes costeros, crestas y pendientes externas con abundantes invertebrados. A veces solitario; los adultos suelen ir en pareja (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 60
    },
    "distribucion": "Indo-Pacífico: de África oriental a Micronesia y Samoa, al norte hasta el sur de Japón y al sur hasta Nueva Gales del Sur. En el mar Rojo lo sustituye Arothron diadematus.",
    "fuentes": [
     "fishbase_arothron_nigropunctatus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 33.0,
    "tipo": "longitud total",
    "contraste": "FishBase 33 cm y LiveAquaria 13 in (≈ 33 cm) coinciden.",
    "fuentes": [
     "fishbase_arothron_nigropunctatus",
     "liveaquaria_arothron_nigropunctatus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come corales (sobre todo puntas de Acropora), crustáceos, moluscos, esponjas, tunicados y algas (FishBase). En acuario: alimentos cárneos variados como calamar, kril, almejas y camarón con concha, que le ayudan a desgastar sus dientes de crecimiento continuo (LiveAquaria).",
    "fuentes": [
     "fishbase_arothron_nigropunctatus",
     "liveaquaria_arothron_nigropunctatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 567.8,
    "galones_us": 150,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (150 gal); su descripción menciona 100 gal o más para un acuario solo de peces.",
    "fuentes": [
     "liveaquaria_arothron_nigropunctatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "A veces solitario; los adultos suelen ir en pareja (FishBase). Tímido al principio; tolera a otros peces globo que no sean más agresivos que él. Se asusta con la red: conviene moverlo con un recipiente (LiveAquaria).",
    "fuentes": [
     "fishbase_arothron_nigropunctatus",
     "liveaquaria_arothron_nigropunctatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Tímido al principio; necesita un acuario amplio solo de peces (LiveAquaria).",
    "fuentes": [
     "liveaquaria_arothron_nigropunctatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_arothron_nigropunctatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario solo de peces.",
     "Alimentos con concha para desgastar los dientes.",
     "Moverlo con un recipiente, no con red."
    ],
    "riesgos": [
     "Se come corales e invertebrados.",
     "Su carne es venenosa si se ingiere (FishBase)."
    ],
    "fuentes": [
     "liveaquaria_arothron_nigropunctatus",
     "fishbase_arothron_nigropunctatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/06/2011, según FishBase",
    "fuentes": [
     "fishbase_arothron_nigropunctatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_arothron_nigropunctatus",
    "fishbase_arothron_nigropunctatus",
    "liveaquaria_arothron_nigropunctatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez globo cara de perro",
    "nombre_cientifico": "Arothron nigropunctatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Semiagresivo y con mucha personalidad. Se come los invertebrados, así que no es apto para arrecife. Necesita alimentos duros para desgastar sus dientes.",
     "fuentes": [
      "fishbase_arothron_nigropunctatus",
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "LiveAquaria lo desaconseja: se come los invertebrados del arrecife.",
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "corales e invertebrados",
      "calamar y kril",
      "almejas",
      "camarón con concha"
     ],
     "nota": "FishBase incluye algas en su dieta natural; LiveAquaria lo clasifica como carnívoro.",
     "fuentes": [
      "fishbase_arothron_nigropunctatus",
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 567.8,
     "galones_us": 150,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (150 gal); su descripción menciona 100 gal o más para un acuario solo de peces.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 33.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 3.8,
      "max": 25.4,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "FishBase 33 cm y LiveAquaria 13 in (≈ 33 cm) coinciden.",
     "fuentes": [
      "fishbase_arothron_nigropunctatus",
      "liveaquaria_arothron_nigropunctatus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "zebrasoma_gemmatum",
   "nombre_comun": "Cirujano gemma",
   "otros_nombres": [
    "Gem tang",
    "Gemmatum tang",
    "Spotted tang"
   ],
   "nombre_cientifico": "Zebrasoma gemmatum",
   "autoridad": "(Valenciennes, 1835)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/zebrasoma-gemmatum.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zebrasoma-gemmatum.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 219680,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Acanthurus gemmatus Valenciennes, 1835 (combinación original)"
    ],
    "fuentes": [
     "worms_zebrasoma_gemmatum",
     "fishbase_zebrasoma_gemmatum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes coralinos y rocosos; los juveniles viven en aguas someras (FishBase). LiveAquaria indica que procede de aguas más profundas y zonas de oleaje.",
    "profundidad_m": {
     "min": 10,
     "max": 61,
     "habitual": "25 m o más"
    },
    "distribucion": "Océano Índico occidental: Mozambique y Sudáfrica; también Madagascar, Reunión y Mauricio.",
    "fuentes": [
     "fishbase_zebrasoma_gemmatum",
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 22.0,
    "tipo": "longitud total",
    "contraste": "FishBase 22 cm y LiveAquaria 9 in (≈ 22.9 cm) prácticamente coinciden.",
    "fuentes": [
     "fishbase_zebrasoma_gemmatum",
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Herbívoro: necesita abundantes algas marinas y alga seca; también acepta alimentos cárneos (LiveAquaria). FishBase no detalla su dieta.",
    "fuentes": [
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_zebrasoma_gemmatum"
     ]
    },
    "nota": "El rango de acuario no cae por completo dentro del rango natural registrado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal), con mucho espacio libre para nadar y escondites.",
    "fuentes": [
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Extremadamente territorial y solitario (FishBase). Puede ser agresivo con los de su especie y no convive bien con peces de forma parecida, sobre todo otros Zebrasoma (LiveAquaria).",
    "fuentes": [
     "fishbase_zebrasoma_gemmatum",
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Extremadamente territorial (FishBase); necesita espacio libre para nadar y escondites (LiveAquaria).",
    "fuentes": [
     "fishbase_zebrasoma_gemmatum",
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 180 gal o más.",
     "Buena iluminación, espacio para nadar y escondites.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresivo con otros cirujanos, sobre todo del género Zebrasoma."
    ],
    "fuentes": [
     "liveaquaria_zebrasoma_gemmatum"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Datos insuficientes (DD), evaluada el 07/05/2010, según FishBase",
    "fuentes": [
     "fishbase_zebrasoma_gemmatum"
    ]
   },
   "fuentes_verificadas": [
    "worms_zebrasoma_gemmatum",
    "fishbase_zebrasoma_gemmatum",
    "liveaquaria_zebrasoma_gemmatum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano gemma",
    "nombre_cientifico": "Zebrasoma gemmatum",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial",
      "solitario"
     ],
     "descripcion": "Semiagresivo y muy territorial: solo uno por acuario y sin otros Zebrasoma. Muy cotizado y caro.",
     "fuentes": [
      "fishbase_zebrasoma_gemmatum",
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera uno de los cirujanos más deseables para arrecife.",
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas marinas",
      "alga seca (nori)",
      "alimentos cárneos ocasionales"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal), con mucho espacio libre para nadar y escondites.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 22.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "FishBase 22 cm y LiveAquaria 9 in (≈ 22.9 cm) prácticamente coinciden.",
     "fuentes": [
      "fishbase_zebrasoma_gemmatum",
      "liveaquaria_zebrasoma_gemmatum"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "zebrasoma_desjardinii",
   "nombre_comun": "Cirujano desjardini",
   "otros_nombres": [
    "Desjardini sailfin tang",
    "Indian Ocean sailfin tang",
    "Red Sea sailfin tang"
   ],
   "nombre_cientifico": "Zebrasoma desjardinii",
   "autoridad": "(Bennett, 1836)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/zebrasoma-desjardinii.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zebrasoma-desjardinii.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 277555,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Acanthurus desjardinii Bennett, 1836 (combinación original)",
     "Zebrasoma desjardini (grafía alternativa)"
    ],
    "fuentes": [
     "worms_zebrasoma_desjardinii",
     "fishbase_zebrasoma_desjardinii"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas y arrecifes externos hasta más de 30 m; los juveniles viven en zonas protegidas del arrecife interior, a menudo entre corales cuerno de ciervo (FishBase).",
    "profundidad_m": {
     "min": 3,
     "max": 30
    },
    "distribucion": "Océano Índico: de África oriental y el mar Rojo al mar de Andamán y Sumatra occidental; raro en la isla de Navidad.",
    "fuentes": [
     "fishbase_zebrasoma_desjardinii"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 40.0,
    "tipo": "longitud total",
    "contraste": "FishBase 40 cm (longitud habitual 32 cm) y LiveAquaria 16 in (≈ 40.6 cm) coinciden.",
    "fuentes": [
     "fishbase_zebrasoma_desjardinii",
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come algas filamentosas; en acuario necesita abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 681.3,
    "galones_us": 180,
    "justificacion": "Cifra de LiveAquaria (180 gal), para que tenga mucho espacio para nadar.",
    "fuentes": [
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Los adultos suelen ir en pareja; los juveniles son solitarios (FishBase). Agresivo con los de su especie y a veces con otros cirujanos, pero pacífico con el resto; puede casi duplicar su tamaño aparente desplegando sus aletas (LiveAquaria).",
    "fuentes": [
     "fishbase_zebrasoma_desjardinii",
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio para nadar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 180 gal o más.",
     "Solo uno por acuario, salvo en acuarios muy grandes.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresivo con los de su especie y a veces con otros cirujanos."
    ],
    "fuentes": [
     "liveaquaria_zebrasoma_desjardinii"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/05/2010, según FishBase",
    "fuentes": [
     "fishbase_zebrasoma_desjardinii"
    ]
   },
   "fuentes_verificadas": [
    "worms_zebrasoma_desjardinii",
    "fishbase_zebrasoma_desjardinii",
    "liveaquaria_zebrasoma_desjardinii",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano desjardini",
    "nombre_cientifico": "Zebrasoma desjardinii",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Agresivo con otros cirujanos y pacífico con el resto. Crece mucho: necesita un acuario muy grande.",
     "fuentes": [
      "fishbase_zebrasoma_desjardinii",
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas filamentosas",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 681.3,
     "galones_us": 180,
     "justificacion": "Cifra de LiveAquaria (180 gal), para que tenga mucho espacio para nadar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 40.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "FishBase 40 cm (longitud habitual 32 cm) y LiveAquaria 16 in (≈ 40.6 cm) coinciden.",
     "fuentes": [
      "fishbase_zebrasoma_desjardinii",
      "liveaquaria_zebrasoma_desjardinii"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "amphiprion_frenatus",
   "nombre_comun": "Pez payaso tomate",
   "otros_nombres": [
    "Tomato clownfish",
    "Bridled clownfish",
    "Red clownfish"
   ],
   "nombre_cientifico": "Amphiprion frenatus",
   "autoridad": "Brevoort, 1856",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/amphiprion-frenatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/amphiprion-frenatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Ovalentaria (incertae sedis)",
    "familia": "Pomacentridae",
    "subfamilia": null,
    "aphia_id": 278394,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Amphiprion polylepis (Bleeker, 1877)",
     "Prochilus polylepis Bleeker, 1877"
    ],
    "fuentes": [
     "worms_amphiprion_frenatus",
     "fishbase_amphiprion_frenatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes de laguna y bahías; asociado a la anémona burbuja (Entacmaea quadricolor) (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 12
    },
    "distribucion": "Pacífico occidental: del golfo de Tailandia al suroeste de Palaos, al norte hasta el sur de Japón y al sur hasta Java.",
    "fuentes": [
     "fishbase_amphiprion_frenatus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 14.0,
    "tipo": "longitud total",
    "contraste": "Diferencia menor entre fuentes: FishBase 14 cm; LiveAquaria 5 in (≈ 12.7 cm) en el medio natural y unas 3.5 in (≈ 8.9 cm) en acuario.",
    "fuentes": [
     "fishbase_amphiprion_frenatus",
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come con voracidad la mayoría de los alimentos cárneos y preparados para herbívoros (LiveAquaria). FishBase no detalla su dieta.",
    "fuentes": [
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal).",
    "fuentes": [
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Monógamo y hermafrodita protándrico: nacen machos y el dominante se convierte en hembra. Los machos cuidan y oxigenan los huevos (FishBase). Muy resistente; algo territorial y cada vez más agresivo con los de su especie al crecer (LiveAquaria).",
    "fuentes": [
     "fishbase_amphiprion_frenatus",
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Defiende su anémona; sin anémona puede usar un coral como hospedador (LiveAquaria).",
    "fuentes": [
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Anémona hospedadora (opcional).",
     "Compañeros que no se lo puedan comer."
    ],
    "riesgos": [
     "No conviene con peces tímidos o que comen despacio.",
     "Agresivo con los de su especie."
    ],
    "fuentes": [
     "liveaquaria_amphiprion_frenatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 16/11/2010, según FishBase",
    "fuentes": [
     "fishbase_amphiprion_frenatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_amphiprion_frenatus",
    "fishbase_amphiprion_frenatus",
    "liveaquaria_amphiprion_frenatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez payaso tomate",
    "nombre_cientifico": "Amphiprion frenatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Resistente y fácil, pero territorial y más agresivo con la edad. Suele vivir en una anémona burbuja.",
     "fuentes": [
      "fishbase_amphiprion_frenatus",
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "alimentos cárneos",
      "preparados para herbívoros"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 14.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.9,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia menor entre fuentes: FishBase 14 cm; LiveAquaria 5 in (≈ 12.7 cm) en el medio natural y unas 3.5 in (≈ 8.9 cm) en acuario.",
     "fuentes": [
      "fishbase_amphiprion_frenatus",
      "liveaquaria_amphiprion_frenatus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "amphiprion_biaculeatus",
   "nombre_comun": "Pez payaso marrón",
   "otros_nombres": [
    "Maroon clownfish",
    "Spine-cheeked anemonefish",
    "Premnas biaculeatus (nombre anterior)"
   ],
   "nombre_cientifico": "Amphiprion biaculeatus",
   "autoridad": "(Bloch, 1790)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/amphiprion-biaculeatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/amphiprion-biaculeatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Ovalentaria (incertae sedis)",
    "familia": "Pomacentridae",
    "subfamilia": null,
    "aphia_id": 1605249,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Chaetodon biaculeatus Bloch, 1790 (combinación original)",
     "Premnas biaculeatus (nombre usado en acuariofilia)",
     "Lutianus trifasciatus Schneider, 1801"
    ],
    "nota": "WoRMS acepta Amphiprion biaculeatus; Premnas biaculeatus es su nombre anterior y FishBase todavía lo usa.",
    "fuentes": [
     "worms_amphiprion_biaculeatus",
     "fishbase_amphiprion_biaculeatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas y arrecifes externos, sobre todo en aguas costeras protegidas; asociado a la anémona burbuja (Entacmaea quadricolor) (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 16
    },
    "distribucion": "Indo-Pacífico occidental: archipiélago indoaustraliano, de la India y Birmania a Filipinas, Nueva Guinea, Islas Salomón, Vanuatu y el norte de Australia.",
    "fuentes": [
     "fishbase_amphiprion_biaculeatus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 17.0,
    "tipo": "longitud total",
    "contraste": "Diferencia menor entre fuentes: FishBase 17 cm; LiveAquaria 6 in (≈ 15.2 cm).",
    "fuentes": [
     "fishbase_amphiprion_biaculeatus",
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come sobre todo zooplancton y algas bentónicas (FishBase). En acuario: alimentos cárneos como camarón congelado y preparados para herbívoros (LiveAquaria).",
    "fuentes": [
     "fishbase_amphiprion_biaculeatus",
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": null,
    "rango_prudente": null,
    "nota": "Los datos rápidos de LiveAquaria no indican pH para esta especie.",
    "confianza": "baja"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_amphiprion_biaculeatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal), idealmente con una anémona hospedadora.",
    "fuentes": [
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Suele vivir en pareja; el macho es mucho más pequeño que la hembra (FishBase). Agresivo con otros peces payaso: es difícil mantener más de uno salvo que sean pareja (LiveAquaria).",
    "fuentes": [
     "fishbase_amphiprion_biaculeatus",
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Defiende su anémona; pelea con los de su especie salvo en pareja (LiveAquaria).",
    "fuentes": [
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 30 gal o más.",
     "Anémona hospedadora deseable.",
     "Solo uno o una pareja."
    ],
    "riesgos": [
     "Agresivo con otros peces payaso.",
     "Las espinas de sus mejillas se enredan en la red: hay que capturarlo con un recipiente."
    ],
    "fuentes": [
     "liveaquaria_amphiprion_biaculeatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 23/09/2021, según FishBase",
    "fuentes": [
     "fishbase_amphiprion_biaculeatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_amphiprion_biaculeatus",
    "fishbase_amphiprion_biaculeatus",
    "liveaquaria_amphiprion_biaculeatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez payaso marrón",
    "nombre_cientifico": "Amphiprion biaculeatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "agresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Agresivo, sobre todo con otros peces payaso: solo uno o una pareja. Suele vivir en una anémona burbuja.",
     "fuentes": [
      "fishbase_amphiprion_biaculeatus",
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "zooplancton",
      "algas",
      "camarón congelado",
      "preparados para herbívoros"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_amphiprion_biaculeatus",
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal), idealmente con una anémona hospedadora.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 17.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 8.9,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia menor entre fuentes: FishBase 17 cm; LiveAquaria 6 in (≈ 15.2 cm).",
     "fuentes": [
      "fishbase_amphiprion_biaculeatus",
      "liveaquaria_amphiprion_biaculeatus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "acanthurus_pyroferus",
   "nombre_comun": "Cirujano chocolate",
   "otros_nombres": [
    "Chocolate surgeonfish",
    "Mimic lemonpeel tang",
    "Mimic surgeon"
   ],
   "nombre_cientifico": "Acanthurus pyroferus",
   "autoridad": "Kittlitz, 1834",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-pyroferus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-pyroferus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 219648,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Acanthurus armiger Valenciennes, 1835",
     "Acanthurus celebicus Bleeker, 1853"
    ],
    "nota": "La foto muestra un juvenil amarillo, la fase que LiveAquaria vende como «Mimic Lemon Peel Tang».",
    "fuentes": [
     "worms_acanthurus_pyroferus",
     "fishbase_acanthurus_pyroferus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas y arrecifes externos; prefiere zonas mixtas de coral, roca o arena en la base de arrecifes o cornisas; también arrecifes con limo (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 60,
     "habitual": "5–40 m"
    },
    "distribucion": "Indo-Pacífico: de Seychelles a las Marquesas y Tuamotu, al norte hasta el sur de Japón y al sur hasta la Gran Barrera y Nueva Caledonia.",
    "fuentes": [
     "fishbase_acanthurus_pyroferus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 29.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 29 cm; LiveAquaria 8 in (≈ 20.3 cm).",
    "fuentes": [
     "fishbase_acanthurus_pyroferus",
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come algas (FishBase). En acuario: abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria). Es buen controlador de algas.",
    "fuentes": [
     "fishbase_acanthurus_pyroferus",
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de LiveAquaria (130 gal), con abundante roca viva.",
    "fuentes": [
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Vive solo (FishBase). Los juveniles imitan a peces ángel del género Centropyge, como el ángel limón; de adulto se vuelve marrón (FishBase, LiveAquaria). Agresivo con otros cirujanos y pacífico con el resto (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_pyroferus",
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita roca viva abundante donde establecer su territorio (LiveAquaria).",
    "fuentes": [
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 130 gal o más con roca viva.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresivo con otros cirujanos."
    ],
    "fuentes": [
     "liveaquaria_acanthurus_pyroferus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 04/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_pyroferus"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_pyroferus",
    "fishbase_acanthurus_pyroferus",
    "liveaquaria_acanthurus_pyroferus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano chocolate",
    "nombre_cientifico": "Acanthurus pyroferus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial",
      "solitario"
     ],
     "descripcion": "De juvenil es amarillo e imita al pez ángel limón; de adulto se vuelve color chocolate. Agresivo solo con otros cirujanos.",
     "fuentes": [
      "fishbase_acanthurus_pyroferus",
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_acanthurus_pyroferus",
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de LiveAquaria (130 gal), con abundante roca viva.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 29.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 29 cm; LiveAquaria 8 in (≈ 20.3 cm).",
     "fuentes": [
      "fishbase_acanthurus_pyroferus",
      "liveaquaria_acanthurus_pyroferus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "ctenochaetus_tominiensis",
   "nombre_comun": "Cirujano tomini",
   "otros_nombres": [
    "Tomini tang",
    "Bristletooth tomini tang",
    "Tomini surgeonfish"
   ],
   "nombre_cientifico": "Ctenochaetus tominiensis",
   "autoridad": "Randall, 1955",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/ctenochaetus-tominiensis.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/ctenochaetus-tominiensis.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 277562,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Ctenochaetus tominienis (grafía incorrecta)"
    ],
    "fuentes": [
     "worms_ctenochaetus_tominiensis",
     "fishbase_ctenochaetus_tominiensis"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Solo o en grupos pequeños en paredes con abundante coral de costas protegidas (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 45,
     "habitual": "3–25 m"
    },
    "distribucion": "Pacífico centro-occidental: Indonesia, Filipinas, Papúa Nueva Guinea, norte de la Gran Barrera, Islas Salomón, Palaos, Vanuatu, Fiyi y Tonga.",
    "fuentes": [
     "fishbase_ctenochaetus_tominiensis"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 16.0,
    "tipo": "longitud estándar",
    "contraste": "FishBase 16 cm (longitud estándar) y LiveAquaria 6 in (≈ 15.2 cm) prácticamente coinciden.",
    "fuentes": [
     "fishbase_ctenochaetus_tominiensis",
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come algas y la microfauna que vive entre ellas (FishBase). En acuario: abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_ctenochaetus_tominiensis",
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 27,
     "fuentes": [
      "fishbase_ctenochaetus_tominiensis"
     ]
    },
    "nota": "El rango de acuario no cae por completo dentro del rango natural registrado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 264.9,
    "galones_us": 70,
    "justificacion": "Cifra de LiveAquaria (70 gal).",
    "fuentes": [
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Va solo o en grupos pequeños (FishBase). Agresivo con otros cirujanos y pacífico con el resto (LiveAquaria).",
    "fuentes": [
     "fishbase_ctenochaetus_tominiensis",
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita espacio para nadar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 70 gal o más.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresivo con otros cirujanos."
    ],
    "fuentes": [
     "liveaquaria_ctenochaetus_tominiensis"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/05/2010, según FishBase",
    "fuentes": [
     "fishbase_ctenochaetus_tominiensis"
    ]
   },
   "fuentes_verificadas": [
    "worms_ctenochaetus_tominiensis",
    "fishbase_ctenochaetus_tominiensis",
    "liveaquaria_ctenochaetus_tominiensis",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano tomini",
    "nombre_cientifico": "Ctenochaetus tominiensis",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Cirujano pequeño, agresivo solo con otros cirujanos. Buen pastador de algas.",
     "fuentes": [
      "fishbase_ctenochaetus_tominiensis",
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas y su microfauna",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_ctenochaetus_tominiensis",
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 264.9,
     "galones_us": 70,
     "justificacion": "Cifra de LiveAquaria (70 gal).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 16.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": {
      "min": 1.9,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "FishBase 16 cm (longitud estándar) y LiveAquaria 6 in (≈ 15.2 cm) prácticamente coinciden.",
     "fuentes": [
      "fishbase_ctenochaetus_tominiensis",
      "liveaquaria_ctenochaetus_tominiensis"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "acanthurus_leucosternon",
   "nombre_comun": "Cirujano polvo azul",
   "otros_nombres": [
    "Powder blue tang",
    "Powder blue surgeonfish"
   ],
   "nombre_cientifico": "Acanthurus leucosternon",
   "autoridad": "Bennett, 1833",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-leucosternon.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-leucosternon.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 219628,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Acanthurus delisiani Valenciennes, 1835",
     "Hepatus leucosternon (Bennett, 1833)"
    ],
    "fuentes": [
     "worms_acanthurus_leucosternon",
     "fishbase_acanthurus_leucosternon"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes coralinos costeros e insulares, someros y de aguas claras, sobre todo planicies arrecifales y pendientes externas superiores (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 25
    },
    "distribucion": "Océano Índico: de África oriental al mar de Andamán, el suroeste de Indonesia y la isla de Navidad; llega hasta Bali.",
    "fuentes": [
     "fishbase_acanthurus_leucosternon"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 54.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase registra 54 cm como máximo (longitud habitual 19 cm); Saltwaterfish indica 9 in (≈ 22.9 cm). LiveAquaria no publica datos rápidos.",
    "fuentes": [
     "fishbase_acanthurus_leucosternon",
     "saltwaterfish_acanthurus_leucosternon"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Come algas bentónicas: pequeñas algas dispersas y crecimientos en grietas (FishBase). En acuario: abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_leucosternon",
     "liveaquaria_acanthurus_leucosternon"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": null,
    "medio_natural": {
     "min_c": 23,
     "max_c": 28,
     "fuentes": [
      "fishbase_acanthurus_leucosternon"
     ]
    },
    "nota": "LiveAquaria no publica datos rápidos de esta especie y Saltwaterfish no indica temperatura; solo se dispone del rango natural de FishBase."
   },
   "ph": {
    "acuario": null,
    "rango_prudente": null,
    "nota": "Ninguna fuente consultada publica pH para esta especie.",
    "confianza": "baja"
   },
   "salinidad": {
    "acuario": null,
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "baja"
   },
   "volumen_minimo": {
    "litros": 473.1,
    "galones_us": 125,
    "justificacion": "LiveAquaria recomienda 125 gal o más en su descripción; Saltwaterfish indica 120 gal.",
    "fuentes": [
     "liveaquaria_acanthurus_leucosternon",
     "saltwaterfish_acanthurus_leucosternon"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Puede ir solo o en grandes grupos de alimentación; monógamo (FishBase). Extremadamente agresivo con otros cirujanos, sobre todo de forma y color parecidos: mejor uno solo por acuario, salvo en sistemas muy grandes y añadiéndolos a la vez (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_leucosternon",
     "liveaquaria_acanthurus_leucosternon"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio para nadar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_acanthurus_leucosternon"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "saltwaterfish_acanthurus_leucosternon"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 125 gal o más.",
     "Solo uno por acuario salvo en sistemas muy grandes.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Muy agresivo con otros cirujanos.",
     "Espina caudal muy afilada (Saltwaterfish)."
    ],
    "fuentes": [
     "liveaquaria_acanthurus_leucosternon",
     "saltwaterfish_acanthurus_leucosternon"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "familia": "Acanthuridae"
      },
      "efecto": "precaucion",
      "motivo": "La fuente indica que defiende su territorio de forma agresiva frente a otros cirujanos.",
      "cita": "it will aggressively defend its territory against other Surgeonfish and Tangs",
      "fuentes": [
       "saltwaterfish_acanthurus_leucosternon"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "temperamento": "pacifico"
      },
      "efecto": "compatible",
      "motivo": "La fuente indica que se lleva bien con la mayoría de los compañeros pacíficos.",
      "cita": "it will get along with most other peaceful tank mates",
      "nota": "«La mayoría», no todos: el evaluador lo combina con los demás criterios y no basta por sí solo.",
      "fuentes": [
       "saltwaterfish_acanthurus_leucosternon"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_leucosternon"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_leucosternon",
    "fishbase_acanthurus_leucosternon",
    "liveaquaria_acanthurus_leucosternon",
    "saltwaterfish_acanthurus_leucosternon",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano polvo azul",
    "nombre_cientifico": "Acanthurus leucosternon",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "Saltwaterfish lo clasifica como semiagresivo; LiveAquaria lo describe como extremadamente agresivo con otros cirujanos.",
     "fuentes": [
      "saltwaterfish_acanthurus_leucosternon"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Muy agresivo con otros cirujanos: mejor uno solo por acuario. Necesita mucho espacio y algas.",
     "fuentes": [
      "fishbase_acanthurus_leucosternon",
      "liveaquaria_acanthurus_leucosternon"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Saltwaterfish lo considera apto para arrecife; LiveAquaria no publica este dato.",
     "fuentes": [
      "saltwaterfish_acanthurus_leucosternon"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas bentónicas",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": "Saltwaterfish lo clasifica como omnívoro.",
     "fuentes": [
      "fishbase_acanthurus_leucosternon",
      "liveaquaria_acanthurus_leucosternon"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 23,
     "max": 28,
     "nota": "Rango del medio natural (FishBase): ninguna tienda consultada publica un rango de acuario.",
     "fuentes": [
      "fishbase_acanthurus_leucosternon"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 473.1,
     "galones_us": 125,
     "justificacion": "LiveAquaria recomienda 125 gal o más en su descripción; Saltwaterfish indica 120 gal.",
     "nota": "Dos fuentes comerciales coinciden en unos 120–125 gal.",
     "fuentes": [
      "liveaquaria_acanthurus_leucosternon",
      "saltwaterfish_acanthurus_leucosternon"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 54.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 20.3,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": 13.8,
     "nota": "Diferencia entre fuentes: FishBase registra 54 cm como máximo (longitud habitual 19 cm); Saltwaterfish indica 9 in (≈ 22.9 cm). LiveAquaria no publica datos rápidos.",
     "fuentes": [
      "fishbase_acanthurus_leucosternon",
      "saltwaterfish_acanthurus_leucosternon"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "acanthurus_japonicus",
   "nombre_comun": "Cirujano polvo café",
   "otros_nombres": [
    "Powder brown tang",
    "Japan surgeonfish",
    "White-faced surgeonfish"
   ],
   "nombre_cientifico": "Acanthurus japonicus",
   "autoridad": "(Schmidt, 1931)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-japonicus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-japonicus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 272962,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Hepatus aliala japonicus Schmidt, 1931 (combinación original)"
    ],
    "fuentes": [
     "worms_acanthurus_japonicus",
     "fishbase_acanthurus_japonicus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas de aguas claras y arrecifes externos, normalmente en zonas someras expuestas (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 20,
     "habitual": "5–15 m"
    },
    "distribucion": "Indo-Pacífico occidental: de Sulawesi (Indonesia) a Filipinas y las islas Ryukyu.",
    "fuentes": [
     "fishbase_acanthurus_japonicus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 23.0,
    "tipo": "longitud total",
    "contraste": "Diferencia menor entre fuentes: FishBase 23 cm; LiveAquaria 8 in (≈ 20.3 cm).",
    "fuentes": [
     "fishbase_acanthurus_japonicus",
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come algas (FishBase). En acuario: abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_japonicus",
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_acanthurus_japonicus"
     ]
    },
    "nota": "El rango de acuario no cae por completo dentro del rango natural registrado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
    "fuentes": [
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Forma grupos pequeños o grandes y a veces va solo (FishBase). Mejor uno por acuario: los cirujanos de forma parecida pueden ser muy agresivos entre sí (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_japonicus",
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio para nadar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 130 gal o más.",
     "Solo uno por acuario."
    ],
    "riesgos": [
     "Agresión entre cirujanos de forma parecida."
    ],
    "fuentes": [
     "liveaquaria_acanthurus_japonicus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_japonicus"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_japonicus",
    "fishbase_acanthurus_japonicus",
    "liveaquaria_acanthurus_japonicus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano polvo café",
    "nombre_cientifico": "Acanthurus japonicus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Semiagresivo: solo uno por acuario y con cuidado al juntarlo con otros cirujanos.",
     "fuentes": [
      "fishbase_acanthurus_japonicus",
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_acanthurus_japonicus",
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 23.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia menor entre fuentes: FishBase 23 cm; LiveAquaria 8 in (≈ 20.3 cm).",
     "fuentes": [
      "fishbase_acanthurus_japonicus",
      "liveaquaria_acanthurus_japonicus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "zebrasoma_scopas",
   "nombre_comun": "Cirujano scopas",
   "otros_nombres": [
    "Scopas tang",
    "Brown scopas tang",
    "Twotone tang"
   ],
   "nombre_cientifico": "Zebrasoma scopas",
   "autoridad": "(Cuvier, 1829)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/zebrasoma-scopas.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/zebrasoma-scopas.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 219679,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Acanthurus scopas Cuvier, 1829 (combinación original)",
     "Acanthurus altivelis Valenciennes, 1835"
    ],
    "fuentes": [
     "worms_zebrasoma_scopas",
     "fishbase_zebrasoma_scopas"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas ricas en coral de lagunas y arrecifes externos; los juveniles son solitarios y viven entre corales (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 60
    },
    "distribucion": "Indo-Pacífico: de África oriental y las Mascareñas a las Tuamotu, al norte hasta el sur de Japón y al sur hasta Lord Howe y Rapa.",
    "fuentes": [
     "fishbase_zebrasoma_scopas"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 40.0,
    "tipo": "longitud estándar",
    "contraste": "Diferencia entre fuentes: FishBase 40 cm (longitud estándar); LiveAquaria 12 in (≈ 30.5 cm).",
    "fuentes": [
     "fishbase_zebrasoma_scopas",
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Pasta algas, normalmente en grupos de unos 20 individuos; sus dientes faríngeos parecen adaptados a las algas filamentosas (FishBase). En acuario: abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_zebrasoma_scopas",
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 25,
     "max_c": 28,
     "fuentes": [
      "fishbase_zebrasoma_scopas"
     ]
    },
    "nota": "El rango de acuario no cae por completo dentro del rango natural registrado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
    "fuentes": [
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Los adultos van en grupos pequeños y a veces en cardumen; los juveniles son solitarios (FishBase). Agresivo con los de su especie y con los cirujanos en general: mejor uno por acuario (LiveAquaria).",
    "fuentes": [
     "fishbase_zebrasoma_scopas",
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio para nadar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 130 gal o más.",
     "Solo uno por acuario.",
     "Dieta rica en algas."
    ],
    "riesgos": [
     "Agresivo con otros cirujanos."
    ],
    "fuentes": [
     "liveaquaria_zebrasoma_scopas"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 07/05/2010, según FishBase",
    "fuentes": [
     "fishbase_zebrasoma_scopas"
    ]
   },
   "fuentes_verificadas": [
    "worms_zebrasoma_scopas",
    "fishbase_zebrasoma_scopas",
    "liveaquaria_zebrasoma_scopas",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano scopas",
    "nombre_cientifico": "Zebrasoma scopas",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "territorial"
     ],
     "descripcion": "Semiagresivo con otros cirujanos: mejor uno por acuario. Buen pastador de algas.",
     "fuentes": [
      "fishbase_zebrasoma_scopas",
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas filamentosas",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_zebrasoma_scopas",
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 40.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 40 cm (longitud estándar); LiveAquaria 12 in (≈ 30.5 cm).",
     "fuentes": [
      "fishbase_zebrasoma_scopas",
      "liveaquaria_zebrasoma_scopas"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "labroides_dimidiatus",
   "nombre_comun": "Lábrido limpiador",
   "otros_nombres": [
    "Bluestreak cleaner wrasse",
    "Cleaner wrasse"
   ],
   "nombre_cientifico": "Labroides dimidiatus",
   "autoridad": "(Valenciennes, 1839)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/labroides-dimidiatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/labroides-dimidiatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Labriformes",
    "familia": "Labridae",
    "subfamilia": null,
    "aphia_id": 219014,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Cossyphus dimidiatus Valenciennes, 1839 (combinación original)",
     "Fissilabrus dimidiatus"
    ],
    "fuentes": [
     "worms_labroides_dimidiatus",
     "fishbase_labroides_dimidiatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas ricas en coral de lagunas interiores, planicies arrecifales y arrecifes externos (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 100,
     "habitual": "1–30 m"
    },
    "distribucion": "Indo-Pacífico: del golfo Pérsico, el mar Rojo y África oriental a las islas de la Línea, Marquesas y Ducie; al norte hasta el sur de Japón y al sur hasta Lord Howe y Rapa.",
    "fuentes": [
     "fishbase_labroides_dimidiatus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 14.0,
    "tipo": "longitud total",
    "contraste": "FishBase 14 cm y LiveAquaria 5½ in (≈ 14 cm) coinciden.",
    "fuentes": [
     "fishbase_labroides_dimidiatus",
     "liveaquaria_labroides_dimidiatus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come ectoparásitos crustáceos y la mucosidad de otros peces (FishBase). En acuario necesita pequeñas porciones de alimento cárneo fresco varias veces al día, como mysis enriquecido, porque no puede comer mucho de una vez (LiveAquaria).",
    "fuentes": [
     "fishbase_labroides_dimidiatus",
     "liveaquaria_labroides_dimidiatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_labroides_dimidiatus"
     ]
    },
    "nota": "El rango de acuario no cae por completo dentro del rango natural registrado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 340.7,
    "galones_us": 90,
    "justificacion": "Cifra de LiveAquaria (90 gal), con mucho espacio para nadar.",
    "fuentes": [
     "liveaquaria_labroides_dimidiatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Mantiene «estaciones de limpieza» a las que otros peces acuden para que les quite parásitos; es monógamo y hermafrodita protogínico (FishBase). Muy activo y puede saltar fuera del acuario. Requiere cuidados avanzados: solo para acuaristas con experiencia (LiveAquaria).",
    "fuentes": [
     "fishbase_labroides_dimidiatus",
     "liveaquaria_labroides_dimidiatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Ocupa una estación de limpieza fija (FishBase).",
    "fuentes": [
     "fishbase_labroides_dimidiatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_labroides_dimidiatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 90 gal o más con tapa bien ajustada.",
     "Varias tomas pequeñas de alimento al día.",
     "Compañeros de forma y color distintos."
    ],
    "riesgos": [
     "Puede saltar del acuario.",
     "Cuidado difícil."
    ],
    "fuentes": [
     "liveaquaria_labroides_dimidiatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 12/05/2008, según FishBase",
    "fuentes": [
     "fishbase_labroides_dimidiatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_labroides_dimidiatus",
    "fishbase_labroides_dimidiatus",
    "liveaquaria_labroides_dimidiatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Lábrido limpiador",
    "nombre_cientifico": "Labroides dimidiatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico: limpia de parásitos a otros peces. Difícil de mantener: necesita comer varias veces al día. Puede saltar.",
     "fuentes": [
      "fishbase_labroides_dimidiatus",
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "parásitos de otros peces",
      "mysis enriquecido",
      "alimento cárneo en porciones pequeñas"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_labroides_dimidiatus",
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 340.7,
     "galones_us": 90,
     "justificacion": "Cifra de LiveAquaria (90 gal), con mucho espacio para nadar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 14.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "FishBase 14 cm y LiveAquaria 5½ in (≈ 14 cm) coinciden.",
     "fuentes": [
      "fishbase_labroides_dimidiatus",
      "liveaquaria_labroides_dimidiatus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "holacanthus_ciliaris",
   "nombre_comun": "Pez ángel reina",
   "otros_nombres": [
    "Queen angelfish",
    "Ángel reina"
   ],
   "nombre_cientifico": "Holacanthus ciliaris",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/holacanthus-ciliaris.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/holacanthus-ciliaris.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Chaetodontiformes",
    "familia": "Pomacanthidae",
    "subfamilia": null,
    "aphia_id": 276012,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Chaetodon ciliaris Linnaeus, 1758 (combinación original)",
     "Angelichthys ciliaris (Linnaeus, 1758)"
    ],
    "fuentes": [
     "worms_holacanthus_ciliaris",
     "fishbase_holacanthus_ciliaris"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes coralinos; se mueve entre gorgonias, látigos de mar y corales (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 70
    },
    "distribucion": "Atlántico occidental: de Florida y el golfo de México a Brasil; Atlántico centro-oriental: peñascos de San Pedro y San Pablo.",
    "fuentes": [
     "fishbase_holacanthus_ciliaris"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 45.0,
    "tipo": "longitud total",
    "contraste": "FishBase 45 cm y LiveAquaria 18 in (≈ 45.7 cm) coinciden.",
    "fuentes": [
     "fishbase_holacanthus_ciliaris",
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come casi exclusivamente esponjas, más pequeñas cantidades de algas, tunicados, hidroides y briozoos; los jóvenes quitan parásitos a otros peces (FishBase). En acuario: espirulina, algas, preparados para peces ángel, mysis y otros alimentos cárneos, al menos tres veces al día (LiveAquaria).",
    "fuentes": [
     "fishbase_holacanthus_ciliaris",
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 946.2,
    "galones_us": 250,
    "justificacion": "Cifra de LiveAquaria (250 gal), con escondites y roca viva para pastar.",
    "fuentes": [
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Suele ir solo o en pareja (FishBase). Puede ser agresivo, así que debe ser el último en entrar al acuario. Es algo difícil: sufre con parámetros o dieta inadecuados (LiveAquaria).",
    "fuentes": [
     "fishbase_holacanthus_ciliaris",
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita escondites y roca viva para pastar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 250 gal o más.",
     "Introducirlo el último."
    ],
    "riesgos": [
     "Pica corales y almejas.",
     "Sensible a parámetros del agua y dieta inadecuados."
    ],
    "fuentes": [
     "liveaquaria_holacanthus_ciliaris"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 08/10/2009, según FishBase",
    "fuentes": [
     "fishbase_holacanthus_ciliaris"
    ]
   },
   "fuentes_verificadas": [
    "worms_holacanthus_ciliaris",
    "fishbase_holacanthus_ciliaris",
    "liveaquaria_holacanthus_ciliaris",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez ángel reina",
    "nombre_cientifico": "Holacanthus ciliaris",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Semiagresivo: debe ser el último pez en entrar. Pica corales y almejas. Necesita un acuario enorme.",
     "fuentes": [
      "fishbase_holacanthus_ciliaris",
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria lo marca «con precaución»: tiende a picar corales duros y blandos y el manto de las almejas.",
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "esponjas",
      "algas",
      "preparados para peces ángel",
      "mysis y alimentos cárneos"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_holacanthus_ciliaris",
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 946.2,
     "galones_us": 250,
     "justificacion": "Cifra de LiveAquaria (250 gal), con escondites y roca viva para pastar.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 45.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": 22.0,
     "nota": "FishBase 45 cm y LiveAquaria 18 in (≈ 45.7 cm) coinciden.",
     "fuentes": [
      "fishbase_holacanthus_ciliaris",
      "liveaquaria_holacanthus_ciliaris"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "cryptocentrus_cinctus",
   "nombre_comun": "Gobio watchman",
   "otros_nombres": [
    "Yellow watchman goby",
    "Yellow prawn goby",
    "Spotted watchman goby"
   ],
   "nombre_cientifico": "Cryptocentrus cinctus",
   "autoridad": "(Herre, 1936)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/cryptocentrus-cinctus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/cryptocentrus-cinctus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Gobiiformes",
    "familia": "Gobiidae",
    "subfamilia": null,
    "aphia_id": 278326,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Smilogobius cinctus Herre, 1936 (combinación original)"
    ],
    "nota": "La ficha de LiveAquaria corresponde al «Spotted Watchman Goby», que la tienda describe como una variedad de color regional (Filipinas) de esta misma especie.",
    "fuentes": [
     "worms_cryptocentrus_cinctus",
     "fishbase_cryptocentrus_cinctus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Zonas arenosas de lagunas someras y bahías costeras protegidas; vive en una madriguera con camarones alfeidos (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 25,
     "habitual": "10–25 m"
    },
    "distribucion": "Pacífico occidental: de las islas Yaeyama (Japón) a Singapur y el sur de la Gran Barrera; Palaos y Truk en Micronesia.",
    "fuentes": [
     "fishbase_cryptocentrus_cinctus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 10.0,
    "tipo": "longitud estándar",
    "contraste": "FishBase 10 cm (longitud estándar) y LiveAquaria 4 in (≈ 10.2 cm) coinciden.",
    "fuentes": [
     "fishbase_cryptocentrus_cinctus",
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "En acuario: mysis, artemia, camarón y preparados congelados para carnívoros, al menos dos veces al día (LiveAquaria). FishBase no detalla su dieta.",
    "fuentes": [
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "media"
    },
    "medio_natural": {
     "min_c": 22,
     "max_c": 28,
     "fuentes": [
      "fishbase_cryptocentrus_cinctus"
     ]
    },
    "nota": "El rango de acuario cae dentro del rango registrado en el medio natural."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal), con cascajo de coral y fondo de arena.",
    "fuentes": [
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Comparte madriguera con camarones alfeidos (FishBase). Le gusta asomarse detrás de las rocas. Rara vez es agresivo con otros peces, pero es territorial y pelea con los de su especie salvo que sean pareja. Puede saltar (LiveAquaria).",
    "fuentes": [
     "fishbase_cryptocentrus_cinctus",
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Excava en la arena; necesita cascajo de coral y fondo de arena (LiveAquaria).",
    "fuentes": [
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 30 gal o más.",
     "Fondo de arena y cascajo de coral.",
     "Tapa bien ajustada."
    ],
    "riesgos": [
     "Pelea con los de su especie salvo en pareja.",
     "Puede saltar del acuario."
    ],
    "fuentes": [
     "liveaquaria_cryptocentrus_cinctus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 27/08/2020, según FishBase",
    "fuentes": [
     "fishbase_cryptocentrus_cinctus"
    ]
   },
   "fuentes_verificadas": [
    "worms_cryptocentrus_cinctus",
    "fishbase_cryptocentrus_cinctus",
    "liveaquaria_cryptocentrus_cinctus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Gobio watchman",
    "nombre_cientifico": "Cryptocentrus cinctus",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "territorial"
     ],
     "descripcion": "Pacífico con otros peces, pero territorial con los suyos. Vive en una madriguera, a veces con un camarón. Puede saltar.",
     "fuentes": [
      "fishbase_cryptocentrus_cinctus",
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "mysis",
      "artemia",
      "camarón",
      "preparados congelados para carnívoros"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal), con cascajo de coral y fondo de arena.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 10.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 10.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "FishBase 10 cm (longitud estándar) y LiveAquaria 4 in (≈ 10.2 cm) coinciden.",
     "fuentes": [
      "fishbase_cryptocentrus_cinctus",
      "liveaquaria_cryptocentrus_cinctus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "pomacanthus_imperator",
   "nombre_comun": "Pez ángel emperador",
   "otros_nombres": [
    "Emperor angelfish",
    "Imperator angelfish"
   ],
   "nombre_cientifico": "Pomacanthus imperator",
   "autoridad": "(Bloch, 1787)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/pomacanthus-imperator.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/pomacanthus-imperator.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Chaetodontiformes",
    "familia": "Pomacanthidae",
    "subfamilia": null,
    "aphia_id": 220001,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Chaetodon imperator Bloch, 1787 (combinación original)",
     "Acanthochaetodon imperator (Bloch, 1787)"
    ],
    "nota": "La foto muestra un juvenil, que es negro con anillos blancos y azules; el adulto es azul con rayas amarillas (LiveAquaria).",
    "fuentes": [
     "worms_pomacanthus_imperator",
     "fishbase_pomacanthus_imperator"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Los juveniles viven bajo cornisas o en agujeros de arrecifes de laguna; los adultos, en cornisas y cuevas con abundante coral (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 100
    },
    "distribucion": "Indo-Pacífico: del mar Rojo y África oriental a las islas de la Línea y Tuamotu; al norte hasta el sur de Japón y Ogasawara; al sur hasta la Gran Barrera, Nueva Caledonia y las Australes.",
    "fuentes": [
     "fishbase_pomacanthus_imperator"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 40.0,
    "tipo": "longitud estándar",
    "contraste": "Diferencia menor entre fuentes: FishBase 40 cm (longitud estándar); LiveAquaria 15 in (≈ 38.1 cm).",
    "fuentes": [
     "fishbase_pomacanthus_imperator",
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come esponjas y otros organismos incrustantes, y también tunicados (FishBase). En acuario: espirulina, algas, preparados para peces ángel, mysis y otros alimentos cárneos (LiveAquaria).",
    "fuentes": [
     "fishbase_pomacanthus_imperator",
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 832.7,
    "galones_us": 220,
    "justificacion": "Cifra de LiveAquaria (220 gal), con roca abundante y cuevas profundas.",
    "fuentes": [
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Forma parejas; jóvenes y adultos pueden limpiar a peces mucho mayores (FishBase). Necesita mucha roca y cuevas profundas para sentirse seguro (LiveAquaria).",
    "fuentes": [
     "fishbase_pomacanthus_imperator",
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita roca abundante y cuevas profundas (LiveAquaria).",
    "fuentes": [
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 220 gal o más.",
     "Roca abundante y cuevas profundas."
    ],
    "riesgos": [
     "Pica corales y almejas."
    ],
    "fuentes": [
     "liveaquaria_pomacanthus_imperator"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 08/10/2009, según FishBase",
    "fuentes": [
     "fishbase_pomacanthus_imperator"
    ]
   },
   "fuentes_verificadas": [
    "worms_pomacanthus_imperator",
    "fishbase_pomacanthus_imperator",
    "liveaquaria_pomacanthus_imperator",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez ángel emperador",
    "nombre_cientifico": "Pomacanthus imperator",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Semiagresivo. El juvenil tiene anillos azules y blancos; el adulto, rayas amarillas. Pica corales y almejas.",
     "fuentes": [
      "fishbase_pomacanthus_imperator",
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria advierte que pica corales duros y blandos y almejas, aunque puede convivir con corales SPS y algunos corales blandos nocivos.",
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "esponjas y organismos incrustantes",
      "algas",
      "preparados para peces ángel",
      "mysis"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_pomacanthus_imperator",
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 832.7,
     "galones_us": 220,
     "justificacion": "Cifra de LiveAquaria (220 gal), con roca abundante y cuevas profundas.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 40.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": null,
     "talla_madurez_cm": 25.0,
     "nota": "Diferencia menor entre fuentes: FishBase 40 cm (longitud estándar); LiveAquaria 15 in (≈ 38.1 cm).",
     "fuentes": [
      "fishbase_pomacanthus_imperator",
      "liveaquaria_pomacanthus_imperator"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "protoreaster_lincki",
   "nombre_comun": "Estrella de mar cornuda",
   "otros_nombres": [
    "Red knob sea star",
    "African red knob starfish",
    "Red spine star"
   ],
   "nombre_cientifico": "Protoreaster lincki",
   "autoridad": "(Blainville, 1830)",
   "grupo": "estrella de mar",
   "imagen": {
    "archivo": "imagenes/protoreaster-lincki.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/protoreaster-lincki.jpg"
   },
   "taxonomia": {
    "clase": "Asteroidea",
    "orden": "Valvatida",
    "familia": "Oreasteridae",
    "subfamilia": null,
    "aphia_id": 213286,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Asterias lincki de Blainville, 1830 (combinación original)",
     "Pentaceros lincki (de Blainville, 1830)",
     "Oreaster lincki (de Blainville, 1830)"
    ],
    "nota": "WoRMS escribe «lincki»; LiveAquaria usa la grafía «linckii».",
    "fuentes": [
     "worms_protoreaster_lincki",
     "sealifebase_protoreaster_lincki"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Charcas de marea someras y arrecifes de hasta 100 ft (≈ 30 m) de profundidad (LiveAquaria). SeaLifeBase solo indica que es bentónica y tropical.",
    "profundidad_m": {
     "min": 0,
     "max": 30
    },
    "distribucion": "Océano Índico (LiveAquaria); SeaLifeBase la registra en Omán.",
    "fuentes": [
     "liveaquaria_protoreaster_lincki",
     "sealifebase_protoreaster_lincki"
    ],
    "confianza": "baja"
   },
   "tamano_adulto": {
    "max_cm": 30.5,
    "tipo": "diámetro",
    "contraste": "LiveAquaria y Saltwaterfish coinciden en 12 in (≈ 30.5 cm). SeaLifeBase no indica tamaño.",
    "fuentes": [
     "liveaquaria_protoreaster_lincki",
     "saltwaterfish_protoreaster_lincki"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "En acuario: almeja, camarón, pescado y calamar troceados una vez por semana. De pequeña come algas, pero al crecer come corales blandos, esponjas, gusanos tubícolas, almejas, estrellas y otros invertebrados (LiveAquaria).",
    "fuentes": [
     "liveaquaria_protoreaster_lincki"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 Gallons»). LiveAquaria pide un acuario grande, sin dar una cifra.",
    "fuentes": [
     "saltwaterfish_protoreaster_lincki"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Muy sensible a los cambios bruscos de oxígeno, salinidad y pH; requiere aclimatación por goteo y nunca debe exponerse al aire (LiveAquaria).",
    "fuentes": [
     "liveaquaria_protoreaster_lincki"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita un acuario grande con roca viva abundante (LiveAquaria).",
    "fuentes": [
     "liveaquaria_protoreaster_lincki"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "liveaquaria_protoreaster_lincki",
     "saltwaterfish_protoreaster_lincki"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario grande con roca viva abundante.",
     "Aclimatación por goteo, sin exponerla al aire.",
     "Sin peces globo."
    ],
    "riesgos": [
     "Se come corales e invertebrados.",
     "No tolera cambios bruscos del agua, medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_protoreaster_lincki"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_protoreaster_lincki"
    ]
   },
   "fuentes_verificadas": [
    "worms_protoreaster_lincki",
    "sealifebase_protoreaster_lincki",
    "liveaquaria_protoreaster_lincki",
    "saltwaterfish_protoreaster_lincki",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Estrella de mar cornuda",
    "nombre_cientifico": "Protoreaster lincki",
    "grupo": "estrella de mar",
    "temperamento": {
     "valor": "pacifico",
     "nota": "LiveAquaria la clasifica como pacífica; Saltwaterfish, como semiagresiva.",
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Al crecer se come corales e invertebrados: no es apta para arrecife. Muy sensible a los cambios del agua.",
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "LiveAquaria y Saltwaterfish la consideran no apta: al crecer come corales blandos, esponjas, almejas y otros invertebrados.",
     "fuentes": [
      "liveaquaria_protoreaster_lincki",
      "saltwaterfish_protoreaster_lincki"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "almeja, camarón, pescado y calamar troceados",
      "invertebrados (al crecer)",
      "algas (de pequeña)"
     ],
     "nota": "Saltwaterfish la clasifica como omnívora.",
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_protoreaster_lincki"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 Gallons»). LiveAquaria pide un acuario grande, sin dar una cifra.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "saltwaterfish_protoreaster_lincki"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 30.5,
     "medida": "diámetro",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 20.3,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "LiveAquaria y Saltwaterfish coinciden en 12 in (≈ 30.5 cm). SeaLifeBase no indica tamaño.",
     "fuentes": [
      "liveaquaria_protoreaster_lincki",
      "saltwaterfish_protoreaster_lincki"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "lactoria_cornuta",
   "nombre_comun": "Pez vaca",
   "otros_nombres": [
    "Longhorn cowfish",
    "Pez vaca de cuernos largos"
   ],
   "nombre_cientifico": "Lactoria cornuta",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/lactoria-cornuta.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/lactoria-cornuta.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Tetraodontiformes",
    "familia": "Ostraciidae",
    "subfamilia": null,
    "aphia_id": 219904,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Ostracion cornutus Linnaeus, 1758 (combinación original)",
     "Lactoria cornutus (Linnaeus, 1758)"
    ],
    "fuentes": [
     "worms_lactoria_cornuta",
     "fishbase_lactoria_cornuta"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Costas de fondo fangoso o arenoso en bahías tranquilas, puertos y estuarios, y zonas con algas cerca de rocas o arrecifes. Los juveniles viven cerca de desembocaduras y en agua salobre (FishBase).",
    "profundidad_m": {
     "min": 1,
     "max": 100,
     "habitual": "1–50 m"
    },
    "distribucion": "Indo-Pacífico: del mar Rojo y África oriental a las Marquesas y Tuamotu; al norte hasta el sur de Japón y al sur hasta Lord Howe.",
    "fuentes": [
     "fishbase_lactoria_cornuta"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 46.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 46 cm (longitud habitual 40 cm); LiveAquaria 20 in (≈ 50.8 cm) en el medio natural y 16 in (≈ 40.6 cm) o menos en acuario.",
    "fuentes": [
     "fishbase_lactoria_cornuta",
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come invertebrados del fondo, que descubre soplando la arena (FishBase). En acuario: variedad de alimentos cárneos y vegetales; come despacio (LiveAquaria).",
    "fuentes": [
     "fishbase_lactoria_cornuta",
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 946.2,
    "galones_us": 250,
    "justificacion": "Cifra de LiveAquaria (250 gal).",
    "fuentes": [
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Los adultos son solitarios y tímidos; los juveniles forman grupos pequeños (FishBase). Si se siente amenazado libera una toxina letal para los demás peces del acuario, incluidos otros peces vaca. Solo para expertos (LiveAquaria).",
    "fuentes": [
     "fishbase_lactoria_cornuta",
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "No tolera a otros peces vaca; necesita roca viva para raspar algas (LiveAquaria).",
    "fuentes": [
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 250 gal o más.",
     "Debe ser el primer pez en entrar.",
     "Sin comedores agresivos."
    ],
    "riesgos": [
     "Libera una toxina letal para los demás peces si se estresa o muere.",
     "No tolera a otros peces vaca."
    ],
    "fuentes": [
     "liveaquaria_lactoria_cornuta"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 18/08/2023, según FishBase",
    "fuentes": [
     "fishbase_lactoria_cornuta"
    ]
   },
   "fuentes_verificadas": [
    "worms_lactoria_cornuta",
    "fishbase_lactoria_cornuta",
    "liveaquaria_lactoria_cornuta",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez vaca",
    "nombre_cientifico": "Lactoria cornuta",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "solitario"
     ],
     "descripcion": "Pacífico pero peligroso: si se estresa o muere libera una toxina que puede matar a los demás peces. Solo para expertos.",
     "fuentes": [
      "fishbase_lactoria_cornuta",
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria lo marca «con precaución»: puede picar gusanos tubícolas.",
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "invertebrados del fondo",
      "alimentos cárneos",
      "alimentos vegetales"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_lactoria_cornuta",
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 946.2,
     "galones_us": 250,
     "justificacion": "Cifra de LiveAquaria (250 gal).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 46.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 12.7,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 46 cm (longitud habitual 40 cm); LiveAquaria 20 in (≈ 50.8 cm) en el medio natural y 16 in (≈ 40.6 cm) o menos en acuario.",
     "fuentes": [
      "fishbase_lactoria_cornuta",
      "liveaquaria_lactoria_cornuta"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "siganus_magnificus",
   "nombre_comun": "Foxface magnífico",
   "otros_nombres": [
    "Magnificent foxface",
    "Magnificent rabbitfish",
    "Andaman foxface"
   ],
   "nombre_cientifico": "Siganus magnificus",
   "autoridad": "(Burgess, 1977)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/siganus-magnificus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/siganus-magnificus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Eupercaria (incertae sedis)",
    "familia": "Siganidae",
    "subfamilia": null,
    "aphia_id": 273917,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Lo magnificus Burgess, 1977 (combinación original)"
    ],
    "fuentes": [
     "worms_siganus_magnificus",
     "fishbase_siganus_magnificus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes coralinos; los adultos van en pareja y los juveniles se esconden entre corales (FishBase).",
    "profundidad_m": {
     "min": 2,
     "max": 30
    },
    "distribucion": "Océano Índico oriental: de Tailandia, incluidas las islas Similan, a Java (Indonesia).",
    "fuentes": [
     "fishbase_siganus_magnificus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 24.0,
    "tipo": "longitud estándar",
    "contraste": "FishBase 24 cm (longitud estándar) y LiveAquaria 9 in (≈ 22.9 cm) prácticamente coinciden.",
    "fuentes": [
     "fishbase_siganus_magnificus",
     "liveaquaria_siganus_magnificus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come algas y pequeños invertebrados (FishBase). En acuario: verduras frescas y algas indeseadas; puede picar pólipos de corales blandos y duros (LiveAquaria).",
    "fuentes": [
     "fishbase_siganus_magnificus",
     "liveaquaria_siganus_magnificus"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "baja"
    },
    "medio_natural": {
     "min_c": 24,
     "max_c": 28,
     "fuentes": [
      "fishbase_siganus_magnificus"
     ]
    },
    "nota": "El rango de acuario no cae por completo dentro del rango natural registrado por FishBase."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
    "fuentes": [
     "liveaquaria_siganus_magnificus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Los adultos van en pareja y a veces solos (FishBase). Muy pacífico salvo con otros peces conejo, y muy resistente. Sus espinas dorsales venenosas lo protegen de los depredadores (LiveAquaria).",
    "fuentes": [
     "fishbase_siganus_magnificus",
     "liveaquaria_siganus_magnificus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Los juveniles se esconden entre corales (FishBase).",
    "fuentes": [
     "fishbase_siganus_magnificus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_siganus_magnificus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 130 gal o más.",
     "Bien alimentado con algas."
    ],
    "riesgos": [
     "Espinas dorsales venenosas.",
     "Puede picar pólipos de coral si pasa hambre.",
     "Agresivo con otros peces conejo."
    ],
    "fuentes": [
     "liveaquaria_siganus_magnificus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 04/02/2009, según FishBase",
    "fuentes": [
     "fishbase_siganus_magnificus"
    ]
   },
   "fuentes_verificadas": [
    "worms_siganus_magnificus",
    "fishbase_siganus_magnificus",
    "liveaquaria_siganus_magnificus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Foxface magnífico",
    "nombre_cientifico": "Siganus magnificus",
    "grupo": "pez",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico"
     ],
     "descripcion": "Pacífico y resistente, salvo con otros peces conejo. Espinas dorsales venenosas.",
     "fuentes": [
      "fishbase_siganus_magnificus",
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Criterio de AIRI: LiveAquaria lo marca compatible, pero advierte que, si no está bien alimentado, puede picar corales LPS y blandos.",
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "verduras frescas"
     ],
     "nota": "FishBase incluye pequeños invertebrados en su dieta natural.",
     "fuentes": [
      "fishbase_siganus_magnificus",
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 24.0,
     "medida": "longitud estándar",
     "tamano_venta_cm": {
      "min": 5.1,
      "max": 17.8,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "FishBase 24 cm (longitud estándar) y LiveAquaria 9 in (≈ 22.9 cm) prácticamente coinciden.",
     "fuentes": [
      "fishbase_siganus_magnificus",
      "liveaquaria_siganus_magnificus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "prionurus_punctatus",
   "nombre_comun": "Cirujano pimienta",
   "otros_nombres": [
    "Yellowtail surgeonfish",
    "Yellowtail tang",
    "Cochinito punteado"
   ],
   "nombre_cientifico": "Prionurus punctatus",
   "autoridad": "Gill, 1862",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/prionurus-punctatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/prionurus-punctatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 282349,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Xesurus punctatus (Gill, 1862)"
    ],
    "fuentes": [
     "worms_prionurus_punctatus",
     "fishbase_prionurus_punctatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes someros, en cardúmenes; come algas en zonas rocosas (FishBase).",
    "profundidad_m": {
     "min": 5,
     "max": 35,
     "habitual": "6–12 m"
    },
    "distribucion": "Pacífico centro-oriental: del golfo de California a El Salvador, incluidas las islas Revillagigedo.",
    "fuentes": [
     "fishbase_prionurus_punctatus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 60.0,
    "tipo": "longitud total",
    "contraste": "FishBase 60 cm y Quality Marine «casi 24 in» (≈ 61 cm) coinciden.",
    "fuentes": [
     "fishbase_prionurus_punctatus",
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Come algas en zonas rocosas (FishBase). En acuario: dieta variada de alimentos cárneos y de algas varias veces al día; si faltan algas, láminas de alga (Quality Marine).",
    "fuentes": [
     "fishbase_prionurus_punctatus",
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 946.2,
    "galones_us": 250,
    "justificacion": "Cifra de Quality Marine (250 gal), porque el adulto crece mucho.",
    "fuentes": [
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Vive en cardúmenes (FishBase). Puede ser agresivo con cirujanos de forma parecida; su espina caudal es muy afilada (Quality Marine).",
    "fuentes": [
     "fishbase_prionurus_punctatus",
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio para nadar y roca para pastar y esconderse (Quality Marine).",
    "fuentes": [
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 250 gal o más.",
     "Algas abundantes."
    ],
    "riesgos": [
     "Puede picar invertebrados si pasa hambre.",
     "Agresivo con cirujanos de forma parecida.",
     "Espina caudal muy afilada."
    ],
    "fuentes": [
     "qualitymarine_prionurus_punctatus"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "familia": "Acanthuridae"
      },
      "efecto": "precaucion",
      "motivo": "La fuente indica que los cirujanos Prionurus pueden ser agresivos con cirujanos de forma parecida.",
      "cita": "Prionurs Tangs have been known to be aggressive towards similarly shaped Tangs.",
      "nota": "Cita literal (la fuente escribe «Prionurs»). Se aplica a toda la familia como precaución.",
      "fuentes": [
       "qualitymarine_prionurus_punctatus"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 06/05/2010, según FishBase",
    "fuentes": [
     "fishbase_prionurus_punctatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_prionurus_punctatus",
    "fishbase_prionurus_punctatus",
    "qualitymarine_prionurus_punctatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano pimienta",
    "nombre_cientifico": "Prionurus punctatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "Quality Marine lo clasifica como «Social», pero advierte que puede ser agresivo con cirujanos de forma parecida.",
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "Sociable: en el medio natural vive en grupos. Crece mucho y necesita un acuario enorme. Espina caudal muy afilada.",
     "fuentes": [
      "fishbase_prionurus_punctatus",
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "Quality Marine lo considera apto para arrecife, aunque puede picar pequeños invertebrados si no está bien alimentado.",
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas",
      "láminas de alga",
      "alimentos cárneos marinos"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_prionurus_punctatus",
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine.",
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 946.2,
     "galones_us": 250,
     "justificacion": "Cifra de Quality Marine (250 gal), porque el adulto crece mucho.",
     "nota": "Es el mínimo de una sola fuente comercial. LiveAquaria no vende esta especie.",
     "fuentes": [
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 60.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "FishBase 60 cm y Quality Marine «casi 24 in» (≈ 61 cm) coinciden.",
     "fuentes": [
      "fishbase_prionurus_punctatus",
      "qualitymarine_prionurus_punctatus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "acanthurus_triostegus",
   "nombre_comun": "Cirujano convicto",
   "otros_nombres": [
    "Convict tang",
    "Convict surgeonfish",
    "Cirujano reo"
   ],
   "nombre_cientifico": "Acanthurus triostegus",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/acanthurus-triostegus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/acanthurus-triostegus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Acanthuriformes",
    "familia": "Acanthuridae",
    "subfamilia": null,
    "aphia_id": 219630,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Acanthurus hirudo Bennett, 1829",
     "Acanthurus sandvicensis Streets, 1877"
    ],
    "fuentes": [
     "worms_acanthurus_triostegus",
     "fishbase_acanthurus_triostegus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas y arrecifes externos de sustrato duro; los jóvenes abundan en pozas de marea. A menudo se alimenta cerca de desagües de agua dulce (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 90
    },
    "distribucion": "Indo-Pacífico, salvo los mares que rodean la península arábiga; Pacífico oriental, del golfo de California a Panamá, incluidas las islas Revillagigedo, Cocos, Clipperton y Galápagos.",
    "fuentes": [
     "fishbase_acanthurus_triostegus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 27.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 27 cm (longitud habitual 17 cm); LiveAquaria 8 in (≈ 20.3 cm).",
    "fuentes": [
     "fishbase_acanthurus_triostegus",
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come algas filamentosas, a menudo en grandes grupos (FishBase). En acuario: abundantes algas marinas y alga seca al menos tres veces por semana (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_triostegus",
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 492.1,
    "galones_us": 130,
    "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
    "fuentes": [
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "A veces forma cardúmenes y grandes grupos de alimentación (FishBase). Otros cirujanos lo acosan; puede vivir en paz con otros convictos si se introducen todos a la vez (LiveAquaria).",
    "fuentes": [
     "fishbase_acanthurus_triostegus",
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio para nadar (LiveAquaria).",
    "fuentes": [
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 130 gal o más.",
     "Sin otras especies de cirujanos.",
     "Si son varios, introducirlos a la vez."
    ],
    "riesgos": [
     "Otros cirujanos lo acosan."
    ],
    "fuentes": [
     "liveaquaria_acanthurus_triostegus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 04/05/2010, según FishBase",
    "fuentes": [
     "fishbase_acanthurus_triostegus"
    ]
   },
   "fuentes_verificadas": [
    "worms_acanthurus_triostegus",
    "fishbase_acanthurus_triostegus",
    "liveaquaria_acanthurus_triostegus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Cirujano convicto",
    "nombre_cientifico": "Acanthurus triostegus",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "Más acosado que acosador: otros cirujanos lo molestan. Puede vivir en grupo si todos se introducen a la vez.",
     "fuentes": [
      "fishbase_acanthurus_triostegus",
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "herbivoro",
     "alimentos": [
      "algas filamentosas",
      "algas marinas",
      "alga seca (nori)"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_acanthurus_triostegus",
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 492.1,
     "galones_us": 130,
     "justificacion": "Cifra de los datos rápidos de LiveAquaria (130 gal); su descripción indica 125 gal o más.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 27.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": 8.8,
     "nota": "Diferencia entre fuentes: FishBase 27 cm (longitud habitual 17 cm); LiveAquaria 8 in (≈ 20.3 cm).",
     "fuentes": [
      "fishbase_acanthurus_triostegus",
      "liveaquaria_acanthurus_triostegus"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "dascyllus_trimaculatus",
   "nombre_comun": "Damisela dominó",
   "otros_nombres": [
    "Domino damselfish",
    "Three spot damselfish",
    "Threespot dascyllus"
   ],
   "nombre_cientifico": "Dascyllus trimaculatus",
   "autoridad": "(Rüppell, 1829)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/dascyllus-trimaculatus.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/dascyllus-trimaculatus.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Ovalentaria (incertae sedis)",
    "familia": "Pomacentridae",
    "subfamilia": null,
    "aphia_id": 212846,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Dascyllus axillaris Smith, 1935",
     "Dascyllus unicolor Bennett, 1831"
    ],
    "fuentes": [
     "worms_dascyllus_trimaculatus",
     "fishbase_dascyllus_trimaculatus"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Arrecifes coralinos y rocosos; los juveniles suelen vivir con grandes anémonas, erizos o pequeñas cabezas de coral (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 55
    },
    "distribucion": "Indo-Pacífico: del mar Rojo y África oriental a las islas de la Línea y Pitcairn; al norte hasta el sur de Japón y al sur hasta Sídney. No vive en Hawái ni en las Marquesas.",
    "fuentes": [
     "fishbase_dascyllus_trimaculatus"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 14.0,
    "tipo": "longitud total",
    "contraste": "FishBase 14 cm y LiveAquaria 5½ in (≈ 14 cm) coinciden.",
    "fuentes": [
     "fishbase_dascyllus_trimaculatus",
     "liveaquaria_dascyllus_trimaculatus"
    ],
    "confianza": "alta"
   },
   "alimentacion": {
    "texto": "Su contenido estomacal incluye algas, copépodos y otros crustáceos planctónicos (FishBase). En acuario: alimentos cárneos, preparados para herbívoros y escamas (LiveAquaria).",
    "fuentes": [
     "fishbase_dascyllus_trimaculatus",
     "liveaquaria_dascyllus_trimaculatus"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 113.6,
    "galones_us": 30,
    "justificacion": "Cifra de LiveAquaria (30 gal).",
    "fuentes": [
     "liveaquaria_dascyllus_trimaculatus"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Vive en grupos pequeños o grandes; los machos cuidan y oxigenan los huevos (FishBase). Se vuelve más activo y agresivo con la edad; tolera agua de calidad deficiente, por eso es popular entre principiantes (LiveAquaria).",
    "fuentes": [
     "fishbase_dascyllus_trimaculatus",
     "liveaquaria_dascyllus_trimaculatus"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Los juveniles se refugian en anémonas, erizos o cabezas de coral (FishBase).",
    "fuentes": [
     "fishbase_dascyllus_trimaculatus"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_dascyllus_trimaculatus"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 30 gal o más.",
     "Compañeros más grandes que él."
    ],
    "riesgos": [
     "Se vuelve agresivo con la edad."
    ],
    "fuentes": [
     "liveaquaria_dascyllus_trimaculatus"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 23/09/2021, según FishBase",
    "fuentes": [
     "fishbase_dascyllus_trimaculatus"
    ]
   },
   "fuentes_verificadas": [
    "worms_dascyllus_trimaculatus",
    "fishbase_dascyllus_trimaculatus",
    "liveaquaria_dascyllus_trimaculatus",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Damisela dominó",
    "nombre_cientifico": "Dascyllus trimaculatus",
    "grupo": "pez",
    "temperamento": {
     "valor": "agresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "Resistente y fácil, pero muy agresivo de adulto. Los juveniles pueden vivir en una anémona.",
     "fuentes": [
      "fishbase_dascyllus_trimaculatus",
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria lo considera compatible con arrecife.",
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "omnivoro",
     "alimentos": [
      "algas",
      "crustáceos planctónicos",
      "alimentos cárneos",
      "escamas"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_dascyllus_trimaculatus",
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 113.6,
     "galones_us": 30,
     "justificacion": "Cifra de LiveAquaria (30 gal).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 14.0,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 2.5,
      "max": 7.6,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "FishBase 14 cm y LiveAquaria 5½ in (≈ 14 cm) coinciden.",
     "fuentes": [
      "fishbase_dascyllus_trimaculatus",
      "liveaquaria_dascyllus_trimaculatus"
     ],
     "confianza": "alta"
    }
   }
  },
  {
   "id": "chiloscyllium_punctatum",
   "nombre_comun": "Tiburón bambú",
   "otros_nombres": [
    "Brownbanded bamboo shark",
    "Brown-banded catshark",
    "Bambú estriado"
   ],
   "nombre_cientifico": "Chiloscyllium punctatum",
   "autoridad": "Müller & Henle, 1838",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/chiloscyllium-punctatum.jpg",
    "autor": "Steve Childs (Flickr, vía Wikimedia Commons)",
    "licencia": "CC BY 2.0",
    "url_origen": "https://commons.wikimedia.org/wiki/File:Bamboo_Shark.jpg",
    "fecha_consulta": "2026-11-22",
    "origen": "fotografia",
    "nota": "Corregido en la candidata v2: el archivo no es una imagen generada con IA. Sus metadatos incrustados citan «File:Bamboo_Shark.jpg» de Wikimedia Commons (fotografía real de un juvenil en el estrecho de Lembeh, CC BY 2.0, 4000×3000; este archivo es 800×600, misma proporción y escena). Imagen reducida respecto al original. Pendiente de confirmación de Brayan.",
    "ruta_web": "fichas/imagenes/chiloscyllium-punctatum.jpg"
   },
   "taxonomia": {
    "clase": "Elasmobranchii",
    "orden": "Orectolobiformes",
    "familia": "Hemiscylliidae",
    "subfamilia": null,
    "aphia_id": 277833,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Chiloscyllium margaritiferum Bleeker, 1863",
     "Hemiscyllium punctatum (Müller & Henle, 1838)"
    ],
    "nota": "Quality Marine lo vende como «Bamboo Shark» (Chiloscyllium sp.), sin indicar especie; Saltwaterfish sí lo identifica como C. punctatum.",
    "fuentes": [
     "worms_chiloscyllium_punctatum",
     "fishbase_chiloscyllium_punctatum"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Tiburón de fondo costero, común en arrecifes coralinos y a menudo en pozas de marea; puede sobrevivir hasta 12 horas fuera del agua (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 85
    },
    "distribucion": "Indo-Pacífico occidental: de las islas Andamán y la India a Filipinas, al norte hasta Japón y al sur hasta Australia.",
    "fuentes": [
     "fishbase_chiloscyllium_punctatum"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 132.0,
    "tipo": "longitud total",
    "contraste": "Diferencia entre fuentes: FishBase 132 cm (máximo); Saltwaterfish indica un tamaño medio de 30 in (≈ 76.2 cm); Quality Marine, casi 37 in (≈ 94 cm) para Chiloscyllium sp.",
    "fuentes": [
     "fishbase_chiloscyllium_punctatum",
     "saltwaterfish_chiloscyllium_punctatum",
     "qualitymarine_chiloscyllium_punctatum"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Probablemente come invertebrados del fondo y peces pequeños (FishBase). Cazador nocturno de peces y crustáceos (Saltwaterfish). En acuario necesita una dieta rica en alimentos cárneos (Quality Marine).",
    "fuentes": [
     "fishbase_chiloscyllium_punctatum",
     "saltwaterfish_chiloscyllium_punctatum",
     "qualitymarine_chiloscyllium_punctatum"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_chiloscyllium_punctatum"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "El rango de acuario es de Quality Marine para su «Bamboo Shark» (Chiloscyllium sp.); ninguna fuente consultada da un rango específico de C. punctatum."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_chiloscyllium_punctatum"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_chiloscyllium_punctatum"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 1135.5,
    "galones_us": 300,
    "justificacion": "Saltwaterfish indica 300 gal o más para C. punctatum; Quality Marine también recomienda 300 gal o más para su «Bamboo Shark» (Chiloscyllium sp.).",
    "fuentes": [
     "saltwaterfish_chiloscyllium_punctatum",
     "qualitymarine_chiloscyllium_punctatum"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Cazador nocturno; muy sensible a los cambios de los parámetros del agua (Saltwaterfish). Necesita fondo de arena fina y rocas estables con cuevas para descansar; es sensible al cobre y a los impulsos eléctricos (Quality Marine).",
    "fuentes": [
     "saltwaterfish_chiloscyllium_punctatum",
     "qualitymarine_chiloscyllium_punctatum"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita cuevas y grietas estables para descansar y fondo de arena fina (Quality Marine).",
    "fuentes": [
     "qualitymarine_chiloscyllium_punctatum"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "no",
    "fuentes": [
     "saltwaterfish_chiloscyllium_punctatum"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 300 gal o más.",
     "Fondo de arena fina y cuevas estables.",
     "Sin cobre ni aparatos que generen impulsos eléctricos."
    ],
    "riesgos": [
     "Se come peces pequeños y crustáceos.",
     "Muy sensible a los cambios del agua y al cobre."
    ],
    "fuentes": [
     "saltwaterfish_chiloscyllium_punctatum",
     "qualitymarine_chiloscyllium_punctatum"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "grupo": [
        "crustáceo",
        "caracol",
        "erizo de mar",
        "estrella de mar",
        "gusano",
        "almeja",
        "pepino de mar"
       ]
      },
      "efecto": "incompatible",
      "motivo": "La fuente indica que no debe mantenerse con invertebrados; caza peces y crustáceos.",
      "cita": "They should not be kept with smaller, prized fish or invertebrates.",
      "nota": "«Invertebrados» se aplica a los grupos móviles del catálogo (no a corales ni anémonas, que ya cubre «adecuado para arrecife: no»). Lo de «peces más pequeños» no se codifica: el catálogo no permite comparar tamaños con fuente.",
      "fuentes": [
       "saltwaterfish_chiloscyllium_punctatum"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "Casi amenazada (NT), evaluada el 19/09/2023, según FishBase",
    "fuentes": [
     "fishbase_chiloscyllium_punctatum"
    ]
   },
   "fuentes_verificadas": [
    "worms_chiloscyllium_punctatum",
    "fishbase_chiloscyllium_punctatum",
    "qualitymarine_chiloscyllium_punctatum",
    "saltwaterfish_chiloscyllium_punctatum",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Tiburón bambú",
    "nombre_cientifico": "Chiloscyllium punctatum",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": "Saltwaterfish lo clasifica como semiagresivo; Quality Marine, como agresivo.",
     "fuentes": [
      "saltwaterfish_chiloscyllium_punctatum"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Tiburón de fondo, nocturno, que crece mucho: necesita un acuario enorme. Se come peces y crustáceos.",
     "fuentes": [
      "saltwaterfish_chiloscyllium_punctatum",
      "qualitymarine_chiloscyllium_punctatum"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "no",
     "explicacion": "Saltwaterfish lo considera no apto para arrecife.",
     "fuentes": [
      "saltwaterfish_chiloscyllium_punctatum"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "peces pequeños",
      "crustáceos",
      "invertebrados del fondo",
      "alimentos cárneos"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_chiloscyllium_punctatum",
      "saltwaterfish_chiloscyllium_punctatum",
      "qualitymarine_chiloscyllium_punctatum"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine para Chiloscyllium sp.",
     "fuentes": [
      "qualitymarine_chiloscyllium_punctatum"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 1135.5,
     "galones_us": 300,
     "justificacion": "Saltwaterfish indica 300 gal o más para C. punctatum; Quality Marine también recomienda 300 gal o más para su «Bamboo Shark» (Chiloscyllium sp.).",
     "nota": "Dos fuentes comerciales coinciden en 300 gal.",
     "fuentes": [
      "saltwaterfish_chiloscyllium_punctatum",
      "qualitymarine_chiloscyllium_punctatum"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 132.0,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: FishBase 132 cm (máximo); Saltwaterfish indica un tamaño medio de 30 in (≈ 76.2 cm); Quality Marine, casi 37 in (≈ 94 cm) para Chiloscyllium sp.",
     "fuentes": [
      "fishbase_chiloscyllium_punctatum",
      "saltwaterfish_chiloscyllium_punctatum",
      "qualitymarine_chiloscyllium_punctatum"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "taeniura_lymma",
   "nombre_comun": "Raya de manchas azules",
   "otros_nombres": [
    "Bluespotted ribbontail ray",
    "Blue spotted stingray",
    "Ribbontail stingray"
   ],
   "nombre_cientifico": "Taeniura lymma",
   "autoridad": "(Fabricius, 1775)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/taeniura-lymma.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/taeniura-lymma.jpg"
   },
   "taxonomia": {
    "clase": "Elasmobranchii",
    "orden": "Myliobatiformes",
    "familia": "Dasyatidae",
    "subfamilia": null,
    "aphia_id": 217422,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Raja lymma Fabricius, 1775 (combinación original)",
     "Trygon ornatus Gray, 1830"
    ],
    "fuentes": [
     "worms_taeniura_lymma",
     "fishbase_taeniura_lymma"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Alrededor de arrecifes coralinos. Con la marea alta entra en grupos en zonas arenosas someras para alimentarse y con la baja se refugia en cuevas y bajo cornisas; rara vez se entierra (FishBase).",
    "profundidad_m": {
     "min": 0,
     "max": 20
    },
    "distribucion": "Indo-Pacífico occidental: del golfo Pérsico, el mar Rojo y África oriental a las Islas Salomón; al norte hasta el sur de Japón y al sur hasta el norte de Australia.",
    "fuentes": [
     "fishbase_taeniura_lymma"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 35.0,
    "tipo": "anchura del disco",
    "contraste": "FishBase: 35 cm de anchura del disco (unos 70 cm de longitud total); Quality Marine: algo más de 12 in (≈ 30.5 cm).",
    "fuentes": [
     "fishbase_taeniura_lymma",
     "qualitymarine_taeniura_lymma"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Come moluscos, gusanos, camarones y cangrejos (FishBase). En acuario necesita una dieta rica en alimentos cárneos (Quality Marine).",
    "fuentes": [
     "fishbase_taeniura_lymma",
     "qualitymarine_taeniura_lymma"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "FishBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "qualitymarine_taeniura_lymma"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "qualitymarine_taeniura_lymma"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 946.2,
    "galones_us": 250,
    "justificacion": "Cifra de Quality Marine (250 gal), con amplias zonas abiertas para nadar.",
    "fuentes": [
     "qualitymarine_taeniura_lymma"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "FishBase advierte que no se adapta bien a los acuarios. Quality Marine la clasifica como agresiva y de cuidado difícil; es sociable con los de su especie y puede saltar.",
    "fuentes": [
     "fishbase_taeniura_lymma",
     "qualitymarine_taeniura_lymma"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita fondo de arena fina y amplias zonas abiertas para nadar (Quality Marine).",
    "fuentes": [
     "qualitymarine_taeniura_lymma"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "qualitymarine_taeniura_lymma",
     "fishbase_taeniura_lymma"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 250 gal o más con mucho espacio abierto.",
     "Arena fina.",
     "Tapa bien ajustada.",
     "Sin cobre."
    ],
    "riesgos": [
     "Venenosa (FishBase): espina en la cola.",
     "No se adapta bien al acuario (FishBase).",
     "Se come crustáceos y moluscos."
    ],
    "fuentes": [
     "qualitymarine_taeniura_lymma",
     "fishbase_taeniura_lymma"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 01/09/2020, según FishBase",
    "fuentes": [
     "fishbase_taeniura_lymma"
    ]
   },
   "fuentes_verificadas": [
    "worms_taeniura_lymma",
    "fishbase_taeniura_lymma",
    "qualitymarine_taeniura_lymma",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Raya de manchas azules",
    "nombre_cientifico": "Taeniura lymma",
    "grupo": "pez",
    "temperamento": {
     "valor": "agresivo",
     "nota": "Quality Marine indica «Behavior: Agressive».",
     "fuentes": [
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "sociable"
     ],
     "descripcion": "Difícil: FishBase indica que no se adapta bien al acuario. Tiene una espina venenosa en la cola. Necesita un acuario enorme con arena fina.",
     "fuentes": [
      "fishbase_taeniura_lymma",
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "Criterio de AIRI: Quality Marine no indica si es apta para arrecife, pero en el medio natural come camarones y cangrejos (FishBase).",
     "fuentes": [
      "qualitymarine_taeniura_lymma",
      "fishbase_taeniura_lymma"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "moluscos",
      "gusanos",
      "camarones y cangrejos",
      "alimentos cárneos congelados o vivos"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_taeniura_lymma",
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de Quality Marine.",
     "fuentes": [
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 946.2,
     "galones_us": 250,
     "justificacion": "Cifra de Quality Marine (250 gal), con amplias zonas abiertas para nadar.",
     "nota": "Es el mínimo de una sola fuente comercial. LiveAquaria no vende esta especie.",
     "fuentes": [
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 35.0,
     "medida": "anchura del disco",
     "tamano_venta_cm": null,
     "talla_madurez_cm": 20.3,
     "nota": "FishBase: 35 cm de anchura del disco (unos 70 cm de longitud total); Quality Marine: algo más de 12 in (≈ 30.5 cm).",
     "fuentes": [
      "fishbase_taeniura_lymma",
      "qualitymarine_taeniura_lymma"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "euphyllia_glabrescens",
   "nombre_comun": "Coral torch",
   "otros_nombres": [
    "Torch coral",
    "Trumpet coral (LiveAquaria)",
    "Joker coral"
   ],
   "nombre_cientifico": "Euphyllia glabrescens",
   "autoridad": "(Chamisso & Eysenhardt, 1821)",
   "grupo": "coral",
   "imagen": {
    "archivo": "imagenes/euphyllia-glabrescens.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/euphyllia-glabrescens.jpg"
   },
   "taxonomia": {
    "clase": "Anthozoa (Hexacorallia)",
    "orden": "Scleractinia",
    "familia": "Euphylliidae",
    "subfamilia": null,
    "aphia_id": 207617,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Caryophyllia glabrescens Chamisso & Eysenhardt, 1821 (combinación original)",
     "Catalaphyllia okinawaensis Eguchi & Shirai, 1977"
    ],
    "nota": "Es un coral duro de pólipo grande (LPS). LiveAquaria lo sitúa en la familia Caryophylliidae; WoRMS, en Euphylliidae.",
    "fuentes": [
     "worms_euphyllia_glabrescens",
     "sealifebase_euphyllia_glabrescens"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Puede ser común en lagunas protegidas y pendientes arrecifales; también en arrecifes de franja (SeaLifeBase).",
    "profundidad_m": {
     "min": 0,
     "max": 40
    },
    "distribucion": "Indo-Pacífico.",
    "fuentes": [
     "sealifebase_euphyllia_glabrescens"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": null,
    "tipo": "colonia",
    "contraste": "SeaLifeBase no indica el tamaño de la colonia (solo el de sus coralitos, unos 3 cm).",
    "fuentes": [
     "sealifebase_euphyllia_glabrescens"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Necesita luz moderada; se beneficia de alimento adicional semanal (microplancton o artemia) y de aportes de calcio, estroncio y oligoelementos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_euphyllia_glabrescens"
    ],
    "confianza": "baja"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 189.2,
    "galones_us": 50,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons») para torch corals vendidos como Euphyllia glabrescens.",
    "fuentes": [
     "saltwaterfish_euphyllia_glabrescens"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Sus pólipos largos y ondulantes están visibles de día y de noche. De noche extiende tentáculos barredores de varias pulgadas que pican a otros corales. Es moderadamente difícil y necesita excelente calidad de agua (LiveAquaria).",
    "fuentes": [
     "liveaquaria_euphyllia_glabrescens"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita mucho espacio respecto a otros animales sésiles (LiveAquaria).",
    "fuentes": [
     "liveaquaria_euphyllia_glabrescens"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_euphyllia_glabrescens",
     "saltwaterfish_euphyllia_glabrescens"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Espacio libre a su alrededor.",
     "Luz y corriente moderadas.",
     "Calcio, estroncio y oligoelementos."
    ],
    "riesgos": [
     "Sus tentáculos barredores pican a otros corales."
    ],
    "fuentes": [
     "liveaquaria_euphyllia_glabrescens"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 27/10/2023, según SeaLifeBase",
    "otros": "Incluido en el Apéndice II de CITES (SeaLifeBase): su comercio internacional está regulado. SeaLifeBase registra un alto nivel de blanqueamiento en Palaos.",
    "fuentes": [
     "sealifebase_euphyllia_glabrescens"
    ]
   },
   "fuentes_verificadas": [
    "worms_euphyllia_glabrescens",
    "sealifebase_euphyllia_glabrescens",
    "liveaquaria_euphyllia_glabrescens",
    "saltwaterfish_euphyllia_glabrescens",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "cuidado_coral": {
    "iluminacion": "moderada",
    "corriente": "media",
    "ubicacion": "fondo (LiveAquaria) o cualquiera (Saltwaterfish)",
    "suplementos": "magnesio, calcio, estroncio y oligoelementos",
    "fuentes": [
     "liveaquaria_euphyllia_glabrescens",
     "saltwaterfish_euphyllia_glabrescens"
    ]
   },
   "ficha_airi": {
    "nombre_comun": "Coral torch",
    "nombre_cientifico": "Euphyllia glabrescens",
    "grupo": "coral",
    "temperamento": {
     "valor": "agresivo",
     "nota": "LiveAquaria lo clasifica como agresivo; Saltwaterfish, como pacífico.",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [],
     "descripcion": "Coral duro (LPS) de tentáculos largos. Sus tentáculos barredores pican a otros corales: hay que dejarle espacio.",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish lo consideran apto, siempre que se le deje espacio respecto a otros corales.",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens",
      "saltwaterfish_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "fotosintetico",
     "alimentos": [
      "luz moderada",
      "microplancton o artemia semanal",
      "calcio, estroncio y oligoelementos"
     ],
     "nota": "Saltwaterfish lo clasifica como filtrador.",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 189.2,
     "galones_us": 50,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 50 Gallons») para torch corals vendidos como Euphyllia glabrescens.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "saltwaterfish_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": null,
     "medida": "colonia",
     "tamano_venta_cm": {
      "min": 1.3,
      "max": 13.3,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "SeaLifeBase no indica el tamaño de la colonia (solo el de sus coralitos, unos 3 cm).",
     "fuentes": [
      "sealifebase_euphyllia_glabrescens"
     ],
     "confianza": "baja"
    }
   }
  },
  {
   "id": "lysmata_wurdemanni",
   "nombre_comun": "Camarón pimienta",
   "otros_nombres": [
    "Peppermint shrimp",
    "Veined shrimp",
    "Caribbean cleaner shrimp"
   ],
   "nombre_cientifico": "Lysmata wurdemanni",
   "autoridad": "(Gibbes, 1850)",
   "grupo": "crustáceo",
   "imagen": {
    "archivo": "imagenes/lysmata-wurdemanni.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/lysmata-wurdemanni.jpg"
   },
   "taxonomia": {
    "clase": "Malacostraca",
    "orden": "Decapoda",
    "familia": "Lysmatidae",
    "subfamilia": null,
    "aphia_id": 158365,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Hippolyte wurdemanni Gibbes, 1850 (combinación original)",
     "Hippolysmata wurdemanni (Gibbes, 1850)"
    ],
    "nota": "LiveAquaria lo sitúa en la familia Hippolytidae; WoRMS, en Lysmatidae. LiveAquaria advierte que el complejo de camarones «peppermint» del Atlántico occidental se revisó en 2006, así que el animal vendido puede ser otra especie de Lysmata muy parecida.",
    "fuentes": [
     "worms_lysmata_wurdemanni",
     "sealifebase_lysmata_wurdemanni"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónico, de 0 a 37 m (SeaLifeBase). En el medio natural suele vivir en las grietas verticales del arrecife; algunos, dentro de esponjas tubulares (LiveAquaria).",
    "profundidad_m": {
     "min": 0,
     "max": 37
    },
    "distribucion": "Atlántico occidental.",
    "fuentes": [
     "sealifebase_lysmata_wurdemanni",
     "liveaquaria_lysmata_wurdemanni"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 5.1,
    "tipo": "longitud total",
    "contraste": "LiveAquaria y Saltwaterfish coinciden en 2 in (≈ 5.1 cm); SeaLifeBase solo da la longitud del caparazón (0.7 cm).",
    "fuentes": [
     "liveaquaria_lysmata_wurdemanni",
     "saltwaterfish_lysmata_wurdemanni",
     "sealifebase_lysmata_wurdemanni"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "Carroñero: come detritos, restos de comida y materia orgánica en descomposición; algunos individuos controlan la anémona plaga Aiptasia y otros no. Acepta casi todos los alimentos preparados (LiveAquaria).",
    "fuentes": [
     "liveaquaria_lysmata_wurdemanni"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 37.9,
    "galones_us": 10,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»).",
    "fuentes": [
     "saltwaterfish_lysmata_wurdemanni"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Muy social y pacífico con casi todos los habitantes del arrecife. Necesita escondites y zonas abiertas donde buscar alimento, y yodo para mudar bien (LiveAquaria).",
    "fuentes": [
     "liveaquaria_lysmata_wurdemanni"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita roca viva con escondites (LiveAquaria).",
    "fuentes": [
     "liveaquaria_lysmata_wurdemanni"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_lysmata_wurdemanni",
     "saltwaterfish_lysmata_wurdemanni"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Roca viva con escondites.",
     "Yodo para la muda."
    ],
    "riesgos": [
     "No tolera medicamentos con cobre ni nitratos altos."
    ],
    "fuentes": [
     "liveaquaria_lysmata_wurdemanni"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "genero": "Amphiprion"
      },
      "efecto": "compatible",
      "motivo": "La fuente indica que los peces payaso pueden convivir con el camarón pimienta.",
      "cita": "Clownfish (Amphiprion spp.): Clownfish are peaceful and can coexist with Peppermint Shrimp in a reef environment.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_lysmata_wurdemanni"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "familia": "Blenniidae",
       "temperamento": "pacifico"
      },
      "efecto": "compatible",
      "motivo": "La fuente indica que los blenios pacíficos pueden convivir con el camarón pimienta.",
      "cita": "Blennies (e.g., Tailspot Blenny): Peaceful blennies can cohabitate with Peppermint Shrimp, adding diversity to the tank.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_lysmata_wurdemanni"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "familia": "Gobiidae",
       "temperamento": "pacifico"
      },
      "efecto": "compatible",
      "motivo": "La fuente indica que los gobios pequeños y pacíficos pueden compartir acuario con el camarón pimienta.",
      "cita": "Gobies (e.g., Yellow Watchman Goby): These small, peaceful fish can share the tank with Peppermint Shrimp.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja. El pez fuego figura en el catálogo con familia «Gobiidae (WoRMS)» y no se selecciona aquí.",
      "fuentes": [
       "saltwaterfish_lysmata_wurdemanni"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     },
     {
      "con": {
       "id": "pterapogon_kauderni"
      },
      "efecto": "compatible",
      "motivo": "La fuente pone al cardenal de Banggai como ejemplo de cardenal compatible con el camarón pimienta.",
      "cita": "Cardinalfish (e.g., Banggai Cardinalfish): Peaceful and visually appealing, cardinalfish can make compatible tank mates.",
      "nota": "Lista comercial de «compañeros compatibles»: recomendación de mantenimiento, no un estudio. Confianza baja.",
      "fuentes": [
       "saltwaterfish_lysmata_wurdemanni"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "No evaluado por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_lysmata_wurdemanni"
    ]
   },
   "fuentes_verificadas": [
    "worms_lysmata_wurdemanni",
    "sealifebase_lysmata_wurdemanni",
    "liveaquaria_lysmata_wurdemanni",
    "saltwaterfish_lysmata_wurdemanni",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Camarón pimienta",
    "nombre_cientifico": "Lysmata wurdemanni",
    "grupo": "crustáceo",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "sociable"
     ],
     "descripcion": "Pacífico y sociable. Limpia restos de comida y algunos se comen la plaga Aiptasia.",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish lo consideran apto para arrecife.",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni",
      "saltwaterfish_lysmata_wurdemanni"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "detritos y restos de comida",
      "Aiptasia (algunos individuos)",
      "alimentos preparados"
     ],
     "nota": "Saltwaterfish lo clasifica como omnívoro.",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 37.9,
     "galones_us": 10,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 10 Gallons»).",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "saltwaterfish_lysmata_wurdemanni"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 5.1,
     "medida": "longitud total",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "LiveAquaria y Saltwaterfish coinciden en 2 in (≈ 5.1 cm); SeaLifeBase solo da la longitud del caparazón (0.7 cm).",
     "fuentes": [
      "liveaquaria_lysmata_wurdemanni",
      "saltwaterfish_lysmata_wurdemanni",
      "sealifebase_lysmata_wurdemanni"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "pterois_volitans",
   "nombre_comun": "Pez león",
   "otros_nombres": [
    "Red lionfish",
    "Volitan lionfish",
    "Turkeyfish"
   ],
   "nombre_cientifico": "Pterois volitans",
   "autoridad": "(Linnaeus, 1758)",
   "grupo": "pez",
   "imagen": {
    "archivo": "imagenes/pterois-volitans.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/pterois-volitans.jpg"
   },
   "taxonomia": {
    "clase": "Teleostei",
    "orden": "Perciformes",
    "familia": "Scorpaenidae",
    "subfamilia": null,
    "aphia_id": 159559,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Gasterosteus volitans Linnaeus, 1758 (combinación original)"
    ],
    "nota": "LiveAquaria indica que es muy parecido al pez león Miles (Pterois miles), propio del océano Índico, que tiene menos espinas en las aletas dorsal y anal.",
    "fuentes": [
     "worms_pterois_volitans",
     "fishbase_pterois_volitans"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Lagunas y arrecifes externos, desde aguas costeras turbias hasta 50 m. De día se esconde casi inmóvil, a menudo cabeza abajo (FishBase).",
    "profundidad_m": {
     "min": 2,
     "max": 55
    },
    "distribucion": "Océano Pacífico: de las islas Cocos-Keeling y Australia occidental a las Marquesas y Pitcairn; al norte hasta el sur de Japón y Corea.",
    "fuentes": [
     "fishbase_pterois_volitans"
    ],
    "confianza": "alta"
   },
   "tamano_adulto": {
    "max_cm": 45.7,
    "tipo": "longitud total",
    "contraste": "Diferencia menor entre fuentes: FishBase 45.7 cm; LiveAquaria 15 in (≈ 38.1 cm).",
    "fuentes": [
     "fishbase_pterois_volitans",
     "liveaquaria_pterois_volitans"
    ],
    "confianza": "media"
   },
   "alimentacion": {
    "texto": "De noche caza peces pequeños, camarones y cangrejos acorralándolos con sus grandes aletas pectorales (FishBase). En acuario, al principio camarón vivo; después puede aceptar camarón crudo, pescado y calamar congelados (LiveAquaria).",
    "fuentes": [
     "fishbase_pterois_volitans",
     "liveaquaria_pterois_volitans"
    ],
    "confianza": "alta"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "media"
    },
    "medio_natural": {
     "min_c": 22,
     "max_c": 28,
     "fuentes": [
      "fishbase_pterois_volitans"
     ]
    },
    "nota": "El rango de acuario cae dentro del rango registrado en el medio natural."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.02,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 454.2,
    "galones_us": 120,
    "justificacion": "Cifra de LiveAquaria (120 gal), con numerosos escondites.",
    "fuentes": [
     "liveaquaria_pterois_volitans"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Suele ser solitario (FishBase). Se esconde mientras se aclimata y después pasa más tiempo a la vista (LiveAquaria).",
    "fuentes": [
     "fishbase_pterois_volitans",
     "liveaquaria_pterois_volitans"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Necesita numerosos escondites (LiveAquaria).",
    "fuentes": [
     "liveaquaria_pterois_volitans"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "con precaución",
    "fuentes": [
     "liveaquaria_pterois_volitans"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Acuario de 120 gal o más con escondites.",
     "Sin peces pequeños ni camarones."
    ],
    "riesgos": [
     "Espinas dorsales, pélvicas y anales venenosas: la picadura es como la de una abeja pero más fuerte (LiveAquaria; FishBase lo clasifica como venenoso).",
     "Se come peces pequeños y crustáceos."
    ],
    "fuentes": [
     "liveaquaria_pterois_volitans",
     "fishbase_pterois_volitans"
    ],
    "confianza": "baja",
    "relaciones": [
     {
      "con": {
       "grupo": "crustáceo"
      },
      "efecto": "incompatible",
      "motivo": "Las fuentes indican que se come camarones y cangrejos: no es un compañero seguro para crustáceos.",
      "cita": "Lionfish are not safe tank mates for shrimp or crabs.",
      "nota": "Corroborado por Quality Marine: «housing them with any fish or shrimp small enough to fit into their cavernous mouths». La ficha de producto de Saltwaterfish se contradice sobre su temperamento («Aggressive» en la tabla, «generally peaceful» en el texto); no se codifica. «Peces pequeños» no se codifica: el catálogo no permite comparar tamaños con fuente.",
      "fuentes": [
       "saltwaterfish_lionfish_categoria",
       "qualitymarine_pterois_volitans_articulo"
      ],
      "confianza": "baja",
      "verificada": "2026-11-22"
     }
    ]
   },
   "conservacion": {
    "uicn": "Preocupación menor (LC), evaluada el 03/03/2015, según FishBase",
    "fuentes": [
     "fishbase_pterois_volitans"
    ]
   },
   "fuentes_verificadas": [
    "worms_pterois_volitans",
    "fishbase_pterois_volitans",
    "liveaquaria_pterois_volitans",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "media",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Pez león",
    "nombre_cientifico": "Pterois volitans",
    "grupo": "pez",
    "temperamento": {
     "valor": "semiagresivo",
     "nota": null,
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "solitario"
     ],
     "descripcion": "Depredador: se come peces pequeños y crustáceos. Sus espinas son venenosas.",
     "fuentes": [
      "fishbase_pterois_volitans",
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "con_precaucion",
     "explicacion": "LiveAquaria lo marca «con precaución»: puede comerse peces pequeños, camarones y otros crustáceos.",
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "carnivoro",
     "alimentos": [
      "peces pequeños",
      "camarones y cangrejos",
      "camarón crudo",
      "pescado y calamar congelados"
     ],
     "nota": null,
     "fuentes": [
      "fishbase_pterois_volitans",
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "alta"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": null,
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "media"
    },
    "litraje_recomendado_l": {
     "min": 454.2,
     "galones_us": 120,
     "justificacion": "Cifra de LiveAquaria (120 gal), con numerosos escondites.",
     "nota": "Es el mínimo recomendado por una sola fuente comercial; ninguna fuente científica consultada establece un litraje.",
     "fuentes": [
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 45.7,
     "medida": "longitud total",
     "tamano_venta_cm": {
      "min": 7.6,
      "max": 15.2,
      "nota": "Tamaño habitual al comprarlo, según la fuente comercial; no es el tamaño adulto."
     },
     "talla_madurez_cm": null,
     "nota": "Diferencia menor entre fuentes: FishBase 45.7 cm; LiveAquaria 15 in (≈ 38.1 cm).",
     "fuentes": [
      "fishbase_pterois_volitans",
      "liveaquaria_pterois_volitans"
     ],
     "confianza": "media"
    }
   }
  },
  {
   "id": "ctenoides_scaber",
   "nombre_comun": "Almeja fuego",
   "otros_nombres": [
    "Flame scallop",
    "Red file shell clam",
    "Rough fileclam",
    "Lima scabra (nombre comercial)"
   ],
   "nombre_cientifico": "Ctenoides scaber",
   "autoridad": "(Born, 1778)",
   "grupo": "almeja",
   "imagen": {
    "archivo": "imagenes/ctenoides-scaber.jpg",
    "autor": "Brayan",
    "licencia": null,
    "url_origen": null,
    "fecha_consulta": "2026-11-18",
    "origen": "ia",
    "nota": "Imagen ilustrativa generada con IA; no es una fotografía real.",
    "ruta_web": "fichas/imagenes/ctenoides-scaber.jpg"
   },
   "taxonomia": {
    "clase": "Bivalvia",
    "orden": "Limida",
    "familia": "Limidae",
    "subfamilia": null,
    "aphia_id": 420747,
    "estado_worms": "aceptado",
    "rango": "especie",
    "sinonimos": [
     "Lima scabra (Born, 1778)",
     "Lima aspera Thiele, 1918"
    ],
    "nota": "LiveAquaria la vende como Lima scabra, sinónimo de Ctenoides scaber según WoRMS. Aunque en inglés se llama «scallop» (vieira), es una lima de la familia Limidae, no una vieira verdadera.",
    "fuentes": [
     "worms_ctenoides_scaber",
     "sealifebase_ctenoides_scaber"
    ],
    "confianza": "alta"
   },
   "habitat": {
    "texto": "Bentónica, de 0 a 141 m (SeaLifeBase). Construye un pequeño nido de piedrecitas y trozos de coral donde se encaja (LiveAquaria).",
    "profundidad_m": {
     "min": 0,
     "max": 141
    },
    "distribucion": "Atlántico centro-occidental: Estados Unidos y Bonaire (SeaLifeBase).",
    "fuentes": [
     "sealifebase_ctenoides_scaber",
     "liveaquaria_ctenoides_scaber"
    ],
    "confianza": "media"
   },
   "tamano_adulto": {
    "max_cm": 7.6,
    "tipo": "longitud de la concha",
    "contraste": "Diferencia entre fuentes: LiveAquaria 3 in (≈ 7.6 cm); Saltwaterfish 4 in (≈ 10.2 cm) para una Lima sp. SeaLifeBase no indica tamaño.",
    "fuentes": [
     "liveaquaria_ctenoides_scaber",
     "saltwaterfish_ctenoides_scaber"
    ],
    "confianza": "baja"
   },
   "alimentacion": {
    "texto": "Filtradora y no fotosintética: necesita microplancton en suspensión, fitoplancton y alimentos orgánicos, que hay que darle a cada una con una pipeta, corriente arriba (LiveAquaria).",
    "fuentes": [
     "liveaquaria_ctenoides_scaber"
    ],
    "confianza": "media"
   },
   "temperatura": {
    "acuario": {
     "min_c": 22.2,
     "max_c": 25.6,
     "original": "72–78 °F",
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ],
     "confianza": "baja"
    },
    "medio_natural": null,
    "nota": "SeaLifeBase no indica rango de temperatura para esta especie."
   },
   "ph": {
    "acuario": {
     "min": 8.1,
     "max": 8.4,
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ]
    },
    "rango_prudente": {
     "min": 8.1,
     "max": 8.3,
     "criterio": "Intersección con la tabla MSD para agua salada (7.8–8.3)."
    },
    "confianza": "media"
   },
   "salinidad": {
    "acuario": {
     "gravedad_especifica_min": 1.023,
     "gravedad_especifica_max": 1.025,
     "unidad": "gravedad específica (adimensional)",
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ]
    },
    "referencia": "Agua de mar media: 35 ppt (UF/IFAS).",
    "confianza": "media"
   },
   "volumen_minimo": {
    "litros": 75.7,
    "galones_us": 20,
    "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 gallons») para una Lima sp.",
    "fuentes": [
     "saltwaterfish_ctenoides_scaber"
    ],
    "confianza": "baja"
   },
   "comportamiento": {
    "texto": "Si se siente amenazada escapa nadando: cierra sus valvas de golpe y se impulsa por el agua. Tolera a todos los animales que no intenten comérsela y puede vivir en grupo. Solo para expertos (LiveAquaria).",
    "fuentes": [
     "liveaquaria_ctenoides_scaber"
    ],
    "confianza": "media"
   },
   "territorialidad_refugio": {
    "texto": "Se encaja en un nido de piedras y trozos de coral (LiveAquaria).",
    "fuentes": [
     "liveaquaria_ctenoides_scaber"
    ],
    "confianza": "media"
   },
   "compatibilidad_arrecife": {
    "valor": "sí",
    "fuentes": [
     "liveaquaria_ctenoides_scaber",
     "saltwaterfish_ctenoides_scaber"
    ],
    "confianza": "baja"
   },
   "convivencia": {
    "condiciones": [
     "Arrecife maduro.",
     "Fitoplancton y alimento orgánico para cada individuo.",
     "Calcio y alcalinidad adecuados."
    ],
    "riesgos": [
     "No tolera medicamentos con cobre ni nitratos altos.",
     "Cuidado muy difícil: solo para expertos."
    ],
    "fuentes": [
     "liveaquaria_ctenoides_scaber"
    ],
    "confianza": "baja"
   },
   "conservacion": {
    "uicn": "No evaluada por la UICN, según SeaLifeBase",
    "fuentes": [
     "sealifebase_ctenoides_scaber"
    ]
   },
   "fuentes_verificadas": [
    "worms_ctenoides_scaber",
    "sealifebase_ctenoides_scaber",
    "liveaquaria_ctenoides_scaber",
    "saltwaterfish_ctenoides_scaber",
    "msd_tabla_referencia",
    "ufifas_ph_sal_temp"
   ],
   "fecha_consulta": "2026-11-18",
   "nivel_confianza_global": "baja",
   "estado_verificacion": "verificada; pendiente de revisión del equipo",
   "ficha_airi": {
    "nombre_comun": "Almeja fuego",
    "nombre_cientifico": "Ctenoides scaber",
    "grupo": "almeja",
    "temperamento": {
     "valor": "pacifico",
     "nota": null,
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ],
     "confianza": "baja"
    },
    "comportamiento": {
     "etiquetas": [
      "pacifico",
      "sociable"
     ],
     "descripcion": "Pacífica pero muy difícil (solo expertos): hay que alimentarla una a una con plancton. Nada cerrando sus valvas.",
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ],
     "confianza": "media"
    },
    "adecuado_arrecife": {
     "valor": "si",
     "explicacion": "LiveAquaria y Saltwaterfish la consideran apta para arrecife.",
     "fuentes": [
      "liveaquaria_ctenoides_scaber",
      "saltwaterfish_ctenoides_scaber"
     ],
     "confianza": "baja"
    },
    "alimentacion": {
     "tipo": "filtrador",
     "alimentos": [
      "microplancton",
      "fitoplancton",
      "alimentos orgánicos líquidos"
     ],
     "nota": null,
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ],
     "confianza": "media"
    },
    "temperatura_c": {
     "min": 22.2,
     "max": 25.6,
     "nota": "Rango de LiveAquaria.",
     "fuentes": [
      "liveaquaria_ctenoides_scaber"
     ],
     "confianza": "baja"
    },
    "litraje_recomendado_l": {
     "min": 75.7,
     "galones_us": 20,
     "justificacion": "Cifra de Saltwaterfish («Minimum Tank Size: 20 gallons») para una Lima sp.",
     "nota": "Es el mínimo de una sola fuente comercial y corresponde a una Lima sp., no necesariamente a C. scaber.",
     "fuentes": [
      "saltwaterfish_ctenoides_scaber"
     ],
     "confianza": "baja"
    },
    "tamano_adulto_cm": {
     "max": 7.6,
     "medida": "longitud de la concha",
     "tamano_venta_cm": null,
     "talla_madurez_cm": null,
     "nota": "Diferencia entre fuentes: LiveAquaria 3 in (≈ 7.6 cm); Saltwaterfish 4 in (≈ 10.2 cm) para una Lima sp. SeaLifeBase no indica tamaño.",
     "fuentes": [
      "liveaquaria_ctenoides_scaber",
      "saltwaterfish_ctenoides_scaber"
     ],
     "confianza": "baja"
    }
   }
  }
 ],
 "ficha_airi_valores": {
  "temperamento": [
   "pacifico",
   "semiagresivo",
   "agresivo"
  ],
  "comportamiento.etiquetas": [
   "pacifico",
   "territorial",
   "solitario",
   "sociable"
  ],
  "adecuado_arrecife": [
   "si",
   "no",
   "con_precaucion"
  ],
  "alimentacion.tipo": [
   "herbivoro",
   "carnivoro",
   "omnivoro",
   "fotosintetico",
   "filtrador"
  ],
  "nota": "Valores normalizados (sin tildes) para comparar especies. Un dato no verificable se registra como null.",
  "grupo": [
   "pez",
   "estrella de mar",
   "crustáceo",
   "coral",
   "anémona",
   "caracol",
   "erizo de mar",
   "gusano",
   "pepino de mar",
   "almeja"
  ]
 }
};
  if (typeof module === "object" && module.exports) module.exports = datos;
  else raiz.AIRIFichasDatos = datos;
})(typeof window !== "undefined" ? window : globalThis);
