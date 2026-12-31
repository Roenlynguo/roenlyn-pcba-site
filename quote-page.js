/* ROENLYN · Get a Quote page: validation, live RFQ snapshot and delivery. */
(function () {
  "use strict";
  var form = document.getElementById("rfqPageForm");
  if (!form) return;

  var layout = document.getElementById("rfqLayout");
  var successPanel = document.getElementById("rfqSuccess");
  var successTitle = document.getElementById("rfqSuccessTitle");
  var successEmail = document.getElementById("rfqSuccessEmail");
  var againBtn = document.getElementById("rfqAgain");
  var formError = document.getElementById("rfqFormError");
  var submitBtn = document.getElementById("rfqSubmit");
  var submitLabel = document.getElementById("rfqSubmitLabel");

  var qty = document.getElementById("rfqQuantity");
  var layers = document.getElementById("rfqLayers");
  var width = document.getElementById("rfqWidth");
  var height = document.getElementById("rfqHeight");
  var thickness = document.getElementById("rfqThickness");
  var finish = document.getElementById("rfqFinish");
  var lead = document.getElementById("rfqLeadTime");
  var email = document.getElementById("rfqEmail");
  var gerbers = Array.prototype.slice.call(form.querySelectorAll('input[name="gerber"]'));
  var honey = form.querySelector('input[name="_honey"]');

  var errorEls = {
    quantity: document.getElementById("rfqQuantityError"),
    layers: document.getElementById("rfqLayersError"),
    size: document.getElementById("rfqSizeError"),
    thickness: document.getElementById("rfqThicknessError"),
    finish: document.getElementById("rfqFinishError"),
    lead: document.getElementById("rfqLeadTimeError"),
    gerber: document.getElementById("rfqGerberError"),
    email: document.getElementById("rfqEmailError")
  };

  var copy = {
    en: {
      fixErrors: "Please check the highlighted fields and try again.",
      qty: "Enter a whole quantity of 1 or more.",
      layers: "Choose a layer count, or select “Not sure yet”.",
      size: "Enter a board width and height in mm, both greater than 0.",
      thickness: "Choose a board thickness, or select “Not sure yet”.",
      finish: "Choose a surface finish, or select “Not sure yet”.",
      lead: "Choose a lead-time preference.",
      gerber: "Tell us whether your Gerber files are ready.",
      email: "Enter a valid email address so we can reply.",
      sending: "Sending…",
      submit: "Request my quote",
      sendError: "We couldn't send the request just now. Please try again, or email 2039846245@qq.com.",
      subject: "PCB quote request"
    },
    es: {
      fixErrors: "Revisa los campos marcados e inténtalo de nuevo.",
      qty: "Indica una cantidad entera de 1 o más.",
      layers: "Elige un número de capas o selecciona «Aún no lo sé».",
      size: "Indica ancho y alto de la placa en mm, ambos mayores que 0.",
      thickness: "Elige un grosor de placa o selecciona «Aún no lo sé».",
      finish: "Elige un acabado superficial o selecciona «Aún no lo sé».",
      lead: "Elige una preferencia de plazo.",
      gerber: "Indícanos si tus archivos Gerber están listos.",
      email: "Introduce un correo electrónico válido para poder responderte.",
      sending: "Enviando…",
      submit: "Solicitar mi cotización",
      sendError: "No pudimos enviar la solicitud ahora mismo. Inténtalo de nuevo o escribe a 2039846245@qq.com.",
      subject: "Solicitud de cotización PCB"
    }
  };

  var QUOTE_ENDPOINT = "https://formsubmit.co/ajax/2039846245@qq.com";
  var CLASS_ENDPOINT = "https://inquiry-proxy.cpu152650311.workers.dev/inquiry";
  var SITE_ID = "郭椿娥";
  var TIMEOUT_MS = 20000;
  var sending = false;

  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  function message(key) { return (copy[lang()] && copy[lang()][key]) || copy.en[key]; }

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  function setError(key, text, fields) {
    var el = errorEls[key];
    if (el) {
      el.textContent = text || "";
      el.hidden = !text;
    }
    if (fields) {
      each(fields, function (field) {
        if (text) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
      });
    }
  }

  function clearErrors() {
    formError.hidden = true;
    formError.textContent = "";
    Object.keys(errorEls).forEach(function (key) { setError(key, ""); });
    each(form.querySelectorAll("[aria-invalid]"), function (field) { field.removeAttribute("aria-invalid"); });
  }

  function clearFieldError(target) {
    if (!target) return;
    if (target === qty) setError("quantity", "");
    else if (target === layers) setError("layers", "");
    else if (target === width || target === height) setError("size", "");
    else if (target === thickness) setError("thickness", "");
    else if (target === finish) setError("finish", "");
    else if (target === lead) setError("lead", "");
    else if (target === email) setError("email", "");
    else if (target.name === "gerber") setError("gerber", "");
    target.removeAttribute("aria-invalid");
    if (!form.querySelector(".field-error:not([hidden])")) formError.hidden = true;
  }

  function selectedText(select) {
    if (!select || select.selectedIndex < 1) return "—";
    return select.options[select.selectedIndex].textContent.trim();
  }

  function checkedGerber() {
    for (var i = 0; i < gerbers.length; i++) {
      if (gerbers[i].checked) return gerbers[i];
    }
    return null;
  }

  function updateSummary() {
    var dash = "—";
    var unitSpan = document.querySelector('[data-i18n="rfqp.qtyUnit"]');
    var unit = unitSpan ? unitSpan.textContent.trim() : "pcs";
    var qtyText = qty.value.trim() ? qty.value.trim() + " " + unit : dash;
    var widthText = width.value.trim();
    var heightText = height.value.trim();
    var sizeText = (widthText || heightText) ? (widthText || "—") + " × " + (heightText || "—") + " mm" : dash;
    var gerber = checkedGerber();
    var gerberText = dash;
    if (gerber) {
      var label = document.querySelector('label[for="' + gerber.id + '"]');
      gerberText = label ? label.textContent.trim() : dash;
    }
    var values = {
      qty: qtyText,
      layers: selectedText(layers),
      size: sizeText,
      thickness: selectedText(thickness),
      finish: selectedText(finish),
      lead: selectedText(lead),
      gerber: gerberText,
      email: email.value.trim() || dash
    };
    Object.keys(values).forEach(function (key) {
      var target = document.querySelector('[data-summary="' + key + '"]');
      if (target) target.textContent = values[key];
    });
  }

  function validQuantity() {
    var value = Number(qty.value);
    return qty.value.trim() !== "" && Number.isFinite(value) && value >= 1 && Math.floor(value) === value;
  }

  function validate() {
    var first = null;
    function markInvalid(field) { if (!first) first = field; }
    var ok = true;

    if (!validQuantity()) {
      setError("quantity", message("qty"), [qty]); markInvalid(qty); ok = false;
    } else setError("quantity", "");

    if (!layers.value) {
      setError("layers", message("layers"), [layers]); markInvalid(layers); ok = false;
    } else setError("layers", "");

    var w = Number(width.value), h = Number(height.value);
    var badW = width.value.trim() === "" || !Number.isFinite(w) || w <= 0;
    var badH = height.value.trim() === "" || !Number.isFinite(h) || h <= 0;
    if (badW || badH) {
      setError("size", message("size"), [width, height]); markInvalid(badW ? width : height); ok = false;
    } else setError("size", "");

    if (!thickness.value) {
      setError("thickness", message("thickness"), [thickness]); markInvalid(thickness); ok = false;
    } else setError("thickness", "");

    if (!finish.value) {
      setError("finish", message("finish"), [finish]); markInvalid(finish); ok = false;
    } else setError("finish", "");

    if (!lead.value) {
      setError("lead", message("lead"), [lead]); markInvalid(lead); ok = false;
    } else setError("lead", "");

    var gerber = checkedGerber();
    if (!gerber) {
      setError("gerber", message("gerber"), gerbers); markInvalid(gerbers[0]); ok = false;
    } else setError("gerber", "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setError("email", message("email"), [email]); markInvalid(email); ok = false;
    } else setError("email", "");

    if (!ok) {
      formError.textContent = message("fixErrors");
      formError.hidden = false;
      if (first) first.focus();
    } else {
      formError.hidden = true;
    }
    return ok;
  }

  function readData() {
    var gerber = checkedGerber();
    return {
      quantity: Number(qty.value),
      layers: selectedText(layers),
      width: Number(width.value),
      height: Number(height.value),
      thickness: selectedText(thickness),
      finish: selectedText(finish),
      lead: selectedText(lead),
      gerber: gerber && gerber.value === "yes" ? "Yes" : "No",
      email: email.value.trim()
    };
  }

  function buildSummary(data) {
    return [
      "PCB Quote Request",
      "Quantity: " + data.quantity + " pcs",
      "Layers: " + data.layers,
      "Board size: " + data.width + " x " + data.height + " mm",
      "Board thickness: " + data.thickness,
      "Surface finish: " + data.finish,
      "Lead time: " + data.lead,
      "Gerber files ready: " + data.gerber,
      "Email: " + data.email
    ].join("\n");
  }

  function payloads(data) {
    var summary = buildSummary(data);
    var subject = message("subject") + " · " + data.layers + " layers · " + data.quantity + " pcs";
    return {
      summary: summary,
      email: {
        name: "PCB Quote Request",
        email: data.email,
        company: "",
        message: summary,
        quantity: String(data.quantity),
        layers: data.layers,
        board_size_mm: data.width + " x " + data.height,
        thickness_mm: data.thickness,
        surface_finish: data.finish,
        lead_time: data.lead,
        gerber_ready: data.gerber,
        page_url: window.location.href,
        _subject: subject,
        _replyto: data.email,
        _template: "table",
        _captcha: "false"
      },
      klass: {
        source: SITE_ID,
        name: "PCB Quote Request",
        email: data.email,
        company: "",
        message: summary,
        site_url: window.location.origin,
        page: window.location.pathname,
        _honey: honey ? honey.value : ""
      }
    };
  }

  async function postJson(url, payload, signal) {
    var response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
      credentials: "omit",
      signal: signal
    });
    var result = null;
    try { result = await response.json(); } catch (error) { result = null; }
    var accepted = result && (result.success === true || result.success === "true");
    if (!response.ok || !accepted) {
      throw new Error((result && result.message) || ("Request failed (" + response.status + ")"));
    }
    return result;
  }

  async function send(data) {
    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    try {
      var packs = payloads(data);
      var results = await Promise.allSettled([
        postJson(QUOTE_ENDPOINT, packs.email, controller.signal),
        postJson(CLASS_ENDPOINT, packs.klass, controller.signal)
      ]);
      var emailOk = results[0].status === "fulfilled";
      var classOk = results[1].status === "fulfilled";
      if (!emailOk && window.console) console.warn("Email delivery failed:", results[0].reason && results[0].reason.message ? results[0].reason.message : results[0].reason);
      if (!classOk && window.console) console.warn("Class inquiry delivery failed:", results[1].reason && results[1].reason.message ? results[1].reason.message : results[1].reason);
      if (!emailOk && !classOk) throw new Error("Both delivery paths failed");
      return { emailOk: emailOk, classOk: classOk };
    } finally {
      window.clearTimeout(timer);
    }
  }

  function setSending(value) {
    sending = Boolean(value);
    submitBtn.disabled = sending;
    submitBtn.setAttribute("aria-busy", String(sending));
    form.setAttribute("aria-busy", String(sending));
    if (submitLabel) {
      if (!sending) submitLabel.dataset.i18n = "rfqp.submit";
      submitLabel.textContent = sending ? message("sending") : message("submit");
    }
  }

  function showSuccess(data) {
    if (successEmail) successEmail.textContent = data.email;
    if (layout) layout.hidden = true;
    if (successPanel) successPanel.hidden = false;
    if (successTitle) {
      successTitle.setAttribute("tabindex", "-1");
      successTitle.focus();
    }
  }

  function resetPage() {
    form.reset();
    clearErrors();
    updateSummary();
    if (successPanel) successPanel.hidden = true;
    if (layout) layout.hidden = false;
    setSending(false);
    qty.focus();
  }

  // Live snapshot updates.
  form.addEventListener("input", function (event) {
    if (event.target && event.target.closest && event.target.closest(".field")) clearFieldError(event.target);
    updateSummary();
  });
  form.addEventListener("change", function (event) {
    if (event.target && event.target.closest && event.target.closest(".field")) clearFieldError(event.target);
    updateSummary();
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (sending) return;
    clearErrors();
    if (!validate()) return;
    var data = readData();
    setSending(true);
    try {
      if (honey && honey.value) {
        showSuccess(data);
        return;
      }
      await send(data);
      showSuccess(data);
    } catch (error) {
      formError.textContent = message("sendError");
      formError.hidden = false;
      formError.scrollIntoView({ block: "nearest", behavior: "smooth" });
    } finally {
      setSending(false);
    }
  });

  if (againBtn) againBtn.addEventListener("click", resetPage);

  var langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      window.setTimeout(function () {
        clearErrors();
        updateSummary();
        if (!sending && submitLabel) submitLabel.textContent = message("submit");
      }, 50);
    });
  }

  // Prefill from the price calculator link, when present.
  (function prefillFromQuery() {
    var params = new URLSearchParams(window.location.search);
    if (!params.toString()) return;
    function setInput(field, key) {
      var value = params.get(key);
      if (field && value !== null && value !== "") field.value = value;
    }
    function setSelect(field, key) {
      var value = params.get(key);
      if (!field || value === null || value === "") return;
      for (var i = 0; i < field.options.length; i++) {
        if (field.options[i].value === value) {
          field.value = value;
          return;
        }
      }
    }
    setInput(qty, "quantity");
    setInput(width, "width");
    setInput(height, "height");
    setSelect(layers, "layers");
    setSelect(thickness, "thickness");
    setSelect(finish, "finish");
  })();

  updateSummary();
})();
