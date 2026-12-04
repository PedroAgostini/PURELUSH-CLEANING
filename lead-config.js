/* Pure Lush Cleaning Co. | shared lead settings for the home page, /lp and /house-cleaning
   Paste the two values below before launch. This file is never cached (see .htaccess).
   webhook: Zapier / Make / n8n / CRM URL that receives each lead as JSON (sent as text/plain).
            Empty = test mode: the forms send nothing.
   gtm:     Google Tag Manager container ID, e.g. "GTM-XXXXXXX". Empty = no GTM.
   Every form goes to /thanks only after the webhook answers with success; /thanks fires
   the generate_lead event once per lead (lead_id), without personal data. */
window.PL_CONFIG = {
  webhook: "",
  gtm: ""
};

(function () {
  var cfg = window.PL_CONFIG;
  window.dataLayer = window.dataLayer || [];
  if (cfg.gtm) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(cfg.gtm);
    document.head.appendChild(g);
  }
  // Keep ad attribution (UTMs and Google click IDs) for the visit, so any form can send it.
  try {
    var keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid"];
    var attr = JSON.parse(sessionStorage.getItem("pl_attr") || "{}");
    var qs = new URLSearchParams(location.search);
    keys.forEach(function (k) { var v = qs.get(k); if (v) attr[k] = v.slice(0, 200); });
    if (!attr.landing_page) attr.landing_page = location.origin + location.pathname;
    if (!attr.referrer && document.referrer && document.referrer.indexOf(location.origin) !== 0) attr.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem("pl_attr", JSON.stringify(attr));
  } catch (e) {}
})();
