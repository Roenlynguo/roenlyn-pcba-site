(() => {
  "use strict";

  const EN = {
    "meta.title": "ROENLYN | PCB Fabrication & SMT Assembly",
    "meta.description": "Explore ROENLYN PCB fabrication, SMT assembly, and box build capabilities, then request a quote.",
    "meta.capabilities.title": "Capabilities | ROENLYN",
    "meta.capabilities.description": "Explore ROENLYN PCB fabrication, SMT assembly, and testing & box build capabilities, then request a quote.",
    "meta.industries.title": "Industries | ROENLYN",
    "meta.industries.description": "ROENLYN builds PCB and PCBA solutions for industrial control, IoT and communication, and consumer and audio products.",
    "meta.quality.title": "Quality | ROENLYN",
    "meta.quality.description": "From incoming inspection to final QC, explore the quality checks ROENLYN builds into every PCB and PCBA order.",
    "meta.company.title": "Company | ROENLYN",
    "meta.company.description": "Inside ROENLYN: our facility, team, and approach to PCB fabrication, component sourcing, and SMT assembly.",
    "meta.faq.title": "Frequently Asked Questions | ROENLYN",
    "meta.faq.description": "Straight answers on PCB and PCBA pricing, lead times, prototyping, files, quality and shipping from the ROENLYN team.",
    "a11y.skip": "Skip to main content",
    "topbar.note": "ROENLYN · From bare board to finished product",
    "nav.capabilities": "Capabilities",
    "nav.industries": "Industries",
    "nav.quality": "Quality",
    "nav.company": "Company",
    "nav.faq": "FAQ",
    "nav.how": "How It Works",
    "nav.quote": "Get a quote",
    "nav.homeLabel": "ROENLYN — Home",
    "nav.primaryLabel": "Primary navigation",
    "nav.mobileLabel": "Mobile navigation",
    "nav.langSwitch": "Switch to Spanish",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",
    "hero.eyebrow": "PCB fabrication · SMT assembly · Box build",
    "hero.title1": "From bare board",
    "hero.title2": "to finished",
    "hero.title3": "product.",
    "hero.body": "ROENLYN manufactures PCBs, sources components, and assembles electronics under one roof — so your team can move from prototype to production without the handoffs.",
    "hero.quote": "Request a quote",
    "hero.explore": "Explore capabilities",
    "hero.proof1": "Factory-direct pricing",
    "hero.proof2": "Free DFM review",
    "hero.proof3": "IPC Class 2/3",
    "hero.boardAlt": "Blue industrial control circuit board with connectors and heatsink",
    "hero.panelKicker": "In-house, end to end",
    "hero.stampLabel": "AOI coverage",
    "hero.panelTitle": "One partner. Every step.",
    "hero.spec1": "Fabrication",
    "hero.spec2": "Assembly",
    "hero.spec3": "Testing",
    "stats.aria": "Company at a glance",
    "stats.facility": "Production facility",
    "stats.smt": "SMT lines",
    "stats.countries": "Countries served",
    "stats.aoi": "AOI coverage on SMT",
    "trust.label": "Quality systems:",
    "cap.eyebrow": "What we do",
    "cap.title": "Six capabilities. One accountable team.",
    "cap.intro": "Keep development, purchasing, and production in sync with a manufacturing partner that handles the whole build.",
    "cap.01.title": "PCB Fabrication",
    "cap.01.body": "Rigid, flex, and rigid-flex boards — from quick-turn prototypes to repeat production.",
    "cap.01.spec1": "2–32 layers",
    "cap.01.spec2": "HDI, rigid-flex & heavy copper",
    "cap.01.spec3": "Controlled impedance to ±5%",
    "cap.01.cta": "Get a PCB quote",
    "cap.02.title": "SMT Assembly",
    "cap.02.body": "Fine-pitch placement with in-line inspection at every critical step.",
    "cap.02.spec1": "8M placements per day",
    "cap.02.spec2": "01005 passives to fine-pitch BGA",
    "cap.02.spec3": "AOI and X-ray inspection",
    "cap.02.cta": "Get an assembly quote",
    "cap.03.title": "Testing & Inspection",
    "cap.03.body": "Electrical and functional tests catch defects before the assembly leaves the floor.",
    "cap.03.spec1": "ICT and functional testing",
    "cap.03.spec2": "Flying probe & X-ray inspection",
    "cap.03.spec3": "Test reports & traceability",
    "cap.03.cta": "Plan your test strategy",
    "ind.eyebrow": "Where we build",
    "ind.title": "Engineered for the products you're shipping next.",
    "ind.intro": "Different boards. Different demands. We tune materials, process, and inspection to the job.",
    "ind.01.tag": "01 / Industrial",
    "ind.01.title": "Industrial Control",
    "ind.01.lead": "Reliability that holds up shift after shift.",
    "ind.01.body": "Motion controllers, PLCs, and motor drives built for heat, vibration, and long service life.",
    "ind.01.spec1": "Heavy copper up to 12 oz",
    "ind.01.spec2": "−40 to +125°C operating range",
    "ind.01.spec3": "High-Tg FR-4 and polyimide options",
    "ind.01.cta": "Discuss an industrial board",
    "ind.01.alt": "Green industrial PCI circuit board with gold edge connector",
    "ind.02.tag": "02 / IoT & Communication",
    "ind.02.title": "IoT & Communication",
    "ind.02.lead": "Small form factor. Strong connection.",
    "ind.02.body": "Wireless modules, gateways, and sensor nodes with the RF performance your certification team expects.",
    "ind.02.spec1": "Rigid-flex up to 8 layers",
    "ind.02.spec2": "RF impedance control to ±5%",
    "ind.02.spec3": "Rogers + FR-4 hybrid stack-ups",
    "ind.02.cta": "Discuss an IoT board",
    "ind.02.alt": "Green GSM and STM32 wireless communication circuit board",
    "ind.03.tag": "03 / Consumer & Audio",
    "ind.03.title": "Consumer & Audio",
    "ind.03.lead": "From first build to full volume.",
    "ind.03.body": "HDI and mixed-technology assemblies for smart-home, audio, and connected consumer products.",
    "ind.03.spec1": "Any-layer HDI with 75 µm microvias",
    "ind.03.spec2": "01005 passives and fine-pitch BGA",
    "ind.03.spec3": "High-volume production on 9 SMT lines",
    "ind.03.cta": "Discuss a consumer build",
    "ind.03.alt": "Red smart-home control circuit board with multiple connectors",
    "ind.more": "Also supporting automotive, medical, and energy programs. Ask us about the documentation your project needs.",
    "ind.moreCta": "Ask about your industry",
    "quality.eyebrow": "Quality, built in",
    "quality.title": "Checked at every step. Traceable to the last.",
    "quality.body": "Quality isn't a final inspection here. It's a chain of checks built into the line, with records that travel with your order.",
    "quality.chip1": "100% AOI",
    "quality.chip2": "3D SPI",
    "quality.chip3": "X-ray inspection",
    "quality.chip4": "IPC Class 2/3",
    "quality.step1.title": "Incoming inspection",
    "quality.step1.body": "Boards and components are checked for dimensions, date codes, and solderability.",
    "quality.step2.title": "Solder paste inspection",
    "quality.step2.body": "3D SPI measures paste volume and alignment before reflow.",
    "quality.step3.title": "AOI + X-ray",
    "quality.step3.body": "3D optical inspection on every board; X-ray for hidden BGA and QFN joints.",
    "quality.step4.title": "Electrical & functional test",
    "quality.step4.body": "ICT, flying probe, and custom functional fixtures validate the build.",
    "quality.step5.title": "Final QC & packing",
    "quality.step5.body": "Visual inspection, documentation, and export packing before dispatch.",
    "company.eyebrow": "Inside the factory",
    "company.title": "A real factory. A direct line to your team.",
    "company.body": "ROENLYN was built by manufacturing people, not traders. From our 45,000 m² facility, our engineers review your files, flag issues early, and keep your project moving.",
    "company.point1": "Free DFM review before you commit to production",
    "company.point2": "Direct access to process engineers",
    "company.point3": "One team from prototype through volume",
    "company.cta": "Talk to our team",
    "company.altMain": "Surface-mount production line inside the ROENLYN factory",
    "company.altLab": "Inspection workstation at the ROENLYN factory",
    "company.capMain": "SMT line · production floor",
    "company.capLab": "Inspection workstation",
    "company.badge1": "45,000 m² facility",
    "company.badge2": "Production floor",
    "process.nav": "How we work",
    "process.eyebrow": "How we work",
    "process.title": "A clear path from files to freight.",
    "process.intro": "No black boxes. You'll know what happens next, who owns it, and what we need from you.",
    "process.01.title": "Share your brief",
    "process.01.body": "Send Gerber, BOM, and quantities — or describe the idea if you're still at prototype stage.",
    "process.02.title": "DFM & quote",
    "process.02.body": "We review manufacturability and return a clear quotation, typically within 24 hours.",
    "process.03.title": "Approve & build",
    "process.03.body": "We confirm your stack-up, materials, and schedule, then release the build to the floor.",
    "process.04.title": "Test & ship",
    "process.04.body": "Each order leaves with the agreed test records, labels, and export paperwork.",
    "process.cta": "Start your RFQ",
    "faq.eyebrow": "FAQ",
    "faq.title": "Answers before you ask.",
    "faq.intro": "Still unsure about something? Send us the question with your files — we'd rather clarify early.",
    "faq.contactCta": "Ask a question",
    "faq.q1": "What do you need for a quote?",
    "faq.a1": "Gerber files, a BOM for assembly (Excel or CSV), pick-and-place data, quantities, and your target delivery date. If something isn't ready yet, send what you have and we'll guide you.",
    "faq.q2": "Do you support prototypes and volume production?",
    "faq.a2": "Yes. We build from single boards and low-volume prototypes through repeat production on 9 SMT lines.",
    "faq.q3": "Which PCB technologies can you manufacture?",
    "faq.a3": "Rigid, flex, and rigid-flex PCBs, HDI and controlled-impedance designs, high-layer-count boards, and heavy copper up to 12 oz.",
    "faq.q4": "How is quality verified?",
    "faq.a4": "Every board goes through 3D SPI, AOI, and electrical test. Hidden joints are checked with X-ray where required, and functional testing can be added to your build.",
    "faq.q5": "Where do you ship?",
    "faq.a5": "We export worldwide. Share your destination and delivery target with your RFQ so we can recommend the right shipping option.",
    "faq.q6": "Can you work from a partial package?",
    "faq.a6": "Often, yes. Send the files you have and tell us what's missing. Our engineers will confirm what is needed before quoting.",
    "cta.eyebrow": "Start a project",
    "cta.title": "Ready to build your next board?",
    "cta.body": "Send your files or tell us what you're working on. We'll reply with DFM feedback and a clear quotation within one business day.",
    "cta.button": "Request a quote",
    "footer.blurb": "PCB fabrication, SMT assembly, and box build — serving buyers and engineers worldwide.",
    "footer.explore": "Explore",
    "footer.styleLink": "Style directions",
    "footer.copyright": "© 2026 ROENLYN. All rights reserved.",
    "footer.backTop": "Back to top",
    "quote.eyebrow": "RFQ",
    "quote.title": "Request a quote",
    "quote.lede": "Share a few details and we'll send your request straight to our team.",
    "quote.close": "Close quote form",
    "quote.interest": "Starting point",
    "quote.name": "Name",
    "quote.namePlaceholder": "Your name",
    "quote.email": "Work email",
    "quote.company": "Company (optional)",
    "quote.companyPlaceholder": "Your company",
    "quote.service": "What do you need?",
    "quote.serviceTurnkey": "Turnkey PCB assembly",
    "quote.servicePcb": "PCB fabrication",
    "quote.serviceSmt": "SMT assembly",
    "quote.serviceBox": "Testing & box build",
    "quote.serviceOther": "Not sure yet",
    "quote.details": "Project details",
    "quote.detailsPlaceholder": "Layer count, quantity, timeline, target market…",
    "quote.fileNote": "Have Gerber or BOM files? Mention them here; we'll reply with the best way to send them.",
    "quote.required": "Required fields",
    "quote.cancel": "Cancel",
    "quote.send": "Send inquiry",
    "quote.sending": "Sending…",
    "quote.sentTitle": "Thank you — your inquiry has been received.",
    "quote.sentBody": "Your request has been sent to our team. We'll reply to your email address.",
    "quote.done": "Done",
    "quote.privacy": "Your details are sent to our team by email through FormSubmit and recorded in the class inquiry system so we can reply.",
    "quote.sendError": "We couldn't send your inquiry. Please check your connection and try again, or email 2039846245@qq.com directly.",
    "quote.emailSubject": "PCB / PCBA quote request from",
    "context.industrial": "Industrial control",
    "context.iot": "IoT & communication",
    "context.consumer": "Consumer & audio",
    "errors.summary": "Please check the highlighted fields.",
    "errors.name": "Enter your name.",
    "errors.email": "Enter a valid work email.",
    "errors.details": "Tell us a little about the project (at least 10 characters).",
    "sc.metaTitle": "Three visual directions | ROENLYN homepage concept",
    "sc.metaDescription": "Compare three visual directions for the ROENLYN export homepage: Precision Standard, Signal Dark, and Trade Ledger.",
    "sc.topNote": "Homepage concept · Style review",
    "sc.backHome": "Back to homepage",
    "sc.eyebrow": "Visual directions",
    "sc.title": "Three ways to show a factory you can trust.",
    "sc.intro": "Pick a direction to preview the full homepage in that style. Every direction uses the same content and interactions; only the visual language changes.",
    "sc.note": "Type stays deliberately simple in every direction: Arial Bold for headings and Arial Regular for copy. No webfont downloads.",
    "sc.directionA": "Direction A",
    "sc.directionB": "Direction B",
    "sc.directionC": "Direction C",
    "sc.badge": "Current preview",
    "sc.preview": "Preview homepage",
    "sc.keywordsLabel": "Mood",
    "sc.paletteLabel": "Palette",
    "sc.typeLabel": "Type",
    "sc.sigLabel": "Visual signature",
    "sc.whyLabel": "Why it fits",
    "sc.primary": "Primary",
    "sc.accent": "Accent",
    "sc.background": "Background",
    "sc.text": "Text",
    "sc.a.name": "Precision Standard",
    "sc.a.keywords": "Exact · Airy · Grounded · Reassuring",
    "sc.a.sig": "Swiss-style grid, hairline rules, 10–12 px corners, and flat white panels. The blue board sits on a deep navy stage; copper details appear only where they help orientation. Motion stays quiet: short fades and link shifts.",
    "sc.a.why": "Feels like a well-run factory: calm, exact, and easy for an overseas buyer to scan in seconds.",
    "sc.a.typeHeading": "Arial Bold — tight, declarative headlines",
    "sc.a.typeBody": "Arial Regular — airy, readable body copy",
    "sc.a.alt": "Homepage preview in the Precision Standard direction",
    "sc.b.name": "Signal Dark",
    "sc.b.keywords": "Engineered · Bold · Luminous · Technical",
    "sc.b.sig": "Dark, rounded bento panels with lime signal accents and a circuit-orbit backdrop. Oversized heavy headings, pill buttons, glowing board edges, and spec chips that feel like a live control interface.",
    "sc.b.why": "Turns dense engineering capability into a confident technology brand for buyers comparing advanced suppliers.",
    "sc.b.typeHeading": "Arial Bold — oversized, tightly tracked",
    "sc.b.typeBody": "Arial Regular — restrained supporting copy",
    "sc.b.alt": "Homepage preview in the Signal Dark direction",
    "sc.c.name": "Trade Ledger",
    "sc.c.keywords": "Warm · Editorial · Pragmatic · Global",
    "sc.c.sig": "Warm paper tones, ink-green borders, 2–3 px corners, offset print shadows, dashed ledger rules, and an orange cargo-stamp accent. The hero becomes a shipping label with barcode details and a stamped AOI mark.",
    "sc.c.why": "Makes a PCB factory feel approachable and export-ready — like a partner who handles the paperwork as carefully as the boards.",
    "sc.c.typeHeading": "Arial Bold — editorial scale, ink-like contrast",
    "sc.c.typeBody": "Arial Regular — bookish, measured lines",
    "sc.c.alt": "Homepage preview in the Trade Ledger direction",
    "sc.compareTitle": "One content system. Three visual languages.",
    "sc.compareBody": "All three previews share the same sections, copy, Spanish translation, quote flow, and responsive layout. Use a card's preview button to open that homepage, then return through “Style directions” in the footer.",
    "sc.footerLeft": "ROENLYN · Homepage concept",
    "sc.footerRight": "Company facts and images are provided by the site owner.",
    "explore.eyebrow": "Go deeper",
    "explore.title": "One site. Five ways to see how we build.",
    "explore.intro": "The homepage gives you the overview. Each dedicated page opens the drawer on the details — specifications, equipment, sectors and answers.",
    "explore.cta": "Open page",
    "explore.capabilities.title": "Six disciplines, one floor",
    "explore.capabilities.text": "Fabrication, assembly, soldering, coating, testing and box build — plus the numbers behind them.",
    "explore.industries.title": "Eight sectors, tuned differently",
    "explore.industries.text": "What changes for industrial, telecom, IoT, audio, automotive, medical, energy and aerospace builds.",
    "explore.quality.title": "The proof behind the promise",
    "explore.quality.text": "Inside the inspection stack, the standards we work to and the records that ship with your order.",
    "explore.company.title": "The people and the floor",
    "explore.company.text": "Capacity, factory zones, principles and the footprint behind 60+ export markets.",
    "explore.faq.title": "A clearer starting line",
    "explore.faq.text": "RFQ file list, lead-time questions, a plain-language glossary and the details buyers ask us most.",
    "cap.04.title": "Through-Hole & Soldering",
    "cap.04.body": "Mixed-technology builds that bring connectors, power parts and fine-pitch SMT together.",
    "cap.04.spec1": "Wave & selective soldering",
    "cap.04.spec2": "Hand soldering & rework",
    "cap.04.spec3": "Press-fit connectors",
    "cap.04.cta": "Talk through your mixed build",
    "cap.05.title": "Conformal Coating & Cleaning",
    "cap.05.body": "Protect the assembly from moisture, dust, chemicals and the wear of service life.",
    "cap.05.spec1": "Acrylic, silicone & urethane coatings",
    "cap.05.spec2": "Selective or full coating",
    "cap.05.spec3": "Ultrasonic & DI-water cleaning",
    "cap.05.cta": "Protect your assembly",
    "cap.06.title": "Component Sourcing & Box Build",
    "cap.06.body": "One accountable partner for the bill of materials and the finished unit.",
    "cap.06.spec1": "BOM review & component sourcing",
    "cap.06.spec2": "Kitting & alternate-part validation",
    "cap.06.spec3": "Cable, enclosure & final assembly",
    "cap.06.cta": "Get a turnkey quote",
    "capspec.eyebrow": "Technical snapshot",
    "capspec.title": "The numbers behind your build.",
    "capspec.intro": "A quick reference for the envelopes we work in. Send your stack-up or assembly files and our engineers will confirm the exact process for your design.",
    "capspec.fab.title": "PCB fabrication",
    "capspec.fab.lede": "From a two-layer control board to a high-density or heavy-copper build.",
    "capspec.fab1.t": "2–32 layers",
    "capspec.fab1.d": "Quick-turn two-layer boards through complex high-layer backplanes.",
    "capspec.fab2.t": "HDI & microvias",
    "capspec.fab2.d": "Laser-drilled 75 µm microvias, stacked or staggered, with via-in-pad options.",
    "capspec.fab3.t": "Heavy copper",
    "capspec.fab3.d": "Up to 12 oz copper for power distribution, busbar replacement and thermal management.",
    "capspec.fab4.t": "Controlled impedance",
    "capspec.fab4.d": "±5% tolerance, TDR-verified, for single-ended and differential pairs.",
    "capspec.fab5.t": "Materials",
    "capspec.fab5.d": "Standard and high-Tg FR-4, polyimide, Rogers high-frequency laminates and metal-core.",
    "capspec.fab6.t": "Surface finishes",
    "capspec.fab6.d": "ENIG, HASL, OSP, immersion silver or tin, and hard gold for edge fingers.",
    "capspec.asm.title": "SMT & assembly",
    "capspec.asm.lede": "High-speed placement, mixed-technology soldering and test under one roof.",
    "capspec.asm1.t": "01005 to fine-pitch BGA",
    "capspec.asm1.d": "Passives down to 01005 plus BGA, QFN, QFP and PoP packages.",
    "capspec.asm2.t": "8M placements per day",
    "capspec.asm2.d": "Nine SMT lines combining high-speed placement with rapid changeover.",
    "capspec.asm3.t": "100% AOI coverage",
    "capspec.asm3.d": "3D solder paste inspection before reflow, then 3D AOI on every SMT board.",
    "capspec.asm4.t": "X-ray & electrical test",
    "capspec.asm4.d": "Digital X-ray for hidden joints, plus flying probe or ICT per build.",
    "capspec.asm5.t": "Soldering & protection",
    "capspec.asm5.d": "Lead-free reflow, wave, selective and hand soldering; conformal coating and potting.",
    "capspec.asm6.t": "Box build & packing",
    "capspec.asm6.d": "Final assembly, labeling and export-ready packing for the finished unit.",
    "capsmodel.eyebrow": "Choose your route",
    "capsmodel.title": "From first article to repeat production.",
    "capsmodel.intro": "Start where you are. We scale the process, inspection and paperwork to match the stage of your product.",
    "capsmodel.1.title": "Prototype & NPI",
    "capsmodel.1.body": "Validate the design with quick-turn samples and engineering feedback before committing to volume.",
    "capsmodel.1.b1": "DFM review before tooling",
    "capsmodel.1.b2": "Small-batch builds for design validation",
    "capsmodel.1.b3": "First-article inspection feedback",
    "capsmodel.1.cta": "Start a prototype",
    "capsmodel.2.title": "Pilot & mid-volume",
    "capsmodel.2.body": "Repeatable builds for product launches, field trials and specialist equipment.",
    "capsmodel.2.b1": "Dedicated stencils and test fixtures",
    "capsmodel.2.b2": "BOM kitting and qualified alternates",
    "capsmodel.2.b3": "Same process controls run after run",
    "capsmodel.2.cta": "Plan a pilot build",
    "capsmodel.3.title": "Volume production",
    "capsmodel.3.body": "Repeatable output on nine SMT lines, with inspection and traceability built into every step.",
    "capsmodel.3.b1": "High-speed placement up to 8M per day",
    "capsmodel.3.b2": "100% AOI and electrical test",
    "capsmodel.3.b3": "Traceable records and export-ready packing",
    "capsmodel.3.cta": "Scale your build",
    "sector.eyebrow": "Across the economy",
    "sector.title": "Eight sectors. Eight different sets of demands.",
    "sector.intro": "The same factory floor, tuned differently for each product environment. Here is what changes by sector.",
    "sector.1.title": "Industrial control",
    "sector.1.body": "PLCs, servo drives, HMIs, DIN-rail modules and industrial gateways built for heat, vibration and long service.",
    "sector.1.tag": "Heavy copper · -40 to +125°C · High-Tg",
    "sector.2.title": "Telecom & 5G",
    "sector.2.body": "AAUs, baseband units, optical line cards and data-center switches where signal integrity is everything.",
    "sector.2.tag": "32 layers · Back-drilling · Low-loss laminates",
    "sector.3.title": "IoT & communication",
    "sector.3.body": "Sensor nodes, wireless gateways, wearables and cellular modules that need to do more in less space.",
    "sector.3.tag": "Rigid-flex to 8L · 75 µm vias · Rogers hybrid",
    "sector.4.title": "Consumer & audio",
    "sector.4.body": "Smart-home devices, audio systems, wearables and set-top boxes moving from first build to full volume.",
    "sector.4.tag": "Any-layer HDI · 01005 placement · High-volume SMT",
    "sector.5.title": "Automotive",
    "sector.5.body": "Engine control units, ADAS, infotainment and power modules with automotive-grade documentation.",
    "sector.5.tag": "IATF 16949 · PPAP & IMDS documentation",
    "sector.6.title": "Medical",
    "sector.6.body": "Patient monitors, diagnostic equipment and medical device electronics requiring clean processes and full traceability.",
    "sector.6.tag": "Serialization · Clean processes · Traceable records",
    "sector.7.title": "Energy",
    "sector.7.body": "Solar inverters, EV chargers, battery management systems and LED drivers that handle high voltage and current.",
    "sector.7.tag": "High voltage · Heavy copper · Metal-core",
    "sector.8.title": "Aerospace & defense",
    "sector.8.body": "High-reliability electronics for harsh, mission-critical environments where documentation matters as much as the board.",
    "sector.8.tag": "High-reliability soldering · Conformal coating · Extended-temperature testing",
    "press.eyebrow": "Design pressures",
    "press.title": "Four pressures we solve before they reach your line.",
    "press.intro": "Most hard problems in electronics come down to heat, speed, size or time in service. Our answer usually starts with the stack-up.",
    "press.responseLabel": "Our engineering response",
    "press.1.title": "Heat with nowhere to go",
    "press.1.problem": "Power-dense products pack more current into smaller enclosures, often with no room for a fan.",
    "press.1.response": "Heavy copper planes up to 12 oz, thermal via arrays, metal-core laminates and aluminium-backed options.",
    "press.2.title": "Gigabit signals on a thin margin",
    "press.2.problem": "At high speed, a small impedance shift or an unused via stub can close the eye of the signal.",
    "press.2.response": "Low-loss laminates, ±5% impedance control with TDR verification and back-drilling on high-speed via transitions.",
    "press.3.title": "Smaller with every revision",
    "press.3.problem": "Each generation adds functions while the enclosure keeps shrinking. The layout has to become denser without making assembly fragile.",
    "press.3.response": "Any-layer HDI with 75 µm laser microvias, 01005 placement and rigid-flex constructions up to eight layers.",
    "press.4.title": "Built to last a decade",
    "press.4.problem": "Vibration, humidity, thermal cycling and contamination all find the weakest joint eventually.",
    "press.4.response": "High-Tg FR-4 or polyimide, conformal coating, X-ray inspection and traceable lot records.",
    "qmetrics.aria": "Quality at a glance",
    "qmetrics.1.label": "AOI coverage on all SMT lines",
    "qmetrics.2.label": "Independent checks before shipment",
    "qmetrics.3.label": "Boards sampled per batch for X-ray",
    "qmetrics.4.label": "Electrical test coverage on delivered boards",
    "qstack.eyebrow": "The inspection stack",
    "qstack.title": "Different defects need different eyes.",
    "qstack.intro": "SPI, AOI, X-ray, electrical test and functional fixtures work as one chain of evidence — not a final gamble.",
    "qstack.1.title": "3D solder paste inspection",
    "qstack.1.body": "Inline SPI checks paste volume, height, area and alignment on every pad after printing. Out-of-spec prints are cleaned and reprinted before reflow.",
    "qstack.1.tag": "Every print",
    "qstack.2.title": "3D automated optical inspection",
    "qstack.2.body": "After reflow, inline AOI checks component presence, polarity, alignment, tombstoning and solder joints on every SMT board.",
    "qstack.2.tag": "100% of SMT boards",
    "qstack.3.title": "Digital X-ray",
    "qstack.3.body": "X-ray looks beneath BGA and QFN packages to analyse hidden bridges, voids and solder ball shape. Sampling starts at five boards per batch.",
    "qstack.3.tag": "≥5 boards per batch",
    "qstack.4.title": "Flying probe test",
    "qstack.4.body": "A four-head flying probe checks opens, shorts and component values without fixture tooling — a natural fit for prototypes and quick-turn builds.",
    "qstack.4.tag": "Fixture-free",
    "qstack.5.title": "In-circuit test",
    "qstack.5.body": "Fixture-based ICT verifies opens, shorts, resistor and capacitor values, diode orientation and basic IC connectivity, with pass/fail logging per board.",
    "qstack.5.tag": "Up to 3,072 test points",
    "qstack.6.title": "Functional test",
    "qstack.6.body": "Custom fixtures and test scripts simulate operating conditions: power-up, signal integrity, firmware loading and system-level behaviour.",
    "qstack.6.tag": "Built around your product",
    "qstack.note": "The inspection plan is matched to your board: not every build needs every test, but every test result is recorded.",
    "qstd.eyebrow": "Standards & compliance",
    "qstd.title": "The rules behind the records.",
    "qstd.intro": "We work to recognised international standards so your quality team can audit the result, not just take our word for it.",
    "qstd.1.name": "Quality management",
    "qstd.1.body": "A documented quality system covering fabrication, assembly, testing and shipment.",
    "qstd.2.name": "Automotive quality",
    "qstd.2.body": "Process controls for automotive programs, with PPAP and IMDS documentation available.",
    "qstd.3.name": "PCB safety recognition",
    "qstd.3.body": "For end products that require UL component recognition for the fabricated board.",
    "qstd.4.name": "Workmanship and acceptability",
    "qstd.4.body": "We work to IPC-A-600, IPC-6012, IPC-A-610 and J-STD-001 criteria, with Class 3 available for high-reliability builds.",
    "qstd.5.name": "Environmental management",
    "qstd.5.body": "Lead-free processing, waste controls and energy-conscious operations across the facility.",
    "qstd.6.name": "Restricted substances",
    "qstd.6.body": "Lead-free assembly lines and material declaration reports available per board.",
    "qstd.note": "Certificates and their scope depend on the specific product and program. Ask us which documents apply before you place your order.",
    "qtrace.eyebrow": "The paper trail",
    "qtrace.title": "Proof that travels with the product.",
    "qtrace.body": "Quality is not only what we inspect. It is what we can show you afterwards. Documentation can be packed with each shipment so your quality team receives the evidence it needs.",
    "qtrace.1.title": "Serialized traceability",
    "qtrace.1.body": "Boards can be serialized and tracked through production, with digital inspection records kept for the lot.",
    "qtrace.2.title": "First-article & inspection reports",
    "qtrace.2.body": "Dimensional, visual and sample results documented for the build.",
    "qtrace.3.title": "Material declarations",
    "qtrace.3.body": "Material and finish information for the parts and processes used on your board.",
    "qtrace.4.title": "Test logs & certificate of conformance",
    "qtrace.4.body": "Electrical and functional test results, pass/fail records and shipping documents ready for your quality file.",
    "cstats.eyebrow": "At a glance",
    "cstats.title": "Capacity you can count on.",
    "cstats.intro": "The people, floor space and equipment behind every order — and the reach they support.",
    "cstats.1.label": "Production facility",
    "cstats.2.label": "SMT lines",
    "cstats.3.label": "DIP lines",
    "cstats.4.label": "Team members",
    "cstats.5.label": "Countries served",
    "cstats.6.label": "SMT placements per day",
    "cstats.note": "Serving buyers and engineers across North America, Asia Pacific, the Middle East & Africa and South America.",
    "ctour.eyebrow": "Inside the facility",
    "ctour.title": "Four zones. One continuous line of sight.",
    "ctour.intro": "Each stage has its own discipline and hands clean data to the next, so nothing gets lost between departments.",
    "ctour.1.title": "Fabrication engineering",
    "ctour.1.body": "DFM review, stack-up planning, tooling and panelization before the first copper layer is etched.",
    "ctour.2.title": "SMT & DIP production",
    "ctour.2.body": "Nine SMT lines and four DIP lines for high-speed placement, wave, selective and hand soldering.",
    "ctour.3.title": "Inspection & test",
    "ctour.3.body": "3D SPI, AOI, X-ray, flying probe, ICT and functional fixtures under one quality team.",
    "ctour.4.title": "Coating, box build & fulfillment",
    "ctour.4.body": "Conformal coating, potting, ultrasonic cleaning, final assembly and export-ready packing.",
    "cvalues.eyebrow": "How we work",
    "cvalues.title": "Principles we don't route around.",
    "cvalues.intro": "The habits behind every quotation, build and shipment.",
    "cvalues.1.title": "Inspect before shipment",
    "cvalues.1.body": "Every board is reviewed and tested. We would rather find the problem here than let it reach your production line.",
    "cvalues.2.title": "Own the whole build",
    "cvalues.2.body": "From fabrication and components to finished assemblies, responsibility stays with one team.",
    "cvalues.3.title": "Share the data",
    "cvalues.3.body": "Clear DFM feedback, test results and status updates, in plain language and on schedule.",
    "cvalues.4.title": "Keep improving",
    "cvalues.4.body": "We track quality data, close corrective actions and keep updating our process technology.",
    "faq.g1": "Quotes & orders",
    "faq.g2": "Fabrication & assembly",
    "faq.g3": "Quality & testing",
    "faq.g4": "Shipping & support",
    "faq.q7": "How quickly will I hear back after sending my request?",
    "faq.a7": "We normally respond with DFM feedback and a quotation within one business day. Complex or incomplete packages may need one follow-up question before we can quote accurately.",
    "faq.q8": "Can you source components for my BOM?",
    "faq.a8": "Yes. Send your BOM and we will review availability, propose qualified alternates where needed and prepare a turnkey quotation that includes kitting.",
    "faq.q9": "What file formats do you accept?",
    "faq.a9": "Gerber (RS-274X) or ODB++ for fabrication, Excellon drill files, a BOM in Excel or CSV, and pick-and-place data for assembly. If you only have a partial package, send what is available and we will tell you what is missing.",
    "faq.q10": "Which materials and surface finishes are available?",
    "faq.a10": "Standard and high-Tg FR-4, polyimide, Rogers high-frequency laminates and metal-core boards are available. Common finishes include ENIG, HASL, OSP, immersion silver, immersion tin and hard gold for edge connectors.",
    "faq.q11": "Can you build heavy-copper or controlled-impedance boards?",
    "faq.a11": "Yes. Heavy copper is available up to 12 oz, and controlled-impedance designs can be verified to ±5%. Share your stack-up targets and we will confirm the construction before production.",
    "faq.q12": "What is the smallest component you can place?",
    "faq.a12": "Our SMT lines place passives down to 01005 and fine-pitch BGA, QFN, QFP and PoP packages. Tell us your densest placement and we will confirm the stencil and inspection plan.",
    "faq.q13": "Do you provide X-ray, in-circuit and functional testing?",
    "faq.a13": "Yes. Digital X-ray is used for hidden BGA and QFN joints; flying probe and fixture-based ICT check opens, shorts and component values; custom fixtures can exercise the assembly under real operating conditions.",
    "faq.q14": "Will I receive inspection or test records?",
    "faq.a14": "Yes. Test results, inspection records, material declarations and a certificate of conformance can be supplied with your order. Tell us at RFQ stage which documents your quality team requires.",
    "faq.q15": "What happens after I approve a quotation?",
    "faq.a15": "We confirm the final stack-up, bill of materials, test plan and delivery schedule, then release the build to production. You receive status updates at the agreed checkpoints.",
    "faq.q16": "How are finished assemblies protected for shipment?",
    "faq.a16": "Boards are packed with the agreed protection — ESD-safe bags, moisture-barrier packing, trays or custom inserts — and labels, quantity and shipping documents are checked before dispatch.",
    "rfqkit.eyebrow": "Make your RFQ count",
    "rfqkit.title": "Send these four things. Get a sharper answer.",
    "rfqkit.intro": "You do not need a finished package to start the conversation, but these files make the first engineering review much faster.",
    "rfqkit.1.title": "Gerber & drill files",
    "rfqkit.1.body": "Copper layers, solder mask, silkscreen, board outline and hole data.",
    "rfqkit.2.title": "Bill of materials",
    "rfqkit.2.body": "Part numbers, quantities, reference designators and approved alternates.",
    "rfqkit.3.title": "Pick-and-place data",
    "rfqkit.3.body": "Centroid data for every placed part: reference, X/Y position, rotation and side.",
    "rfqkit.4.title": "Build notes",
    "rfqkit.4.body": "Layer count, finish, impedance targets, quantities, testing needs and target delivery date.",
    "rfqkit.note": "Missing something? Send what you have. Our engineers will tell you exactly what else is needed before quoting.",
    "gloss.eyebrow": "Plain-language glossary",
    "gloss.title": "Six terms you will meet on your quote.",
    "gloss.intro": "A quick decoder for first-time buyers — no engineering degree required.",
    "gloss.dfm.name": "Design for Manufacturing",
    "gloss.dfm.body": "A review that checks whether the design can be built reliably and economically before production begins.",
    "gloss.gerber.name": "Gerber files",
    "gloss.gerber.body": "The industry-standard set of files describing each copper, mask, silkscreen and outline layer.",
    "gloss.bom.name": "Bill of Materials",
    "gloss.bom.body": "The list of every component, its reference designator, quantity and part number.",
    "gloss.cpl.name": "Component placement list",
    "gloss.cpl.body": "Also called pick-and-place or centroid data. It tells the assembly line where every part goes and how it is rotated.",
    "gloss.aoi.name": "Automated Optical Inspection",
    "gloss.aoi.body": "Cameras compare assembled boards with a reference to catch missing, misaligned or badly soldered parts.",
    "gloss.ipc.name": "IPC Class 2 / 3",
    "gloss.ipc.body": "IPC standards define what counts as an acceptable board. Class 2 covers dedicated service electronics; Class 3 adds stricter criteria for high-reliability use.",
    "faqh.eyebrow": "Support · Knowledge base",
    "faqh.title": "Frequently Asked Questions",
    "faqh.lede": "The questions buyers and engineers ask us most — answered straight, from first quote to final shipment.",
    "faqh.fact1": "direct answers",
    "faqh.fact2": "accountable team",
    "faqh.fact3": "business day for a typical quote",
    "faqh.navAria": "FAQ topics",
    "faqh.railTitle": "On this page",
    "faqh.toc1": "Cost & budget",
    "faqh.toc2": "Quote turnaround",
    "faqh.toc3": "Prototypes & volume",
    "faqh.toc4": "Files & DFM",
    "faqh.toc5": "Capabilities",
    "faqh.toc6": "Quality & testing",
    "faqh.toc7": "Shipping & freight",
    "faqh.toc8": "Starting from an idea",
    "faqh.asideTitle": "Prefer a human?",
    "faqh.asideBody": "Have a drawing, a BOM or just a question? Send it over. We'll answer with practical engineering feedback, not a sales pitch.",
    "faqh.asideCta": "Ask our engineers",
    "faqh.q1": "How much will my PCB or PCBA project cost?",
    "faqh.a1": "There is no single list price. Cost depends on board size and layers, materials and finish, order quantity, component count, assembly complexity and the testing you need. Send what you have and we'll return a clear, detailed quotation with its assumptions spelled out.",
    "faqh.q2": "How quickly will I get a quote?",
    "faqh.a2": "We normally respond with DFM feedback and a clear quotation within one business day. If the package is complex or incomplete, we'll ask one focused follow-up question rather than guess.",
    "faqh.q3": "Can you build prototypes as well as volume orders?",
    "faqh.a3": "Both. We take projects from single boards and low-volume prototypes through repeat production on 9 SMT lines — so you don't have to switch partners when the design is ready to scale.",
    "faqh.q4": "What files do I need for an accurate quote?",
    "faqh.a4": "For bare-board fabrication: Gerber and drill files. For assembly: a BOM, pick-and-place data and build notes. If something is still missing, send the partial package and tell us what's on the way; our engineers will confirm what is needed before quoting.",
    "faqh.q5": "Which PCB and assembly technologies can you handle?",
    "faqh.a5": "Rigid, flex and rigid-flex PCBs; HDI, high-layer-count and controlled-impedance designs; heavy copper up to 12 oz. On the assembly side: SMT, through-hole, component sourcing, conformal coating, testing and box build.",
    "faqh.q6": "How do you verify quality?",
    "faqh.a6": "Every board goes through 3D SPI, AOI and electrical test. X-ray inspection is added where joints are hidden, and functional testing can be included. Each order leaves with the agreed test records and traceability documents.",
    "faqh.q7": "Where do you ship, and how is freight calculated?",
    "faqh.a7": "We export worldwide. Freight depends on destination, packed weight and dimensions, speed and service. Share your delivery target with your RFQ and we'll include the right option; orders leave with export-ready packing, labels and paperwork.",
    "faqh.q8": "I only have an idea or a partial package — can you still help?",
    "faqh.a8": "Yes. Tell us what you're building, your target quantity and timeline, and send the sketches or files you have. We'd rather clarify early than have you wait for a perfect package; our engineers will tell you what's missing and what happens next.",
    "faqh.ctaEyebrow": "Still have a question?",
    "faqh.ctaTitle": "Ask us directly. We answer with engineering.",
    "faqh.ctaBody": "Send your question, your files, or both. We'll come back with DFM feedback and a clear quotation within one business day.",
    "faqh.ctaButton": "Contact us",
    "faqh.ctaAlt": "See the six-step process",
    "meta.how.title": "How It Works | ROENLYN",
    "meta.how.description": "From inquiry to shipment: see the six clear steps ROENLYN takes to turn your PCB or PCBA brief into a delivered order.",
    "how.eyebrow": "From inquiry to shipment",
    "how.title": "How It Works",
    "how.lede": "Six clear steps from your first message to freight. No black boxes — you'll know what happens next, who owns it, and what we need from you.",
    "how.stat1": "clear steps",
    "how.stat2": "accountable team",
    "how.stat3": "black boxes",
    "how.routeEyebrow": "The route",
    "how.routeTitle": "Six steps. One straight route to your delivered board.",
    "how.routeIntro": "Here is who does what at each stop — and what you can expect before you commit to production.",
    "how.s1.actor": "You start",
    "how.s1.title": "Inquiry",
    "how.s1.body": "Tell us what you need in the quote form: your target quantity, timeline and the files you already have.",
    "how.s2.actor": "We review",
    "how.s2.title": "Quotation",
    "how.s2.body": "Our engineers review the package for manufacturability and return DFM feedback with a clear quotation, typically within one business day.",
    "how.s3.actor": "We build",
    "how.s3.title": "Prototyping",
    "how.s3.body": "We build a prototype to the agreed specification so the design, process and fit can be checked before you commit to volume.",
    "how.s4.actor": "You approve",
    "how.s4.title": "Confirmation",
    "how.s4.body": "You approve the stack-up, materials, quantity, schedule and commercial terms; we lock the manufacturing file and release it to production.",
    "how.s5.actor": "We manufacture",
    "how.s5.title": "Production",
    "how.s5.body": "Our floor fabricates the boards, sources components, assembles, solders, tests and inspects the build under one roof.",
    "how.s6.actor": "We deliver",
    "how.s6.title": "Shipping",
    "how.s6.body": "After final QC, we pack with the agreed test records, labels and export paperwork, then hand off to your forwarder or ship worldwide.",
    "how.timeEyebrow": "Timing, without the guesswork",
    "how.timeTitle": "How long will it take?",
    "how.timeLede": "We only quote what we can stand behind. Your exact schedule is written into the quotation, so you can plan around a real date.",
    "how.time1Label": "Quotation",
    "how.time1Body": "DFM feedback and a clear quote, normally within one business day.",
    "how.time2Label": "Prototype & production",
    "how.time2Body": "Your exact lead time is confirmed in the quotation. It depends on complexity, materials, quantity, testing and the schedule we agree.",
    "how.time3Label": "Shipping",
    "how.time3Body": "Transit time is quoted for your destination and chosen freight service, so there are no surprises once production is complete.",
    "how.ctaEyebrow": "Ready for step one?",
    "how.ctaTitle": "Start with a brief. We'll take it from there.",
    "how.ctaBody": "Tell us what you're building and share the files you have. Our engineers will handle the next step: a clear, manufacturable path to your board.",
    "how.ctaButton": "Get a Quote",
    "how.ctaAlt": "Read the FAQ"
  };

  const ES = {
    "meta.title": "ROENLYN | Fabricación de PCB y ensamblaje SMT",
    "meta.description": "Descubre las capacidades de fabricación de PCB, ensamblaje SMT y montaje final de ROENLYN y solicita una cotización.",
    "meta.capabilities.title": "Capacidades | ROENLYN",
    "meta.capabilities.description": "Descubre las capacidades de fabricación de PCB, ensamblaje SMT, pruebas y montaje final de ROENLYN y solicita una cotización.",
    "meta.industries.title": "Industrias | ROENLYN",
    "meta.industries.description": "ROENLYN fabrica soluciones de PCB y PCBA para control industrial, IoT y comunicación, y productos de consumo y audio.",
    "meta.quality.title": "Calidad | ROENLYN",
    "meta.quality.description": "Desde la inspección de entrada hasta el control de calidad final, descubre los controles que ROENLYN integra en cada pedido de PCB y PCBA.",
    "meta.company.title": "Empresa | ROENLYN",
    "meta.company.description": "Conoce ROENLYN: nuestras instalaciones, el equipo y nuestro enfoque de fabricación de PCB, procura de componentes y ensamblaje SMT.",
    "meta.faq.title": "Preguntas frecuentes | ROENLYN",
    "meta.faq.description": "Respuestas claras sobre precios de PCB y PCBA, plazos, prototipos, archivos, calidad y envíos del equipo de ROENLYN.",
    "a11y.skip": "Saltar al contenido principal",
    "topbar.note": "ROENLYN · De la placa desnuda al producto terminado",
    "nav.capabilities": "Capacidades",
    "nav.industries": "Industrias",
    "nav.quality": "Calidad",
    "nav.company": "Empresa",
    "nav.faq": "Preguntas",
    "nav.how": "Cómo funciona",
    "nav.quote": "Pedir cotización",
    "nav.homeLabel": "ROENLYN — Inicio",
    "nav.primaryLabel": "Navegación principal",
    "nav.mobileLabel": "Navegación móvil",
    "nav.langSwitch": "Cambiar a inglés",
    "nav.openMenu": "Abrir menú",
    "nav.closeMenu": "Cerrar menú",
    "hero.eyebrow": "Fabricación de PCB · Ensamblaje SMT · Montaje final",
    "hero.title1": "De la placa",
    "hero.title2": "al producto",
    "hero.title3": "final.",
    "hero.body": "ROENLYN fabrica PCB, procura componentes y ensambla electrónica bajo un mismo techo, para que tu equipo pase del prototipo a la producción sin traspasos innecesarios.",
    "hero.quote": "Solicita una cotización",
    "hero.explore": "Ver capacidades",
    "hero.proof1": "Precio directo de fábrica",
    "hero.proof2": "Revisión DFM gratuita",
    "hero.proof3": "IPC Clase 2/3",
    "hero.boardAlt": "Placa de circuito impreso industrial azul con conectores y disipador",
    "hero.panelKicker": "Todo en casa, de principio a fin",
    "hero.stampLabel": "Cobertura AOI",
    "hero.panelTitle": "Un socio. Cada etapa.",
    "hero.spec1": "Fabricación",
    "hero.spec2": "Ensamblaje",
    "hero.spec3": "Pruebas",
    "stats.aria": "La empresa en cifras",
    "stats.facility": "Planta de producción",
    "stats.smt": "Líneas SMT",
    "stats.countries": "Países atendidos",
    "stats.aoi": "Cobertura AOI en SMT",
    "trust.label": "Sistemas de calidad:",
    "cap.eyebrow": "Lo que hacemos",
    "cap.title": "Seis capacidades. Un solo equipo responsable.",
    "cap.intro": "Mantén desarrollo, compras y producción coordinados con un fabricante que se encarga de todo el proceso.",
    "cap.01.title": "Fabricación de PCB",
    "cap.01.body": "Placas rígidas, flexibles y rígido-flexibles: desde prototipos rápidos hasta producción recurrente.",
    "cap.01.spec1": "De 2 a 32 capas",
    "cap.01.spec2": "HDI, rígido-flexible y cobre grueso",
    "cap.01.spec3": "Impedancia controlada a ±5%",
    "cap.01.cta": "Cotiza tu PCB",
    "cap.02.title": "Ensamblaje SMT",
    "cap.02.body": "Colocación de paso fino con inspección en línea en cada paso crítico.",
    "cap.02.spec1": "8 M de colocaciones por día",
    "cap.02.spec2": "Pasivos 01005 hasta BGA de paso fino",
    "cap.02.spec3": "Inspección AOI y rayos X",
    "cap.02.cta": "Cotiza el ensamblaje",
    "cap.03.title": "Pruebas e inspección",
    "cap.03.body": "Las pruebas eléctricas y funcionales detectan defectos antes de que el montaje salga de la planta.",
    "cap.03.spec1": "Pruebas ICT y funcionales",
    "cap.03.spec2": "Aguja volante e inspección por rayos X",
    "cap.03.spec3": "Informes de prueba y trazabilidad",
    "cap.03.cta": "Planifica tu estrategia de pruebas",
    "ind.eyebrow": "Dónde fabricamos",
    "ind.title": "Diseñado para los productos que llevarás al mercado.",
    "ind.intro": "Placas distintas, exigencias distintas. Ajustamos materiales, proceso e inspección a cada proyecto.",
    "ind.01.tag": "01 / Industrial",
    "ind.01.title": "Control industrial",
    "ind.01.lead": "Confiabilidad que resiste turno tras turno.",
    "ind.01.body": "Controladores de movimiento, PLC y accionamientos de motor creados para el calor, la vibración y una larga vida útil.",
    "ind.01.spec1": "Cobre grueso de hasta 12 oz",
    "ind.01.spec2": "Rango de operación de −40 a +125 °C",
    "ind.01.spec3": "Opciones de FR-4 alto Tg y poliimida",
    "ind.01.cta": "Hablemos de tu placa industrial",
    "ind.01.alt": "Placa PCI industrial verde con conector de borde dorado",
    "ind.02.tag": "02 / IoT y comunicaciones",
    "ind.02.title": "IoT y comunicaciones",
    "ind.02.lead": "Tamaño compacto. Conexión sólida.",
    "ind.02.body": "Módulos inalámbricos, gateways y nodos de sensores con el rendimiento RF que tu equipo de certificación espera.",
    "ind.02.spec1": "Rígido-flexible de hasta 8 capas",
    "ind.02.spec2": "Control de impedancia RF a ±5%",
    "ind.02.spec3": "Apilamientos híbridos Rogers + FR-4",
    "ind.02.cta": "Hablemos de tu placa IoT",
    "ind.02.alt": "Placa de comunicación inalámbrica GSM y STM32 verde",
    "ind.03.tag": "03 / Consumo y audio",
    "ind.03.title": "Consumo y audio",
    "ind.03.lead": "Del primer prototipo al volumen completo.",
    "ind.03.body": "Ensamblajes HDI y de tecnología mixta para hogar inteligente, audio y productos de consumo conectados.",
    "ind.03.spec1": "HDI any-layer con microvías de 75 µm",
    "ind.03.spec2": "Pasivos 01005 y BGA de paso fino",
    "ind.03.spec3": "Producción de alto volumen en 9 líneas SMT",
    "ind.03.cta": "Hablemos de tu producto de consumo",
    "ind.03.alt": "Placa roja de control para hogar inteligente con múltiples conectores",
    "ind.more": "También apoyamos proyectos de automoción, medicina y energía. Pregúntanos por la documentación que necesita tu proyecto.",
    "ind.moreCta": "Pregunta por tu industria",
    "quality.eyebrow": "Calidad integrada",
    "quality.title": "Revisado en cada paso. Trazable hasta el final.",
    "quality.body": "La calidad no es solo una inspección final. Es una cadena de controles integrada a la línea, con registros que acompañan tu pedido.",
    "quality.chip1": "100% AOI",
    "quality.chip2": "SPI 3D",
    "quality.chip3": "Inspección por rayos X",
    "quality.chip4": "IPC Clase 2/3",
    "quality.step1.title": "Inspección de entrada",
    "quality.step1.body": "Verificamos dimensiones, códigos de fecha y soldabilidad de placas y componentes.",
    "quality.step2.title": "Inspección de pasta de soldar",
    "quality.step2.body": "SPI 3D mide el volumen y la alineación de la pasta antes del reflujo.",
    "quality.step3.title": "AOI + rayos X",
    "quality.step3.body": "Inspección óptica 3D en cada placa; rayos X para uniones ocultas de BGA y QFN.",
    "quality.step4.title": "Pruebas eléctricas y funcionales",
    "quality.step4.body": "ICT, puntas móviles y fixtures funcionales a medida validan el ensamblaje.",
    "quality.step5.title": "Control final y embalaje",
    "quality.step5.body": "Inspección visual, documentación y embalaje de exportación antes del envío.",
    "company.eyebrow": "Dentro de la fábrica",
    "company.title": "Una fábrica real. Un contacto directo con tu equipo.",
    "company.body": "ROENLYN nació de gente de manufactura, no de intermediarios. Desde nuestra planta de 45,000 m², nuestros ingenieros revisan tus archivos, detectan problemas a tiempo y mantienen tu proyecto en marcha.",
    "company.point1": "Revisión DFM gratuita antes de confirmar la producción",
    "company.point2": "Acceso directo a ingenieros de proceso",
    "company.point3": "Un mismo equipo del prototipo al volumen",
    "company.cta": "Habla con nuestro equipo",
    "company.altMain": "Línea de producción de montaje superficial dentro de la fábrica de ROENLYN",
    "company.altLab": "Estación de inspección en la fábrica de ROENLYN",
    "company.capMain": "Línea SMT · piso de producción",
    "company.capLab": "Estación de inspección",
    "company.badge1": "Planta de 45,000 m²",
    "company.badge2": "Piso de producción",
    "process.nav": "Cómo trabajamos",
    "process.eyebrow": "Cómo trabajamos",
    "process.title": "Un camino claro, de tus archivos al envío.",
    "process.intro": "Sin cajas negras. Sabrás qué sigue, quién lo gestiona y qué necesitamos de ti.",
    "process.01.title": "Comparte tu proyecto",
    "process.01.body": "Envía Gerber, BOM y cantidades, o cuéntanos la idea si aún estás en etapa de prototipo.",
    "process.02.title": "DFM y cotización",
    "process.02.body": "Revisamos la fabricabilidad y enviamos una cotización clara, normalmente en 24 horas.",
    "process.03.title": "Aprueba y producimos",
    "process.03.body": "Confirmamos el apilamiento, los materiales y el calendario, y liberamos la producción a planta.",
    "process.04.title": "Pruebas y envío",
    "process.04.body": "Cada pedido sale con los registros de prueba, etiquetas y documentos de exportación acordados.",
    "process.cta": "Inicia tu RFQ",
    "faq.eyebrow": "Preguntas frecuentes",
    "faq.title": "Respuestas antes de que preguntes.",
    "faq.intro": "¿Todavía tienes dudas? Envíanos la pregunta junto con tus archivos; preferimos aclarar todo desde el inicio.",
    "faq.contactCta": "Haz una pregunta",
    "faq.q1": "¿Qué necesitas para cotizar?",
    "faq.a1": "Archivos Gerber, una BOM para ensamblaje (Excel o CSV), datos de posición de componentes, cantidades y tu fecha de entrega objetivo. Si aún falta algo, envía lo que tengas y te orientamos.",
    "faq.q2": "¿Trabajan prototipos y producción en volumen?",
    "faq.a2": "Sí. Fabricamos desde placas individuales y prototipos de bajo volumen hasta producción recurrente en 9 líneas SMT.",
    "faq.q3": "¿Qué tecnologías de PCB pueden fabricar?",
    "faq.a3": "PCB rígidos, flexibles y rígido-flexibles, diseños HDI y de impedancia controlada, placas de alto número de capas y cobre grueso de hasta 12 oz.",
    "faq.q4": "¿Cómo verifican la calidad?",
    "faq.a4": "Cada placa pasa por SPI 3D, AOI y prueba eléctrica. Las uniones ocultas se revisan con rayos X cuando se requiere, y se pueden añadir pruebas funcionales a tu ensamblaje.",
    "faq.q5": "¿A dónde envían?",
    "faq.a5": "Exportamos a todo el mundo. Indica tu destino y fecha de entrega en tu RFQ para recomendarte la opción de envío adecuada.",
    "faq.q6": "¿Pueden trabajar con un paquete incompleto?",
    "faq.a6": "Con frecuencia, sí. Envía los archivos que tengas y dinos qué falta. Nuestros ingenieros confirmarán lo necesario antes de cotizar.",
    "cta.eyebrow": "Inicia un proyecto",
    "cta.title": "¿Listo para construir tu próxima placa?",
    "cta.body": "Envía tus archivos o cuéntanos en qué trabajas. Te responderemos con comentarios DFM y una cotización clara en un día hábil.",
    "cta.button": "Solicita una cotización",
    "footer.blurb": "Fabricación de PCB, ensamblaje SMT y montaje final para compradores e ingenieros de todo el mundo.",
    "footer.explore": "Explorar",
    "footer.styleLink": "Direcciones de estilo",
    "footer.copyright": "© 2026 ROENLYN. Todos los derechos reservados.",
    "footer.backTop": "Volver arriba",
    "quote.eyebrow": "RFQ",
    "quote.title": "Solicita una cotización",
    "quote.lede": "Comparte algunos datos y enviaremos tu solicitud directamente a nuestro equipo.",
    "quote.close": "Cerrar formulario de cotización",
    "quote.interest": "Punto de partida",
    "quote.name": "Nombre",
    "quote.namePlaceholder": "Tu nombre",
    "quote.email": "Correo de trabajo",
    "quote.company": "Empresa (opcional)",
    "quote.companyPlaceholder": "Tu empresa",
    "quote.service": "¿Qué necesitas?",
    "quote.serviceTurnkey": "Ensamblaje integral de PCB",
    "quote.servicePcb": "Fabricación de PCB",
    "quote.serviceSmt": "Ensamblaje SMT",
    "quote.serviceBox": "Pruebas y montaje completo",
    "quote.serviceOther": "Aún no lo sé",
    "quote.details": "Detalles del proyecto",
    "quote.detailsPlaceholder": "Número de capas, cantidad, plazo, mercado destino…",
    "quote.fileNote": "¿Tienes archivos Gerber o BOM? Menciónalos aquí; te indicaremos la mejor forma de enviarlos.",
    "quote.required": "Campos obligatorios",
    "quote.cancel": "Cancelar",
    "quote.send": "Enviar consulta",
    "quote.sending": "Enviando…",
    "quote.sentTitle": "Gracias — hemos recibido tu consulta.",
    "quote.sentBody": "Tu solicitud se ha enviado a nuestro equipo. Te responderemos a tu correo electrónico.",
    "quote.done": "Listo",
    "quote.privacy": "Tus datos se envían a nuestro equipo por correo electrónico mediante FormSubmit y se registran en el sistema de consultas de la clase para que podamos responderte.",
    "quote.sendError": "No pudimos enviar tu consulta. Comprueba tu conexión e inténtalo de nuevo, o escribe directamente a 2039846245@qq.com.",
    "quote.emailSubject": "Solicitud de cotización de PCB / PCBA de",
    "context.industrial": "Control industrial",
    "context.iot": "IoT y comunicaciones",
    "context.consumer": "Consumo y audio",
    "errors.summary": "Revisa los campos marcados.",
    "errors.name": "Ingresa tu nombre.",
    "errors.email": "Ingresa un correo de trabajo válido.",
    "errors.details": "Cuéntanos un poco sobre el proyecto (mínimo 10 caracteres).",
    "sc.metaTitle": "Tres direcciones visuales | Concepto de portada de ROENLYN",
    "sc.metaDescription": "Compara tres direcciones visuales para la portada de exportación de ROENLYN: Precision Standard, Signal Dark y Trade Ledger.",
    "sc.topNote": "Concepto de portada · Revisión de estilo",
    "sc.backHome": "Volver a la portada",
    "sc.eyebrow": "Direcciones visuales",
    "sc.title": "Tres formas de mostrar una fábrica confiable.",
    "sc.intro": "Elige una dirección para ver la portada completa en ese estilo. Todas usan el mismo contenido y las mismas interacciones; solo cambia el lenguaje visual.",
    "sc.note": "La tipografía es deliberadamente sencilla en todas las direcciones: Arial Bold para títulos y Arial Regular para textos. Sin fuentes web.",
    "sc.directionA": "Dirección A",
    "sc.directionB": "Dirección B",
    "sc.directionC": "Dirección C",
    "sc.badge": "Vista actual",
    "sc.preview": "Ver portada",
    "sc.keywordsLabel": "Sensación",
    "sc.paletteLabel": "Paleta",
    "sc.typeLabel": "Tipografía",
    "sc.sigLabel": "Sello visual",
    "sc.whyLabel": "Por qué encaja",
    "sc.primary": "Principal",
    "sc.accent": "Acento",
    "sc.background": "Fondo",
    "sc.text": "Texto",
    "sc.a.name": "Precision Standard",
    "sc.a.keywords": "Exacto · Amplio · Sobrio · Confiable",
    "sc.a.sig": "Cuadrícula de estilo suizo, filetes finos, esquinas de 10–12 px y paneles blancos planos. La placa azul se apoya en un escenario azul marino; los detalles cobrizos solo ayudan a orientar la mirada. El movimiento es discreto: fundidos breves y pequeños desplazamientos.",
    "sc.a.why": "Se siente como una fábrica bien gestionada: serena, exacta y fácil de recorrer en segundos para un comprador internacional.",
    "sc.a.typeHeading": "Arial Bold — titulares directos y compactos",
    "sc.a.typeBody": "Arial Regular — texto claro y legible",
    "sc.a.alt": "Vista previa de la portada en la dirección Precision Standard",
    "sc.b.name": "Signal Dark",
    "sc.b.keywords": "Ingeniería · Audaz · Luminoso · Técnico",
    "sc.b.sig": "Paneles oscuros y redondeados tipo bento, acentos lima y un fondo de órbitas de circuito. Titulares grandes y contundentes, botones tipo píldora, bordes luminosos en las placas y fichas técnicas que parecen una interfaz de control en vivo.",
    "sc.b.why": "Convierte una capacidad técnica densa en una marca tecnológica segura, para compradores que comparan proveedores avanzados.",
    "sc.b.typeHeading": "Arial Bold — gran escala y tracking cerrado",
    "sc.b.typeBody": "Arial Regular — texto de apoyo contenido",
    "sc.b.alt": "Vista previa de la portada en la dirección Signal Dark",
    "sc.c.name": "Trade Ledger",
    "sc.c.keywords": "Cálido · Editorial · Práctico · Global",
    "sc.c.sig": "Tonos papel cálidos, bordes verde tinta, esquinas de 2–3 px, sombras de impresión desplazadas, líneas de libro mayor discontinuas y un acento naranja de sello de carga. La portada se vuelve una etiqueta de envío con código de barras y un sello AOI.",
    "sc.c.why": "Hace que una fábrica de PCB se sienta cercana y lista para exportar, como un socio que cuida el papeleo tanto como las placas.",
    "sc.c.typeHeading": "Arial Bold — escala editorial y contraste de tinta",
    "sc.c.typeBody": "Arial Regular — líneas pausadas y legibles",
    "sc.c.alt": "Vista previa de la portada en la dirección Trade Ledger",
    "sc.compareTitle": "Un sistema de contenido. Tres lenguajes visuales.",
    "sc.compareBody": "Las tres vistas comparten las mismas secciones, textos, traducción al español, flujo de cotización y diseño adaptable. Usa el botón de una tarjeta para abrir esa portada y vuelve desde “Direcciones de estilo” en el pie de página.",
    "sc.footerLeft": "ROENLYN · Concepto de portada",
    "sc.footerRight": "Los datos e imágenes de la empresa son facilitados por el propietario del sitio.",
    "explore.eyebrow": "Explora más",
    "explore.title": "Un sitio. Cinco formas de ver cómo fabricamos.",
    "explore.intro": "La portada te da la visión general. Cada página dedicada profundiza en los detalles: especificaciones, equipos, sectores y respuestas.",
    "explore.cta": "Ver página",
    "explore.capabilities.title": "Seis disciplinas, una planta",
    "explore.capabilities.text": "Fabricación, ensamblaje, soldadura, recubrimiento, pruebas y montaje final, con las cifras que los respaldan.",
    "explore.industries.title": "Ocho sectores, cada uno a su medida",
    "explore.industries.text": "Qué cambia para los montajes industriales, de telecomunicaciones, IoT, audio, automoción, médicos, energía y aeroespaciales.",
    "explore.quality.title": "La prueba detrás de la promesa",
    "explore.quality.text": "La cadena de inspección, las normas que aplicamos y los registros que viajan con tu pedido.",
    "explore.company.title": "Las personas y la planta",
    "explore.company.text": "Capacidad, zonas de la fábrica, principios y la huella detrás de más de 60 mercados de exportación.",
    "explore.faq.title": "Una línea de salida más clara",
    "explore.faq.text": "Lista de archivos para RFQ, preguntas sobre plazos, glosario en lenguaje claro y los detalles que más nos preguntan los compradores.",
    "cap.04.title": "Agujero pasante y soldadura",
    "cap.04.body": "Montajes de tecnología mixta que reúnen conectores, componentes de potencia y SMT de paso fino.",
    "cap.04.spec1": "Soldadura por ola y selectiva",
    "cap.04.spec2": "Soldadura manual y retrabajo",
    "cap.04.spec3": "Conectores press-fit",
    "cap.04.cta": "Hablemos de tu montaje mixto",
    "cap.05.title": "Recubrimiento conformal y limpieza",
    "cap.05.body": "Protege el montaje frente a la humedad, el polvo, los químicos y el desgaste de la vida útil.",
    "cap.05.spec1": "Recubrimientos acrílicos, de silicona y uretano",
    "cap.05.spec2": "Recubrimiento selectivo o total",
    "cap.05.spec3": "Limpieza ultrasónica y con agua DI",
    "cap.05.cta": "Protege tu montaje",
    "cap.06.title": "Procura de componentes y montaje final",
    "cap.06.body": "Un solo socio responsable de la lista de materiales y del equipo terminado.",
    "cap.06.spec1": "Revisión de BOM y procura de componentes",
    "cap.06.spec2": "Kitting y validación de piezas alternativas",
    "cap.06.spec3": "Cables, carcasa y ensamblaje final",
    "cap.06.cta": "Solicita una cotización integral",
    "capspec.eyebrow": "Panorama técnico",
    "capspec.title": "Las cifras detrás de tu montaje.",
    "capspec.intro": "Una referencia rápida de los rangos con los que trabajamos. Envía tu stack-up o los archivos de ensamblaje y nuestros ingenieros confirmarán el proceso exacto para tu diseño.",
    "capspec.fab.title": "Fabricación de PCB",
    "capspec.fab.lede": "Desde una placa de control de dos capas hasta un diseño de alta densidad o de cobre grueso.",
    "capspec.fab1.t": "2–32 capas",
    "capspec.fab1.d": "Desde placas de dos capas de entrega rápida hasta backplanes complejos de muchas capas.",
    "capspec.fab2.t": "HDI y microvías",
    "capspec.fab2.d": "Microvías láser de 75 µm, apiladas o alternadas, con opciones de vía en pad.",
    "capspec.fab3.t": "Cobre grueso",
    "capspec.fab3.d": "Hasta 12 oz de cobre para distribución de potencia, sustitución de busbars y gestión térmica.",
    "capspec.fab4.t": "Impedancia controlada",
    "capspec.fab4.d": "Tolerancia de ±5%, verificada por TDR, para pares simples y diferenciales.",
    "capspec.fab5.t": "Materiales",
    "capspec.fab5.d": "FR-4 estándar y de alto Tg, poliimida, laminados de alta frecuencia Rogers y núcleo metálico.",
    "capspec.fab6.t": "Acabados superficiales",
    "capspec.fab6.d": "ENIG, HASL, OSP, plata o estaño por inmersión y oro duro para contactos de borde.",
    "capspec.asm.title": "SMT y ensamblaje",
    "capspec.asm.lede": "Colocación de alta velocidad, soldadura de tecnología mixta y pruebas bajo un mismo techo.",
    "capspec.asm1.t": "De 01005 a BGA de paso fino",
    "capspec.asm1.d": "Pasivos hasta 01005 y encapsulados BGA, QFN, QFP y PoP.",
    "capspec.asm2.t": "8 M de colocaciones al día",
    "capspec.asm2.d": "Nueve líneas SMT que combinan colocación de alta velocidad con cambios rápidos.",
    "capspec.asm3.t": "Cobertura de AOI del 100%",
    "capspec.asm3.d": "Inspección 3D de pasta antes del reflujo y AOI 3D en cada placa SMT.",
    "capspec.asm4.t": "Rayos X y prueba eléctrica",
    "capspec.asm4.d": "Rayos X digitales para uniones ocultas y prueba de agujas o ICT según el montaje.",
    "capspec.asm5.t": "Soldadura y protección",
    "capspec.asm5.d": "Reflujo sin plomo, ola, soldadura selectiva y manual; recubrimiento conformal y encapsulado.",
    "capspec.asm6.t": "Montaje final y embalaje",
    "capspec.asm6.d": "Ensamblaje final, etiquetado y embalaje listo para exportación del equipo terminado.",
    "capsmodel.eyebrow": "Elige tu ruta",
    "capsmodel.title": "Del primer artículo a la producción repetitiva.",
    "capsmodel.intro": "Empieza donde estés. Adaptamos el proceso, la inspección y la documentación a la etapa de tu producto.",
    "capsmodel.1.title": "Prototipo y NPI",
    "capsmodel.1.body": "Valida el diseño con muestras rápidas y comentarios de ingeniería antes de comprometerte con el volumen.",
    "capsmodel.1.b1": "Revisión DFM antes de herramientas",
    "capsmodel.1.b2": "Lotes pequeños para validar el diseño",
    "capsmodel.1.b3": "Comentarios de inspección del primer artículo",
    "capsmodel.1.cta": "Inicia un prototipo",
    "capsmodel.2.title": "Piloto y volumen medio",
    "capsmodel.2.body": "Montajes repetibles para lanzamientos, pruebas de campo y equipos especializados.",
    "capsmodel.2.b1": "Plantillas y fixtures de prueba dedicados",
    "capsmodel.2.b2": "Kitting de BOM y alternativas cualificadas",
    "capsmodel.2.b3": "Los mismos controles de proceso en cada corrida",
    "capsmodel.2.cta": "Planifica un lote piloto",
    "capsmodel.3.title": "Producción en volumen",
    "capsmodel.3.body": "Producción repetible en nueve líneas SMT, con inspección y trazabilidad integradas en cada etapa.",
    "capsmodel.3.b1": "Colocación de alta velocidad hasta 8 M al día",
    "capsmodel.3.b2": "AOI y prueba eléctrica al 100%",
    "capsmodel.3.b3": "Registros trazables y embalaje listo para exportación",
    "capsmodel.3.cta": "Escala tu producción",
    "sector.eyebrow": "En toda la economía",
    "sector.title": "Ocho sectores. Ocho conjuntos de exigencias.",
    "sector.intro": "La misma planta, ajustada de forma distinta para cada entorno de producto. Esto es lo que cambia según el sector.",
    "sector.1.title": "Control industrial",
    "sector.1.body": "PLCs, variadores, HMI, módulos de carril DIN y pasarelas industriales hechos para calor, vibración y larga vida útil.",
    "sector.1.tag": "Cobre grueso · -40 a +125 °C · Alto Tg",
    "sector.2.title": "Telecomunicaciones y 5G",
    "sector.2.body": "AAU, unidades de banda base, tarjetas ópticas y conmutadores de centro de datos donde la integridad de señal lo es todo.",
    "sector.2.tag": "32 capas · Back-drilling · Laminados de baja pérdida",
    "sector.3.title": "IoT y comunicaciones",
    "sector.3.body": "Nodos sensores, pasarelas inalámbricas, wearables y módulos celulares que deben hacer más en menos espacio.",
    "sector.3.tag": "Rígido-flex hasta 8L · vías de 75 µm · Híbrido Rogers",
    "sector.4.title": "Consumo y audio",
    "sector.4.body": "Dispositivos para el hogar, sistemas de audio, wearables y decodificadores que pasan de la primera unidad al volumen.",
    "sector.4.tag": "HDI any-layer · Colocación 01005 · SMT de alto volumen",
    "sector.5.title": "Automoción",
    "sector.5.body": "Unidades de control de motor, ADAS, infoentretenimiento y módulos de potencia con documentación de grado automotriz.",
    "sector.5.tag": "IATF 16949 · Documentación PPAP e IMDS",
    "sector.6.title": "Médicos",
    "sector.6.body": "Monitores de pacientes, equipos de diagnóstico y electrónica médica que exigen procesos limpios y trazabilidad completa.",
    "sector.6.tag": "Serialización · Procesos limpios · Registros trazables",
    "sector.7.title": "Energía",
    "sector.7.body": "Inversores solares, cargadores de VE, sistemas de gestión de baterías y drivers LED que manejan alta tensión y corriente.",
    "sector.7.tag": "Alta tensión · Cobre grueso · Núcleo metálico",
    "sector.8.title": "Aeroespacial y defensa",
    "sector.8.body": "Electrónica de alta fiabilidad para entornos exigentes y críticos, donde la documentación importa tanto como la placa.",
    "sector.8.tag": "Soldadura de alta fiabilidad · Recubrimiento conformal · Pruebas de temperatura extendida",
    "press.eyebrow": "Presiones de diseño",
    "press.title": "Cuatro presiones que resolvemos antes de que lleguen a tu línea.",
    "press.intro": "La mayoría de los problemas difíciles en electrónica se reducen a calor, velocidad, tamaño o tiempo en servicio. Nuestra respuesta suele empezar por el stack-up.",
    "press.responseLabel": "Nuestra respuesta de ingeniería",
    "press.1.title": "Calor sin salida",
    "press.1.problem": "Los productos de alta potencia concentran más corriente en carcasas más pequeñas, a menudo sin espacio para un ventilador.",
    "press.1.response": "Planos de cobre grueso hasta 12 oz, matrices de vías térmicas, laminados de núcleo metálico y opciones con base de aluminio.",
    "press.2.title": "Señales de gigabit con margen mínimo",
    "press.2.problem": "A alta velocidad, un pequeño desvío de impedancia o un stub de vía sin usar puede cerrar el ojo de la señal.",
    "press.2.response": "Laminados de baja pérdida, impedancia controlada a ±5% con verificación TDR y back-drilling en transiciones de vía de alta velocidad.",
    "press.3.title": "Más pequeño en cada revisión",
    "press.3.problem": "Cada generación añade funciones mientras la carcasa se reduce. El diseño debe ser más denso sin volver frágil el ensamblaje.",
    "press.3.response": "HDI any-layer con microvías láser de 75 µm, colocación de 01005 y construcciones rígido-flexibles de hasta ocho capas.",
    "press.4.title": "Hechos para durar una década",
    "press.4.problem": "La vibración, la humedad, los ciclos térmicos y la contaminación acaban encontrando la unión más débil.",
    "press.4.response": "FR-4 de alto Tg o poliimida, recubrimiento conformal, inspección por rayos X y registros de lote trazables.",
    "qmetrics.aria": "La calidad de un vistazo",
    "qmetrics.1.label": "Cobertura AOI en todas las líneas SMT",
    "qmetrics.2.label": "Controles independientes antes del envío",
    "qmetrics.3.label": "Placas muestreadas por lote para rayos X",
    "qmetrics.4.label": "Cobertura de prueba eléctrica en las placas entregadas",
    "qstack.eyebrow": "La cadena de inspección",
    "qstack.title": "Distintos defectos necesitan distintos ojos.",
    "qstack.intro": "SPI, AOI, rayos X, prueba eléctrica y fixtures funcionales forman una cadena de evidencia, no una apuesta final.",
    "qstack.1.title": "Inspección 3D de pasta de soldar",
    "qstack.1.body": "La SPI en línea comprueba volumen, altura, área y alineación de la pasta en cada pad tras la impresión. Las impresiones fuera de rango se limpian y reimprimen antes del reflujo.",
    "qstack.1.tag": "Cada impresión",
    "qstack.2.title": "Inspección óptica automatizada 3D",
    "qstack.2.body": "Tras el reflujo, la AOI en línea revisa presencia, polaridad, alineación, tombstoning y uniones de soldadura en cada placa SMT.",
    "qstack.2.tag": "100% de las placas SMT",
    "qstack.3.title": "Rayos X digitales",
    "qstack.3.body": "Los rayos X observan bajo los encapsulados BGA y QFN para analizar puentes ocultos, vacíos y la forma de las bolas de soldadura. El muestreo parte de cinco placas por lote.",
    "qstack.3.tag": "≥5 placas por lote",
    "qstack.4.title": "Prueba de agujas volantes",
    "qstack.4.body": "Una sonda de agujas volantes de cuatro cabezales comprueba circuitos abiertos, cortocircuitos y valores de componentes sin utillaje de fixture, ideal para prototipos y entregas rápidas.",
    "qstack.4.tag": "Sin fixture",
    "qstack.5.title": "Prueba en circuito",
    "qstack.5.body": "La ICT con fixture verifica abiertos, cortos, valores de resistencias y condensadores, orientación de diodos y conectividad básica de CI, con registro de aprobado o fallido por placa.",
    "qstack.5.tag": "Hasta 3,072 puntos de prueba",
    "qstack.6.title": "Prueba funcional",
    "qstack.6.body": "Fixtures y scripts personalizados simulan condiciones de operación: encendido, integridad de señal, carga de firmware y comportamiento a nivel de sistema.",
    "qstack.6.tag": "A la medida de tu producto",
    "qstack.note": "El plan de inspección se adapta a tu placa: no todo montaje necesita todas las pruebas, pero cada resultado se registra.",
    "qstd.eyebrow": "Normas y cumplimiento",
    "qstd.title": "Las reglas detrás de los registros.",
    "qstd.intro": "Trabajamos con normas internacionales reconocidas para que tu equipo de calidad pueda auditar el resultado, no solo confiar en nuestra palabra.",
    "qstd.1.name": "Gestión de la calidad",
    "qstd.1.body": "Un sistema de calidad documentado que cubre fabricación, ensamblaje, pruebas y envío.",
    "qstd.2.name": "Calidad automotriz",
    "qstd.2.body": "Controles de proceso para programas de automoción, con documentación PPAP e IMDS disponible.",
    "qstd.3.name": "Reconocimiento de seguridad de PCB",
    "qstd.3.body": "Para productos finales que requieren reconocimiento de componente UL de la placa fabricada.",
    "qstd.4.name": "Ejecución y aceptabilidad",
    "qstd.4.body": "Trabajamos con los criterios IPC-A-600, IPC-6012, IPC-A-610 y J-STD-001, con Clase 3 disponible para montajes de alta fiabilidad.",
    "qstd.5.name": "Gestión ambiental",
    "qstd.5.body": "Procesos sin plomo, control de residuos y operaciones eficientes en energía en toda la planta.",
    "qstd.6.name": "Sustancias restringidas",
    "qstd.6.body": "Líneas de ensamblaje sin plomo e informes de declaración de materiales disponibles por placa.",
    "qstd.note": "Los certificados y su alcance dependen del producto y del programa. Pregúntanos qué documentos aplican antes de hacer tu pedido.",
    "qtrace.eyebrow": "El rastro documental",
    "qtrace.title": "Pruebas que viajan con el producto.",
    "qtrace.body": "La calidad no es solo lo que inspeccionamos, sino lo que podemos mostrarte después. La documentación puede viajar con cada envío para que tu equipo de calidad reciba la evidencia que necesita.",
    "qtrace.1.title": "Trazabilidad serializada",
    "qtrace.1.body": "Las placas pueden serializarse y seguirse durante la producción, con registros digitales de inspección del lote.",
    "qtrace.2.title": "Informes de primer artículo e inspección",
    "qtrace.2.body": "Resultados dimensionales, visuales y de muestras documentados para el montaje.",
    "qtrace.3.title": "Declaraciones de materiales",
    "qtrace.3.body": "Información de materiales y acabados de las piezas y procesos usados en tu placa.",
    "qtrace.4.title": "Registros de prueba y certificado de conformidad",
    "qtrace.4.body": "Resultados de pruebas eléctricas y funcionales, registros de aprobado o fallido y documentos de envío listos para tu archivo de calidad.",
    "cstats.eyebrow": "De un vistazo",
    "cstats.title": "Capacidad que puedes contar.",
    "cstats.intro": "Las personas, el espacio y los equipos detrás de cada pedido, y el alcance que hacen posible.",
    "cstats.1.label": "Planta de producción",
    "cstats.2.label": "Líneas SMT",
    "cstats.3.label": "Líneas DIP",
    "cstats.4.label": "Miembros del equipo",
    "cstats.5.label": "Países atendidos",
    "cstats.6.label": "Colocaciones SMT al día",
    "cstats.note": "Atendemos a compradores e ingenieros en Norteamérica, Asia-Pacífico, Oriente Medio y África y Sudamérica.",
    "ctour.eyebrow": "Dentro de la planta",
    "ctour.title": "Cuatro zonas. Una línea de visión continua.",
    "ctour.intro": "Cada etapa tiene su disciplina y entrega datos limpios a la siguiente para que nada se pierda entre departamentos.",
    "ctour.1.title": "Ingeniería de fabricación",
    "ctour.1.body": "Revisión DFM, planificación del stack-up, utillaje y panelización antes de grabar la primera capa de cobre.",
    "ctour.2.title": "Producción SMT y DIP",
    "ctour.2.body": "Nueve líneas SMT y cuatro líneas DIP para colocación de alta velocidad, soldadura por ola, selectiva y manual.",
    "ctour.3.title": "Inspección y pruebas",
    "ctour.3.body": "SPI 3D, AOI, rayos X, aguja volante, ICT y fixtures funcionales bajo un mismo equipo de calidad.",
    "ctour.4.title": "Recubrimiento, montaje final y logística",
    "ctour.4.body": "Recubrimiento conformal, encapsulado, limpieza ultrasónica, ensamblaje final y embalaje listo para exportación.",
    "cvalues.eyebrow": "Cómo trabajamos",
    "cvalues.title": "Principios que no rodeamos.",
    "cvalues.intro": "Los hábitos detrás de cada cotización, montaje y envío.",
    "cvalues.1.title": "Inspeccionar antes de enviar",
    "cvalues.1.body": "Cada placa se revisa y se prueba. Preferimos encontrar el problema aquí antes que llegue a tu línea de producción.",
    "cvalues.2.title": "Hacernos cargo de todo el montaje",
    "cvalues.2.body": "Desde la fabricación y los componentes hasta el producto terminado, la responsabilidad queda en un mismo equipo.",
    "cvalues.3.title": "Compartir los datos",
    "cvalues.3.body": "Comentarios DFM claros, resultados de pruebas y actualizaciones de estado, en lenguaje sencillo y a tiempo.",
    "cvalues.4.title": "Seguir mejorando",
    "cvalues.4.body": "Seguimos los datos de calidad, cerramos acciones correctivas y actualizamos nuestra tecnología de proceso.",
    "faq.g1": "Cotizaciones y pedidos",
    "faq.g2": "Fabricación y ensamblaje",
    "faq.g3": "Calidad y pruebas",
    "faq.g4": "Envíos y soporte",
    "faq.q7": "¿En cuánto tiempo recibiré respuesta tras enviar mi solicitud?",
    "faq.a7": "Normalmente respondemos con comentarios DFM y una cotización en un día hábil. Los paquetes complejos o incompletos pueden requerir una pregunta adicional antes de cotizar con precisión.",
    "faq.q8": "¿Pueden procurar los componentes de mi BOM?",
    "faq.a8": "Sí. Envía tu BOM y revisaremos disponibilidad, propondremos alternativas cualificadas cuando haga falta y prepararemos una cotización integral que incluye el kitting.",
    "faq.q9": "¿Qué formatos de archivo aceptan?",
    "faq.a9": "Gerber (RS-274X) u ODB++ para fabricación, archivos de taladro Excellon, una BOM en Excel o CSV y datos de colocación para ensamblaje. Si solo tienes un paquete parcial, envía lo que tengas y te diremos qué falta.",
    "faq.q10": "¿Qué materiales y acabados superficiales tienen disponibles?",
    "faq.a10": "Hay FR-4 estándar y de alto Tg, poliimida, laminados de alta frecuencia Rogers y placas de núcleo metálico. Acabados habituales: ENIG, HASL, OSP, plata o estaño por inmersión y oro duro para contactos de borde.",
    "faq.q11": "¿Pueden fabricar placas de cobre grueso o con impedancia controlada?",
    "faq.a11": "Sí. El cobre grueso está disponible hasta 12 oz y los diseños de impedancia controlada pueden verificarse a ±5%. Comparte los objetivos de tu stack-up y confirmaremos la construcción antes de producir.",
    "faq.q12": "¿Cuál es el componente más pequeño que pueden colocar?",
    "faq.a12": "Nuestras líneas SMT colocan pasivos hasta 01005 y encapsulados BGA, QFN, QFP y PoP de paso fino. Indícanos la colocación más densa y confirmaremos el plan de plantilla e inspección.",
    "faq.q13": "¿Ofrecen rayos X, prueba en circuito y prueba funcional?",
    "faq.a13": "Sí. Usamos rayos X digitales para uniones ocultas de BGA y QFN; la aguja volante y la ICT con fixture comprueban abiertos, cortos y valores de componentes; los fixtures personalizados pueden probar el montaje en condiciones reales de operación.",
    "faq.q14": "¿Recibiré registros de inspección o pruebas?",
    "faq.a14": "Sí. Los resultados de pruebas, registros de inspección, declaraciones de materiales y un certificado de conformidad pueden suministrarse con tu pedido. Indícanos en la etapa de RFQ qué documentos necesita tu equipo de calidad.",
    "faq.q15": "¿Qué ocurre después de aprobar una cotización?",
    "faq.a15": "Confirmamos el stack-up final, la lista de materiales, el plan de pruebas y el calendario de entrega, y liberamos la producción. Recibirás actualizaciones de estado en los puntos acordados.",
    "faq.q16": "¿Cómo se protegen los montajes terminados para el envío?",
    "faq.a16": "Las placas se embalan con la protección acordada (bolsas antiestáticas, embalaje de barrera de humedad, bandejas o insertos a medida) y se revisan etiquetas, cantidad y documentos de envío antes de despacharlas.",
    "rfqkit.eyebrow": "Saca partido a tu RFQ",
    "rfqkit.title": "Envía estas cuatro cosas. Recibe una respuesta más precisa.",
    "rfqkit.intro": "No necesitas un paquete completo para empezar a hablar, pero estos archivos agilizan mucho la primera revisión de ingeniería.",
    "rfqkit.1.title": "Archivos Gerber y de taladro",
    "rfqkit.1.body": "Capas de cobre, máscara de soldadura, serigrafía, contorno de placa y datos de taladros.",
    "rfqkit.2.title": "Lista de materiales",
    "rfqkit.2.body": "Números de pieza, cantidades, designadores de referencia y alternativas aprobadas.",
    "rfqkit.3.title": "Datos de colocación",
    "rfqkit.3.body": "Datos de centroide para cada pieza colocada: referencia, posición X/Y, rotación y cara.",
    "rfqkit.4.title": "Notas de fabricación",
    "rfqkit.4.body": "Número de capas, acabado, objetivos de impedancia, cantidades, necesidades de prueba y fecha de entrega objetivo.",
    "rfqkit.note": "¿Te falta algo? Envía lo que tengas. Nuestros ingenieros te dirán exactamente qué falta antes de cotizar.",
    "gloss.eyebrow": "Glosario en lenguaje claro",
    "gloss.title": "Seis términos que verás en tu cotización.",
    "gloss.intro": "Un descodificador rápido para compradores primerizos, sin necesidad de ser ingeniero.",
    "gloss.dfm.name": "Diseño para fabricación",
    "gloss.dfm.body": "Una revisión que comprueba si el diseño puede fabricarse de forma fiable y económica antes de empezar la producción.",
    "gloss.gerber.name": "Archivos Gerber",
    "gloss.gerber.body": "El conjunto estándar de archivos que describe cada capa de cobre, máscara, serigrafía y contorno.",
    "gloss.bom.name": "Lista de materiales",
    "gloss.bom.body": "La lista de cada componente, su designador de referencia, cantidad y número de pieza.",
    "gloss.cpl.name": "Lista de colocación de componentes",
    "gloss.cpl.body": "También llamada pick-and-place o datos de centroide. Indica a la línea de ensamblaje dónde va cada pieza y cómo está rotada.",
    "gloss.aoi.name": "Inspección óptica automatizada",
    "gloss.aoi.body": "Cámaras comparan las placas ensambladas con una referencia para detectar piezas faltantes, mal alineadas o mal soldadas.",
    "gloss.ipc.name": "Clases IPC 2 / 3",
    "gloss.ipc.body": "Las normas IPC definen cuándo una placa es aceptable. La Clase 2 cubre electrónica de servicio general; la Clase 3 añade criterios más estrictos para alta fiabilidad.",
    "faqh.eyebrow": "Soporte · Base de conocimiento",
    "faqh.title": "Preguntas frecuentes",
    "faqh.lede": "Las preguntas que más nos hacen compradores e ingenieros, respondidas sin rodeos: de la primera cotización al envío final.",
    "faqh.fact1": "respuestas directas",
    "faqh.fact2": "equipo responsable",
    "faqh.fact3": "día hábil para una cotización habitual",
    "faqh.navAria": "Temas de preguntas frecuentes",
    "faqh.railTitle": "En esta página",
    "faqh.toc1": "Precio y presupuesto",
    "faqh.toc2": "Plazo de cotización",
    "faqh.toc3": "Prototipos y volumen",
    "faqh.toc4": "Archivos y DFM",
    "faqh.toc5": "Capacidades",
    "faqh.toc6": "Calidad y pruebas",
    "faqh.toc7": "Envíos y flete",
    "faqh.toc8": "Empezar con una idea",
    "faqh.asideTitle": "¿Prefieres hablar con una persona?",
    "faqh.asideBody": "¿Tienes un plano, una lista de materiales o solo una pregunta? Envíanoslo. Te responderemos con comentarios prácticos de ingeniería, no con un discurso de ventas.",
    "faqh.asideCta": "Pregunta a nuestros ingenieros",
    "faqh.q1": "¿Cuánto costará mi proyecto de PCB o PCBA?",
    "faqh.a1": "No hay una tarifa única. El precio depende del tamaño y las capas de la placa, los materiales y el acabado, la cantidad, el número de componentes, la complejidad del ensamblaje y las pruebas que necesites. Envíanos lo que tengas y te devolveremos una cotización detallada y clara con los supuestos explicados.",
    "faqh.q2": "¿En cuánto tiempo recibiré una cotización?",
    "faqh.a2": "Normalmente respondemos con comentarios DFM y una cotización clara en un día hábil. Si el paquete es complejo o está incompleto, haremos una sola pregunta concreta en lugar de adivinar.",
    "faqh.q3": "¿Pueden fabricar prototipos y también pedidos de volumen?",
    "faqh.a3": "Ambos. Trabajamos desde placas individuales y prototipos de bajo volumen hasta producción repetitiva en 9 líneas SMT, para que no tengas que cambiar de socio cuando tu diseño esté listo para escalar.",
    "faqh.q4": "¿Qué archivos necesito para una cotización precisa?",
    "faqh.a4": "Para fabricar la placa desnuda: archivos Gerber y de taladrado. Para el ensamblaje: lista de materiales (BOM), datos de colocación y notas de montaje. Si aún falta algo, envía lo que tengas y cuéntanos qué está en camino; nuestros ingenieros confirmarán qué hace falta antes de cotizar.",
    "faqh.q5": "¿Qué tecnologías de PCB y ensamblaje pueden fabricar?",
    "faqh.a5": "PCBs rígidas, flex y rígido-flex; diseños HDI, de alto número de capas y de impedancia controlada; cobre pesado de hasta 12 oz. En ensamblaje: SMT, inserción de agujeros pasantes (THT), compra de componentes, recubrimiento conformado, pruebas y montaje completo (box build).",
    "faqh.q6": "¿Cómo verifican la calidad?",
    "faqh.a6": "Cada placa pasa por SPI 3D, AOI y prueba eléctrica. La inspección por rayos X se añade cuando las uniones están ocultas y las pruebas funcionales pueden incluirse. Cada pedido sale con los registros de prueba y la documentación de trazabilidad acordados.",
    "faqh.q7": "¿A dónde envían y cómo se calcula el flete?",
    "faqh.a7": "Exportamos a todo el mundo. El flete depende del destino, el peso y las dimensiones del paquete, la rapidez y el servicio. Indícanos tu destino y plazo de entrega en la solicitud para incluir la opción adecuada; los pedidos salen con embalaje listo para exportación, etiquetas y documentación.",
    "faqh.q8": "Solo tengo una idea o un paquete incompleto: ¿aún pueden ayudarme?",
    "faqh.a8": "Sí. Cuéntanos qué quieres construir, la cantidad objetivo y el plazo, y envía los bocetos o archivos que tengas. Preferimos aclarar las dudas desde el principio antes que esperes a tener un paquete perfecto; nuestros ingenieros te dirán qué falta y cuáles serán los siguientes pasos.",
    "faqh.ctaEyebrow": "¿Aún tienes una pregunta?",
    "faqh.ctaTitle": "Pregúntanos directamente. Respondemos con ingeniería.",
    "faqh.ctaBody": "Envíanos tu pregunta, tus archivos o ambos. Te responderemos con comentarios DFM y una cotización clara en un día hábil.",
    "faqh.ctaButton": "Contáctanos",
    "faqh.ctaAlt": "Descubre el proceso en seis pasos",
    "meta.how.title": "Cómo funciona | ROENLYN",
    "meta.how.description": "De la consulta al envío: descubre los seis pasos claros con los que ROENLYN convierte tu brief de PCB o PCBA en un pedido entregado.",
    "how.eyebrow": "De la consulta al envío",
    "how.title": "Cómo funciona",
    "how.lede": "Seis pasos claros desde tu primer mensaje hasta el flete. Sin cajas negras: sabrás qué ocurre después, quién se encarga y qué necesitamos de ti.",
    "how.stat1": "pasos claros",
    "how.stat2": "equipo responsable",
    "how.stat3": "cajas negras",
    "how.routeEyebrow": "La ruta",
    "how.routeTitle": "Seis pasos. Una ruta clara hasta tu placa entregada.",
    "how.routeIntro": "Esto es quién hace qué en cada parada y qué puedes esperar antes de comprometerte con la producción.",
    "how.s1.actor": "Tú empiezas",
    "how.s1.title": "Consulta",
    "how.s1.body": "Cuéntanos qué necesitas en el formulario: cantidad objetivo, plazo y los archivos que ya tienes.",
    "how.s2.actor": "Revisamos",
    "how.s2.title": "Cotización",
    "how.s2.body": "Nuestros ingenieros revisan el paquete para comprobar su fabricabilidad y responden con comentarios DFM y una cotización clara, normalmente en un día hábil.",
    "how.s3.actor": "Fabricamos",
    "how.s3.title": "Prototipado",
    "how.s3.body": "Fabricamos un prototipo según la especificación acordada para comprobar diseño, proceso y ajuste antes de que te comprometas con el volumen.",
    "how.s4.actor": "Tú apruebas",
    "how.s4.title": "Confirmación",
    "how.s4.body": "Tú apruebas la estructura, los materiales, la cantidad, el calendario y las condiciones comerciales; nosotros bloqueamos el archivo de fabricación y lo liberamos a producción.",
    "how.s5.actor": "Producimos",
    "how.s5.title": "Producción",
    "how.s5.body": "Nuestra planta fabrica las placas, busca los componentes, ensambla, suelda, prueba e inspecciona el pedido bajo un mismo techo.",
    "how.s6.actor": "Entregamos",
    "how.s6.title": "Envío",
    "how.s6.body": "Tras el control final, embalamos con los registros de prueba, etiquetas y documentos de exportación acordados y entregamos a tu transportista o enviamos a todo el mundo.",
    "how.timeEyebrow": "Plazos, sin adivinanzas",
    "how.timeTitle": "¿Cuánto tiempo tarda?",
    "how.timeLede": "Solo prometemos lo que podemos cumplir. Tu calendario exacto queda escrito en la cotización para que puedas planificar con una fecha real.",
    "how.time1Label": "Cotización",
    "how.time1Body": "Comentarios DFM y una cotización clara, normalmente en un día hábil.",
    "how.time2Label": "Prototipo y producción",
    "how.time2Body": "Tu plazo exacto se confirma en la cotización. Depende de la complejidad, los materiales, la cantidad, las pruebas y el calendario que acordemos.",
    "how.time3Label": "Envío",
    "how.time3Body": "El tiempo de tránsito se cotiza según tu destino y el servicio de flete elegido, para que no haya sorpresas cuando termine la producción.",
    "how.ctaEyebrow": "¿Listo para el primer paso?",
    "how.ctaTitle": "Empieza con tu brief. Nosotros seguimos.",
    "how.ctaBody": "Cuéntanos qué quieres construir y comparte los archivos que tengas. Nuestros ingenieros se encargarán del siguiente paso: un camino claro y fabricable hasta tu placa.",
    "how.ctaButton": "Solicitar cotización",
    "how.ctaAlt": "Leer las preguntas frecuentes"
  };

  const I18N = { en: EN, es: ES };
  const THEMES = ["precision", "signal", "paper"];
  const THEME_COLORS = { precision: "#0c222d", signal: "#07100e", paper: "#1d352b" };
  const SERVICE_KEYS = {
    turnkey: "quote.serviceTurnkey",
    pcb: "quote.servicePcb",
    smt: "quote.serviceSmt",
    box: "quote.serviceBox",
    other: "quote.serviceOther"
  };

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (error) { /* storage is optional */ }
    }
  };

  const params = new URLSearchParams(window.location.search);
  const isCardsPage = document.body.dataset.page === "style-cards";
  const fromQuery = (name) => params.get(name);
  const pickLang = () => {
    const q = fromQuery("lang");
    if (q === "es" || q === "en") return q;
    return storage.get("roenlyn-lang") === "es" ? "es" : "en";
  };
  const pickTheme = () => {
    const q = fromQuery("theme");
    if (THEMES.includes(q)) return q;
    const saved = storage.get("roenlyn-theme");
    return THEMES.includes(saved) ? saved : "precision";
  };

  let currentLang = pickLang();
  let currentTheme = isCardsPage ? "precision" : pickTheme();
  let previewTheme = pickTheme();
  let menuOpen = false;

  const t = (key) => {
    if (!key) return "";
    if (I18N[currentLang] && Object.prototype.hasOwnProperty.call(I18N[currentLang], key)) return I18N[currentLang][key];
    if (Object.prototype.hasOwnProperty.call(I18N.en, key)) return I18N.en[key];
    return key;
  };

  const root = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const masthead = document.querySelector(".masthead, .sc-masthead");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  /* ------------------------------ Theme ------------------------------ */
  function applyTheme(theme, persist) {
    currentTheme = THEMES.includes(theme) ? theme : "precision";
    if (isCardsPage) currentTheme = "precision";
    root.dataset.theme = currentTheme;
    if (persist) storage.set("roenlyn-theme", theme);
    const meta = document.getElementById("themeColor");
    if (meta) meta.setAttribute("content", isCardsPage ? "#0c222d" : THEME_COLORS[currentTheme]);
  }

  function syncPageLinks() {
    if (isCardsPage) {
      document.querySelectorAll("a[data-preview-theme]").forEach((link) => {
        const theme = link.dataset.previewTheme;
        link.setAttribute("href", "index.html?theme=" + encodeURIComponent(theme) + "&lang=" + currentLang);
      });
      document.querySelectorAll("a[data-home-link]").forEach((link) => {
        link.setAttribute("href", "index.html?theme=" + encodeURIComponent(previewTheme) + "&lang=" + currentLang);
      });
    } else {
      const theme = currentTheme;
      const query = "?theme=" + encodeURIComponent(theme) + "&lang=" + currentLang;
      document.querySelectorAll("a[data-internal]").forEach((link) => {
        const base = link.dataset.base || "style-cards.html";
        const hashAt = base.indexOf("#");
        const path = hashAt === -1 ? base : base.slice(0, hashAt);
        const hash = hashAt === -1 ? "" : base.slice(hashAt);
        link.setAttribute("href", path + query + hash);
      });
    }
  }

  /* ----------------------------- Language ---------------------------- */
  function applyTranslations() {
    root.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      const value = t(key);
      if (value !== undefined) node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((node) => {
      node.getAttribute("data-i18n-attr").split(";").forEach((pair) => {
        const divider = pair.indexOf(":");
        if (divider < 1) return;
        const attr = pair.slice(0, divider).trim();
        const key = pair.slice(divider + 1).trim();
        const value = t(key);
        if (value !== undefined) node.setAttribute(attr, value);
      });
    });
    const metaDescription = document.getElementById("metaDescription");
    if (metaDescription) {
      const metaKey = isCardsPage ? "sc.metaDescription" : (document.body.dataset.metaKey || "meta.description");
      metaDescription.setAttribute("content", t(metaKey));
    }
    if (langToggle) {
      const current = langToggle.querySelector(".lang-current");
      const other = langToggle.querySelector(".lang-other");
      if (current) current.textContent = currentLang.toUpperCase();
      if (other) other.textContent = currentLang === "en" ? "ES" : "EN";
    }
    if (menuToggle) {
      menuToggle.setAttribute("aria-label", t(menuOpen ? "nav.closeMenu" : "nav.openMenu"));
    }
    syncPageLinks();
    refreshQuoteLanguage();
  }

  function setLang(lang) {
    currentLang = lang === "es" ? "es" : "en";
    storage.set("roenlyn-lang", currentLang);
    applyTranslations();
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLang(currentLang === "en" ? "es" : "en");
    });
  }

  /* ------------------------------ Mobile ----------------------------- */
  function setMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuOpen = Boolean(open);
    menuToggle.setAttribute("aria-expanded", String(menuOpen));
    menuToggle.setAttribute("aria-label", t(menuOpen ? "nav.closeMenu" : "nav.openMenu"));
    mobileNav.hidden = !menuOpen;
    root.classList.toggle("menu-open", menuOpen);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => setMenu(!menuOpen));
    mobileNav.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (menuOpen && !event.target.closest(".masthead")) setMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && menuOpen) setMenu(false);
    });
  }

  /* ------------------------------ FAQ -------------------------------- */
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => { if (other !== item && other.open) other.open = false; });
    });
  });

  /* ------------------------------ Quote ------------------------------ */
  const dialog = document.getElementById("quoteDialog");
  const quoteFormView = document.getElementById("quoteFormView");
  const dialogShell = dialog ? dialog.querySelector(".dialog-shell") : null;
  const quoteSuccessView = document.getElementById("quoteSuccessView");
  const quoteSuccessTitle = document.getElementById("quoteSuccessTitle");
  const quoteForm = document.getElementById("quoteForm");
  const quoteName = document.getElementById("quoteName");
  const quoteEmail = document.getElementById("quoteEmail");
  const quoteCompany = document.getElementById("quoteCompany");
  const quoteService = document.getElementById("quoteService");
  const quoteDetails = document.getElementById("quoteDetails");
  const formError = document.getElementById("formError");
  const quoteInterest = document.getElementById("quoteInterest");
  const quoteInterestValue = document.getElementById("quoteInterestValue");
  const quoteSubmit = document.getElementById("quoteSubmit");
  const quoteDone = document.getElementById("quoteDone");
  const dialogClose = document.getElementById("dialogClose");
  const quoteCancel = document.getElementById("quoteCancel");
  const quoteHoney = quoteForm ? quoteForm.elements.namedItem("_honey") : null;
  const QUOTE_ENDPOINT = "https://formsubmit.co/ajax/2039846245@qq.com";
  const CLASS_ENDPOINT = "https://inquiry-proxy.cpu152650311.workers.dev/inquiry";
  const SITE_ID = "郭椿娥";
  const QUOTE_TIMEOUT_MS = 20000;
  const quoteState = { context: null, sending: false, errorKey: null, lastTrigger: null };
  const formFields = quoteForm ? [
    { el: quoteName, errorEl: document.getElementById("quoteNameError"), errorKey: "errors.name", test: (value) => value.trim().length >= 2 },
    { el: quoteEmail, errorEl: document.getElementById("quoteEmailError"), errorKey: "errors.email", test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) },
    { el: quoteDetails, errorEl: document.getElementById("quoteDetailsError"), errorKey: "errors.details", test: (value) => value.trim().length >= 10 }
  ] : [];

  function setFieldError(field, message) {
    if (!field || !field.errorEl) return;
    if (message) {
      field.el.setAttribute("aria-invalid", "true");
      field.errorEl.textContent = message;
      field.errorEl.hidden = false;
    } else {
      field.el.removeAttribute("aria-invalid");
      field.errorEl.textContent = "";
      field.errorEl.hidden = true;
    }
  }

  function updateInterest() {
    if (!quoteInterest || !quoteInterestValue) return;
    if (quoteState.context) {
      quoteInterestValue.textContent = t("context." + quoteState.context);
      quoteInterest.hidden = false;
    } else {
      quoteInterest.hidden = true;
    }
  }

  function showQuoteForm() {
    if (!quoteFormView || !quoteSuccessView) return;
    quoteFormView.hidden = false;
    quoteSuccessView.hidden = true;
  }

  function showQuoteSuccess() {
    if (!quoteFormView || !quoteSuccessView) return;
    quoteFormView.hidden = true;
    quoteSuccessView.hidden = false;
    if (dialogShell) dialogShell.scrollTop = 0;
    if (quoteSuccessTitle) quoteSuccessTitle.focus();
  }

  function readQuoteData() {
    return {
      name: quoteName.value.trim(),
      email: quoteEmail.value.trim(),
      company: quoteCompany.value.trim(),
      service: quoteService.value,
      details: quoteDetails.value.trim(),
      context: quoteState.context
    };
  }

  function buildQuotePayload(data) {
    const payload = {
      name: data.name,
      email: data.email,
      company: data.company || "",
      service: t(SERVICE_KEYS[data.service] || "quote.serviceOther"),
      message: data.details,
      page_url: window.location.href,
      _subject: t("quote.emailSubject") + " " + data.name,
      _replyto: data.email,
      _template: "table",
      _captcha: "false"
    };
    if (data.context) payload.interest = t("context." + data.context);
    return payload;
  }

  function buildClassPayload(data) {
    return {
      source: SITE_ID,
      name: data.name,
      email: data.email,
      company: data.company || "",
      message: data.details,
      site_url: window.location.origin,
      page: window.location.pathname,
      _honey: quoteHoney ? quoteHoney.value : ""
    };
  }

  async function postJson(url, payload, signal) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
      credentials: "omit",
      signal
    });
    let result = null;
    try { result = await response.json(); } catch (error) { result = null; }
    const accepted = result && (result.success === true || result.success === "true");
    if (!response.ok || !accepted) {
      throw new Error((result && result.message) || ("Request failed (" + response.status + ")"));
    }
    return result;
  }

  async function sendQuote(data) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), QUOTE_TIMEOUT_MS);
    try {
      const results = await Promise.allSettled([
        postJson(QUOTE_ENDPOINT, buildQuotePayload(data), controller.signal),
        postJson(CLASS_ENDPOINT, buildClassPayload(data), controller.signal)
      ]);
      const emailOk = results[0].status === "fulfilled";
      const classOk = results[1].status === "fulfilled";
      if (!emailOk && window.console) console.warn("Email delivery failed:", results[0].reason && results[0].reason.message ? results[0].reason.message : results[0].reason);
      if (!classOk && window.console) console.warn("Class inquiry system delivery failed:", results[1].reason && results[1].reason.message ? results[1].reason.message : results[1].reason);
      if (!emailOk && !classOk) {
        throw new Error("Both email and class inquiry delivery failed");
      }
      return { emailOk, classOk };
    } finally {
      window.clearTimeout(timer);
    }
  }

  function updateQuoteSubmitLabel() {
    if (!quoteSubmit) return;
    const label = quoteSubmit.querySelector("[data-i18n]");
    if (!label) return;
    const key = quoteState.sending ? "quote.sending" : "quote.send";
    label.dataset.i18n = key;
    label.textContent = t(key);
  }

  function setQuoteSending(sending) {
    quoteState.sending = Boolean(sending);
    if (quoteSubmit) {
      quoteSubmit.disabled = quoteState.sending;
      quoteSubmit.setAttribute("aria-busy", String(quoteState.sending));
    }
    if (quoteCancel) quoteCancel.disabled = quoteState.sending;
    if (dialogClose) dialogClose.disabled = quoteState.sending;
    if (quoteForm) quoteForm.setAttribute("aria-busy", String(quoteState.sending));
    updateQuoteSubmitLabel();
  }

  function refreshQuoteLanguage() {
    if (!dialog) return;
    updateInterest();
    updateQuoteSubmitLabel();
    if (formError && !formError.hidden) formError.textContent = t(quoteState.errorKey || "errors.summary");
    formFields.forEach((field) => {
      if (field.el && field.el.getAttribute("aria-invalid") === "true") setFieldError(field, t(field.errorKey));
    });
  }

  function openQuote(trigger) {
    if (!dialog || !quoteFormView || quoteState.sending) return;
    quoteState.lastTrigger = trigger || document.activeElement;
    quoteState.context = trigger && trigger.dataset.context ? trigger.dataset.context : null;
    const service = trigger && trigger.dataset.service ? trigger.dataset.service : "turnkey";
    if (quoteService && Array.from(quoteService.options).some((option) => option.value === service)) quoteService.value = service;
    formError.hidden = true;
    quoteState.errorKey = null;
    formFields.forEach((field) => setFieldError(field, ""));
    showQuoteForm();
    updateInterest();
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    root.classList.add("modal-open");
    window.setTimeout(() => {
      if (!quoteName) return;
      if (!quoteName.value.trim()) quoteName.focus();
      else if (quoteDetails && !quoteDetails.value.trim()) quoteDetails.focus();
      else quoteName.focus();
    }, 30);
  }

  function closeQuote() {
    if (!dialog || !dialog.open || quoteState.sending) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    root.classList.remove("modal-open");
    if (quoteState.lastTrigger && document.contains(quoteState.lastTrigger)) quoteState.lastTrigger.focus();
  }

  if (dialog && quoteForm) {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".js-quote");
      if (!trigger) return;
      event.preventDefault();
      openQuote(trigger);
    });

    if (dialogClose) dialogClose.addEventListener("click", closeQuote);
    if (quoteCancel) quoteCancel.addEventListener("click", closeQuote);
    dialog.addEventListener("close", () => {
      root.classList.remove("modal-open");
      if (quoteState.lastTrigger && document.contains(quoteState.lastTrigger)) {
        quoteState.lastTrigger.focus();
      }
    });
    dialog.addEventListener("cancel", (event) => {
      if (quoteState.sending) {
        event.preventDefault();
        return;
      }
      root.classList.remove("modal-open");
    });
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) closeQuote();
    });

    quoteForm.addEventListener("input", (event) => {
      const target = event.target;
      const field = formFields.find((item) => item.el === target);
      if (field) setFieldError(field, "");
      if (target && target.getAttribute && target.getAttribute("aria-invalid") !== "true" && formError) {
        const anyInvalid = formFields.some((item) => item.el && item.el.getAttribute("aria-invalid") === "true");
        if (!anyInvalid) {
          formError.hidden = true;
          quoteState.errorKey = null;
        }
      }
    });

    quoteForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (quoteState.sending) return;
      let firstInvalid = null;
      formFields.forEach((field) => {
        const valid = field.test(field.el.value);
        setFieldError(field, valid ? "" : t(field.errorKey));
        if (!valid && !firstInvalid) firstInvalid = field.el;
      });
      if (firstInvalid) {
        quoteState.errorKey = "errors.summary";
        formError.textContent = t("errors.summary");
        formError.hidden = false;
        firstInvalid.focus();
        return;
      }
      if (quoteHoney && quoteHoney.value) {
        quoteForm.reset();
        quoteState.context = null;
        updateInterest();
        showQuoteSuccess();
        return;
      }
      const data = readQuoteData();
      quoteState.errorKey = null;
      formError.hidden = true;
      setQuoteSending(true);
      try {
        await sendQuote(data);
        quoteForm.reset();
        quoteState.context = null;
        setQuoteSending(false);
        updateInterest();
        showQuoteSuccess();
      } catch (error) {
        setQuoteSending(false);
        quoteState.errorKey = "quote.sendError";
        formError.textContent = t(quoteState.errorKey);
        formError.hidden = false;
        if (window.console && console.warn) console.warn("Inquiry could not be sent:", error && error.message ? error.message : error);
      }
    });

    if (quoteDone) quoteDone.addEventListener("click", closeQuote);
  }

  /* --------------------------- Style cards --------------------------- */
  if (isCardsPage) {
    previewTheme = THEMES.includes(fromQuery("theme")) ? fromQuery("theme") : previewTheme;
    document.querySelectorAll("[data-style-card]").forEach((card) => {
      card.classList.toggle("is-current", card.dataset.styleCard === previewTheme);
    });
    document.querySelectorAll("a[data-preview-theme]").forEach((link) => {
      link.addEventListener("click", () => {
        storage.set("roenlyn-theme", link.dataset.previewTheme);
      });
    });
  }

  /* ------------------------------- Init ------------------------------ */
  if (isCardsPage) storage.set("roenlyn-theme", previewTheme);
  if (!isCardsPage && THEMES.includes(fromQuery("theme"))) storage.set("roenlyn-theme", fromQuery("theme"));
  if (fromQuery("lang") === "en" || fromQuery("lang") === "es") storage.set("roenlyn-lang", fromQuery("lang"));
  applyTheme(isCardsPage ? "precision" : currentTheme, false);
  refreshQuoteLanguage();
  applyTranslations();
  setMenu(false);
})();
