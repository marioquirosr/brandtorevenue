/* =========================================================
   Brand to Revenue — configuración del sitio
   Este es el ÚNICO archivo que hay que editar para activar
   la medición y la captura de leads en todas las páginas.
   Mientras un valor esté vacío, esa función queda apagada
   y el sitio sigue funcionando normal.
   ========================================================= */
window.B2R_CONFIG = {
  // Google Tag Manager (instalado directo en el <head> de cada página): GTM-PJXLSW78
  // GA4 se configura dentro de GTM; deja GA4_ID vacío para no contar doble.
  // Google Analytics 4 → Admin → Flujos de datos → "ID de medición" (ej: "G-ABC123XYZ")
  GA4_ID: "",

  // Meta Business Manager → Administrador de eventos → ID del píxel (ej: "123456789012345")
  META_PIXEL_ID: "",

  // Endpoint que recibe los leads del playbook y del test: Google Form "Leads B2R - Web" (cuenta brandtorevenue@gmail.com)
  LEAD_ENDPOINT: "https://docs.google.com/forms/d/e/1FAIpQLSfV2odUiorGRiTn8Ck4VB_J0yGlex-05yKSPDv01uJQNa3Z8w/formResponse",

  // Campos del Google Form "Leads B2R - Web" (las respuestas caen en el Sheet "Leads B2R").
  // Si se cambia el formulario, actualizar estos IDs (entry.XXXX).
  LEAD_FORM_FIELDS: {
    formulario: "entry.1614177071",
    nombre: "entry.1970316287",
    email: "entry.1829264876",
    detalle: "entry.1874372934",
    origen: "entry.763424387"
  },

  // Agenda del diagnóstico gratis de 30 minutos
  CALENDLY: "https://calendly.com/brandtorevenue-ldsl/30min",

  // WhatsApp sin "+" ni espacios
  WHATSAPP: "50762440096",

  // Dominio principal (sin "/" al final)
  SITE: "https://www.brandtorevenue.agency"
};
