/* ROENLYN · Instant PCB price calculator (reference estimate only). */
(function () {
  "use strict";
  var form = document.getElementById("priceForm");
  if (!form) return;
  var qty = document.getElementById("priceQty");
  var layers = document.getElementById("priceLayers");
  var width = document.getElementById("priceWidth");
  var height = document.getElementById("priceHeight");
  var thickness = document.getElementById("priceThickness");
  var finish = document.getElementById("priceFinish");
  var reset = document.getElementById("priceReset");
  var amount = document.getElementById("priceAmount");
  var perBoard = document.getElementById("pricePerBoard");
  var layersOut = document.getElementById("priceLayersOut");
  var sizeOut = document.getElementById("priceSizeOut");
  var qtyOut = document.getElementById("priceQtyOut");
  var finishOut = document.getElementById("priceFinishOut");
  var leadOut = document.getElementById("priceLead");
  var send = document.getElementById("priceSend");

  var layerFactor = { 2: 1, 4: 1.35, 6: 1.75, 8: 2.2, 10: 2.65, 12: 3.1 };
  var thickFactor = { 0.8: 0.92, 1: 0.96, 1.2: 1, 1.6: 1.08, 2: 1.18, 2.5: 1.3, 3: 1.42 };
  var finishFactor = {
    "Lead-free HASL": 1,
    "OSP": 0.95,
    "ENIG": 1.24,
    "Immersion silver": 1.32,
    "Immersion tin": 1.18,
    "Hard gold": 1.75
  };
  var baseDays = { 2: 3, 4: 4, 6: 5, 8: 6, 10: 7, 12: 8 };
  var defaults = { layers: "4", thickness: "1.6", width: "100", height: "80", qty: "10", finish: "ENIG" };

  function valueOr(node, fallback) {
    var n = Number(node && node.value);
    return Number.isFinite(n) ? n : fallback;
  }
  function volumeFactor(q) {
    if (q < 10) return 0.95;
    if (q < 50) return 0.82;
    if (q < 100) return 0.70;
    if (q < 500) return 0.58;
    if (q < 1000) return 0.48;
    return 0.40;
  }
  function currentLang() {
    return document.documentElement.lang === "es" ? "es" : "en";
  }
  function quoteHref(l, th, w, h, q, f) {
    var params = new URLSearchParams();
    params.set("quantity", String(q));
    params.set("layers", String(l));
    params.set("width", String(w));
    params.set("height", String(h));
    params.set("thickness", String(th));
    params.set("finish", f);
    var current = new URLSearchParams(window.location.search);
    ["theme", "lang"].forEach(function (key) {
      if (current.get(key)) params.set(key, current.get(key));
    });
    return (send.dataset.quoteBase || "../quote.html") + "?" + params.toString() + "#rfqPageForm";
  }

  function calculate() {
    var l = parseInt(layers.value, 10);
    var th = Number(thickness.value);
    var w = valueOr(width, 100);
    var h = valueOr(height, 80);
    var q = Math.floor(valueOr(qty, 10));
    var f = finish.value;
    var valid = w >= 5 && w <= 600 && h >= 5 && h <= 600 && q >= 1 && q <= 100000 && layerFactor[l] && thickFactor[th] && finishFactor[f];
    if (!valid) {
      amount.textContent = "—";
      perBoard.textContent = "$—";
      layersOut.textContent = String(l || "—");
      sizeOut.textContent = (w || "—") + " × " + (h || "—") + " mm";
      qtyOut.textContent = String(q || "—");
      finishOut.textContent = f || "—";
      leadOut.textContent = "—";
      send.setAttribute("href", quoteHref(l || 4, th || 1.6, w || 100, h || 80, q || 1, f || "ENIG"));
      return;
    }
    var area = (w * h) / 100;
    var unit = (1.6 + area * 0.032) * layerFactor[l] * thickFactor[th] * finishFactor[f];
    var total = 18 + unit * q * volumeFactor(q);
    var per = total / q;
    var extra = q < 10 ? 0 : q < 50 ? 1 : q < 200 ? 2 : q < 1000 ? 3 : 4;
    var minDays = baseDays[l] + extra + (f === "Hard gold" ? 1 : 0);
    var maxDays = minDays + 2;
    var days = minDays + "–" + maxDays + (currentLang() === "es" ? " días hábiles" : " working days");
    amount.textContent = total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    perBoard.textContent = "$" + per.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    layersOut.textContent = String(l);
    sizeOut.textContent = w + " × " + h + " mm";
    qtyOut.textContent = String(q);
    finishOut.textContent = f;
    leadOut.textContent = days;
    send.setAttribute("href", quoteHref(l, th, w, h, q, f));
  }

  form.addEventListener("input", calculate);
  form.addEventListener("change", calculate);
  if (reset) reset.addEventListener("click", function () {
    layers.value = defaults.layers;
    thickness.value = defaults.thickness;
    width.value = defaults.width;
    height.value = defaults.height;
    qty.value = defaults.qty;
    finish.value = defaults.finish;
    calculate();
  });
  var langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.addEventListener("click", function () { window.setTimeout(calculate, 60); });
  calculate();
})();
