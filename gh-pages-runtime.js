/* Starline Real Estate GitHub Pages Static Runtime Polyfill */
(function () {
  if (typeof window === "undefined" || window.__starlineStaticRuntimeInstalled) return;
  window.__starlineStaticRuntimeInstalled = true;

  var BASE_PATH = "/starline-real-estate-site";
  var PROP_ALIASES = {"cmxhdl1ai00alj63yqbc8ak74":"SL-10001","SL-10001":"SL-10001","sl-10001":"SL-10001","sl-10001-panoramen-chetiristaen-penthaus-s-frontalna-morska-panorama-v-kv":"SL-10001","cmxhdl1bd00aqj63yzu5qbze8":"SL-10002","SL-10002":"SL-10002","sl-10002":"SL-10002","sl-10002-savremenna-rezidentsiya-s-otoplyaem-baseyn-i-borov-dvor-v-kv-boy":"SL-10002","cmxhdl1c700avj63y6diqr4ox":"SL-10003","SL-10003":"SL-10003","sl-10003":"SL-10003","sl-10003-tristaen-luksozen-apartament-v-zatvoren-kompleks-do-doktorski-pa":"SL-10003","cmxhdl1d200b0j63yv1uaayxn":"SL-10004","SL-10004":"SL-10004","sl-10004":"SL-10004","sl-10004-dvustaen-butikov-apartament-do-morskata-gradina-v-kv-chayka-varn":"SL-10004","cmxhdl1dv00b5j63ybadc19r1":"SL-10005","SL-10005":"SL-10005","sl-10005":"SL-10005","sl-10005-dizaynerski-tristaen-apartament-pod-naem-na-parva-liniya-do-mors":"SL-10005","cmxhdl1eo00baj63y1dpb9r5a":"SL-10006","SL-10006":"SL-10006","sl-10006":"SL-10006","sl-10006-samostoyatelna-semeyna-kashta-s-panorama-kam-plovdiv-i-rodopite":"SL-10006","cmxhdl1ff00bfj63yp0m3yam6":"SL-10007","SL-10007":"SL-10007","sl-10007":"SL-10007","sl-10007-ureguliran-panoramen-partsel-upi-s-morska-gledka-v-m-t-trakata-v":"SL-10007","cmxhdl1g700bkj63y0afmtdg2":"SL-10008","SL-10008":"SL-10008","sl-10008":"SL-10008","sl-10008-predstavitelen-ofis-klas-a-pod-naem-na-bul-vitosha-i-kv-lozenets":"SL-10008","cmxhdl1gz00bpj63yhk2s45rw":"SL-10009","SL-10009":"SL-10009","sl-10009":"SL-10009","sl-10009-sredizemnomorska-vila-s-infiniti-baseyn-v-nueva-andaluc-a-marbey":"SL-10009","cmxhdl1hs00buj63ybxexjlqu":"SL-10010","SL-10010":"SL-10010","sl-10010":"SL-10010","sl-10010-morski-mezonet-na-parva-liniya-plazh-v-kasandra-halkidiki-gartsi":"SL-10010","cmxhdl1ik00bzj63yxuolw6rs":"SL-10011","SL-10011":"SL-10011","sl-10011":"SL-10011","sl-10011-investitsionen-apartament-s-panorama-kam-yahtenoto-pristanishte":"SL-10011","cmxhdl1js00c4j63ys5a4j8ac":"SL-10012","SL-10012":"SL-10012","sl-10012":"SL-10012","sl-10012-butikov-morski-apartament-s-terasa-nad-dvoretsa-v-balchik":"SL-10012"};
  var KNOWN_RSC_ROUTES = {"/":1,"/imoti":1,"/prodava":1,"/otdava-pod-naem":1,"/novo-stroitelstvo":1,"/ekskluzivni-imoti":1,"/imoti-v-chujbina":1,"/otsenka-na-imot":1,"/brokeri":1,"/blog":1,"/media":1,"/nagradi":1,"/otzivi":1,"/karieri":1,"/kontakti":1,"/ljubimi":1,"/sravni":1,"/prosledi":1,"/obshti-usloviya":1,"/politika-za-poveritelnost":1,"/admin/login":1,"/imoti/SL-10001":1,"/imoti/sl-10001":1,"/imoti/sl-10001-panoramen-chetiristaen-penthaus-s-frontalna-morska-panorama-v-kv":1,"/imoti/SL-10002":1,"/imoti/sl-10002":1,"/imoti/sl-10002-savremenna-rezidentsiya-s-otoplyaem-baseyn-i-borov-dvor-v-kv-boy":1,"/imoti/SL-10003":1,"/imoti/sl-10003":1,"/imoti/sl-10003-tristaen-luksozen-apartament-v-zatvoren-kompleks-do-doktorski-pa":1,"/imoti/SL-10004":1,"/imoti/sl-10004":1,"/imoti/sl-10004-dvustaen-butikov-apartament-do-morskata-gradina-v-kv-chayka-varn":1,"/imoti/SL-10005":1,"/imoti/sl-10005":1,"/imoti/sl-10005-dizaynerski-tristaen-apartament-pod-naem-na-parva-liniya-do-mors":1,"/imoti/SL-10006":1,"/imoti/sl-10006":1,"/imoti/sl-10006-samostoyatelna-semeyna-kashta-s-panorama-kam-plovdiv-i-rodopite":1,"/imoti/SL-10007":1,"/imoti/sl-10007":1,"/imoti/sl-10007-ureguliran-panoramen-partsel-upi-s-morska-gledka-v-m-t-trakata-v":1,"/imoti/SL-10008":1,"/imoti/sl-10008":1,"/imoti/sl-10008-predstavitelen-ofis-klas-a-pod-naem-na-bul-vitosha-i-kv-lozenets":1,"/imoti/SL-10009":1,"/imoti/sl-10009":1,"/imoti/sl-10009-sredizemnomorska-vila-s-infiniti-baseyn-v-nueva-andaluc-a-marbey":1,"/imoti/SL-10010":1,"/imoti/sl-10010":1,"/imoti/sl-10010-morski-mezonet-na-parva-liniya-plazh-v-kasandra-halkidiki-gartsi":1,"/imoti/SL-10011":1,"/imoti/sl-10011":1,"/imoti/sl-10011-investitsionen-apartament-s-panorama-kam-yahtenoto-pristanishte":1,"/imoti/SL-10012":1,"/imoti/sl-10012":1,"/imoti/sl-10012-butikov-morski-apartament-s-terasa-nad-dvoretsa-v-balchik":1,"/brokeri/ognyan-stefanov":1,"/brokeri/aleksandar-nikolov":1,"/brokeri/elena-vladimirova":1,"/brokeri/kaloyan-dimitrov":1,"/brokeri/viktoriya-stoyanova":1,"/brokeri/martin-georgiev":1,"/brokeri/desislava-marinova":1,"/blog/investitsiya-v-imot-v-ispaniya-i-gartsiya":1,"/blog/pokupka-na-imot-na-zeleno-ili-s-akt-16":1,"/blog/kak-da-proverim-imot-predi-pokupka-yuridicheski-narachnik":1,"/blog/pazar-na-luksozni-imoti-v-bulgaria-2026-analiz":1,"/admin":1,"/admin/properties":1,"/admin/inquiries":1,"/admin/deals":1,"/admin/crm-calendar":1,"/admin/brokers":1,"/admin/blog":1,"/admin/locations":1,"/admin/media":1,"/admin/theme-editor":1,"/admin/ai-studio":1,"/admin/content":1,"/admin/navigation":1,"/admin/translations":1,"/admin/design":1,"/admin/analytics":1,"/admin/import-export":1,"/admin/integrations":1,"/admin/api-docs":1,"/admin/database":1,"/admin/diagnostics":1,"/admin/security":1,"/admin/settings":1};
  var DEMO_USERS = {"admin":{"id":"cmxhdl183009zj63ycm7md5iv","email":"admin@starline.bg","name":"Главен Администратор — Starline","role":"SUPER_ADMIN","brokerId":null},"broker":{"id":"cmxhdl18c00a1j63yese9dhmi","email":"broker@starline.bg","name":"Александър Николов","role":"BROKER","brokerId":"cmxhf6mbt002jj6jj28w2iiga"}};
  var HEADING_FONT_MAP = {"Playfair Display":{"googleSpec":null,"fallbackStack":"Georgia, \"Times New Roman\", serif"},"Cormorant Garamond":{"googleSpec":"Cormorant+Garamond:wght@400;500;600;700","fallbackStack":"Georgia, \"Times New Roman\", serif"},"Lora":{"googleSpec":"Lora:wght@400;500;600;700","fallbackStack":"Georgia, serif"},"Merriweather":{"googleSpec":"Merriweather:wght@400;700","fallbackStack":"Georgia, serif"},"EB Garamond":{"googleSpec":"EB+Garamond:wght@400;500;600;700;800","fallbackStack":"Georgia, serif"},"Philosopher":{"googleSpec":"Philosopher:wght@400;700","fallbackStack":"Georgia, serif"},"Montserrat":{"googleSpec":"Montserrat:wght@400;500;600;700;800","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Manrope":{"googleSpec":"Manrope:wght@400;500;600;700;800","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"}};
  var BODY_FONT_MAP = {"Inter":{"googleSpec":null,"fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Manrope":{"googleSpec":"Manrope:wght@400;500;600;700;800","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Plus Jakarta Sans":{"googleSpec":"Plus+Jakarta+Sans:wght@400;500;600;700;800","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Rubik":{"googleSpec":"Rubik:wght@400;500;600;700","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Raleway":{"googleSpec":"Raleway:wght@400;500;600;700;800","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Open Sans":{"googleSpec":"Open+Sans:wght@400;500;600;700;800","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"},"Montserrat":{"googleSpec":"Montserrat:wght@400;500;600;700","fallbackStack":"system-ui, -apple-system, \"Segoe UI\", sans-serif"}};
  var DEFAULT_THEME_TOKENS = {"themePreset":"royal-obsidian","darkBgHex":"#070C18","darkSurfaceHex":"#0D1629","goldAccentHex":"#D4AF37","lightBgHex":"#FAF8F4","cardSurfaceHex":"#FFFFFF","bodyTextHex":"#0D1629","headingFont":"Playfair Display","bodyFont":"Inter","baseFontSizePx":16,"headingScale":1,"headingWeight":600,"headingLetterSpacingEm":-0.012,"headingLineHeight":1.15,"headingTransform":"none","bodyLineHeight":1.6,"bodyLetterSpacingEm":0.004,"badgeLetterSpacingEm":0.22,"buttonRadiusPx":16,"sectionSpacing":"balanced","tiltIntensity":5,"glareIntensity":0.2,"enableWebGL3D":true,"enableLenisScroll":true,"showPropertyFinderWizard":true,"showInlineEditPills":true,"vipDisplayMode":"both"};
  var DEFAULT_BOT_CONFIG = {"enabled":true,"botName":{"bg":"AI Имотен Съветник","en":"AI Property Advisor","de":"KI Immobilien-Berater","ru":"AI Имотный Консультант"},"botSubtitle":{"bg":"STARLINE AI CONCIERGE • 4 ЕЗИКА","en":"STARLINE AI CONCIERGE • 4-LANG","de":"STARLINE KI-BERATER • 4 SPRACHEN","ru":"STARLINE AI КОНСЬЕРЖ • 4 ЯЗЫКА"},"welcomeMessage":{"bg":"Здравейте! Опишете свободно какъв имот търсите (може и на латиница) или попитайте за етапно плащане с 0% оскъпяване, нотариални такси, оценка за продажба или офис контакти.","en":"Welcome! Describe your ideal property in your own words — or ask about 0%-markup developer milestone plans, statutory closing costs, property valuation, or our offices.","de":"Willkommen! Beschreiben Sie Ihre Wunschimmobilie in eigenen Worten — oder fragen Sie nach 0%-Aufschlag-Stufenzahlungen, Kaufnebenkosten, Bewertung oder unseren Büros.","ru":"Здравствуйте! Опишите желаемую недвижимость своими словами — или спросите о поэтапной оплате 0%, расходах на оформление, оценке объекта или контактах офисов."},"quickPrompts":{"bg":["3-стаен във Варна до 350 000 €","Обзаведен имот с морска панорама и Акт 16","Имоти в чужбина — Марбея или Дубай","Как се плаща на етапи при ново строителство?"],"en":["3-room apartment in Varna up to 350,000 €","Furnished sea-view residence with Act 16","International luxury villas in Marbella or Dubai","How do 0%-markup developer milestone payments work?"],"de":["3-Zimmer-Wohnung in Warna bis 350.000 €","Möblierte Wohnung mit Meerblick & Akt 16","Auslandsimmobilien in Marbella oder Dubai","Wie funktioniert die Bauträger-Stufenzahlung ohne Aufschlag?"],"ru":["3-комнатная в Варне до 350 000 €","Меблированная квартира с видом на море и Акт 16","Недвижимость за рубежом — Марбелья или Дубай","Как работает поэтапная оплата 0% в новостройках?"]},"tone":"LUXURY_ADVISOR","position":"bottom-left","accentHex":"#D4AF37","enableVoiceInput":true,"enableWizardTab":true,"enableFeedbackButtons":true,"showRoiMetrics":true,"customSystemInstruction":"","faqItems":[{"id":"faq-commission","question":"Каква е комисионната на Starline Real Estate?","keywords":["комисион","такса агенция","commission","agency fee","provision","комисси"],"answer":{"bg":"### Прозрачно възнаграждение на Starline Real Estate\nСтандартното посредническо възнаграждение при покупка/продажба е **3%** (при директни проекти от избрани строители в „Ново строителство“ може да е **0% за купувача**). Включва пълна 7-степенна вещноправна проверка, договаряне на цената и нотариално съпровождане.","en":"### Transparent Starline Advisory Fee\nOur standard brokerage fee is **3%** (select direct new-development mandates carry **0% buyer fee**). It includes full 7-step title due diligence, price negotiation, and end-to-end Notary representation.","de":"### Transparente Starline-Provision\nUnsere reguläre Maklergebühr beträgt **3%** (bei ausgewählten Neubauprojekten **0% Käuferprovision**). Inklusive vollständiger Lastenfreiheitsprüfung und notarieller Begleitung.","ru":"### Прозрачная комиссия Starline Real Estate\nСтандартное вознаграждение агентства составляет **3%** (по ряду новостроек от партнёров — **0% для покупателя**). Включает полную 7-ступенчатую юридическую проверку и сопровождение у нотариуса."},"enabled":true},{"id":"faq-documents","question":"Какви документи проверявате преди покупка?","keywords":["документ","тежест","нотариус","проверка","documents","due diligence","encumbrance","unterlagen","документы"],"answer":{"bg":"### 7-Степенна Юридическа Проверка на Starline\nПреди всяко капаро юристите ни проверяват:\n• Удостоверение за вещни тежести (10 години назад)\n• История на собствеността и нотариални актове\n• Кадастрална скица / схема и данъчна оценка\n• Разрешение за строеж, Акт 14 / 15 / 16 и липса на съдебни спорове.","en":"### Starline 7-Step Legal Due Diligence\nBefore any deposit, our real-estate attorneys verify:\n• 10-year Encumbrance Certificate from the Property Registry\n• Full chain of title & prior notary deeds\n• Cadastre schematic & municipal tax clearance\n• Building permits, Act 14 / 15 / 16, and litigation checks.","de":"### 7-Stufen-Rechtsprüfung von Starline\nVor jeder Anzahlung prüfen unsere Juristen:\n• Lastenfreiheitsbescheinigung (10 Jahre rückwirkend)\n• Vollständige Eigentumshistorie & Notarurkunden\n• Katasterauszug & Steuerunbedenklichkeit\n• Baugenehmigung sowie Akt 14 / 15 / 16.","ru":"### 7-Ступенчатая Юридическая Проверка Starline\nПеред задатком наши юристы проверяют:\n• Справку об отсутствии обременений (за 10 лет)\n• Полную историю права собственности\n• Кадастровую схему и налоговую чистоту\n• Разрешение на строительство и Акт 14 / 15 / 16."},"enabled":true}]};
  var ADMIN_SESSION_KEY = "starline_static_admin_session";
  var PROPS_OVERRIDE_KEY = "starline_static_props_override";
  var SETTINGS_OVERRIDE_KEY = "starline_static_settings_override";
  var CONTENT_OVERRIDE_KEY = "starline_static_content_override";
  var THEME_OVERRIDE_KEY = "starline_static_theme_override";
  var CHATBOT_OVERRIDE_KEY = "starline_static_chatbot_override";
  var CHATBOT_FEEDBACK_KEY = "starline_static_chatbot_feedback";
  var SAFE_HEX_RE = /^#[0-9A-Fa-f]{6}$/;
  var origFetch = window.fetch.bind(window);
  var cache = Object.create(null);

  function stripBase(p) {
    if (!BASE_PATH) return p || "/";
    if (p === BASE_PATH || p === BASE_PATH + "/") return "/";
    if (p.indexOf(BASE_PATH + "/") === 0) return p.slice(BASE_PATH.length) || "/";
    return p || "/";
  }

  function safeHex(val, fallback) {
    if (typeof val === "string" && SAFE_HEX_RE.test(val.trim())) {
      return val.trim().toUpperCase();
    }
    return fallback;
  }

  function clampNum(val, min, max, fallback) {
    var n = typeof val === "number" ? val : Number(val);
    if (!isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function hexToRgb(hex) {
    var clean = String(hex || "#000000").replace("#", "");
    return [
      parseInt(clean.slice(0, 2), 16) || 0,
      parseInt(clean.slice(2, 4), 16) || 0,
      parseInt(clean.slice(4, 6), 16) || 0,
    ];
  }

  function mixHex(hexA, hexB, ratioB) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var t = Math.min(1, Math.max(0, ratioB));
    var r = Math.round(a[0] * (1 - t) + b[0] * t);
    var g = Math.round(a[1] * (1 - t) + b[1] * t);
    var bl = Math.round(a[2] * (1 - t) + b[2] * t);
    return "#" + [r, g, bl].map(function (v) {
      var s = v.toString(16);
      return (s.length < 2 ? "0" + s : s).toUpperCase();
    }).join("");
  }

  function sanitizeStaticDesignTokens(raw) {
    var src = raw && typeof raw === "object" ? raw : {};
    var def = DEFAULT_THEME_TOKENS;
    var w = Number(src.headingWeight);
    var headingWeight = (w === 400 || w === 500 || w === 600 || w === 700 || w === 800) ? w : def.headingWeight;
    var headingFont = typeof src.headingFont === "string" && HEADING_FONT_MAP[src.headingFont] ? src.headingFont : def.headingFont;
    var bodyFont = typeof src.bodyFont === "string" && BODY_FONT_MAP[src.bodyFont] ? src.bodyFont : def.bodyFont;
    var headingTransform = (src.headingTransform === "uppercase" || src.headingTransform === "capitalize") ? src.headingTransform : "none";
    var sectionSpacing = (src.sectionSpacing === "compact" || src.sectionSpacing === "editorial") ? src.sectionSpacing : "balanced";
    var vipDisplayMode = (src.vipDisplayMode === "grid" || src.vipDisplayMode === "carousel") ? src.vipDisplayMode : "both";
    var rawRad = Number(src.buttonRadiusPx);
    var buttonRadiusPx = rawRad === 9999 ? 9999 : Math.round(clampNum(src.buttonRadiusPx, 0, 32, def.buttonRadiusPx));
    return {
      themePreset: typeof src.themePreset === "string" && /^[a-z0-9-]{2,40}$/i.test(src.themePreset) ? src.themePreset : def.themePreset,
      darkBgHex: safeHex(src.darkBgHex, def.darkBgHex),
      darkSurfaceHex: safeHex(src.darkSurfaceHex, def.darkSurfaceHex),
      goldAccentHex: safeHex(src.goldAccentHex, def.goldAccentHex),
      lightBgHex: safeHex(src.lightBgHex, def.lightBgHex),
      cardSurfaceHex: safeHex(src.cardSurfaceHex, def.cardSurfaceHex),
      bodyTextHex: safeHex(src.bodyTextHex, def.bodyTextHex),
      headingFont: headingFont,
      bodyFont: bodyFont,
      baseFontSizePx: Number(clampNum(src.baseFontSizePx, 14, 18, def.baseFontSizePx).toFixed(1)),
      headingScale: Number(clampNum(src.headingScale, 0.85, 1.35, def.headingScale).toFixed(2)),
      headingWeight: headingWeight,
      headingLetterSpacingEm: Number(clampNum(src.headingLetterSpacingEm, -0.04, 0.14, def.headingLetterSpacingEm).toFixed(3)),
      headingLineHeight: Number(clampNum(src.headingLineHeight, 1.05, 1.45, def.headingLineHeight).toFixed(2)),
      headingTransform: headingTransform,
      bodyLineHeight: Number(clampNum(src.bodyLineHeight, 1.4, 1.9, def.bodyLineHeight).toFixed(2)),
      bodyLetterSpacingEm: Number(clampNum(src.bodyLetterSpacingEm, -0.01, 0.06, def.bodyLetterSpacingEm).toFixed(3)),
      badgeLetterSpacingEm: Number(clampNum(src.badgeLetterSpacingEm, 0.08, 0.3, def.badgeLetterSpacingEm).toFixed(2)),
      buttonRadiusPx: buttonRadiusPx,
      sectionSpacing: sectionSpacing,
      tiltIntensity: Number(clampNum(src.tiltIntensity, 0, 10, def.tiltIntensity).toFixed(1)),
      glareIntensity: Number(clampNum(src.glareIntensity, 0, 0.45, def.glareIntensity).toFixed(2)),
      enableWebGL3D: src.enableWebGL3D !== false,
      enableLenisScroll: src.enableLenisScroll !== false,
      showPropertyFinderWizard: src.showPropertyFinderWizard !== false,
      showInlineEditPills: src.showInlineEditPills !== false,
      vipDisplayMode: vipDisplayMode,
    };
  }

  function buildStaticThemeCss(rawTokens) {
    var t = sanitizeStaticDesignTokens(rawTokens);
    var def = DEFAULT_THEME_TOKENS;
    var hOpt = HEADING_FONT_MAP[t.headingFont] || HEADING_FONT_MAP["Playfair Display"];
    var bOpt = BODY_FONT_MAP[t.bodyFont] || BODY_FONT_MAP["Inter"];
    var hasCustomColors =
      t.darkBgHex !== def.darkBgHex ||
      t.darkSurfaceHex !== def.darkSurfaceHex ||
      t.goldAccentHex !== def.goldAccentHex ||
      t.lightBgHex !== def.lightBgHex ||
      t.cardSurfaceHex !== def.cardSurfaceHex ||
      t.bodyTextHex !== def.bodyTextHex;
    var hasCustomTypography =
      t.headingFont !== def.headingFont ||
      t.bodyFont !== def.bodyFont ||
      t.baseFontSizePx !== def.baseFontSizePx ||
      t.headingScale !== def.headingScale ||
      t.headingWeight !== def.headingWeight ||
      t.headingLetterSpacingEm !== def.headingLetterSpacingEm ||
      t.headingLineHeight !== def.headingLineHeight ||
      t.headingTransform !== def.headingTransform ||
      t.bodyLineHeight !== def.bodyLineHeight ||
      t.bodyLetterSpacingEm !== def.bodyLetterSpacingEm ||
      t.badgeLetterSpacingEm !== def.badgeLetterSpacingEm ||
      t.buttonRadiusPx !== def.buttonRadiusPx ||
      t.sectionSpacing !== def.sectionSpacing;
    if (!hasCustomColors && !hasCustomTypography) return "";
    var accentLight = mixHex(t.goldAccentHex, "#FFFFFF", 0.55);
    var accentDark = mixHex(t.goldAccentHex, "#000000", 0.32);
    var accentDeepInk = mixHex(t.goldAccentHex, "#1A1200", 0.45);
    var rgb = hexToRgb(t.goldAccentHex);
    var sectionPy = t.sectionSpacing === "compact" ? "2.5rem" : t.sectionSpacing === "editorial" ? "5.5rem" : "3.75rem";
    var lines = [
      ":root {",
      "  --sl-bg-dark: " + t.darkBgHex + ";",
      "  --sl-bg-dark-surface: " + t.darkSurfaceHex + ";",
      "  --sl-bg-light: " + t.lightBgHex + ";",
      "  --sl-card-surface: " + t.cardSurfaceHex + ";",
      "  --sl-body-text: " + t.bodyTextHex + ";",
      "  --sl-accent: " + t.goldAccentHex + ";",
      "  --sl-accent-light: " + accentLight + ";",
      "  --sl-accent-dark: " + accentDark + ";",
      "  --sl-accent-rgb: " + rgb[0] + ", " + rgb[1] + ", " + rgb[2] + ";",
      "  --font-serif: \"" + t.headingFont + "\", " + hOpt.fallbackStack + ";",
      "  --font-sans: \"" + t.bodyFont + "\", " + bOpt.fallbackStack + ";",
      "  --sl-base-font-size: " + t.baseFontSizePx + "px;",
      "  --sl-heading-scale: " + t.headingScale + ";",
      "  --sl-heading-weight: " + t.headingWeight + ";",
      "  --sl-heading-tracking: " + t.headingLetterSpacingEm + "em;",
      "  --sl-heading-lh: " + t.headingLineHeight + ";",
      "  --sl-body-lh: " + t.bodyLineHeight + ";",
      "  --sl-body-tracking: " + t.bodyLetterSpacingEm + "em;",
      "  --sl-badge-tracking: " + t.badgeLetterSpacingEm + "em;",
      "  --sl-btn-radius: " + t.buttonRadiusPx + "px;",
      "  --sl-section-py: " + sectionPy + ";",
      "}",
    ];
    if (hasCustomTypography) {
      lines.push("html:not([data-font-scale]) { font-size: " + t.baseFontSizePx + "px; }");
      lines.push("body { font-family: var(--font-sans); line-height: " + t.bodyLineHeight + "; letter-spacing: " + t.bodyLetterSpacingEm + "em; }");
      lines.push("main h1, main h2, main h3, main h4, main .font-serif { font-family: var(--font-serif); font-weight: " + t.headingWeight + "; letter-spacing: " + t.headingLetterSpacingEm + "em; line-height: " + t.headingLineHeight + "; text-transform: " + t.headingTransform + "; }");
      if (t.headingScale !== 1) {
        lines.push("main h1 { font-size: calc(clamp(2.1rem, 4.4vw, 3.75rem) * " + t.headingScale + ") !important; }");
        lines.push("main h2 { font-size: calc(clamp(1.65rem, 3vw, 2.65rem) * " + t.headingScale + ") !important; }");
        lines.push("main h3 { font-size: calc(clamp(1.15rem, 1.8vw, 1.65rem) * " + t.headingScale + ") !important; }");
      }
      if (t.buttonRadiusPx !== def.buttonRadiusPx) {
        lines.push("main .gold-gradient-bg, main a.rounded-full, main button.rounded-full { border-radius: " + t.buttonRadiusPx + "px !important; }");
      }
    }
    if (hasCustomColors) {
      lines.push("html, body { background-color: " + t.lightBgHex + "; color: " + t.bodyTextHex + "; }");
      lines.push(".bg-\\[\\#070C18\\] { background-color: " + t.darkBgHex + " !important; }");
      lines.push(".bg-\\[\\#0D1629\\] { background-color: " + t.darkSurfaceHex + " !important; }");
      lines.push(".bg-\\[\\#FAF8F4\\] { background-color: " + t.lightBgHex + " !important; }");
      lines.push(".text-\\[\\#0D1629\\] { color: " + t.bodyTextHex + " !important; }");
      lines.push(".text-\\[\\#D4AF37\\] { color: " + t.goldAccentHex + " !important; }");
      lines.push(".text-\\[\\#F6E299\\] { color: " + accentLight + " !important; }");
      lines.push(".text-\\[\\#9E7622\\] { color: " + accentDeepInk + " !important; }");
      lines.push(".bg-\\[\\#D4AF37\\] { background-color: " + t.goldAccentHex + " !important; }");
      lines.push(".border-\\[\\#D4AF37\\] { border-color: " + t.goldAccentHex + " !important; }");
      lines.push(".gold-gradient-bg { background: linear-gradient(165deg, " + accentLight + " 0%, " + t.goldAccentHex + " 48%, " + accentDark + " 100%) !important; }");
      lines.push(".luxury-card { background: " + t.cardSurfaceHex + " !important; }");
    }
    return lines.join("\n");
  }

  function applyStaticThemeOverride() {
    try {
      var rel = stripBase(window.location.pathname).replace(/\/+$/, "") || "/";
      var isPreview = window.location.search.indexOf("__theme_preview=1") >= 0;
      var isAdminRoute = rel === "/admin" || rel.indexOf("/admin/") === 0;
      var styleEl = document.getElementById("sl-static-theme-override");
      var fontEl = document.getElementById("sl-static-google-fonts");
      if (isPreview || isAdminRoute) {
        if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
        return;
      }
      var raw = localStorage.getItem(THEME_OVERRIDE_KEY);
      if (!raw) {
        if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
        if (fontEl && fontEl.parentNode) fontEl.parentNode.removeChild(fontEl);
        return;
      }
      var tokens = sanitizeStaticDesignTokens(JSON.parse(raw));
      var css = buildStaticThemeCss(tokens);
      var targetHead = document.head || document.documentElement;
      if (css) {
        if (!styleEl) {
          styleEl = document.createElement("style");
          styleEl.id = "sl-static-theme-override";
          targetHead.appendChild(styleEl);
        }
        styleEl.textContent = css;
      } else if (styleEl && styleEl.parentNode) {
        styleEl.parentNode.removeChild(styleEl);
      }
      var specs = [];
      var hOpt = HEADING_FONT_MAP[tokens.headingFont];
      var bOpt = BODY_FONT_MAP[tokens.bodyFont];
      if (hOpt && hOpt.googleSpec && specs.indexOf(hOpt.googleSpec) < 0) specs.push(hOpt.googleSpec);
      if (bOpt && bOpt.googleSpec && specs.indexOf(bOpt.googleSpec) < 0) specs.push(bOpt.googleSpec);
      if (specs.length > 0) {
        var href = "https://fonts.googleapis.com/css2?" + specs.map(function (s) { return "family=" + s; }).join("&") + "&subset=cyrillic,cyrillic-ext,latin,latin-ext&display=swap";
        if (!fontEl) {
          fontEl = document.createElement("link");
          fontEl.id = "sl-static-google-fonts";
          fontEl.rel = "stylesheet";
          targetHead.appendChild(fontEl);
        }
        if (fontEl.href !== href) fontEl.href = href;
      } else if (fontEl && fontEl.parentNode) {
        fontEl.parentNode.removeChild(fontEl);
      }
    } catch (_) {}
  }

  function getAdminSession() {
    try {
      var raw = localStorage.getItem(ADMIN_SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && parsed.email ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function setAdminSession(u) {
    try {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(u));
    } catch (_) {}
  }

  function clearAdminSession() {
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (_) {}
  }

  function isProtectedAdminRoute(rel) {
    var clean = (rel || "/").replace(/\/+$/, "") || "/";
    return (clean === "/admin" || clean.indexOf("/admin/") === 0) && clean !== "/admin/login";
  }

  function enforceAdminGate() {
    var rel = stripBase(window.location.pathname).replace(/\/+$/, "") || "/";
    if (isProtectedAdminRoute(rel) && !getAdminSession()) {
      window.location.replace(BASE_PATH + "/admin/login/");
      return true;
    }
    return false;
  }

  enforceAdminGate();
  applyStaticThemeOverride();
  window.addEventListener("popstate", function () {
    enforceAdminGate();
    applyStaticThemeOverride();
  });
  window.addEventListener("starline:urlchange", function () {
    enforceAdminGate();
    applyStaticThemeOverride();
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyStaticThemeOverride);
  }

  function getLang() {
    try {
      var m = document.cookie.match(/(?:^|;\s*)starline_lang=(bg|en|de|ru)(?:;|$)/i);
      if (m && m[1]) return m[1].toLowerCase();
    } catch (_) {}
    try {
      var ls = localStorage.getItem("starline_lang");
      if (ls === "bg" || ls === "en" || ls === "de" || ls === "ru") return ls;
    } catch (_) {}
    return "bg";
  }

  function withUrl(resp, targetUrl) {
    try {
      if (targetUrl) Object.defineProperty(resp, "url", { value: String(targetUrl) });
    } catch (_) {}
    return resp;
  }

  function jsonRes(data, status, targetUrl) {
    return withUrl(
      new Response(JSON.stringify(data), {
        status: status || 200,
        headers: { "content-type": "application/json; charset=utf-8" },
      }),
      targetUrl
    );
  }

  function fetchStaticJson(relPath) {
    var url = BASE_PATH + "/" + relPath.replace(/^\/+/, "");
    if (!cache[url]) {
      cache[url] = origFetch(url).then(function (r) {
        if (!r.ok) throw new Error("Failed static snapshot " + url + " (" + r.status + ")");
        return r.json();
      });
    }
    return cache[url];
  }

  function hasHeader(init, name) {
    var lower = name.toLowerCase();
    if (init && init.headers) {
      if (typeof Headers !== "undefined" && init.headers instanceof Headers) {
        if (init.headers.has(name) || init.headers.has(lower)) return true;
      } else if (Array.isArray(init.headers)) {
        for (var i = 0; i < init.headers.length; i++) {
          if (String(init.headers[i][0] || "").toLowerCase() === lower) return true;
        }
      } else if (typeof init.headers === "object") {
        var keys = Object.keys(init.headers);
        for (var k = 0; k < keys.length; k++) {
          if (keys[k].toLowerCase() === lower) return true;
        }
      }
    }
    return false;
  }

  function extractRequestUrlAndInit(input, init) {
    if (typeof Request !== "undefined" && input instanceof Request) {
      return {
        urlStr: input.url,
        method: (init && init.method) || input.method || "GET",
        hasRsc: hasHeader({ headers: input.headers }, "rsc") || hasHeader(init, "rsc"),
      };
    }
    return {
      urlStr: String(input || ""),
      method: (init && init.method) || "GET",
      hasRsc: hasHeader(init, "rsc"),
    };
  }

  // Emit custom event when Next.js changes query/URL via pushState / replaceState
  try {
    var origPush = history.pushState.bind(history);
    var origReplace = history.replaceState.bind(history);
    history.pushState = function () {
      var res = origPush.apply(history, arguments);
      setTimeout(function () {
        window.dispatchEvent(new CustomEvent("starline:urlchange"));
      }, 0);
      return res;
    };
    history.replaceState = function () {
      var res = origReplace.apply(history, arguments);
      setTimeout(function () {
        window.dispatchEvent(new CustomEvent("starline:urlchange"));
      }, 0);
      return res;
    };
  } catch (_) {}

  // Prevent failing analytics beacon on static host
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    var origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      try {
        var u = new URL(String(url), window.location.origin);
        if (stripBase(u.pathname).indexOf("/api/") === 0) return true;
      } catch (_) {}
      return origBeacon(url, data);
    };
  }

  // Intercept direct <a href="/api/..."> downloads & cross-layout /admin transitions
  document.addEventListener(
    "click",
    function (e) {
      var target = e.target;
      while (target && target.tagName !== "A") {
        target = target.parentElement;
      }
      if (!target || !target.getAttribute) return;
      var href = target.getAttribute("href");
      if (!href) return;
      var pathOnly = stripBase(href.split("?")[0]);
      var pdfMatch = pathOnly.match(/^\/api\/properties\/([^/]+)\/pdf$/i);
      if (pdfMatch) {
        var key = decodeURIComponent(pdfMatch[1]);
        var canonicalRef = PROP_ALIASES[key] || PROP_ALIASES[key.toLowerCase()] || key.toUpperCase();
        target.setAttribute("href", BASE_PATH + "/static-api/pdf/" + encodeURIComponent(canonicalRef) + ".pdf");
        target.setAttribute("download", "Starline-" + canonicalRef + ".pdf");
        return;
      }
      var vcfMatch = pathOnly.match(/^\/api\/brokers\/([^/]+)\/vcard$/i);
      if (vcfMatch) {
        var bSlug = decodeURIComponent(vcfMatch[1]);
        target.setAttribute("href", BASE_PATH + "/static-api/vcf/" + encodeURIComponent(bSlug) + ".vcf");
        target.setAttribute("download", bSlug + ".vcf");
        return;
      }
      if (pathOnly === "/api/admin/excel") {
        var isTpl = href.indexOf("template=1") >= 0;
        target.setAttribute("href", BASE_PATH + "/static-api/admin/" + (isTpl ? "template.xlsx" : "export.xlsx"));
        target.setAttribute("download", isTpl ? "starline-template.xlsx" : "starline-export.xlsx");
        return;
      }
      if (pathOnly === "/api/admin/backup") {
        target.setAttribute("href", BASE_PATH + "/static-api/admin/backup-demo.json");
        target.setAttribute("download", "starline-demo-backup.json");
        return;
      }
      if (pathOnly === "/api/feed.xml") {
        target.setAttribute("href", BASE_PATH + "/static-api/feed.xml");
        return;
      }
      if (pathOnly === "/api/blog/rss.xml") {
        target.setAttribute("href", BASE_PATH + "/static-api/blog-rss.xml");
        return;
      }

      if (target.getAttribute("target") === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      try {
        var linkUrl = new URL(href, window.location.origin);
        if (linkUrl.origin !== window.location.origin) return;
        var destRel = stripBase(linkUrl.pathname).replace(/\/+$/, "") || "/";
        var curRel = stripBase(window.location.pathname).replace(/\/+$/, "") || "/";
        if (isProtectedAdminRoute(destRel) && !getAdminSession()) {
          e.preventDefault();
          e.stopPropagation();
          window.location.assign(BASE_PATH + "/admin/login/");
          return;
        }
        var curIsAdmin = curRel === "/admin" || curRel.indexOf("/admin/") === 0;
        var destIsAdmin = destRel === "/admin" || destRel.indexOf("/admin/") === 0;
        if (curIsAdmin !== destIsAdmin || (curRel === "/admin/login" && destIsAdmin && destRel !== "/admin/login")) {
          e.preventDefault();
          e.stopPropagation();
          var fullDest = BASE_PATH + (destRel === "/" ? "/" : destRel + "/") + linkUrl.search + linkUrl.hash;
          window.location.assign(fullDest);
        }
      } catch (_) {}
    },
    true
  );

  function computeViewingDays(propertyId) {
    var now = new Date();
    var cursor = new Date(now);
    cursor.setHours(0, 0, 0, 0);
    var hours = [
      [10, 0],
      [11, 30],
      [14, 0],
      [16, 0],
      [17, 30],
    ];
    var days = [];
    for (var offset = 0; offset < 12 && days.length < 6; offset++) {
      var day = new Date(cursor.getTime() + offset * 86400000);
      var dow = day.getDay();
      if (dow === 0) continue;
      var list = dow === 6 ? hours.slice(0, 3) : hours;
      var slots = [];
      for (var i = 0; i < list.length; i++) {
        var slotStart = new Date(day);
        slotStart.setHours(list[i][0], list[i][1], 0, 0);
        if (slotStart.getTime() < now.getTime() + 3600000) continue;
        slots.push({
          iso: slotStart.toISOString(),
          timeLabel:
            String(list[i][0]).padStart(2, "0") + ":" + String(list[i][1]).padStart(2, "0"),
          available: true,
        });
      }
      if (slots.length > 0) {
        days.push({
          dateKey: day.toISOString().slice(0, 10),
          dayLabel: day.toLocaleDateString("bg-BG", {
            weekday: "short",
            day: "numeric",
            month: "short",
          }),
          slots: slots,
        });
      }
    }
    return { propertyId: propertyId || "demo", days: days };
  }

  function computeCmaValuation(body, propsData) {
    var cityBench = {
      "варна": { sqm: 2290, yieldPct: 5.4, grade: "A+" },
      "софия": { sqm: 2780, yieldPct: 4.9, grade: "A+" },
      "пловдив": { sqm: 1860, yieldPct: 5.2, grade: "A" },
      "бургас": { sqm: 1940, yieldPct: 5.3, grade: "A" },
      "свети влас": { sqm: 2150, yieldPct: 6.3, grade: "A+" },
      "слънчев бряг": { sqm: 1580, yieldPct: 6.5, grade: "A" },
      "балчик": { sqm: 1720, yieldPct: 5.6, grade: "A" },
      "несебър": { sqm: 1680, yieldPct: 6.1, grade: "A" },
      "созопол": { sqm: 1980, yieldPct: 5.9, grade: "A" },
      "банско": { sqm: 1590, yieldPct: 6.0, grade: "A-" },
      "марбея": { sqm: 4650, yieldPct: 5.8, grade: "AAA" },
      "дубай": { sqm: 5300, yieldPct: 6.8, grade: "AAA" },
    };
    var city = String((body && body.city) || "Варна").trim();
    var district = String((body && body.district) || "").trim();
    var propertyType = String((body && body.propertyType) || "Тристаен").trim();
    var areaSqm = Math.max(15, Number((body && body.areaSqm) || 100));
    var b = cityBench[city.toLowerCase()] || { sqm: 2250, yieldPct: 5.4, grade: "A" };
    var actStage = String((body && body.actStage) || "Акт 16");
    var cond = String((body && body.conditionState) || "");
    var furn = String((body && body.furnishing) || "");
    var adj = 0;
    if (actStage.indexOf("16") >= 0) adj += 6;
    if (cond.indexOf("Лукс") >= 0 || cond.indexOf("нов") >= 0) adj += 8;
    if (furn.indexOf("Обзаведен") >= 0) adj += 5;
    if (district.toLowerCase().indexOf("градина") >= 0 || district.toLowerCase().indexOf("център") >= 0) adj += 10;
    var avgSqmEur = Math.round(b.sqm * (1 + adj / 100));
    var midEur = Math.round(avgSqmEur * areaSqm);
    var lowEur = Math.round(midEur * 0.92);
    var highEur = Math.round(midEur * 1.09);
    var rate = 1.95583;
    var allProps = (propsData && propsData.properties) || [];
    var comps = allProps
      .filter(function (p) {
        return p.transactionType === "SALE";
      })
      .slice(0, 4)
      .map(function (p, i) {
        return {
          anonId: "CMA-" + (i + 1),
          maskedRefCode: p.refCode,
          city: (p.city && p.city.name) || city,
          district: (p.district && p.district.name) || district || "Център",
          propertyType: p.propertyType,
          category: p.category || "APARTMENT",
          status: p.status === "RESERVED" ? "RESERVED" : "ACTIVE",
          areaSqm: p.areaSqm,
          priceEur: p.priceEur,
          priceBgn: Math.round(p.priceEur * rate),
          pricePerSqmEur: p.pricePerSqm,
          pricePerSqmBgn: Math.round(p.pricePerSqm * rate),
          constructionType: p.constructionType || "Тухла",
          actStage: p.actStage || "Акт 16",
          conditionState: null,
          furnishing: p.furnishing || null,
          similarityScore: Math.max(76, 95 - i * 4),
        };
      });
    var monthlyRent = Math.round((midEur * (b.yieldPct / 100)) / 12);
    return {
      ok: true,
      estimate: {
        city: city,
        district: district || null,
        propertyType: propertyType,
        areaSqm: areaSqm,
        avgSqmEur: avgSqmEur,
        avgSqmBgn: Math.round(avgSqmEur * rate),
        benchmarkSqmEur: b.sqm,
        benchmarkSqmBgn: Math.round(b.sqm * rate),
        netAdjustmentPct: adj,
        lowEur: lowEur,
        midEur: midEur,
        medianEur: midEur,
        highEur: highEur,
        eurToBgnRate: rate,
        lowBgn: Math.round(lowEur * rate),
        midBgn: Math.round(midEur * rate),
        medianBgn: Math.round(midEur * rate),
        highBgn: Math.round(highEur * rate),
        comparablesCount: comps.length || 3,
        exactMatchesCount: comps.length || 2,
        soldOrReservedCount: 1,
        confidenceScore: 91,
        confidenceLabel: "Висока точност",
        liquidityGrade: b.grade,
        grossYieldPct: b.yieldPct,
        netYieldPct: Number((b.yieldPct * 0.82).toFixed(1)),
        estimatedMonthlyRentEur: monthlyRent,
        estimatedMonthlyRentBgn: Math.round(monthlyRent * rate),
        estimatedAnnualRentEur: monthlyRent * 12,
        paybackYears: Number((100 / b.yieldPct).toFixed(1)),
        comparables: comps,
      },
    };
  }

  function parseJsonBody(init) {
    try {
      if (init && typeof init.body === "string" && init.body) {
        return JSON.parse(init.body);
      }
    } catch (_) {}
    return {};
  }

  async function loadMergedProperties() {
    var baseSnap = await fetchStaticJson("static-api/admin/properties-all.json").catch(function () {
      return fetchStaticJson("static-api/properties.json");
    });
    var list = (baseSnap.properties || []).slice();
    try {
      var raw = localStorage.getItem(PROPS_OVERRIDE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
    } catch (_) {}
    return { list: list, summary: baseSnap.summary || {}, facets: baseSnap.facets || {} };
  }

  function saveMergedProperties(list) {
    try {
      localStorage.setItem(PROPS_OVERRIDE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  async function handleStaticApi(pathname, url, method, init) {
    var apiPath = stripBase(pathname).replace(/\/+$/, "") || "/";
    var upperMethod = String(method || "GET").toUpperCase();

    if (apiPath === "/api/health") {
      return jsonRes({ status: "ok", mode: "static-github-pages" }, 200);
    }

    if (apiPath === "/api/vitals") {
      return new Response(null, { status: 204 });
    }

    // Auth endpoints for interactive GitHub Pages Admin Panel
    if (apiPath === "/api/auth/login" && upperMethod === "POST") {
      var loginBody = parseJsonBody(init);
      var email = String(loginBody.email || "").trim().toLowerCase();
      var pwd = String(loginBody.password || "");
      var matchedUser = null;
      if (email === "admin@starline.bg" && pwd === "Starline2026!") {
        matchedUser = DEMO_USERS.admin;
      } else if (email === "broker@starline.bg" && pwd === "Broker2026!") {
        matchedUser = DEMO_USERS.broker;
      }
      if (!matchedUser) {
        return jsonRes({ error: "Невалиден имейл или парола." }, 401);
      }
      setAdminSession(matchedUser);
      return jsonRes({ user: matchedUser }, 200);
    }

    if (apiPath === "/api/auth/logout") {
      clearAdminSession();
      return jsonRes({ ok: true }, 200);
    }

    if (apiPath === "/api/auth/me") {
      var activeSess = getAdminSession();
      if (!activeSess) {
        return jsonRes({ user: null }, 401);
      }
      return jsonRes({ user: activeSess }, 200);
    }

    if (apiPath === "/api/market-pulse") {
      var mp = await fetchStaticJson("static-api/market-pulse.json");
      return jsonRes(mp, 200);
    }

    if (apiPath === "/api/properties/map-markers") {
      var mm = await fetchStaticJson("static-api/map-markers.json");
      return jsonRes(mm, 200);
    }

    if (apiPath === "/api/properties/recommendations") {
      var seeds = (url.searchParams.get("seeds") || url.searchParams.get("seedIds") || "").trim();
      var lang = url.searchParams.get("lang") || getLang();
      var firstSeed = seeds.split(",")[0] ? seeds.split(",")[0].trim() : "";
      var mappedRef = firstSeed
        ? PROP_ALIASES[firstSeed] || PROP_ALIASES[firstSeed.toLowerCase()] || ""
        : "";
      try {
        var rec = mappedRef
          ? await fetchStaticJson("static-api/recommendations/" + mappedRef + "-" + lang + ".json")
          : await fetchStaticJson("static-api/recommendations/default-" + lang + ".json");
        return jsonRes(rec, 200);
      } catch (_) {
        var fallbackRec = await fetchStaticJson("static-api/recommendations/default-bg.json");
        return jsonRes(fallbackRec, 200);
      }
    }

    var intelMatch = apiPath.match(/^\/api\/properties\/([^/]+)\/intelligence$/i);
    if (intelMatch) {
      var rawKey = decodeURIComponent(intelMatch[1]);
      var ref = PROP_ALIASES[rawKey] || PROP_ALIASES[rawKey.toLowerCase()] || rawKey.toUpperCase();
      var intel = await fetchStaticJson("static-api/intelligence/" + encodeURIComponent(ref) + ".json");
      return jsonRes(intel, 200);
    }

    var singlePropMatch = apiPath.match(/^\/api\/properties\/([^/]+)$/i);
    if (singlePropMatch) {
      var pKey = decodeURIComponent(singlePropMatch[1]);
      if (pKey !== "map-markers" && pKey !== "recommendations") {
        var mergedSingle = await loadMergedProperties();
        var items = mergedSingle.list;
        var idx = -1;
        for (var si = 0; si < items.length; si++) {
          if (items[si].id === pKey || items[si].refCode === pKey || items[si].slug === pKey) {
            idx = si;
            break;
          }
        }
        if (upperMethod === "GET") {
          if (idx < 0) return jsonRes({ error: "Обявата не е намерена." }, 404);
          return jsonRes({ property: items[idx] }, 200);
        }
        if (upperMethod === "DELETE") {
          if (idx >= 0) {
            items.splice(idx, 1);
            saveMergedProperties(items);
          }
          return jsonRes({ ok: true }, 200);
        }
        if (upperMethod === "PUT" || upperMethod === "PATCH") {
          var patchBody = parseJsonBody(init);
          if (idx >= 0) {
            items[idx] = Object.assign({}, items[idx], patchBody);
            if (items[idx].areaSqm > 0 && items[idx].priceEur > 0) {
              items[idx].pricePerSqm = Math.round(items[idx].priceEur / items[idx].areaSqm);
            }
            saveMergedProperties(items);
            return jsonRes({ ok: true, property: items[idx] }, 200);
          }
          return jsonRes({ error: "Обявата не е намерена." }, 404);
        }
      }
    }

    if (apiPath === "/api/properties") {
      var merged = await loadMergedProperties();
      var list = merged.list.slice();
      if (upperMethod === "POST") {
        var createBody = parseJsonBody(init);
        if (createBody.action === "CLONE" && createBody.sourceId) {
          var src = list.find(function (p) { return p.id === createBody.sourceId; }) || list[0];
          var nextNum = 10020 + list.length;
          var cloned = Object.assign({}, src, {
            id: "demo-prop-" + Date.now(),
            refCode: "SL-" + nextNum,
            slug: "sl-" + nextNum + "-demo-copy",
            title: (src ? src.title : "Нова оферта") + " (Копие)",
            status: "DRAFT",
          });
          list.unshift(cloned);
          saveMergedProperties(list);
          return jsonRes({ ok: true, property: cloned }, 201);
        }
        var newNum = 10020 + list.length;
        var created = Object.assign(
          {
            id: "demo-prop-" + Date.now(),
            refCode: "SL-" + newNum,
            slug: "sl-" + newNum + "-demo",
            status: "ACTIVE",
            transactionType: "SALE",
            propertyType: "Тристаен",
            category: "APARTMENT",
            priceEur: 195000,
            areaSqm: 95,
            pricePerSqm: 2053,
            country: "България",
            images: [],
            amenities: [],
          },
          createBody
        );
        if (created.areaSqm > 0 && created.priceEur > 0) {
          created.pricePerSqm = Math.round(created.priceEur / created.areaSqm);
        }
        list.unshift(created);
        saveMergedProperties(list);
        return jsonRes({ ok: true, property: created }, 201);
      }
      if (upperMethod === "PATCH") {
        var bulkBody = parseJsonBody(init);
        var targetIds = Array.isArray(bulkBody.ids) ? bulkBody.ids : [];
        if (bulkBody.action === "BULK_DELETE") {
          list = list.filter(function (p) { return targetIds.indexOf(p.id) < 0; });
          saveMergedProperties(list);
          return jsonRes({ ok: true, deletedCount: targetIds.length }, 200);
        }
        if (bulkBody.action === "BULK_UPDATE") {
          var patchCopy = Object.assign({}, bulkBody);
          delete patchCopy.action;
          delete patchCopy.ids;
          list = list.map(function (p) {
            return targetIds.indexOf(p.id) >= 0 ? Object.assign({}, p, patchCopy) : p;
          });
          saveMergedProperties(list);
          return jsonRes({ ok: true, updatedCount: targetIds.length }, 200);
        }
      }

      var statusParam = (url.searchParams.get("status") || "").toUpperCase();
      var idsParam = url.searchParams.get("ids");
      if (idsParam) {
        var idSet = idsParam.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
        list = list.filter(function (p) {
          return idSet.indexOf(p.id) >= 0 || idSet.indexOf(p.refCode) >= 0 || idSet.indexOf(p.slug) >= 0;
        });
      } else {
        if (statusParam !== "ALL") {
          if (statusParam) {
            list = list.filter(function (p) { return p.status === statusParam; });
          } else {
            list = list.filter(function (p) { return p.status === "ACTIVE" || p.status === "RESERVED"; });
          }
        }
        var tx = (url.searchParams.get("transactionType") || "").toUpperCase();
        var qParam = (url.searchParams.get("q") || url.searchParams.get("refCode") || "").trim().toLowerCase();
        var minP = Number(url.searchParams.get("minPrice") || 0);
        var maxP = Number(url.searchParams.get("maxPrice") || 0);
        if (tx === "SALE" || tx === "RENT") {
          list = list.filter(function (p) { return p.transactionType === tx; });
        }
        if (qParam) {
          list = list.filter(function (p) {
            return JSON.stringify(p).toLowerCase().indexOf(qParam) >= 0;
          });
        }
        if (minP > 0) list = list.filter(function (p) { return p.priceEur >= minP; });
        if (maxP > 0) list = list.filter(function (p) { return p.priceEur <= maxP; });
      }
      return jsonRes({
        properties: list,
        total: list.length,
        page: 1,
        totalPages: 1,
        summary: merged.summary,
        facets: merged.facets,
      }, 200);
    }

    // Admin CMS / CRM static snapshot endpoints
    var adminSnapshotMap = {
      "/api/openapi.json": "static-api/openapi.json",
      "/api/admin/notifications": "static-api/admin/notifications.json",
      "/api/admin/analytics": "static-api/admin/analytics.json",
      "/api/admin/api-keys": "static-api/admin/api-keys.json",
      "/api/admin/blog": "static-api/admin/blog.json",
      "/api/admin/brokers": "static-api/admin/brokers.json",
      "/api/admin/extras": "static-api/admin/extras.json",
      "/api/admin/viewings": "static-api/admin/viewings.json",
      "/api/collections": "static-api/admin/collections.json",
      "/api/admin/database": "static-api/admin/database.json",
      "/api/admin/deals": "static-api/admin/deals.json",
      "/api/admin/deals/analytics": "static-api/admin/deals-analytics.json",
      "/api/admin/diagnostics": "static-api/admin/diagnostics.json",
      "/api/admin/estate-assistant": "static-api/admin/estate-assistant.json",
      "/api/inquiries": "static-api/admin/inquiries.json",
      "/api/buyer-alerts": "static-api/admin/buyer-alerts.json",
      "/api/careers": "static-api/admin/careers.json",
      "/api/submissions": "static-api/admin/submissions.json",
      "/api/admin/integrations": "static-api/admin/integrations.json",
      "/api/admin/locations": "static-api/admin/locations.json",
      "/api/reviews": "static-api/admin/reviews.json",
      "/api/admin/media": "static-api/admin/media.json",
      "/api/admin/security": "static-api/admin/security.json",
      "/api/admin/ai-assistant": "static-api/admin/ai-assistant.json",
      "/api/admin/listing-quality": "static-api/admin/listing-quality.json",
    };

    function readContentOverrideState() {
      try {
        var raw = localStorage.getItem(CONTENT_OVERRIDE_KEY);
        if (raw) {
          var p = JSON.parse(raw);
          if (p && typeof p === "object") {
            return {
              updated: p.updated && typeof p.updated === "object" ? p.updated : {},
              deleted: Array.isArray(p.deleted) ? p.deleted : [],
            };
          }
        }
      } catch (_) {}
      return { updated: {}, deleted: [] };
    }

    function writeContentOverrideState(st) {
      try {
        localStorage.setItem(CONTENT_OVERRIDE_KEY, JSON.stringify(st));
      } catch (_) {}
    }

    async function loadMergedContentBlocks() {
      var baseSnap = await fetchStaticJson("static-api/admin/content.json").catch(function () {
        return { blocks: [] };
      });
      var ov = readContentOverrideState();
      var byKey = Object.create(null);
      var baseBlocks = Array.isArray(baseSnap.blocks) ? baseSnap.blocks : [];
      for (var bi = 0; bi < baseBlocks.length; bi++) {
        byKey[baseBlocks[bi].key] = Object.assign({}, baseBlocks[bi]);
      }
      var upKeys = Object.keys(ov.updated);
      for (var ui = 0; ui < upKeys.length; ui++) {
        var uk = upKeys[ui];
        byKey[uk] = Object.assign({}, byKey[uk] || {}, ov.updated[uk]);
      }
      for (var di = 0; di < ov.deleted.length; di++) {
        delete byKey[ov.deleted[di]];
      }
      try {
        var savedTheme = localStorage.getItem(THEME_OVERRIDE_KEY);
        if (savedTheme && byKey["global.design_tokens"]) {
          byKey["global.design_tokens"].extraJson = JSON.stringify(
            sanitizeStaticDesignTokens(JSON.parse(savedTheme))
          );
        }
      } catch (_) {}
      var list = Object.keys(byKey).map(function (k) { return byKey[k]; });
      list.sort(function (a, b) {
        return (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) || String(a.key).localeCompare(String(b.key));
      });
      return { blocks: list, baseBlocks: baseBlocks };
    }

    if (apiPath === "/api/admin/content") {
      var contentMerged = await loadMergedContentBlocks();
      if (upperMethod === "GET") {
        return jsonRes({ blocks: contentMerged.blocks }, 200);
      }
      if (upperMethod === "PUT") {
        var putBody = parseJsonBody(init);
        var putKey = String(putBody.key || "").trim();
        if (!putKey) return jsonRes({ error: "Липсва ключ на секцията." }, 400);
        var ovPut = readContentOverrideState();
        var prevPut = contentMerged.blocks.find(function (b) { return b.key === putKey; }) || {
          id: "static-" + putKey,
          key: putKey,
          page: putBody.page || "home",
          sectionLabel: putBody.sectionLabel || putKey,
          title: "",
          isVisible: true,
          sortOrder: 50,
        };
        var nextPut = Object.assign({}, prevPut, putBody, {
          key: putKey,
          updatedAt: new Date().toISOString(),
        });
        if (putKey === "global.design_tokens" && nextPut.extraJson) {
          try {
            var cleanPutTokens = sanitizeStaticDesignTokens(JSON.parse(nextPut.extraJson));
            nextPut.extraJson = JSON.stringify(cleanPutTokens);
            localStorage.setItem(THEME_OVERRIDE_KEY, nextPut.extraJson);
            applyStaticThemeOverride();
          } catch (_) {}
        }
        ovPut.updated[putKey] = nextPut;
        ovPut.deleted = ovPut.deleted.filter(function (k) { return k !== putKey; });
        writeContentOverrideState(ovPut);
        return jsonRes({ ok: true, block: nextPut }, 200);
      }
      if (upperMethod === "PATCH") {
        var patchBody = parseJsonBody(init);
        if (patchBody.action !== "PUBLISH_DRAFT") {
          return jsonRes({ error: "Невалидно действие за PATCH." }, 400);
        }
        var ovPatch = readContentOverrideState();
        var updatedCount = 0;
        var patchBlocks = Array.isArray(patchBody.blocks) ? patchBody.blocks : [];
        for (var pi = 0; pi < patchBlocks.length; pi++) {
          var pb = patchBlocks[pi];
          if (!pb || !pb.key) continue;
          var existingPb = contentMerged.blocks.find(function (b) { return b.key === pb.key; }) || {};
          ovPatch.updated[pb.key] = Object.assign({}, existingPb, pb, {
            updatedAt: new Date().toISOString(),
          });
          ovPatch.deleted = ovPatch.deleted.filter(function (k) { return k !== pb.key; });
          updatedCount++;
        }
        if (patchBody.designTokens && typeof patchBody.designTokens === "object") {
          var cleanTokens = sanitizeStaticDesignTokens(patchBody.designTokens);
          var cleanJson = JSON.stringify(cleanTokens);
          try {
            localStorage.setItem(THEME_OVERRIDE_KEY, cleanJson);
          } catch (_) {}
          var existingTokBlk = contentMerged.blocks.find(function (b) { return b.key === "global.design_tokens"; }) || {
            id: "static-global.design_tokens",
            key: "global.design_tokens",
            page: "global",
            sectionLabel: "Визуално Студио — Цветови Теми, Букви (Типография) & WebGL 3D Двигател",
            badge: "DESIGN ENGINE 3D",
            title: "Управление на цветовата тема, шрифтовете и 3D ефектите",
            isVisible: true,
            sortOrder: 98,
          };
          ovPatch.updated["global.design_tokens"] = Object.assign({}, existingTokBlk, {
            extraJson: cleanJson,
            isVisible: true,
            updatedAt: new Date().toISOString(),
          });
          updatedCount++;
          applyStaticThemeOverride();
        }
        writeContentOverrideState(ovPatch);
        var freshContent = await loadMergedContentBlocks();
        return jsonRes({ ok: true, updatedCount: updatedCount, blocks: freshContent.blocks }, 200);
      }
      if (upperMethod === "POST") {
        var postBody = parseJsonBody(init);
        var ovPost = readContentOverrideState();
        if (postBody.action === "RESET_DEFAULT" && postBody.key) {
          var rKey = String(postBody.key);
          delete ovPost.updated[rKey];
          ovPost.deleted = ovPost.deleted.filter(function (k) { return k !== rKey; });
          writeContentOverrideState(ovPost);
          if (rKey === "global.design_tokens") {
            try { localStorage.removeItem(THEME_OVERRIDE_KEY); } catch (_) {}
            applyStaticThemeOverride();
          }
          var baseFound = contentMerged.baseBlocks.find(function (b) { return b.key === rKey; }) || null;
          return jsonRes({ ok: true, block: baseFound }, 200);
        }
        if (postBody.action === "DUPLICATE_SECTION" && postBody.key) {
          var srcBlk = contentMerged.blocks.find(function (b) { return b.key === String(postBody.key); });
          if (!srcBlk) return jsonRes({ error: "Секцията не е намерена." }, 404);
          var dupKey = "custom." + (srcBlk.page || "home") + "." + Date.now().toString(36);
          var dupBlk = Object.assign({}, srcBlk, {
            id: "static-" + dupKey,
            key: dupKey,
            sectionLabel: (srcBlk.sectionLabel || srcBlk.key) + " (Копие)",
            title: (srcBlk.title || "Секция") + " (Копие)",
            sortOrder: (Number(srcBlk.sortOrder) || 90) + 5,
            updatedAt: new Date().toISOString(),
          });
          ovPost.updated[dupKey] = dupBlk;
          writeContentOverrideState(ovPost);
          return jsonRes({ ok: true, block: dupBlk }, 201);
        }
        var cPage = String(postBody.page || "home");
        var cTitle = String(postBody.title || "Нова секция");
        var cKey = "custom." + cPage + "." + Date.now().toString(36);
        var cExtra = {
          layoutStyle: postBody.layoutStyle || "dark-banner",
          placement: postBody.placement === "top" ? "top" : "bottom",
        };
        var createdBlk = {
          id: "static-" + cKey,
          key: cKey,
          page: cPage,
          sectionLabel: postBody.sectionLabel || "Потребителска секция — " + cTitle,
          badge: postBody.badge || "STARLINE АКЦЕНТ",
          title: cTitle,
          subtitle: postBody.subtitle || "",
          description: postBody.description || "",
          secondaryText: postBody.secondaryText || null,
          ctaText: postBody.ctaText || "Научете повече",
          ctaLink: postBody.ctaLink || "/imoti",
          secondaryCtaText: postBody.secondaryCtaText || null,
          secondaryCtaLink: postBody.secondaryCtaLink || null,
          imageUrl: postBody.imageUrl || null,
          secondaryImageUrl: postBody.secondaryImageUrl || null,
          extraJson: typeof postBody.extraJson === "string" ? postBody.extraJson : JSON.stringify(cExtra),
          isVisible: true,
          sortOrder: Number(postBody.sortOrder) || 160,
          updatedAt: new Date().toISOString(),
        };
        ovPost.updated[cKey] = createdBlk;
        writeContentOverrideState(ovPost);
        return jsonRes({ ok: true, block: createdBlk }, 201);
      }
      if (upperMethod === "DELETE") {
        var delKey = String(url.searchParams.get("key") || "");
        if (!delKey || delKey.indexOf("custom.") !== 0) {
          return jsonRes({ error: "Изтриват се само потребителски (custom.*) секции." }, 400);
        }
        var ovDel = readContentOverrideState();
        delete ovDel.updated[delKey];
        if (ovDel.deleted.indexOf(delKey) < 0) ovDel.deleted.push(delKey);
        writeContentOverrideState(ovDel);
        return jsonRes({ ok: true }, 200);
      }
    }

    function readChatbotOverride() {
      try {
        var raw = localStorage.getItem(CHATBOT_OVERRIDE_KEY);
        if (raw) {
          var p = JSON.parse(raw);
          if (p && typeof p === "object") return p;
        }
      } catch (_) {}
      return null;
    }

    function readChatbotFeedback() {
      try {
        var raw = localStorage.getItem(CHATBOT_FEEDBACK_KEY);
        if (raw) {
          var p = JSON.parse(raw);
          if (p && typeof p === "object") {
            return {
              upCount: Math.max(0, Number(p.upCount) || 0),
              downCount: Math.max(0, Number(p.downCount) || 0),
              entries: Array.isArray(p.entries) ? p.entries : [],
            };
          }
        }
      } catch (_) {}
      return { upCount: 0, downCount: 0, entries: [] };
    }

    async function loadMergedChatbotConfig() {
      var snap = await fetchStaticJson("static-api/ai-concierge-config.json").catch(function () {
        return { config: DEFAULT_BOT_CONFIG };
      });
      var baseCfg = Object.assign({}, DEFAULT_BOT_CONFIG, (snap && snap.config) || {});
      var ov = readChatbotOverride();
      if (!ov) return baseCfg;
      return Object.assign({}, baseCfg, ov, {
        botName: Object.assign({}, baseCfg.botName, ov.botName || {}),
        botSubtitle: Object.assign({}, baseCfg.botSubtitle, ov.botSubtitle || {}),
        welcomeMessage: Object.assign({}, baseCfg.welcomeMessage, ov.welcomeMessage || {}),
        quickPrompts: Object.assign({}, baseCfg.quickPrompts, ov.quickPrompts || {}),
        faqItems: Array.isArray(ov.faqItems) ? ov.faqItems : baseCfg.faqItems,
      });
    }

    if (apiPath === "/api/admin/ai-studio") {
      if (upperMethod === "PUT") {
        var studioPutBody = parseJsonBody(init);
        var nextBotCfg = studioPutBody.chatbotConfig && typeof studioPutBody.chatbotConfig === "object"
          ? studioPutBody.chatbotConfig
          : studioPutBody;
        try {
          localStorage.setItem(CHATBOT_OVERRIDE_KEY, JSON.stringify(nextBotCfg));
        } catch (_) {}
        return jsonRes({
          ok: true,
          chatbotConfig: nextBotCfg,
          undoRevisionId: "static-ai-rev-" + Date.now(),
        }, 200);
      }
      var studioBase = await fetchStaticJson("static-api/admin/ai-studio.json").catch(function () {
        return {
          ok: true,
          chatbotConfig: DEFAULT_BOT_CONFIG,
          llmConfig: {
            provider: "LOCAL",
            model: "starline-local-v4",
            hasApiKey: false,
            activeProvider: "LOCAL",
            activeModel: "starline-local-v4",
          },
          analytics: {
            topAiQueries: [],
            zeroHitAiQueries: [],
            feedbackSummary: { upCount: 0, downCount: 0, recent: [] },
          },
        };
      });
      var mergedBotCfg = await loadMergedChatbotConfig();
      var localFb = readChatbotFeedback();
      var baseFb = (studioBase.analytics && studioBase.analytics.feedbackSummary) || { upCount: 0, downCount: 0, recent: [] };
      return jsonRes({
        ok: true,
        chatbotConfig: mergedBotCfg,
        llmConfig: studioBase.llmConfig || {
          provider: "LOCAL",
          model: "starline-local-v4",
          hasApiKey: false,
          activeProvider: "LOCAL",
          activeModel: "starline-local-v4",
        },
        analytics: {
          topAiQueries: (studioBase.analytics && studioBase.analytics.topAiQueries) || [],
          zeroHitAiQueries: (studioBase.analytics && studioBase.analytics.zeroHitAiQueries) || [],
          feedbackSummary: {
            upCount: (Number(baseFb.upCount) || 0) + localFb.upCount,
            downCount: (Number(baseFb.downCount) || 0) + localFb.downCount,
            recent: localFb.entries.slice().reverse().concat(baseFb.recent || []).slice(0, 25),
          },
        },
      }, 200);
    }

    if (apiPath === "/api/admin/settings") {
      var baseSettings = await fetchStaticJson("static-api/admin/settings.json");
      if (upperMethod === "PUT" || upperMethod === "POST" || upperMethod === "PATCH") {
        var nextSettingsBody = parseJsonBody(init);
        var updatedSettings = Object.assign({}, baseSettings.settings || {}, nextSettingsBody);
        try {
          localStorage.setItem(SETTINGS_OVERRIDE_KEY, JSON.stringify(updatedSettings));
        } catch (_) {}
        return jsonRes({ ok: true, settings: updatedSettings }, 200);
      }
      try {
        var savedSettings = localStorage.getItem(SETTINGS_OVERRIDE_KEY);
        if (savedSettings) {
          return jsonRes({ settings: Object.assign({}, baseSettings.settings || {}, JSON.parse(savedSettings)) }, 200);
        }
      } catch (_) {}
      return jsonRes(baseSettings, 200);
    }

    if (apiPath === "/api/admin/diagnostics") {
      var diag = await fetchStaticJson("static-api/admin/diagnostics.json");
      return jsonRes(diag, 200);
    }

    if (apiPath === "/api/admin/translate-assist" && upperMethod === "POST") {
      var trBody = parseJsonBody(init);
      var baseEntry = {
        title: trBody.title || "",
        subtitle: trBody.subtitle || "",
        description: trBody.description || "",
        excerpt: trBody.excerpt || "",
        content: trBody.excerpt || trBody.description || "",
        seoTitle: trBody.seoTitle || trBody.title || "",
        seoDescription: trBody.seoDescription || trBody.subtitle || "",
      };
      return jsonRes({
        ok: true,
        translations: { en: baseEntry, de: baseEntry, ru: baseEntry },
      }, 200);
    }

    if (apiPath === "/api/admin/ai-assistant" && upperMethod === "POST") {
      var aiBody = parseJsonBody(init);
      var aiAct = String(aiBody.action || "CHAT").toUpperCase();
      if (aiAct === "TEST_AI_CONFIG") {
        return jsonRes({
          ok: true,
          latencyMs: 9,
          message: "Локалният 4-езичен AI двигател v4.0 (GitHub Pages Static Mode) е напълно активен.",
        }, 200);
      }
      if (aiAct === "SAVE_AI_CONFIG") {
        return jsonRes({
          ok: true,
          config: {
            provider: aiBody.provider || "LOCAL",
            model: aiBody.model || "starline-local-v4",
            hasApiKey: false,
            activeProvider: "LOCAL",
            activeModel: "starline-local-v4",
          },
        }, 200);
      }
      if (aiAct === "BULK_SEO_ENRICH") {
        return jsonRes({
          ok: true,
          enrichedCount: 0,
          message: "Всички активни обяви в каталога вече разполагат с пълни 4-езични SEO преводи.",
        }, 200);
      }
      if (aiAct === "UNDO_REVISION") {
        try {
          var prevThemeRaw = sessionStorage.getItem("starline_static_prev_theme");
          if (prevThemeRaw !== null) {
            if (prevThemeRaw) localStorage.setItem(THEME_OVERRIDE_KEY, prevThemeRaw);
            else localStorage.removeItem(THEME_OVERRIDE_KEY);
            applyStaticThemeOverride();
          }
        } catch (_) {}
        return jsonRes({
          ok: true,
          message: "Предишното състояние беше възстановено успешно.",
        }, 200);
      }
      var promptStr = String(aiBody.prompt || "");
      var promptL = promptStr.toLowerCase();
      var matchedHeadingFont = null;
      var hFontKeys = Object.keys(HEADING_FONT_MAP);
      for (var fi = 0; fi < hFontKeys.length; fi++) {
        if (promptL.indexOf(hFontKeys[fi].toLowerCase()) >= 0) {
          matchedHeadingFont = hFontKeys[fi];
          break;
        }
      }
      var sizeMatch = promptL.match(/(1[4-8](?:[.,]5)?)\s*px/);
      if (matchedHeadingFont || sizeMatch) {
        var curTok = Object.assign({}, DEFAULT_THEME_TOKENS);
        try {
          var prevRaw = localStorage.getItem(THEME_OVERRIDE_KEY);
          sessionStorage.setItem("starline_static_prev_theme", prevRaw || "");
          if (prevRaw) curTok = sanitizeStaticDesignTokens(JSON.parse(prevRaw));
        } catch (_) {}
        if (matchedHeadingFont) curTok.headingFont = matchedHeadingFont;
        if (sizeMatch) curTok.baseFontSizePx = Number(sizeMatch[1].replace(",", "."));
        var savedTok = sanitizeStaticDesignTokens(curTok);
        try {
          localStorage.setItem(THEME_OVERRIDE_KEY, JSON.stringify(savedTok));
        } catch (_) {}
        applyStaticThemeOverride();
        var actLbl = matchedHeadingFont
          ? "Шрифт заглавия -> " + matchedHeadingFont
          : "Базов размер -> " + savedTok.baseFontSizePx + "px";
        return jsonRes({
          ok: true,
          reply: "Приложих типографската промяна (**" + actLbl + "**) в реално време! Можете да я донастроите в **Shopify Редактора** или да я отмените с 1 клик.",
          actions: [
            {
              label: actLbl,
              undoRevisionId: "static-undo-" + Date.now(),
              href: "/admin/theme-editor",
            },
          ],
          followUpChips: [
            { label: "Отвори Shopify Редактор", prompt: "Отвори визуалния редактор" },
            { label: "Увеличи буквите на 17px", prompt: "Увеличи буквите на 17px" },
          ],
        }, 200);
      }
      return jsonRes({
        ok: true,
        reply: "### Starline AI Studio (Интерактивен Режим)\nВсички активни имоти в каталога са проверени с 100% директно придобиване със собствен капитал и 0% оскъпяване. Можете да смените шрифта (напр. **Lora** или **Cormorant Garamond**), размера на буквите или да отворите **Shopify Редактора**.",
        actions: [
          { label: "Shopify Тема & Букви", href: "/admin/theme-editor" },
          { label: "AI Чатбот Студио", href: "/admin/ai-studio" },
        ],
        followUpChips: [
          { label: "Шрифт: Lora", prompt: "Смени шрифта на заглавията на Lora" },
          { label: "Увеличи буквите на 17px", prompt: "Увеличи буквите на 17px" },
        ],
      }, 200);
    }

    if (apiPath === "/api/admin/crm-activities") {
      if (upperMethod === "GET") return jsonRes({ activities: [] }, 200);
      var actBody = parseJsonBody(init);
      return jsonRes({
        ok: true,
        activity: Object.assign({ id: "act-" + Date.now(), createdAt: new Date().toISOString() }, actBody),
      }, 201);
    }

    if (apiPath === "/api/admin/property-documents") {
      if (upperMethod === "GET") return jsonRes({ documents: [] }, 200);
      return jsonRes({ ok: true, document: { id: "doc-" + Date.now(), title: "Demo Document" } }, 201);
    }

    if (apiPath === "/api/upload" && upperMethod === "POST") {
      return jsonRes({
        ok: true,
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        thumbUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80",
      }, 200);
    }

    if (upperMethod === "GET" && adminSnapshotMap[apiPath]) {
      var snapData = await fetchStaticJson(adminSnapshotMap[apiPath]);
      return jsonRes(snapData, 200);
    }

    if (apiPath === "/api/search") {
      var sIdx = await fetchStaticJson("static-api/search-index.json");
      var q = (url.searchParams.get("q") || "").trim();
      var qL = q.toLowerCase();
      var props = (sIdx.properties || []).slice();
      var brokers = (sIdx.brokers || []).slice();
      var posts = (sIdx.posts || []).slice();
      if (qL) {
        props = props.filter(function (p) {
          return [p.refCode, p.title, p.cityName, p.districtName, p.propertyType, p.translationsJson]
            .filter(Boolean).join(" ").toLowerCase().indexOf(qL) >= 0;
        });
        brokers = brokers.filter(function (b) {
          return [b.name, b.roleTitle, b.slug].filter(Boolean).join(" ").toLowerCase().indexOf(qL) >= 0;
        });
        posts = posts.filter(function (pt) {
          return [pt.title, pt.category, pt.translationsJson].filter(Boolean).join(" ").toLowerCase().indexOf(qL) >= 0;
        });
      }
      return jsonRes({
        query: q,
        engine: "StaticSearch-v3",
        latencyMs: 1.4,
        properties: props.slice(0, 12),
        brokers: brokers.slice(0, 4),
        posts: posts.slice(0, 3),
        summary: sIdx.summary || { totalMatchedProperties: props.length, returnedProperties: props.length },
        facets: sIdx.facets || { categories: [] },
      }, 200);
    }

    if (apiPath === "/api/public-viewings") {
      if (upperMethod === "POST") {
        return jsonRes({
          ok: true,
          id: "demo-viewing-" + Date.now(),
          trackingCode: "SL-VW-2026",
          message: "Заявката за оглед е приета (GitHub Pages Demo Mode).",
        }, 201);
      }
      return jsonRes(computeViewingDays(url.searchParams.get("propertyId")), 200);
    }

    if (apiPath === "/api/valuation-estimate" && upperMethod === "POST") {
      var rawBody = parseJsonBody(init);
      var pSnap = await fetchStaticJson("static-api/properties.json");
      return jsonRes(computeCmaValuation(rawBody, pSnap), 200);
    }

    // -------------------------------------------------------------------------
    // AI Concierge 2.0 (GET config + POST feedback / 8-intent Shlyokavitsa NLP)
    // -------------------------------------------------------------------------
    if (apiPath === "/api/ai-concierge" && upperMethod === "GET") {
      var pubBotCfg = await loadMergedChatbotConfig();
      var safePubCfg = Object.assign({}, pubBotCfg, { customSystemInstruction: "" });
      return jsonRes({
        ok: true,
        config: safePubCfg,
        engineMode: "LOCAL",
        provider: "starline-static-concierge-v4",
      }, 200);
    }

    if (apiPath === "/api/ai-concierge" && upperMethod === "POST") {
      var reqBody = parseJsonBody(init);
      var reqLang = reqBody.lang === "en" || reqBody.lang === "de" || reqBody.lang === "ru" ? reqBody.lang : getLang();

      if (String(reqBody.action || "").toUpperCase() === "FEEDBACK") {
        var vote = reqBody.vote === "down" ? "down" : "up";
        var fbStore = readChatbotFeedback();
        if (vote === "up") fbStore.upCount += 1;
        else fbStore.downCount += 1;
        fbStore.entries.push({
          messageId: String(reqBody.messageId || "msg-" + Date.now()),
          vote: vote,
          query: reqBody.query ? String(reqBody.query).slice(0, 200) : undefined,
          intent: reqBody.intent ? String(reqBody.intent).slice(0, 60) : undefined,
          lang: reqLang,
          createdAt: new Date().toISOString(),
        });
        if (fbStore.entries.length > 200) fbStore.entries = fbStore.entries.slice(-200);
        try {
          localStorage.setItem(CHATBOT_FEEDBACK_KEY, JSON.stringify(fbStore));
        } catch (_) {}
        return jsonRes({ ok: true, upCount: fbStore.upCount, downCount: fbStore.downCount }, 200);
      }

      var rawQ = String(reqBody.query || reqBody.message || "").trim();
      if (!rawQ) {
        return jsonRes({ error: "Моля, въведете какво търсите." }, 400);
      }

      function cleanStaticHalal(txt) {
        return String(txt || "")
          .replace(/(?:кредит[а-яёa-z]*|ипотек[а-яёa-z]*|лихв[а-яёa-z]*|mortgage[a-z]*|hypothek[a-z]*|bankkredit[a-z]*)/gi, "собствен капитал")
          .replace(/\s{2,}/g, " ")
          .trim();
      }

      function normalizeStaticShlyokavitsa(input) {
        var s = String(input || "").trim();
        if (!/[a-zA-Z]/.test(s)) return s;
        var refs = [];
        var work = s.replace(/\b(?:SL|EA|EANET|EAWEB)-\d{1,6}\b/gi, function (m) {
          var idx = refs.length;
          refs.push(m.toUpperCase());
          return "__REF_" + idx + "__";
        });
        var bgSig = 0;
        var phrases = [
          [/\bpod\s+naem\b/gi, "под наем"],
          [/\bnovo\s+stroitelstvo\b/gi, "ново строителство"],
          [/\bmorska\s+gledka\b/gi, "морска гледка"],
          [/\bmorska\s+panorama\b/gi, "морска панорама"],
          [/\betapno\s+plashtane\b/gi, "етапно плащане"],
          [/\bnotarialni\s+taksi\b/gi, "нотариални такси"],
          [/\brabotno\s+vreme\b/gi, "работно време"],
          [/\bnovo\s+(?:tarsene|tursene|tyrsene)\b/gi, "ново търсене"],
          [/\b(?:dobar|dobur|dobyr)\s+den\b/gi, "добър ден"],
          [/\bkakvo\s+(?:mojesh|mozhesh)\b/gi, "какво можеш"],
          [/\b(?:slanchev|slunchev)\s+(?:brqg|bryag)\b/gi, "слънчев бряг"],
          [/\bsv\.?\s*vlas\b/gi, "свети влас"],
          [/\bv\s+(?:chujbina|chuzhbina)\b/gi, "в чужбина"],
        ];
        for (var pi = 0; pi < phrases.length; pi++) {
          var nxtP = work.replace(phrases[pi][0], phrases[pi][1]);
          if (nxtP !== work) { bgSig += 2; work = nxtP; }
        }
        var words = [
          [/\bednostaen\b/gi, "едностаен"],
          [/\bdvustaen\b/gi, "двустаен"],
          [/\btristaen\b/gi, "тристаен"],
          [/\bchetiristaen\b/gi, "четиристаен"],
          [/\bmezonet\b/gi, "мезонет"],
          [/\bapartament(?:i|a)?\b/gi, "апартамент"],
          [/\b(?:kashta|kushta|kyshta)\b/gi, "къща"],
          [/\b(?:parcel|partzel)\b/gi, "парцел"],
          [/\bimot\b/gi, "имот"],
          [/\bimoti\b/gi, "имоти"],
          [/\bofisi\b/gi, "офиси"],
          [/\bofis\b/gi, "офис"],
          [/\bnaem\b/gi, "наем"],
          [/\bprodava\b/gi, "продава"],
          [/\bprodam\b/gi, "продам"],
          [/\biskam\b/gi, "искам"],
          [/\bsravni\b/gi, "сравни"],
          [/\b(?:ocenka|otsenka)\b/gi, "оценка"],
          [/\bsofiq\b/gi, "софия"],
          [/\bsofiya\b/gi, "софия"],
          [/\b(?:garaj|garazh)\b/gi, "гараж"],
          [/\bdvor\b/gi, "двор"],
          [/\b(?:basein|baseyn)\b/gi, "басейн"],
          [/\bobzaveden(?:a|o|i)?\b/gi, "обзаведен"],
          [/\b(?:zdraveite|zdraveyte)\b/gi, "здравейте"],
          [/\b(?:zdravei|zdravey|zdrasti|zdr)\b/gi, "здравей"],
          [/\bprivet\b/gi, "привет"],
          [/\b(?:blagodarya|blagodarq|mersi)\b/gi, "благодаря"],
          [/\b(?:kade|kude|kyde)\b/gi, "къде"],
          [/\bvashite\b/gi, "вашите"],
          [/\b(?:moq|moya|moqt|moyat)\b/gi, "моя"],
          [/\b(?:komisionna|komisionnata|komision)\b/gi, "комисионна"],
          [/\b(?:dokumenti|dokumentite)\b/gi, "документи"],
          [/\b(?:ipoteka|ipotechen)\b/gi, "ипотечен"],
          [/\b(?:kredit|kreditirane)\b/gi, "кредит"],
          [/\b(?:lihva|lihvi)\b/gi, "лихва"],
          [/\b(?:vuv|vav|vyv)\b/gi, "във"],
        ];
        for (var wi = 0; wi < words.length; wi++) {
          var nxtW = work.replace(words[wi][0], words[wi][1]);
          if (nxtW !== work) { bgSig += 1; work = nxtW; }
        }
        var strongEnDe = /\b(?:the|with|under|from|for|want|sell|buy|rent|apartment|house|villa|flat|how|where|your|please|hello|thanks|compare|wohnung|haus|kaufen|mieten|mit|und|bis|hallo|danke)\b/i.test(s);
        if (bgSig > 0 && !(strongEnDe && bgSig < 2)) {
          var ctxWords = [
            [/\bsveti\s+vlas\b/gi, "свети влас"],
            [/\bakt\s*(14|15|16)\b/gi, "акт $1"],
            [/\bvarna\b/gi, "варна"],
            [/\bburgas\b/gi, "бургас"],
            [/\bsofia\b/gi, "софия"],
            [/\bplovdiv\b/gi, "пловдив"],
            [/\bdubai\b/gi, "дубай"],
            [/\bdo\b/gi, "до"],
            [/\bnad\b/gi, "над"],
            [/\bs\b/gi, "с"],
            [/\bv\b/gi, "в"],
            [/\bi\b/gi, "и"],
          ];
          for (var ci = 0; ci < ctxWords.length; ci++) {
            work = work.replace(ctxWords[ci][0], ctxWords[ci][1]);
          }
        }
        work = work.replace(/__REF_(\d+)__/g, function (_, idx) { return refs[Number(idx)] || ""; });
        return work;
      }

      var normQ = normalizeStaticShlyokavitsa(rawQ);
      var lowQ = normQ.toLowerCase();
      var botCfg = await loadMergedChatbotConfig();
      var allSnap = await fetchStaticJson("static-api/properties.json");
      var allActive = (allSnap.properties || []).slice();

      var delta = {};
      if (/(?:под\s*наем|наем|rent|mieten|аренд)/i.test(lowQ)) delta.transactionType = "RENT";
      else if (/(?:продава|покупк|купя|buy|for sale|kaufen|продаж|купить)/i.test(lowQ)) delta.transactionType = "SALE";

      if (/(?:къщ|вил|house|villa|haus|дом)/i.test(lowQ)) delta.category = "HOUSE";
      else if (/(?:парцел|земя|упи|plot|land|grundstück|участ)/i.test(lowQ)) delta.category = "PLOT";
      else if (/(?:офис|магазин|склад|хотел|office|commercial|gewerbe|коммерч)/i.test(lowQ)) delta.category = "COMMERCIAL";
      else if (/(?:1-стаен|едностаен|студио|studio)/i.test(lowQ)) { delta.category = "APARTMENT"; delta.propertyTypeHint = "1-стаен"; }
      else if (/(?:2-стаен|двустаен|2-room|2-zimmer|2-комнат)/i.test(lowQ)) { delta.category = "APARTMENT"; delta.propertyTypeHint = "2-стаен"; }
      else if (/(?:3-стаен|тристаен|3-room|3-zimmer|3-комнат)/i.test(lowQ)) { delta.category = "APARTMENT"; delta.propertyTypeHint = "3-стаен"; }
      else if (/(?:4-стаен|четиристаен|4-room|4-zimmer|4-комнат)/i.test(lowQ)) { delta.category = "APARTMENT"; delta.propertyTypeHint = "4-стаен"; }
      else if (/(?:мезонет|пентхаус|penthouse)/i.test(lowQ)) { delta.category = "APARTMENT"; delta.propertyTypeHint = "Мезонет"; }
      else if (/(?:апартамент|жилище|apartment|flat|wohnung|квартир)/i.test(lowQ)) delta.category = "APARTMENT";

      var refMatches = normQ.match(/\b(?:SL|EA|EANET|EAWEB)-\d{1,6}\b/gi);
      if (refMatches && refMatches.length > 0) {
        var uniqRefs = [];
        for (var ri = 0; ri < refMatches.length; ri++) {
          var upR = refMatches[ri].toUpperCase();
          if (uniqRefs.indexOf(upR) < 0) uniqRefs.push(upR);
        }
        delta.refCodes = uniqRefs;
      }

      var areaM = lowQ.match(/(?:над|от|min|over|ab)?\s*(\d{2,4})\s*(?:кв\.?\s*м|м2|м²|sqm|m2|m²|qm)/i);
      if (areaM && areaM[1]) delta.minAreaSqm = Number(areaM[1]);

      var budgetCleaned = lowQ
        .replace(/\b(?:sl|ea|eanet|eaweb)-\d{1,6}\b/gi, " ")
        .replace(/\d{1,4}\s*(?:кв\.?\s*м|м2|м²|sqm|m2|m²|qm)/gi, " ");
      var kMatch = budgetCleaned.match(/(\d{2,4}(?:[.,]\d)?)\s*(?:k|к|хил\.?|тыс|thousand)/i);
      if (kMatch && kMatch[1]) {
        delta.maxPriceEur = Math.round(Number(kMatch[1].replace(",", ".")) * 1000);
      } else {
        var mMatch = budgetCleaned.match(/(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:млн|million|mio)/i);
        if (mMatch && mMatch[1]) {
          delta.maxPriceEur = Math.round(Number(mMatch[1].replace(",", ".")) * 1000000);
        } else {
          var fullP = budgetCleaned.match(/(\d{1,3}(?:[\s.,]\d{3})+|\d{5,8})/);
          if (fullP && fullP[1]) {
            var numP = Number(fullP[1].replace(/[\s.,]/g, ""));
            if (isFinite(numP) && numP >= 10000 && numP <= 50000000) delta.maxPriceEur = numP;
          }
        }
      }

      var cityDefs = [
        { bg: "Свети Влас", rx: /(?:свети\s*влас|sveti\s*vlas|sweti\s*wlas|святом?\s*влас)/i, abroad: false },
        { bg: "Слънчев бряг", rx: /(?:слънчев\s*бряг|sunny\s*beach|sonnenstrand|солнечн)/i, abroad: false },
        { bg: "Варна", rx: /(?:варн|varna|warna)/i, abroad: false },
        { bg: "София", rx: /(?:софи|sofia)/i, abroad: false },
        { bg: "Бургас", rx: /(?:бургас|burgas)/i, abroad: false },
        { bg: "Пловдив", rx: /(?:пловдив|plovdiv|plowdiw)/i, abroad: false },
        { bg: "Созопол", rx: /(?:созопол|sozopol)/i, abroad: false },
        { bg: "Несебър", rx: /(?:несеб|nessebar|nesebar)/i, abroad: false },
        { bg: "Балчик", rx: /(?:балчик|balchik)/i, abroad: false },
        { bg: "Банско", rx: /(?:банско|bansko)/i, abroad: false },
        { bg: "Марбея", rx: /(?:марбе|marbella)/i, abroad: true },
        { bg: "Дубай", rx: /(?:дуба|dubai)/i, abroad: true },
        { bg: "Халкидики", rx: /(?:халкидик|halkidiki|гърц|greece|griechenland)/i, abroad: true },
      ];
      for (var cdi = 0; cdi < cityDefs.length; cdi++) {
        if (cityDefs[cdi].rx.test(lowQ)) {
          delta.cityHint = cityDefs[cdi].bg;
          if (cityDefs[cdi].abroad) delta.isAbroad = true;
          break;
        }
      }
      if (/(?:чужбин|abroad|international|ausland|за\s*рубеж|испани|spain)/i.test(lowQ)) delta.isAbroad = true;
      if (/(?:ново\s*строител|new\s*build|neubau|новострой)/i.test(lowQ)) delta.isNewBuild = true;
      if (/(?:акт\s*16|act\s*16|akt\s*16)/i.test(lowQ)) { delta.act16Required = true; delta.actStageHint = "Акт 16"; }
      if (/(?:обзаведен|furnished|möbliert|меблирован)/i.test(lowQ)) delta.furnishedOnly = true;
      if (/(?:намален|отстъпк|price\s*drop|reduced|скидк)/i.test(lowQ)) delta.priceDropOnly = true;
      if (/(?:инвестиц|доходност|roi|yield|rendite|инвести)/i.test(lowQ)) delta.investmentFocus = true;

      var amHints = [];
      if (/(?:морска|гледка\s*към\s*море|sea\s*view|meerblick|вид\w*\s*на\s*море)/i.test(lowQ)) amHints.push("Морска панорама");
      if (/(?:гараж|garage)/i.test(lowQ)) amHints.push("Гараж");
      if (/(?:басейн|pool|schwimmbad|бассейн)/i.test(lowQ)) amHints.push("Басейн");
      if (/(?:двор|градин|garden|garten)/i.test(lowQ)) amHints.push("Озеленен двор");
      if (amHints.length > 0) delta.amenityHints = amHints;

      var wasReset = /(?:ново\s*търсене|изчисти\s*филтр|new\s*search|reset|start\s*over|новый\s*поиск)/i.test(lowQ);
      var prevCrit = !wasReset && reqBody.previousCriteria && typeof reqBody.previousCriteria === "object" ? reqBody.previousCriteria : null;
      var criteria = prevCrit ? Object.assign({}, prevCrit, delta) : Object.assign({}, delta);
      if (delta.refCodes && delta.refCodes.length > 0) criteria = Object.assign({}, delta);

      var prevMatchIds = Array.isArray(reqBody.previousMatchIds) ? reqBody.previousMatchIds : [];
      var pageCtx = reqBody.pageContext && typeof reqBody.pageContext === "object" ? reqBody.pageContext : {};
      var pageSlug = String(pageCtx.propertySlug || "");
      if (!pageSlug && typeof pageCtx.pathname === "string" && pageCtx.pathname.indexOf("/imoti/") === 0) {
        pageSlug = decodeURIComponent(pageCtx.pathname.replace(/^\/imoti\//, "").split(/[/?#]/)[0] || "");
      }
      var contextProp = pageSlug
        ? allActive.find(function (p) { return p.slug === pageSlug || p.refCode === pageSlug; }) || null
        : (delta.refCodes && delta.refCodes.length === 1
          ? allActive.find(function (p) { return p.refCode.toUpperCase() === delta.refCodes[0]; }) || null
          : null);

      function serializeCard(p, reasons) {
        var cityName = (p.city && p.city.name) || p.country || "България";
        var distName = (p.district && p.district.name) || null;
        var priceDropPct = p.oldPriceEur && p.oldPriceEur > p.priceEur
          ? Math.round(((p.oldPriceEur - p.priceEur) / p.oldPriceEur) * 100)
          : 0;
        var estYield = p.transactionType === "RENT" || p.category === "PLOT" ? 0 : 5.6;
        var thumb = (p.images && p.images[0] && (p.images[0].thumbUrl || p.images[0].url)) ||
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=75";
        return {
          id: p.id,
          refCode: p.refCode,
          slug: p.slug,
          title: p.title,
          translationsJson: p.translationsJson || null,
          transactionType: p.transactionType,
          propertyType: p.propertyType,
          priceEur: p.priceEur,
          oldPriceEur: p.oldPriceEur || null,
          priceDropPct: priceDropPct,
          pricePerSqm: p.pricePerSqm || Math.round(p.priceEur / Math.max(1, p.areaSqm || 1)),
          areaSqm: p.areaSqm,
          bedrooms: p.bedrooms != null ? p.bedrooms : null,
          floor: p.floor != null ? p.floor : null,
          totalFloors: p.totalFloors != null ? p.totalFloors : null,
          actStage: p.actStage || null,
          heating: p.heating || null,
          exposure: p.exposure || null,
          estimatedYieldPct: estYield,
          cityName: cityName,
          districtName: distName,
          thumbUrl: thumb,
          matchReasons: reasons || [],
        };
      }

      var activeContextSummary = contextProp ? {
        id: contextProp.id,
        refCode: contextProp.refCode,
        slug: contextProp.slug,
        title: contextProp.title,
        priceEur: contextProp.priceEur,
        areaSqm: contextProp.areaSqm,
        cityName: (contextProp.city && contextProp.city.name) || contextProp.country,
        brokerName: (contextProp.broker && contextProp.broker.name) || null,
        brokerPhone: (contextProp.broker && contextProp.broker.phone) || null,
      } : null;

      var hasSearchFilters = Boolean(
        delta.cityHint || delta.category || delta.propertyTypeHint || delta.maxPriceEur ||
        delta.minAreaSqm || (delta.amenityHints && delta.amenityHints.length) ||
        delta.priceDropOnly || delta.isAbroad || delta.isNewBuild || delta.act16Required ||
        delta.furnishedOnly || delta.transactionType || (delta.refCodes && delta.refCodes.length)
      );

      var isCompareVerb = /(?:сравн|съпостав|разлик|compare|comparison|vergleich|сравни)/i.test(lowQ);
      var isSellerVal = /(?:искам\s*да\s*(?:продам|отдам)|продам\s*(?:моя|имот|апартамент)|оценк\S*\s*на\s*(?:моя\S*\s*)?(?:имот|апартамент|къщ)|sell\s*my|value\s*my|immobilie\s*verkaufen|продать\s*(?:мою|квартир))/i.test(lowQ);
      var isFinanceFaq = /(?:ипотек|кредит|лихв|разсрочен|нотариалн\S*\s*такс|местен\s*данък|етапн\S*\s*плащан|как\s*се\s*плаща|mortgage|installment|payment\s*plan|closing\s*cost|notary|hypothek|bankkredit|ratenzahlung|рассрочк|поэтапн\S*\s*оплат)/i.test(lowQ);
      var isOfficeFaq = /(?:къде\s*(?:е|са)\s*(?:ви\s*|ваши\S*\s*)?офис|вашите\s*офиси|работно\S*\s*време|контакти|вашите\s*брокери|office\s*(?:address|location|hours)|working\s*hours|contact\s*us|öffnungszeiten|büro|адрес\s*офис|часы\s*работ)/i.test(lowQ);
      var isGreeting = /(?:^|\s)(?:здравей(?:те)?|здрасти|привет|добър\s+ден|добро\s+утро|благодар|мерси|помощ|какво\s+можеш|hello|hi|hey|thanks|thank\s+you|help|hallo|guten\s+tag|danke|здравствуй|спасибо)(?:$|\s|[!?.:,])/i.test(lowQ);
      var asksActive = /(?:този\s*имот|тази\s*оферта|оглед|брокер|етапн\S*\s*плащан|нотариалн\S*\s*такс|this\s*property|viewing|diese\s*immobilie|этот\s*объект)/i.test(lowQ);

      var intent = "PROPERTY_SEARCH";
      if (isCompareVerb && ((delta.refCodes && delta.refCodes.length >= 2) || prevMatchIds.length >= 2)) {
        intent = "COMPARE_PROPERTIES";
      } else if (isSellerVal) {
        intent = "SELLER_VALUATION";
      } else if (contextProp && asksActive && !delta.cityHint) {
        intent = "ACTIVE_PROPERTY_QA";
      } else if (isFinanceFaq && !hasSearchFilters) {
        intent = "HALAL_FINANCE_FAQ";
      } else if (isOfficeFaq && !(delta.maxPriceEur || delta.propertyTypeHint || delta.transactionType || (delta.category && delta.category !== "COMMERCIAL"))) {
        intent = "AGENCY_OFFICE_BROKER_FAQ";
      } else if (!hasSearchFilters && isGreeting) {
        intent = "GREETING_OR_HELP";
      }

      var matchedFaq = null;
      if (intent === "PROPERTY_SEARCH" && !hasSearchFilters && Array.isArray(botCfg.faqItems)) {
        for (var fqi = 0; fqi < botCfg.faqItems.length; fqi++) {
          var fItem = botCfg.faqItems[fqi];
          if (!fItem || fItem.enabled === false) continue;
          var kws = Array.isArray(fItem.keywords) ? fItem.keywords : [];
          for (var kwi = 0; kwi < kws.length; kwi++) {
            var kwNorm = normalizeStaticShlyokavitsa(String(kws[kwi] || "")).toLowerCase();
            if (kwNorm.length >= 3 && lowQ.indexOf(kwNorm) >= 0) {
              matchedFaq = fItem;
              break;
            }
          }
          if (matchedFaq) break;
        }
        if (matchedFaq) intent = "CUSTOM_FAQ_MATCH";
      }

      var quickChips = ((botCfg.quickPrompts && botCfg.quickPrompts[reqLang]) || DEFAULT_BOT_CONFIG.quickPrompts[reqLang] || [])
        .slice(0, 4)
        .map(function (p) { return { label: p, query: p }; });

      if (intent === "GREETING_OR_HELP") {
        var welcomeTxt = (botCfg.welcomeMessage && botCfg.welcomeMessage[reqLang]) || DEFAULT_BOT_CONFIG.welcomeMessage[reqLang];
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: wasReset,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: prevCrit || {},
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(welcomeTxt),
          catalogUrl: "/prodava",
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          followUpSuggestions: quickChips,
          suggestedActions: [
            { type: "REQUEST_CALLBACK", label: reqLang === "en" ? "Speak with an Advisor" : "Свържи се с консултант" },
            { type: "OPEN_VALUATION", label: reqLang === "en" ? "Value Your Property" : "Оцени свой имот", href: "/otsenka-na-imot" },
          ],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: 0, avgPricePerSqmEur: null, avgEstimatedYieldPct: null },
          properties: [],
        }, 200);
      }

      if (intent === "CUSTOM_FAQ_MATCH" && matchedFaq) {
        var faqAns = (matchedFaq.answer && (matchedFaq.answer[reqLang] || matchedFaq.answer.bg || matchedFaq.answer.en)) || "";
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: wasReset,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: prevCrit || {},
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(faqAns),
          catalogUrl: "/kontakti",
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          followUpSuggestions: quickChips.slice(0, 3),
          suggestedActions: [{ type: "REQUEST_CALLBACK", label: reqLang === "en" ? "Request Consultation" : "Заяви безплатна консултация" }],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: 0, avgPricePerSqmEur: null, avgEstimatedYieldPct: null },
          properties: [],
        }, 200);
      }

      if (intent === "COMPARE_PROPERTIES") {
        var cmpTargets = [];
        if (delta.refCodes && delta.refCodes.length >= 2) {
          for (var cri = 0; cri < delta.refCodes.length; cri++) {
            var hitP = allActive.find(function (p) { return p.refCode.toUpperCase() === delta.refCodes[cri]; });
            if (hitP) cmpTargets.push(hitP);
          }
        }
        if (cmpTargets.length < 2 && prevMatchIds.length >= 2) {
          for (var pmi = 0; pmi < prevMatchIds.length && cmpTargets.length < 3; pmi++) {
            var hitPrev = allActive.find(function (p) { return p.id === prevMatchIds[pmi] || p.refCode === prevMatchIds[pmi]; });
            if (hitPrev && cmpTargets.indexOf(hitPrev) < 0) cmpTargets.push(hitPrev);
          }
        }
        if (cmpTargets.length < 2) cmpTargets = allActive.slice(0, 2);
        var cmpCards = cmpTargets.map(function (p) { return serializeCard(p, [p.refCode]); });
        var cmpItems = cmpCards.map(function (c) {
          return {
            id: c.id,
            refCode: c.refCode,
            slug: c.slug,
            title: c.title,
            priceEur: c.priceEur,
            pricePerSqm: c.pricePerSqm || 0,
            areaSqm: c.areaSqm,
            bedrooms: c.bedrooms,
            floor: c.floor,
            actStage: c.actStage,
            estimatedYieldPct: c.estimatedYieldPct,
            cityName: c.cityName,
          };
        });
        var cmpRefs = cmpItems.map(function (x) { return x.refCode; }).join(" vs ");
        var cmpReply = reqLang === "en"
          ? "### Side-by-Side Comparison: " + cmpRefs + "\nHere are the verified specifications, €/m² value, and estimated annual yields for direct-equity acquisition:"
          : "### Сравнителен анализ: " + cmpRefs + "\nЕто директно сравнение по цена, €/м², площ, етап и прогнозна доходност при 100% собствен капитал:";
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: false,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: criteria,
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(cmpReply),
          catalogUrl: "/sravni",
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          comparison: cmpItems,
          followUpSuggestions: quickChips.slice(0, 2),
          suggestedActions: [{ type: "SYNC_COMPARE", label: reqLang === "en" ? "Open 3D Compare" : "Отвори 3D Сравнение", compareIds: cmpItems.map(function (x) { return x.id; }) }],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: cmpCards.length, avgPricePerSqmEur: null, avgEstimatedYieldPct: null },
          properties: cmpCards,
        }, 200);
      }

      if (intent === "HALAL_FINANCE_FAQ") {
        var finReply = reqLang === "en"
          ? "### 100% Direct Equity & 0%-Markup Milestone Plans\nStarline Real Estate operates exclusively with 100% own capital and 0% developer markup: **30%** Preliminary Contract • **30%** Act 14 • **30%** Act 15 • **10%** Act 16. Statutory closing costs in Bulgaria are ~**3.95%**."
          : reqLang === "de"
          ? "### 100% Eigenkapital & 0%-Aufschlag Bauträger-Stufenzahlung\nStarline Real Estate arbeitet ausschließlich mit 100% Eigenkapital und direkter Stufenzahlung (30% / 30% / 30% / 10% Akt 16) mit 0% Aufschlag. Nebenkosten: ca. **3,95%**."
          : reqLang === "ru"
          ? "### 100% Собственный капитал и поэтапная оплата с 0% удорожания\nStarline Real Estate работает исключительно по модели прямого приобретения за собственный капитал: **30%** Предварительный договор • **30%** Акт 14 • **30%** Акт 15 • **10%** Акт 16. Нотариальные расходы ~**3.95%**."
          : "### 100% Собствен капитал & Етапно плащане с 0% оскъпяване\nStarline Real Estate работи изцяло с **100% собствен капитал и 0% оскъпяване**:\n• **Ново строителство:** 30% Предварителен договор • 30% Акт 14 • 30% Акт 15 • 10% Акт 16.\n• **Нотариални и местни разноски:** ~**3.95%** (местен данък ~3%, нотариус ~0.85%, вписване 0.1%).";
        var nbSample = allActive.filter(function (p) { return p.isNewBuild; }).slice(0, 2).map(function (p) { return serializeCard(p, ["Ново строителство"]); });
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: wasReset,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: criteria,
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(finReply),
          catalogUrl: "/novo-stroitelstvo",
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          followUpSuggestions: quickChips.slice(0, 2),
          suggestedActions: [{ type: "REQUEST_CALLBACK", label: reqLang === "en" ? "Request Advisor Callback" : "Консултация с брокер" }],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: nbSample.length, avgPricePerSqmEur: null, avgEstimatedYieldPct: null },
          properties: nbSample,
        }, 200);
      }

      if (intent === "AGENCY_OFFICE_BROKER_FAQ") {
        var offReply = reqLang === "en"
          ? "### Starline Real Estate Offices & Contacts\nWe welcome you in **Varna** (Flagship HQ), **Sofia**, **Plovdiv**, **Burgas**, and **Balchik**. Working hours: Mon–Fri 09:00–18:30, Sat 10:00–15:00."
          : "### Представителни Офиси & Контакти на Starline Real Estate\nОчакваме Ви в офисите ни във **Варна** (Централен офис), **София**, **Пловдив**, **Бургас** и **Балчик**. Работно време: Пон–Пет 09:00–18:30, Съб 10:00–15:00.";
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: wasReset,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: criteria,
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(offReply),
          catalogUrl: "/kontakti",
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          followUpSuggestions: quickChips.slice(0, 2),
          suggestedActions: [{ type: "REQUEST_CALLBACK", label: reqLang === "en" ? "Request Callback" : "Обратно обаждане" }],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: 0, avgPricePerSqmEur: null, avgEstimatedYieldPct: null },
          properties: [],
        }, 200);
      }

      if (intent === "SELLER_VALUATION") {
        var valReply = reqLang === "en"
          ? "### Complimentary Property Valuation & VIP Listing\nReceive an accurate CMA market valuation, architectural photography, and qualified buyers within 24 hours."
          : "### Безплатна Пазарна Оценка & Обявяване на Имот\nНашите експерти изготвят сравнителен пазарен анализ (CMA), професионална фотосесия и 360° тур за Вашия имот.";
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: wasReset,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: criteria,
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(valReply),
          catalogUrl: "/otsenka-na-imot",
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          followUpSuggestions: quickChips.slice(0, 2),
          suggestedActions: [{ type: "OPEN_VALUATION", label: reqLang === "en" ? "Open Valuation Form" : "Оцени / Обяви имот", href: "/otsenka-na-imot" }],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: 0, avgPricePerSqmEur: null, avgEstimatedYieldPct: null },
          properties: [],
        }, 200);
      }

      if (intent === "ACTIVE_PROPERTY_QA" && contextProp) {
        var actCard = serializeCard(contextProp, [contextProp.refCode]);
        var closingEst = Math.round(contextProp.priceEur * 0.0395);
        var actReply = "### " + contextProp.refCode + " — " + contextProp.title + "\n• **Цена:** " + Math.round(contextProp.priceEur).toLocaleString("bg-BG") + " € (100% собствен капитал, 0% оскъпяване)\n• **Ориентировъчни прехвърлителни разходи (~3.95%):** ~" + closingEst.toLocaleString("bg-BG") + " €";
        return jsonRes({
          ok: true,
          lang: reqLang,
          intent: intent,
          wasReset: false,
          usedCloudLlm: false,
          provider: "starline-static-concierge-v4",
          criteria: criteria,
          usedRelaxedFallback: false,
          reply: cleanStaticHalal(actReply),
          catalogUrl: "/imoti/" + contextProp.slug,
          comparePdfUrl: null,
          activeContextProperty: activeContextSummary,
          followUpSuggestions: quickChips.slice(0, 2),
          suggestedActions: [{ type: "BOOK_VIEWING", label: reqLang === "en" ? "Book Viewing" : "Заяви оглед", propertyId: contextProp.id, propertyRef: contextProp.refCode, propertyTitle: contextProp.title }],
          intentSummary: { isInvestmentQuery: false, isPriceDropQuery: false, totalStrictMatches: 1, avgPricePerSqmEur: actCard.pricePerSqm || null, avgEstimatedYieldPct: actCard.estimatedYieldPct || null },
          properties: [actCard],
        }, 200);
      }

      // PROPERTY_SEARCH
      var filtered = allActive.filter(function (p) {
        if (criteria.refCodes && criteria.refCodes.length > 0) {
          return criteria.refCodes.indexOf(String(p.refCode || "").toUpperCase()) >= 0;
        }
        if (criteria.transactionType && p.transactionType !== criteria.transactionType) return false;
        if (criteria.category && p.category !== criteria.category) return false;
        if (criteria.propertyTypeHint) {
          var ptL = String(p.propertyType || "").toLowerCase();
          var hL = String(criteria.propertyTypeHint).toLowerCase();
          var altMap = { "1-стаен": "едностаен", "2-стаен": "двустаен", "3-стаен": "тристаен", "4-стаен": "четиристаен" };
          if (ptL.indexOf(hL) < 0 && (!altMap[hL] || ptL.indexOf(altMap[hL]) < 0)) return false;
        }
        if (criteria.cityHint) {
          var blobCity = [p.city && p.city.name, p.district && p.district.name, p.country, p.title].filter(Boolean).join(" ").toLowerCase();
          if (blobCity.indexOf(criteria.cityHint.toLowerCase()) < 0) return false;
        }
        if (criteria.isAbroad && !p.isAbroad) return false;
        if (criteria.isNewBuild && !p.isNewBuild) return false;
        if (criteria.maxPriceEur && p.priceEur > criteria.maxPriceEur) return false;
        if (criteria.minPriceEur && p.priceEur < criteria.minPriceEur) return false;
        if (criteria.minAreaSqm && p.areaSqm < criteria.minAreaSqm) return false;
        if (criteria.act16Required && String(p.actStage || "").indexOf("16") < 0) return false;
        if (criteria.furnishedOnly && String(p.furnishing || "").toLowerCase().indexOf("обзаведен") < 0) return false;
        return true;
      });

      var usedRelaxed = false;
      if (filtered.length === 0) {
        usedRelaxed = true;
        filtered = allActive.filter(function (p) {
          if (criteria.cityHint) {
            var bc = [p.city && p.city.name, p.country, p.title].filter(Boolean).join(" ").toLowerCase();
            if (bc.indexOf(criteria.cityHint.toLowerCase()) >= 0) return true;
          }
          if (criteria.transactionType && p.transactionType === criteria.transactionType) return true;
          return false;
        });
        if (filtered.length === 0) filtered = allActive.slice(0, 3);
      }

      var topMatches = filtered.slice(0, 4).map(function (p) {
        var reasons = [];
        if (p.city && p.city.name) reasons.push(p.city.name);
        if (p.actStage) reasons.push(p.actStage);
        return serializeCard(p, reasons);
      });
      var avgSqm = topMatches.length > 0
        ? Math.round(topMatches.reduce(function (acc, c) { return acc + (c.pricePerSqm || 0); }, 0) / topMatches.length)
        : null;
      var locNote = criteria.cityHint ? " (" + criteria.cityHint + ")" : "";
      var replyText =
        reqLang === "en"
          ? "I found **" + topMatches.length + " verified Starline properties**" + locNote + " available with 100% direct equity and 0% markup."
          : reqLang === "de"
          ? "Ich habe **" + topMatches.length + " geprüfte Starline-Immobilien**" + locNote + " für den direkten Erwerb mit 100% Eigenkapital gefunden."
          : reqLang === "ru"
          ? "Найдено **" + topMatches.length + " проверенных объектов Starline**" + locNote + " для прямой покупки за собственный капитал с 0% удорожания."
          : "Открих **" + topMatches.length + " проверени оферти** на Starline Real Estate" + locNote + " с 100% директно придобиване със собствен капитал и 0% оскъпяване:";

      return jsonRes({
        ok: true,
        lang: reqLang,
        intent: "PROPERTY_SEARCH",
        wasReset: wasReset,
        usedCloudLlm: false,
        provider: "starline-static-concierge-v4",
        criteria: criteria,
        usedRelaxedFallback: usedRelaxed,
        reply: cleanStaticHalal(replyText),
        catalogUrl: criteria.transactionType === "RENT" ? "/otdava-pod-naem" : criteria.isAbroad ? "/imoti-v-chujbina" : "/prodava",
        comparePdfUrl: null,
        activeContextProperty: activeContextSummary,
        followUpSuggestions: quickChips.slice(0, 3),
        suggestedActions: topMatches[0]
          ? [{ type: "BOOK_VIEWING", label: reqLang === "en" ? "Book Viewing" : "Заяви оглед", propertyId: topMatches[0].id, propertyRef: topMatches[0].refCode, propertyTitle: topMatches[0].title }]
          : [],
        intentSummary: {
          isInvestmentQuery: Boolean(criteria.investmentFocus),
          isPriceDropQuery: Boolean(criteria.priceDropOnly),
          totalStrictMatches: usedRelaxed ? 0 : filtered.length,
          avgPricePerSqmEur: avgSqm,
          avgEstimatedYieldPct: 5.6,
        },
        properties: topMatches,
      }, 200);
    }

    if (upperMethod === "POST" || upperMethod === "PUT" || upperMethod === "PATCH" || upperMethod === "DELETE") {
      return jsonRes({
        ok: true,
        id: "demo-" + Date.now(),
        trackingCode: "SL-2026-DEMO",
        collection: { shareToken: "demo-collection", title: "VIP Колекция" },
        apiKey: {
          id: "key-" + Date.now(),
          name: "Demo Key",
          keyPrefix: "sl_demo_",
          scopes: "read:properties",
          isActive: true,
          createdAt: new Date().toISOString(),
        },
        rawKey: "sl_demo_" + Date.now(),
        message: "Промяната е приложена в интерактивния демо режим на GitHub Pages.",
      }, upperMethod === "POST" ? 201 : 200);
    }

    return jsonRes({ ok: true, mode: "static-github-pages" }, 200);
  }

  window.fetch = function (input, init) {
    try {
      var info = extractRequestUrlAndInit(input, init);
      var url = new URL(info.urlStr, window.location.origin);
      var isSameOrigin = url.origin === window.location.origin;

      if (isSameOrigin) {
        var relPath = stripBase(url.pathname);
        if (relPath.indexOf("/api/") === 0) {
          return handleStaticApi(url.pathname, url, info.method, init).then(function (r) {
            return withUrl(r, url.toString());
          });
        }

        if (info.hasRsc || url.searchParams.has("_rsc")) {
          var cleanRoute = relPath.replace(/\/+$/, "") || "/";
          try { cleanRoute = decodeURIComponent(cleanRoute); } catch (_) {}
          if (!KNOWN_RSC_ROUTES[cleanRoute]) {
            return Promise.resolve(
              withUrl(
                new Response("<!doctype html><html></html>", {
                  status: 200,
                  headers: { "content-type": "text/html; charset=utf-8" },
                }),
                url.toString()
              )
            );
          }
          var rscRel = cleanRoute === "/" ? "index.rsc" : cleanRoute.slice(1) + ".rsc";
          var activeLang = getLang();
          var targetRscUrl = BASE_PATH + "/static-api/rsc/" + activeLang + "/" + rscRel;
          return origFetch(targetRscUrl)
            .then(function (r) {
              if (!r.ok && activeLang !== "bg") {
                return origFetch(BASE_PATH + "/static-api/rsc/bg/" + rscRel);
              }
              return r;
            })
            .then(function (r) {
              if (!r.ok) {
                return withUrl(
                  new Response("<!doctype html><html></html>", {
                    status: 200,
                    headers: { "content-type": "text/html; charset=utf-8" },
                  }),
                  url.toString()
                );
              }
              return r.text().then(function (txt) {
                return withUrl(
                  new Response(txt, {
                    status: 200,
                    headers: { "content-type": "text/x-component; charset=utf-8" },
                  }),
                  url.toString()
                );
              });
            })
            .catch(function () {
              return withUrl(
                new Response("<!doctype html><html></html>", {
                  status: 200,
                  headers: { "content-type": "text/html; charset=utf-8" },
                }),
                url.toString()
              );
            });
        }
      }
    } catch (_) {}

    return origFetch(input, init);
  };
})();
