// AIRI v0.7 — Versión del Worker del piloto. Se publica en /api/estado (sin datos sensibles) para poder comprobar
// tras un despliegue que Cloudflare ejecuta esta misma versión. Súbela en cada cambio del Worker o de la interfaz.
//   0.7.0  E2–E5 · 0.7.1  CSP con CRLF · 0.7.2  normalización de códigos (PR #11) · 0.7.3  despliegue verificable
//   0.7.4  registro con el id seudónimo del participante; altas y bajas sin invalidar códigos (actualizar-codigos.mjs)
//   0.8.0  interfaz integrada (candidata v2): resumen integral, menú con el chat tras Inicio, Soporte y galería de fichas
//   0.8.1  correcciones de la demostración (pasos del agua, buscador sin tildes, botón y ayuda de Compatibilidad)
export const VERSION = "0.8.1";
