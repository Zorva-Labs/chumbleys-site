/* Quote form: honeypot, optional Turnstile (keys from /api/turnstile), mailto.
   Turnstile stays off until TURNSTILE_SITE_KEY is bound on the Pages project. */
(function () {
  var form = document.getElementById("quote-form");
  if (!form) return;

  var turnstileOn = false;
  var widgetId;
  var counted = false;
  var slot = document.getElementById("turnstile-slot");
  var statusEl = document.getElementById("form-status");

  document.querySelectorAll("a[data-package]").forEach(function (link) {
    link.addEventListener("click", function () {
      var service = form.elements.service;
      var requested = link.getAttribute("data-package");
      if (service && Array.from(service.options).some(function (option) { return option.value === requested && !option.disabled; })) service.value = requested;
    });
  });

  function setStatus(msg) {
    if (!statusEl) return;
    statusEl.hidden = !msg;
    statusEl.textContent = msg || "";
  }

  function loadTurnstile() {
    if (!window.fetch || !slot) return;
    fetch("/api/turnstile", { credentials: "same-origin", cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg || !cfg.enabled || !cfg.siteKey) return;
        turnstileOn = true;
        slot.hidden = false;
        window.onQuoteTurnstileLoad = function () {
          if (!window.turnstile || widgetId !== undefined) return;
          widgetId = window.turnstile.render(slot, {
            sitekey: cfg.siteKey,
            action: cfg.action || "quote",
          });
        };
        if (window.turnstile) {
          window.onQuoteTurnstileLoad();
          return;
        }
        var s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onQuoteTurnstileLoad&render=explicit";
        s.async = true;
        s.defer = true;
        document.head.appendChild(s);
      })
      .catch(function () { /* local preview has no Function: honeypot only */ });
  }
  loadTurnstile();

  function v(name) {
    var el = form.elements[name];
    return el && el.value ? el.value.trim() : "";
  }

  function sendMailto() {
    var name    = v("name");
    var phone   = v("phone");
    var email   = v("email");
    var service = v("service");
    var message = v("message");

    var lines = [];
    lines.push("Name: " + name);
    if (phone) lines.push("Phone: " + phone);
    if (email) lines.push("Email: " + email);
    if (service) lines.push("Service: " + service);
    if (message) {
      lines.push("");
      lines.push("Message:");
      lines.push(message);
    }
    lines.push("");
    lines.push("— Submitted via chumbleysdetailing.com");
    var src = window.leadSource ? window.leadSource.text({ brief: true }) : "";
    if (src) { lines.push(""); lines.push(src); }

    var subject = "Quote request from " + name + (window.leadSource ? window.leadSource.tag() : "");
    var href = "mailto:chumbleysdetailing@gmail.com"
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(lines.join("\r\n"));

    // Counted here, once per page view. /thanks/ sends no lead event
    // (until 2026-12-29 both did). The note lets /thanks/ count a real send.
    try { sessionStorage.setItem("quote_sent", "1"); } catch (err) {}
    if (!counted && typeof window.gtag === "function") {
      counted = true;
      window.gtag("event", "generate_lead", {
        currency: "USD",
        value: 1,
        form_id: "quote",
        service: service
      });
      window.gtag("event", "form_submit", { form_id: "quote" });
    }

    window.location.href = href;
    setTimeout(function () {
      window.location.href = "/thanks/";
    }, 600);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setStatus("");

    var gotcha = form.querySelector('input[name="_gotcha"]');
    var hp = gotcha && gotcha.value ? gotcha.value.trim().toLowerCase() : "";
    var own = ["name", "email", "phone"].map(function (k) {
      var el = form.elements[k];
      return el && el.value ? el.value.trim().toLowerCase() : "";
    }).filter(function (x) { return x.length >= 2; });
    if (hp && !own.some(function (x) { return x.indexOf(hp) !== -1 || hp.indexOf(x) !== -1; })) {
      window.location.href = "/thanks/";
      return;
    }

    var name = v("name");
    var phone = v("phone");
    var email = v("email");
    var service = v("service");
    if (!name || !service || (!phone && !email)) {
      if (!phone && !email) setStatus("Add a phone number or an email so Maddox can send the quote.");
      form.reportValidity && form.reportValidity();
      return;
    }

    if (!turnstileOn) {
      sendMailto();
      return;
    }

    var token = "";
    try {
      token = widgetId !== undefined && window.turnstile ? window.turnstile.getResponse(widgetId) : "";
    } catch (err) { token = ""; }
    if (!token) {
      setStatus("Complete the check below, then send again.");
      return;
    }

    fetch("/api/turnstile", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: token }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok && d && d.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok) {
          setStatus("Could not verify that send. Call or text (615) 670-3379, or try again.");
          return;
        }
        sendMailto();
      })
      .catch(function () {
        setStatus("Could not verify that send. Call or text (615) 670-3379, or try again.");
      })
      .then(function () {
        if (widgetId !== undefined && window.turnstile) {
          try { window.turnstile.reset(widgetId); } catch (err) { /* widget gone */ }
        }
      });
  });
})();
