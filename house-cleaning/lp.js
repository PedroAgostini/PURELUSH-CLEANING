/* Pure Lush Cleaning Co. | /house-cleaning landing page */
(function () {
  "use strict";

  /* Webhook and GTM live in /lead-config.js (shared by every page). */
  var WEBHOOK_URL = (window.PL_CONFIG || {}).webhook || "";
  var THANK_YOU = "/thanks";

  window.dataLayer = window.dataLayer || [];
  function track(event, data) {
    var o = { event: event };
    if (data) for (var k in data) o[k] = data[k];
    window.dataLayer.push(o);
  }

  /* Attribution (UTMs, click IDs) is captured by /lead-config.js */
  var attr = {};
  try { attr = JSON.parse(sessionStorage.getItem("pl_attr") || "{}"); } catch (e) { attr = {}; }

  /* ---------- Header border on scroll, footer year ---------- */
  var hdr = document.querySelector(".hdr");
  function onScroll() { if (hdr) hdr.classList.toggle("is-stuck", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Phone clicks ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) track("phone_click", { click_location: a.getAttribute("data-loc") || "page" });
  });

  var form = document.getElementById("quote-form");
  if (!form) return;
  var card = document.getElementById("quote");
  var title = document.getElementById("quote-title");
  var stepLabel = document.getElementById("quote-step");
  var steps = form.querySelectorAll(".step");
  var freq = document.getElementById("f-freq");
  var statusEl = document.getElementById("quote-status");
  var submitBtn = document.getElementById("quote-submit");
  var startedAt = Date.now();
  var started = false;
  function reduced() { return matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* ---------- Every quote CTA scrolls to the card; some preselect a service ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#quote"]');
    if (!a) return;
    e.preventDefault();
    var svc = a.getAttribute("data-service");
    if (svc) {
      var r = form.querySelector('input[name="service"][value="' + svc + '"]');
      if (r) { r.checked = true; syncFreq(); clearErr(r); markStart(); }
      if (card.getAttribute("data-step") === "2") showStep(1);
    }
    card.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
    setTimeout(function () { title.focus({ preventScroll: true }); }, reduced() ? 0 : 450);
    track("quote_cta_click", { cta_location: a.getAttribute("data-loc") || "page", service: svc || "" });
  });

  /* ---------- Mobile bar hides while the card is on screen ---------- */
  var mbar = document.querySelector(".mbar");
  if (mbar && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      mbar.classList.toggle("is-hidden", entries[0].isIntersecting);
    }, { threshold: 0.15 }).observe(card);
  }

  /* ---------- Form behaviour ---------- */
  function markStart() {
    if (started) return;
    started = true;
    track("form_start", { form_id: "house_cleaning_quote" });
  }
  form.addEventListener("focusin", markStart);
  form.addEventListener("change", markStart);

  function syncFreq() {
    var s = form.querySelector('input[name="service"]:checked');
    var show = !!s && s.value === "Recurring House Cleaning";
    freq.hidden = !show;
    freq.querySelectorAll("input").forEach(function (i) { i.disabled = !show; });
    if (!show) clearErr(freq);
  }
  form.addEventListener("change", function (e) {
    if (e.target.name === "service") syncFreq();
    clearErr(e.target);
  });
  syncFreq();

  var zip = form.elements.zip;
  zip.addEventListener("input", function () { zip.value = zip.value.replace(/\D/g, "").slice(0, 5); clearErr(zip); });
  var phone = form.elements.phone;
  phone.addEventListener("input", function () {
    var d = phone.value.replace(/\D/g, "");
    if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1);
    d = d.slice(0, 10);
    var out = d;
    if (d.length > 6) out = "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
    else if (d.length > 3) out = "(" + d.slice(0, 3) + ") " + d.slice(3);
    else if (d.length > 0) out = "(" + d;
    phone.value = out;
  });
  ["name", "email", "notes"].forEach(function (n) {
    form.elements[n].addEventListener("input", function () { clearErr(form.elements[n]); });
  });

  function fieldOf(el) { return el && el.closest ? el.closest(".field") : null; }
  function clearErr(el) {
    var f = el && el.classList && el.classList.contains("field") ? el : fieldOf(el);
    if (f) f.classList.remove("has-error");
  }
  function setErr(name, msg) {
    var el = form.querySelector('[name="' + name + '"]');
    var f = fieldOf(el);
    if (!f) return null;
    f.classList.add("has-error");
    var e = f.querySelector(".err span");
    if (e && msg) e.textContent = msg;
    return f;
  }
  function val(name) {
    var el = form.querySelector('[name="' + name + '"]');
    if (!el) return "";
    if (el.type === "radio") {
      var c = form.querySelector('input[name="' + name + '"]:checked');
      return c ? c.value : "";
    }
    if (el.type === "checkbox") return el.checked ? "yes" : "";
    return (el.value || "").trim();
  }

  function validate(step) {
    var bad = [];
    if (step === 1) {
      if (!/^\d{5}$/.test(val("zip"))) bad.push(setErr("zip", "Enter your 5-digit ZIP code."));
      if (!val("service")) bad.push(setErr("service", "Choose the type of cleaning you need."));
      if (!val("bedrooms")) bad.push(setErr("bedrooms", "Choose the number of bedrooms."));
      if (!val("bathrooms")) bad.push(setErr("bathrooms", "Choose the number of bathrooms."));
      if (!freq.hidden && !val("frequency")) bad.push(setErr("frequency", "Choose how often you would like cleaning."));
    } else {
      var name = val("name");
      if (name.length < 2 || /https?:|www\./i.test(name)) bad.push(setErr("name", "Enter your full name."));
      if (phone.value.replace(/\D/g, "").length !== 10) bad.push(setErr("phone", "Enter a 10-digit US phone number."));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("email"))) bad.push(setErr("email", "Enter a valid email address."));
      if (!val("start")) bad.push(setErr("start", "Choose when you would like to start."));
      if (!form.elements.consent.checked) bad.push(setErr("consent", "Check this box so we can contact you about your quote."));
    }
    bad = bad.filter(Boolean);
    if (bad.length) {
      var first = bad[0].querySelector("input:not([disabled]), textarea");
      if (first) first.focus();
      return false;
    }
    return true;
  }

  function showStep(n) {
    steps.forEach(function (s) {
      var on = s.getAttribute("data-step") === String(n);
      s.hidden = !on;
      s.classList.toggle("is-in", on);
    });
    card.setAttribute("data-step", String(n));
    stepLabel.textContent = "Step " + n + " of 2";
    title.textContent = n === 1 ? "Get Your Free Quote" : "Where Should We Send It?";
  }

  document.getElementById("quote-next").addEventListener("click", function () {
    if (!validate(1)) return;
    showStep(2);
    track("form_step_2", { form_id: "house_cleaning_quote", service: val("service") });
    if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
    form.elements.name.focus({ preventScroll: true });
  });
  document.getElementById("quote-back").addEventListener("click", function () {
    showStep(1);
    title.focus();
  });

  function setBusy(busy) {
    submitBtn.disabled = busy;
    submitBtn.setAttribute("aria-busy", busy ? "true" : "false");
    submitBtn.innerHTML = busy
      ? '<span class="spinner" aria-hidden="true"></span> Sending'
      : 'Request My Free Quote <svg class="ico ico--arrow" aria-hidden="true"><use href="#i-arrow"/></svg>';
  }
  function showStatus(kind, msg) {
    statusEl.className = "status is-" + kind;
    statusEl.textContent = msg;
  }
  function makeId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "pl-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  var sending = false;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    statusEl.className = "status";
    statusEl.textContent = "";
    if (card.getAttribute("data-step") !== "2") { document.getElementById("quote-next").click(); return; }
    if (!validate(2)) return;

    // Antispam: honeypot filled, or sent faster than a person could.
    if (form.elements.company_website.value || Date.now() - startedAt < 4000) {
      showStatus("error", "Something went wrong. Please call us at (215) 383-3100.");
      return;
    }

    var leadId = makeId();
    var payload = {
      lead_id: leadId,
      form: "house_cleaning_quote",
      zip: val("zip"),
      service: val("service"),
      bedrooms: val("bedrooms"),
      bathrooms: val("bathrooms"),
      frequency: freq.hidden ? "" : val("frequency"),
      name: val("name"),
      phone: phone.value,
      email: val("email"),
      start: val("start"),
      notes: val("notes").slice(0, 2000),
      consent: true,
      consent_text: document.getElementById("consent-text").textContent.replace(/\s+/g, " ").trim(),
      submitted_at: new Date().toISOString(),
      page: location.href.split("#")[0]
    };
    for (var k in attr) payload[k] = attr[k];

    if (!WEBHOOK_URL) {
      showStatus("test", "Test mode: this form is not connected yet, so nothing was sent. Please call (215) 383-3100.");
      if (window.console) console.info("[Pure Lush] Test mode. Lead payload:", payload);
      return;
    }

    sending = true;
    setBusy(true);
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      try {
        sessionStorage.setItem("pl_lead", JSON.stringify({
          id: leadId, form: "house_cleaning_quote", service: payload.service, frequency: payload.frequency,
          bedrooms: payload.bedrooms, bathrooms: payload.bathrooms, fired: false
        }));
      } catch (err) {}
      location.replace(THANK_YOU);
    }).catch(function () {
      clearTimeout(timer);
      sending = false;
      setBusy(false);
      showStatus("error", "We could not send your request. Please try again, or call us at (215) 383-3100.");
    });
  });
})();
