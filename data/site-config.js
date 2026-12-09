/**
 * Northcrest Automotive - Site Configuration, EmailJS & Tawk.to Chat Loader
 *
 * 1. EmailJS: paste your Public Key, Service ID, and Template ID below from
 *    https://dashboard.emailjs.com (connected to northcrestautomotive4@gmail.com).
 *    Falls back to a prefilled mailto: link until configured.
 * 2. Tawk.to Live Chat: paste your Property ID and Widget ID below from
 *    Tawk.to Dashboard -> Administration -> Channels -> Chat Widget.
 */
window.NORTHCREST_CONFIG = {
  brandName: "Northcrest Automotive",
  contactEmail: "northcrestautomotive4@gmail.com",
  phoneDisplay: "+1 (858) 732-4418",
  phoneHref: "tel:+18587324418",
  emailjs: {
    publicKey: "5-INDi_elfzLrd0mF",
    serviceId: "service_5iuaxuo",
    templateId: "template_hu9mpjt"
  },
  tawkto: {
    propertyId: "6b18e92042a8cb440231c0fd",
    widgetId: "1k9cktadk"
  }
};

/**
 * Loads the Tawk.to live chat widget once propertyId and widgetId are set.
 */
window.initTawkTo = function () {
  const cfg = (window.NORTHCREST_CONFIG && window.NORTHCREST_CONFIG.tawkto) || {};
  const propertyId = (cfg.propertyId || "").trim();
  const widgetId = (cfg.widgetId || "").trim();
  if (!propertyId || !widgetId) return;
  if (document.getElementById("tawkto-embed-script")) return;

  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();

  const s1 = document.createElement("script");
  s1.id = "tawkto-embed-script";
  s1.async = true;
  s1.src = `https://embed.tawk.to/${encodeURIComponent(propertyId)}/${encodeURIComponent(widgetId)}`;
  s1.charset = "UTF-8";
  s1.setAttribute("crossorigin", "*");
  document.head.appendChild(s1);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.initTawkTo);
} else {
  window.initTawkTo();
}

/**
 * Sends a dealership inquiry via EmailJS when configured, or falls back to a
 * prefilled mailto: link so customer submissions are never silently dropped.
 *
 * @param {Object} params - Template parameters for the inquiry.
 * @returns {Promise<{mode: 'emailjs'|'mailto', mailtoUrl: string}>}
 */
window.sendDealershipInquiry = async function (params) {
  const cfg = window.NORTHCREST_CONFIG;
  const lines = [
    `Inquiry Type: ${params.form_type || "General Inquiry"}`,
    `Name: ${params.from_name || ""}`,
    `Email: ${params.from_email || ""}`,
    params.phone ? `Phone: ${params.phone}` : null,
    params.purpose ? `Purpose: ${params.purpose}` : null,
    params.model ? `Vehicle / Model: ${params.model}` : null,
    params.location ? `Preferred Location: ${params.location}` : null,
    params.preferred_date ? `Preferred Date: ${params.preferred_date} ${params.preferred_time || ""}`.trim() : null,
    params.message ? `\nMessage:\n${params.message}` : null
  ].filter(Boolean);

  const subject = `[Northcrest Automotive] ${params.form_type || "Website Inquiry"}${params.model ? " - " + params.model : ""}`;
  const mailtoUrl = `mailto:${cfg.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

  const ej = cfg.emailjs || {};
  const publicKey = (ej.publicKey || "").trim();
  const serviceId = (ej.serviceId || "").trim();
  const templateId = (ej.templateId || "").trim();

  if (publicKey && serviceId && templateId && window.emailjs) {
    window.emailjs.init({ publicKey });
    await window.emailjs.send(serviceId, templateId, {
      to_email: cfg.contactEmail,
      reply_to: params.from_email || "",
      ...params
    });
    return { mode: "emailjs", mailtoUrl };
  }

  return { mode: "mailto", mailtoUrl };
};

/**
 * Builds a prefilled mailto: URL containing the vehicle's purchase invoice details.
 *
 * @param {Object} vehicle - Vehicle record from TESLA_INVENTORY.
 * @returns {string} mailto: URL addressed to the dealership contact email.
 */
window.buildVehicleInvoiceMailto = function (vehicle) {
  const cfg = window.NORTHCREST_CONFIG || {};
  const contactEmail = cfg.contactEmail || "northcrestautomotive4@gmail.com";
  if (!vehicle) return `mailto:${contactEmail}`;

  const title = `${vehicle.year} ${vehicle.brand} ${vehicle.model}${vehicle.variant ? " - " + vehicle.variant : ""}`;
  const priceStr = `$${Number(vehicle.price || 0).toLocaleString("en-US")}`;
  const mileageStr = `${Number(vehicle.mileage || 0).toLocaleString("en-US")} mi`;
  const subject = `[${cfg.brandName || "Northcrest Automotive"}] Purchase Invoice Request - ${title} (${vehicle.id})`;

  const lines = [
    `${(cfg.brandName || "Northcrest Automotive").toUpperCase()} - VEHICLE PURCHASE INVOICE REQUEST`,
    "============================================================",
    `Stock ID: ${vehicle.id || "N/A"}`,
    `Vehicle: ${title}`,
    `VIN: ${vehicle.vin || "N/A"}`,
    `Condition: ${vehicle.condition || "N/A"}`,
    `Mileage: ${mileageStr}`,
    `Exterior Color: ${vehicle.exteriorColor || "N/A"}`,
    `Interior: ${vehicle.interiorColor || "N/A"}`,
    `Autopilot / FSD: ${vehicle.autopilot || "N/A"}`,
    `Listed Purchase Price: ${priceStr}`,
    `Availability: ${vehicle.availability || "Available"}`,
    "------------------------------------------------------------",
    "Buyer Details (please complete before sending):",
    "Full Legal Name: ",
    "Phone Number: ",
    "Delivery / Pickup Preference: ",
    "Additional Notes: "
  ];

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
};
