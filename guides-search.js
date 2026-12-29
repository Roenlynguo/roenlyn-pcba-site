window.RN_GUIDES_INDEX = {"en":[{"kind":"section","cat":"ROENLYN Field Manual / 01","title":"Two 4-layer stacks. Two different jobs.","snippet":"Layer order matters more than layer count. Compare the reference plan before you lock the stack-up.","url":"design-guides.html#stackups","keywords":"Two 4-layer stacks. Two different jobs. Layer order matters more than layer count. Compare the reference plan before you lock the stack-up. SIG / GND / PWR / SIG The general-purpose control stack Mixed-speed control, I/O and relay boards L2 gives every top-layer signal a continuous return path. Keep high-speed routes on L1 and use L4 for slower buses and connector fan-out. GND / SIG / SIG / PWR The shielded inner-route stack Dense digital boards with long internal buses Outer ground planes shield inner routes from both sides. It costs more vias and routing effort, but can improve EMC behavior on dense boards. Neither stack is universally better. The right answer matches trace density, connector placement, return paths and the test plan. stackup stack-up 4-layer four layer ground power signal ground reference"},{"kind":"section","cat":"ROENLYN Field Manual / 01","title":"Start with the job the board must do","snippet":"Most four-layer decisions are made before anyone compares a stack-up. The board is called out as four layers because the schematic is busy, the enclosure is tight, or the last product used four. That is a starting point, not a requirement.","url":"design-guides.html#define-load","keywords":"Start with the job the board must do Most four-layer decisions are made before anyone compares a stack-up. The board is called out as four layers because the schematic is busy, the enclosure is tight, or the last product used four. That is a starting point, not a requirement. Write down the one job the board must do that two layers cannot. It might be a controlled-impedance route on a dense connector, a continuous ground under a high-speed bus, a power plane that lowers loop inductance, or a shield between digital and analog sections. Once that need is explicit, the stack-up has a pass/fail test. Name the fastest edge rate, not just the clock frequency. List connectors and power inputs that constrain layer access. Record enclosure height, thermal path and operating temperature."},{"kind":"section","cat":"ROENLYN Field Manual / 01","title":"Compare the two four-layer stacks","snippet":"A four-layer board is a sandwich, not just four random copper layers. The most common general-purpose build places L1 signal, L2 ground, L3 power and L4 signal. The ground plane under L1 is continuous, so top-layer traces have a tight return path; L4 carries slower signals or connector fan-out.","url":"design-guides.html#compare-stacks","keywords":"Compare the two four-layer stacks A four-layer board is a sandwich, not just four random copper layers. The most common general-purpose build places L1 signal, L2 ground, L3 power and L4 signal. The ground plane under L1 is continuous, so top-layer traces have a tight return path; L4 carries slower signals or connector fan-out. The alternative places ground on both outside layers with L2 and L3 as inner signal layers. That shields inner routes from both sides and can make EMC behavior more predictable on dense boards, but it consumes vias, increases routing effort and leaves less room for a full power plane. Neither choice is universally better. Option A suits mixed-speed control and I/O boards with power on L3. Option B suits dense digital routing where internal signals need shielding. Check that every fast trace has an unbroken reference plane under it."},{"kind":"section","cat":"ROENLYN Field Manual / 01","title":"Copper, laminate and finish: where cost really comes from","snippet":"Copper and laminate choices only justify their cost when they change something you care about. Standard FR-4 with 1 oz copper is a good baseline. High-Tg laminate matters when the assembly or operating temperature is demanding; Rogers or low-loss materials make sense when dielectric loss or Dk tolerance limits signal performance; heavy copper is for current and thermal margin, not for fashion.","url":"design-guides.html#materials-finish","keywords":"Copper, laminate and finish: where cost really comes from Copper and laminate choices only justify their cost when they change something you care about. Standard FR-4 with 1 oz copper is a good baseline. High-Tg laminate matters when the assembly or operating temperature is demanding; Rogers or low-loss materials make sense when dielectric loss or Dk tolerance limits signal performance; heavy copper is for current and thermal margin, not for fashion. Finish is equally functional. ENIG gives flat pads for fine-pitch parts, HASL is economical and rework-friendly, OSP has a short shelf life, immersion silver and tin have their own handling profiles, and hard gold is for edge fingers and contact wear. Choose the finish together with the assembly plan and the field environment. Do not add controlled impedance unless a signal or test plan requires it. Check dielectric thickness and copper weight before estimating impedance. Match finish to shelf life, fine-pitch assembly and contact wear."},{"kind":"section","cat":"ROENLYN Field Manual / 01","title":"What to settle before you send the Gerber","snippet":"A prototype does not need every answer, but it needs a declared question. Is this build proving firmware, enclosure fit, thermal margin, EMC or assembly yield? Write that down. It determines whether the stack-up should be conservative, whether test points need to be accessible, and how much rework you are prepared to accept.","url":"design-guides.html#prototype-checklist","keywords":"What to settle before you send the Gerber A prototype does not need every answer, but it needs a declared question. Is this build proving firmware, enclosure fit, thermal margin, EMC or assembly yield? Write that down. It determines whether the stack-up should be conservative, whether test points need to be accessible, and how much rework you are prepared to accept. Before release, send a coherent package: Gerber, drill, BOM, centroid, stack-up drawing, impedance table and build notes. Check revision labels on every file. A mismatch between Gerber and drill is not a factory problem; it is a project risk. The review should happen while the board is still easy to change. Lock one revision and remove old files from the zip. Show the stack-up and target impedance on the fabrication drawing. Give component alternates and no-fit notes in the BOM. Reserve test points for the first prototype if test is a goal."},{"kind":"section","cat":"ROENLYN Field Manual / 01","title":"From prototype to production without a second surprise","snippet":"Moving from prototype to production changes the question from “Does it work?” to “Does it work the same way every time?” Panelization, material lot, soldermask thickness, component sourcing and stencil design all become part of the product definition. A board that passes on a quick-turn line may fail when the panel is full or the part changes.","url":"design-guides.html#prototype-to-production","keywords":"From prototype to production without a second surprise Moving from prototype to production changes the question from “Does it work?” to “Does it work the same way every time?” Panelization, material lot, soldermask thickness, component sourcing and stencil design all become part of the product definition. A board that passes on a quick-turn line may fail when the panel is full or the part changes. Protect the approved configuration. Version the Gerber, BOM, stack-up and test plan together. If a part is replaced, check the footprint, thermal and firmware assumptions, then update the revision. The cheapest re-spin is the one prevented by a clear DFM review and a disciplined change log. Lock a golden revision for repeat builds. Agree panelization and test points before volume. Record approved component alternates and their impact. Re-run DFM when anything changes."}],"es":[{"kind":"section","cat":"Manual de campo ROENLYN / 01","title":"Dos stacks de 4 capas. Dos trabajos distintos.","snippet":"El orden de las capas importa más que el número de capas. Compara el plan de referencia antes de fijar el stack-up.","url":"design-guides.html#stackups","keywords":"Dos stacks de 4 capas. Dos trabajos distintos. El orden de las capas importa más que el número de capas. Compara el plan de referencia antes de fijar el stack-up. SIG / GND / PWR / SIG El stack de control de uso general Placas de control, E/S y relé de velocidad mixta L2 da a toda señal de la capa superior un camino de retorno continuo. Mantén las rutas rápidas en L1 y usa L4 para buses más lentos y conectores. GND / SIG / SIG / PWR El stack de rutas internas apantalladas Placas digitales densas con buses internos largos Los planos de tierra externos apantallan las rutas internas por ambos lados. Cuesta más vías y esfuerzo de ruteo, pero puede mejorar el comportamiento EMC en placas densas. Ningún stack es universalmente mejor. La respuesta correcta encaja con la densidad de rutas, los conectores, los caminos de retorno y el plan de prueba. stackup stack-up 4-layer four layer ground power signal ground reference"},{"kind":"section","cat":"Manual de campo ROENLYN / 01","title":"Empieza por el trabajo que debe hacer la placa","snippet":"La mayoría de las decisiones de cuatro capas se toman antes de comparar un stack-up. La placa se pide de cuatro capas porque el esquemático está ocupado, la caja es ajustada o el producto anterior usaba cuatro. Eso es un punto de partida, no un requisito.","url":"design-guides.html#define-load","keywords":"Empieza por el trabajo que debe hacer la placa La mayoría de las decisiones de cuatro capas se toman antes de comparar un stack-up. La placa se pide de cuatro capas porque el esquemático está ocupado, la caja es ajustada o el producto anterior usaba cuatro. Eso es un punto de partida, no un requisito. Escribe el único trabajo que la placa debe hacer y que dos capas no pueden resolver. Puede ser una ruta de impedancia controlada en un conector denso, una tierra continua bajo un bus rápido, un plano de potencia que reduzca la inductancia de lazo o un apantallamiento entre secciones digitales y analógicas. Cuando esa necesidad queda explícita, el stack-up tiene una prueba de pasa o falla. Indica la velocidad de flanco más rápida, no solo la frecuencia de reloj. Enumera conectores y entradas de potencia que condicionan el acceso a capas. Registra altura de caja, ruta térmica y temperatura de operación."},{"kind":"section","cat":"Manual de campo ROENLYN / 01","title":"Compara los dos stacks de cuatro capas","snippet":"Una placa de cuatro capas es un sándwich, no cuatro capas de cobre al azar. La construcción de uso general más común coloca L1 señal, L2 tierra, L3 potencia y L4 señal. El plano de tierra bajo L1 es continuo, así que las rutas de la capa superior tienen un retorno cerrado; L4 lleva señales más lentas o el fan-out de conectores.","url":"design-guides.html#compare-stacks","keywords":"Compara los dos stacks de cuatro capas Una placa de cuatro capas es un sándwich, no cuatro capas de cobre al azar. La construcción de uso general más común coloca L1 señal, L2 tierra, L3 potencia y L4 señal. El plano de tierra bajo L1 es continuo, así que las rutas de la capa superior tienen un retorno cerrado; L4 lleva señales más lentas o el fan-out de conectores. La alternativa coloca tierra en ambas caras exteriores y deja L2 y L3 como capas internas de señal. Eso apantalla las rutas internas por ambos lados y puede hacer más predecible el comportamiento EMC en placas densas, pero consume vías, aumenta el esfuerzo de ruteo y deja menos espacio para un plano de potencia completo. Ninguna opción es universalmente mejor. La opción A encaja con placas de control y E/S de velocidad mixta con potencia en L3. La opción B encaja con ruteo digital denso donde las señales internas necesitan apantallamiento. Comprueba que cada ruta rápida tenga un plano de referencia continuo debajo."},{"kind":"section","cat":"Manual de campo ROENLYN / 01","title":"Cobre, laminado y acabado: de dónde viene realmente el costo","snippet":"Las decisiones de cobre y laminado solo justifican su costo cuando cambian algo que te importa. FR-4 estándar con 1 oz de cobre es una buena base. Un laminado de alta Tg importa cuando la temperatura de ensamblaje u operación es exigente; Rogers o materiales de baja pérdida tienen sentido cuando la pérdida dieléctrica o la tolerancia de Dk limitan el rendimiento; el cobre pesado es para margen de corriente y térmico, no por moda.","url":"design-guides.html#materials-finish","keywords":"Cobre, laminado y acabado: de dónde viene realmente el costo Las decisiones de cobre y laminado solo justifican su costo cuando cambian algo que te importa. FR-4 estándar con 1 oz de cobre es una buena base. Un laminado de alta Tg importa cuando la temperatura de ensamblaje u operación es exigente; Rogers o materiales de baja pérdida tienen sentido cuando la pérdida dieléctrica o la tolerancia de Dk limitan el rendimiento; el cobre pesado es para margen de corriente y térmico, no por moda. El acabado también es funcional. ENIG da pads planos para piezas de paso fino, HASL es económico y amigable con retrabajo, OSP tiene vida corta, la plata y el estaño por inmersión tienen sus propios cuidados y el oro duro es para dedos de borde y desgaste de contacto. Elige el acabado junto con el plan de ensamblaje y el entorno de campo. No añadas impedancia controlada si ninguna señal o plan de prueba la necesita. Revisa grosor dieléctrico y peso de cobre antes de estimar impedancia. Alinea el acabado con vida útil, ensamblaje de paso fino y desgaste de contactos."},{"kind":"section","cat":"Manual de campo ROENLYN / 01","title":"Qué resolver antes de enviar el Gerber","snippet":"Un prototipo no necesita todas las respuestas, pero necesita una pregunta declarada. ¿Esta construcción prueba firmware, encaje en caja, margen térmico, EMC o rendimiento de ensamblaje? Escríbelo. Eso determina si el stack-up debe ser conservador, si los puntos de prueba deben ser accesibles y cuánto retrabajo estás dispuesto a aceptar.","url":"design-guides.html#prototype-checklist","keywords":"Qué resolver antes de enviar el Gerber Un prototipo no necesita todas las respuestas, pero necesita una pregunta declarada. ¿Esta construcción prueba firmware, encaje en caja, margen térmico, EMC o rendimiento de ensamblaje? Escríbelo. Eso determina si el stack-up debe ser conservador, si los puntos de prueba deben ser accesibles y cuánto retrabajo estás dispuesto a aceptar. Antes de liberar, envía un paquete coherente: Gerber, taladrado, BOM, centroid, dibujo de stack-up, tabla de impedancia y notas de construcción. Revisa las etiquetas de revisión en cada archivo. Un desajuste entre Gerber y taladrado no es un problema de fábrica; es un riesgo del proyecto. La revisión debe ocurrir mientras la placa todavía es fácil de cambiar. Fija una revisión y elimina archivos viejos del zip. Muestra stack-up e impedancia objetivo en el dibujo de fabricación. Incluye alternativas y notas de no-montaje en el BOM. Reserva puntos de prueba para el primer prototipo si la prueba es un objetivo."},{"kind":"section","cat":"Manual de campo ROENLYN / 01","title":"De prototipo a producción sin una segunda sorpresa","snippet":"Pasar de prototipo a producción cambia la pregunta de «¿Funciona?» a «¿Funciona igual todas las veces?». Panelización, lote de material, grosor de máscara, compra de componentes y diseño de stencil pasan a formar parte de la definición del producto. Una placa que pasa en una línea rápida puede fallar cuando el panel está lleno o cambia la pieza.","url":"design-guides.html#prototype-to-production","keywords":"De prototipo a producción sin una segunda sorpresa Pasar de prototipo a producción cambia la pregunta de «¿Funciona?» a «¿Funciona igual todas las veces?». Panelización, lote de material, grosor de máscara, compra de componentes y diseño de stencil pasan a formar parte de la definición del producto. Una placa que pasa en una línea rápida puede fallar cuando el panel está lleno o cambia la pieza. Protege la configuración aprobada. Versiona juntos Gerber, BOM, stack-up y plan de prueba. Si se reemplaza una pieza, revisa huella, comportamiento térmico y firmware, y después actualiza la revisión. El re-spin más barato es el que evita una revisión DFM clara y un registro de cambios disciplinado. Fija una revisión dorada para construcciones repetidas. Acuerda panelización y puntos de prueba antes del volumen. Registra alternativas aprobadas de componentes y su impacto. Vuelve a ejecutar DFM cuando algo cambie."}]};

/* ROENLYN design-guide search — local, client-side, EN/ES index generated from the guide article. */
(function () {
  "use strict";
  var INDEX = window.RN_GUIDES_INDEX || {};
  var input = document.getElementById("guideSearch");
  var form = document.getElementById("guideSearchForm");
  var results = document.getElementById("guideSearchResults");
  if (!input || !form || !results) return;

  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  function norm(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function withParams(url) {
    var parts = String(url).split("#");
    var theme = document.documentElement.dataset.theme || "precision";
    var qs = "?theme=" + encodeURIComponent(theme) + "&lang=" + encodeURIComponent(lang());
    return parts[0] + qs + (parts[1] ? "#" + parts[1] : "");
  }
  function clear() {
    results.hidden = true;
    results.textContent = "";
    input.setAttribute("aria-expanded", "false");
  }
  function render() {
    var query = input.value.trim();
    if (!query) { clear(); return; }
    var terms = norm(query).split(/\s+/).filter(Boolean);
    var items = INDEX[lang()] || INDEX.en || [];
    var hits = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var hay = norm(it.title + " " + it.cat + " " + it.snippet + " " + it.keywords);
      var ok = terms.every(function (term) { return hay.indexOf(term) !== -1; });
      if (!ok) continue;
      var titleN = norm(it.title), catN = norm(it.cat), snippetN = norm(it.snippet);
      var score = 0;
      terms.forEach(function (term) {
        if (titleN.indexOf(term) !== -1) score += 5;
        if (catN.indexOf(term) !== -1) score += 2;
        if (snippetN.indexOf(term) !== -1) score += 1;
      });
      if (it.kind === "guide") score += 0.4;
      score -= Math.min(it.title.length, 90) * 0.001;
      hits.push({ it: it, score: score });
    }
    hits.sort(function (a, b) { return b.score - a.score; });
    hits = hits.slice(0, 10);
    results.textContent = "";
    if (!hits.length) {
      var empty = document.createElement("p");
      empty.className = "order-search-empty";
      empty.textContent = lang() === "es"
        ? "Sin resultados. Prueba 4 capas, stack-up, impedancia, ENIG o prototipo."
        : "No match yet. Try 4-layer, stack-up, impedance, ENIG or prototype.";
      results.appendChild(empty);
    } else {
      var head = document.createElement("p");
      head.className = "order-search-heading";
      head.textContent = (lang() === "es" ? "Resultados" : "Results") + " · " + hits.length;
      results.appendChild(head);
      hits.forEach(function (hit) {
        var a = document.createElement("a");
        a.className = "order-result";
        a.href = withParams(hit.it.url);
        var kind = document.createElement("span");
        kind.className = "order-result-kind";
        kind.textContent = hit.it.kind === "guide" ? (lang() === "es" ? "Guía completa" : "Full guide") : hit.it.cat;
        var title = document.createElement("strong");
        title.className = "order-result-title";
        title.textContent = hit.it.title;
        var desc = document.createElement("span");
        desc.className = "order-result-desc";
        desc.textContent = hit.it.snippet;
        a.appendChild(kind); a.appendChild(title); a.appendChild(desc);
        results.appendChild(a);
      });
    }
    results.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  input.addEventListener("input", render);
  var chips = document.querySelectorAll(".order-search-chip");
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener("click", function () {
      input.value = chip.textContent.trim();
      render();
      input.focus();
    });
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (input.value) { input.value = ""; clear(); } else { input.blur(); }
    }
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    render();
    var first = results.querySelector("a.order-result");
    if (first) window.location.href = first.href; else input.focus();
  });
  var langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.addEventListener("click", function () { window.setTimeout(render, 40); });
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".order-search-wrap")) clear();
  });
  clear();
})();
