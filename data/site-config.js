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
  whatsappNumber: "18587324418",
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
 * Builds formatted order/invoice message and WhatsApp, Gmail, and mailto URLs
 * for a given vehicle and optional buyer details.
 *
 * @param {Object} vehicle - Vehicle record from TESLA_INVENTORY.
 * @param {Object} [buyer] - Optional buyer preferences from the order modal.
 * @returns {{ subject: string, body: string, whatsappUrl: string, gmailUrl: string, mailtoUrl: string }}
 */
window.buildVehicleOrderLinks = function (vehicle, buyer) {
  const cfg = window.NORTHCREST_CONFIG || {};
  const contactEmail = cfg.contactEmail || "northcrestautomotive4@gmail.com";
  const whatsappNumber = (cfg.whatsappNumber || "18587324418").replace(/\D/g, "");
  const brandName = cfg.brandName || "Northcrest Automotive";

  if (!vehicle) {
    return {
      subject: `[${brandName}] Vehicle Order Inquiry`,
      body: "",
      whatsappUrl: `https://wa.me/${whatsappNumber}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`,
      mailtoUrl: `mailto:${contactEmail}`
    };
  }

  const b = buyer || {};
  const title = `${vehicle.year} ${vehicle.brand} ${vehicle.model}${vehicle.variant ? " — " + vehicle.variant : ""}`;
  const priceStr = `$${Number(vehicle.price || 0).toLocaleString("en-US")}`;
  const mileageStr = `${Number(vehicle.mileage || 0).toLocaleString("en-US")} mi`;
  const subject = `[${brandName}] Vehicle Order & Invoice Request — ${title} (${vehicle.id})`;

  const lines = [
    `Hello ${brandName} Sales Desk,`,
    "",
    "I would like to proceed with purchasing the following vehicle and request the official invoice / next steps:",
    "",
    "VEHICLE & INVOICE SUMMARY",
    "----------------------------------------",
    `Stock ID: ${vehicle.id || "N/A"}`,
    `Vehicle: ${title}`,
    `VIN: ${vehicle.vin || "N/A"}`,
    `Condition: ${vehicle.condition || "N/A"}`,
    `Mileage: ${mileageStr}`,
    `Exterior Color: ${vehicle.exteriorColor || "N/A"}`,
    `Interior: ${vehicle.interiorColor || "N/A"}`,
    `Listed Price: ${priceStr}`,
    "----------------------------------------",
    "",
    "BUYER DETAILS",
    `Full Name: ${b.name || "(Please provide)"}`,
    `Delivery / Pickup: ${b.delivery || "To be discussed"}`,
    `Payment Preference: ${b.payment || "To be discussed"}`,
    b.notes ? `Notes: ${b.notes}` : null
  ].filter((line) => line !== null);

  const body = lines.join("\n");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { subject, body, whatsappUrl, gmailUrl, mailtoUrl };
};

/**
 * Opens the professional "Continue Your Order" modal allowing the customer
 * to proceed via WhatsApp or Gmail (with a default mail app fallback).
 *
 * @param {Object|string} vehicleOrId - Vehicle object or vehicle ID in TESLA_INVENTORY.
 */
window.openVehicleOrderModal = function (vehicleOrId) {
  const inventory = window.TESLA_INVENTORY || [];
  const vehicle = typeof vehicleOrId === "string"
    ? inventory.find((item) => item.id === vehicleOrId)
    : vehicleOrId;

  if (!vehicle) return;

  const esc = (str) => String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  let modal = document.getElementById("ncOrderChannelModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "ncOrderChannelModal";
    modal.className = "fixed inset-0 z-50 hidden flex items-center justify-center bg-black/80 backdrop-blur-sm p-4";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "ncOrderModalTitle");
    modal.innerHTML = `
      <div class="w-full max-w-lg rounded-2xl border border-white/15 bg-neutral-900 p-6 shadow-2xl relative text-white max-h-[92vh] overflow-y-auto">
        <button id="ncOrderCloseBtn" type="button" aria-label="Close modal" class="absolute top-4 right-4 rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white transition">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>

        <div class="pr-8">
          <span class="text-[11px] font-semibold uppercase tracking-widest text-red-500">Northcrest Concierge Desk</span>
          <h3 id="ncOrderModalTitle" class="mt-1 text-xl font-bold text-white">Continue Your Order</h3>
          <p class="mt-1 text-xs text-neutral-400">Select WhatsApp or Gmail to connect with an EV specialist and receive your official invoice.</p>
        </div>

        <div id="ncOrderVehicleCard" class="mt-5 flex items-center gap-4 rounded-xl border border-white/10 bg-neutral-950 p-3.5"></div>

        <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="ncOrderName" class="block text-[11px] font-medium text-neutral-300 mb-1">Your Name (optional)</label>
            <input id="ncOrderName" type="text" placeholder="Alex Morgan" class="w-full rounded-lg border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-red-600 focus:outline-none" />
          </div>
          <div>
            <label for="ncOrderPayment" class="block text-[11px] font-medium text-neutral-300 mb-1">Payment Method</label>
            <select id="ncOrderPayment" class="w-full rounded-lg border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-red-600 focus:outline-none">
              <option value="Wire / Cash Purchase">Wire / Cash Purchase</option>
              <option value="Auto Financing">Auto Financing</option>
              <option value="Trade-In + Balance">Trade-In + Balance</option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label for="ncOrderDelivery" class="block text-[11px] font-medium text-neutral-300 mb-1">Delivery Preference</label>
            <select id="ncOrderDelivery" class="w-full rounded-lg border border-white/15 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-red-600 focus:outline-none">
              <option value="Nationwide Enclosed Delivery">Nationwide Enclosed Delivery</option>
              <option value="Showroom Pickup (San Diego, CA)">Showroom Pickup (San Diego, CA)</option>
            </select>
          </div>
        </div>

        <div class="mt-5 space-y-2.5">
          <a id="ncOrderWhatsappBtn" href="#" target="_blank" rel="noopener noreferrer"
             class="w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-neutral-950 transition hover:bg-[#20bd5a] shadow-lg shadow-emerald-600/20">
            <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42ZM12.07 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.9 9.9 0 0 1-1.52-5.28c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.9a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.9-9.95 9.9Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/>
            </svg>
            <span>Continue Order on WhatsApp</span>
          </a>

          <a id="ncOrderGmailBtn" href="#" target="_blank" rel="noopener noreferrer"
             class="w-full flex items-center justify-center gap-2.5 rounded-xl bg-red-600 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-red-500 shadow-lg shadow-red-600/25">
            <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <span>Continue Order via Gmail</span>
          </a>
        </div>

        <div class="mt-3 text-center">
          <a id="ncOrderMailtoFallback" href="#" class="text-[11px] text-neutral-400 underline underline-offset-2 hover:text-white transition">
            Or open in default email app
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => modal.classList.add("hidden");
    document.getElementById("ncOrderCloseBtn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
    });
  }

  modal._activeVehicle = vehicle;

  const imgSrc = vehicle.images && vehicle.images[0] ? vehicle.images[0] : "";
  const priceStr = `$${Number(vehicle.price || 0).toLocaleString("en-US")}`;
  const mileageStr = `${Number(vehicle.mileage || 0).toLocaleString("en-US")} mi`;
  document.getElementById("ncOrderVehicleCard").innerHTML = `
    <div class="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-neutral-900 flex items-center justify-center">
      ${imgSrc
        ? `<img src="${esc(imgSrc)}" alt="${esc(vehicle.brand)} ${esc(vehicle.model)}" class="h-full w-full object-cover" />`
        : `<span class="text-[10px] text-neutral-500">No Photo</span>`}
    </div>
    <div class="min-w-0 flex-1">
      <p class="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Stock #${esc(vehicle.id)} &bull; ${esc(vehicle.condition)}</p>
      <p class="truncate text-sm font-bold text-white">${esc(vehicle.year)} ${esc(vehicle.brand)} ${esc(vehicle.model)}</p>
      <p class="truncate text-xs text-neutral-400">${esc(vehicle.variant || "")} &bull; ${esc(mileageStr)}</p>
    </div>
    <div class="text-right shrink-0">
      <p class="text-base font-extrabold text-white">${esc(priceStr)}</p>
    </div>
  `;

  const syncLinks = () => {
    const active = modal._activeVehicle;
    const links = window.buildVehicleOrderLinks(active, {
      name: document.getElementById("ncOrderName").value.trim(),
      payment: document.getElementById("ncOrderPayment").value,
      delivery: document.getElementById("ncOrderDelivery").value
    });
    document.getElementById("ncOrderWhatsappBtn").href = links.whatsappUrl;
    document.getElementById("ncOrderGmailBtn").href = links.gmailUrl;
    document.getElementById("ncOrderMailtoFallback").href = links.mailtoUrl;
  };

  if (!modal._listenersBound) {
    ["ncOrderName", "ncOrderPayment", "ncOrderDelivery"].forEach((id) => {
      document.getElementById(id).addEventListener("input", syncLinks);
      document.getElementById(id).addEventListener("change", syncLinks);
    });
    modal._listenersBound = true;
  }

  syncLinks();
  modal.classList.remove("hidden");
};
