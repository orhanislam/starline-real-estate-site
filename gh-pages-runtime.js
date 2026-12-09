/* Starline Real Estate GitHub Pages Static Runtime Polyfill */
(function () {
  if (typeof window === "undefined" || window.__starlineStaticRuntimeInstalled) return;
  window.__starlineStaticRuntimeInstalled = true;

  var BASE_PATH = "/starline-real-estate-site";
  var PROP_ALIASES = {"cmxeipxh200alj64lb4mgoz5h":"SL-10001","SL-10001":"SL-10001","sl-10001":"SL-10001","sl-10001-panoramen-chetiristaen-penthaus-s-frontalna-morska-panorama-v-kv":"SL-10001","cmxeipxht00aqj64l4ozbfa0d":"SL-10002","SL-10002":"SL-10002","sl-10002":"SL-10002","sl-10002-savremenna-rezidentsiya-s-otoplyaem-baseyn-i-borov-dvor-v-kv-boy":"SL-10002","cmxeipxig00avj64lizwc31g6":"SL-10003","SL-10003":"SL-10003","sl-10003":"SL-10003","sl-10003-tristaen-luksozen-apartament-v-zatvoren-kompleks-do-doktorski-pa":"SL-10003","cmxeipxj500b0j64ly8vd6spj":"SL-10004","SL-10004":"SL-10004","sl-10004":"SL-10004","sl-10004-dvustaen-butikov-apartament-do-morskata-gradina-v-kv-chayka-varn":"SL-10004","cmxeipxjv00b5j64l93a1e44j":"SL-10005","SL-10005":"SL-10005","sl-10005":"SL-10005","sl-10005-dizaynerski-tristaen-apartament-pod-naem-na-parva-liniya-do-mors":"SL-10005","cmxeipxki00baj64l3nk069c4":"SL-10006","SL-10006":"SL-10006","sl-10006":"SL-10006","sl-10006-samostoyatelna-semeyna-kashta-s-panorama-kam-plovdiv-i-rodopite":"SL-10006","cmxeipxl600bfj64lx480wqp8":"SL-10007","SL-10007":"SL-10007","sl-10007":"SL-10007","sl-10007-ureguliran-panoramen-partsel-upi-s-morska-gledka-v-m-t-trakata-v":"SL-10007","cmxeipxlw00bkj64lhsf5kt60":"SL-10008","SL-10008":"SL-10008","sl-10008":"SL-10008","sl-10008-predstavitelen-ofis-klas-a-pod-naem-na-bul-vitosha-i-kv-lozenets":"SL-10008","cmxeipxmk00bpj64lqiscuj1a":"SL-10009","SL-10009":"SL-10009","sl-10009":"SL-10009","sl-10009-sredizemnomorska-vila-s-infiniti-baseyn-v-nueva-andaluc-a-marbey":"SL-10009","cmxeipxn800buj64lvpm3oomt":"SL-10010","SL-10010":"SL-10010","sl-10010":"SL-10010","sl-10010-morski-mezonet-na-parva-liniya-plazh-v-kasandra-halkidiki-gartsi":"SL-10010","cmxeipxnv00bzj64lowd2q45d":"SL-10011","SL-10011":"SL-10011","sl-10011":"SL-10011","sl-10011-investitsionen-apartament-s-panorama-kam-yahtenoto-pristanishte":"SL-10011","cmxeipxp000c4j64lt5dpifbj":"SL-10012","SL-10012":"SL-10012","sl-10012":"SL-10012","sl-10012-butikov-morski-apartament-s-terasa-nad-dvoretsa-v-balchik":"SL-10012"};
  var KNOWN_RSC_ROUTES = {"/":1,"/imoti":1,"/prodava":1,"/otdava-pod-naem":1,"/novo-stroitelstvo":1,"/ekskluzivni-imoti":1,"/imoti-v-chujbina":1,"/otsenka-na-imot":1,"/brokeri":1,"/blog":1,"/media":1,"/nagradi":1,"/otzivi":1,"/karieri":1,"/kontakti":1,"/ljubimi":1,"/sravni":1,"/prosledi":1,"/obshti-usloviya":1,"/politika-za-poveritelnost":1,"/admin/login":1,"/imoti/SL-10001":1,"/imoti/sl-10001":1,"/imoti/sl-10001-panoramen-chetiristaen-penthaus-s-frontalna-morska-panorama-v-kv":1,"/imoti/SL-10002":1,"/imoti/sl-10002":1,"/imoti/sl-10002-savremenna-rezidentsiya-s-otoplyaem-baseyn-i-borov-dvor-v-kv-boy":1,"/imoti/SL-10003":1,"/imoti/sl-10003":1,"/imoti/sl-10003-tristaen-luksozen-apartament-v-zatvoren-kompleks-do-doktorski-pa":1,"/imoti/SL-10004":1,"/imoti/sl-10004":1,"/imoti/sl-10004-dvustaen-butikov-apartament-do-morskata-gradina-v-kv-chayka-varn":1,"/imoti/SL-10005":1,"/imoti/sl-10005":1,"/imoti/sl-10005-dizaynerski-tristaen-apartament-pod-naem-na-parva-liniya-do-mors":1,"/imoti/SL-10006":1,"/imoti/sl-10006":1,"/imoti/sl-10006-samostoyatelna-semeyna-kashta-s-panorama-kam-plovdiv-i-rodopite":1,"/imoti/SL-10007":1,"/imoti/sl-10007":1,"/imoti/sl-10007-ureguliran-panoramen-partsel-upi-s-morska-gledka-v-m-t-trakata-v":1,"/imoti/SL-10008":1,"/imoti/sl-10008":1,"/imoti/sl-10008-predstavitelen-ofis-klas-a-pod-naem-na-bul-vitosha-i-kv-lozenets":1,"/imoti/SL-10009":1,"/imoti/sl-10009":1,"/imoti/sl-10009-sredizemnomorska-vila-s-infiniti-baseyn-v-nueva-andaluc-a-marbey":1,"/imoti/SL-10010":1,"/imoti/sl-10010":1,"/imoti/sl-10010-morski-mezonet-na-parva-liniya-plazh-v-kasandra-halkidiki-gartsi":1,"/imoti/SL-10011":1,"/imoti/sl-10011":1,"/imoti/sl-10011-investitsionen-apartament-s-panorama-kam-yahtenoto-pristanishte":1,"/imoti/SL-10012":1,"/imoti/sl-10012":1,"/imoti/sl-10012-butikov-morski-apartament-s-terasa-nad-dvoretsa-v-balchik":1,"/brokeri/aleksandar-nikolov":1,"/brokeri/elena-vladimirova":1,"/brokeri/kaloyan-dimitrov":1,"/brokeri/viktoriya-stoyanova":1,"/brokeri/martin-georgiev":1,"/brokeri/desislava-marinova":1,"/blog/investitsiya-v-imot-v-ispaniya-i-gartsiya":1,"/blog/pokupka-na-imot-na-zeleno-ili-s-akt-16":1,"/blog/kak-da-proverim-imot-predi-pokupka-yuridicheski-narachnik":1,"/blog/pazar-na-luksozni-imoti-v-bulgaria-2026-analiz":1,"/admin":1,"/admin/properties":1,"/admin/inquiries":1,"/admin/deals":1,"/admin/crm-calendar":1,"/admin/brokers":1,"/admin/blog":1,"/admin/locations":1,"/admin/media":1,"/admin/content":1,"/admin/navigation":1,"/admin/translations":1,"/admin/design":1,"/admin/analytics":1,"/admin/import-export":1,"/admin/integrations":1,"/admin/api-docs":1,"/admin/database":1,"/admin/diagnostics":1,"/admin/security":1,"/admin/settings":1};
  var DEMO_USERS = {"admin":{"id":"cmxeipxev009zj64l1l354294","email":"admin@starline.bg","name":"Главен Администратор — Starline","role":"SUPER_ADMIN","brokerId":null},"broker":{"id":"cmxeipxf300a1j64lm4h6xvha","email":"broker@starline.bg","name":"Александър Николов","role":"BROKER","brokerId":"cmxeipx75009oj64l8g1bgyg5"}};
  var ADMIN_SESSION_KEY = "starline_static_admin_session";
  var PROPS_OVERRIDE_KEY = "starline_static_props_override";
  var SETTINGS_OVERRIDE_KEY = "starline_static_settings_override";
  var origFetch = window.fetch.bind(window);
  var cache = Object.create(null);

  function stripBase(p) {
    if (!BASE_PATH) return p || "/";
    if (p === BASE_PATH || p === BASE_PATH + "/") return "/";
    if (p.indexOf(BASE_PATH + "/") === 0) return p.slice(BASE_PATH.length) || "/";
    return p || "/";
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
  window.addEventListener("popstate", enforceAdminGate);
  window.addEventListener("starline:urlchange", enforceAdminGate);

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
      "/api/admin/content": "static-api/admin/content.json",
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
        seoTitle: trBody.seoTitle || trBody.title || "",
        seoDescription: trBody.seoDescription || trBody.subtitle || "",
      };
      return jsonRes({
        ok: true,
        translations: { en: baseEntry, de: baseEntry, ru: baseEntry },
      }, 200);
    }

    if (apiPath === "/api/admin/ai-assistant" && upperMethod === "POST") {
      return jsonRes({
        ok: true,
        reply: "Starline AI Studio (GitHub Pages интерактивен режим): Анализът на портфолиото е готов — всички 12 оферти спазват 100% Halal / Zero-Riba стандарта.",
        suggestions: [],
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

    if (apiPath === "/api/ai-concierge" && upperMethod === "POST") {
      var reqBody = parseJsonBody(init);
      var msgText = String(reqBody.message || "").toLowerCase();
      var reqLang = reqBody.lang || getLang();
      var allSnap = await fetchStaticJson("static-api/properties.json");
      var matches = (allSnap.properties || []).filter(function (p) {
        if (msgText.indexOf("наем") >= 0 || msgText.indexOf("rent") >= 0) return p.transactionType === "RENT";
        if (msgText.indexOf("софия") >= 0 || msgText.indexOf("sofia") >= 0) return JSON.stringify(p).toLowerCase().indexOf("софия") >= 0;
        if (msgText.indexOf("варна") >= 0 || msgText.indexOf("varna") >= 0) return JSON.stringify(p).toLowerCase().indexOf("варна") >= 0;
        if (msgText.indexOf("дубай") >= 0 || msgText.indexOf("dubai") >= 0 || msgText.indexOf("марбея") >= 0) return p.isAbroad;
        return true;
      }).slice(0, 3);
      var replyText =
        reqLang === "en"
          ? "Here are curated 100% debt-free equity opportunities from our Starline catalog matching your query."
          : reqLang === "de"
          ? "Hier sind ausgewählte eigenkapitalbasierte Immobilien aus dem Starline-Katalog passend zu Ihrer Anfrage."
          : reqLang === "ru"
          ? "Подборка проверенных объектов Starline без кредитных схем по вашему запросу."
          : "Ето подбрани предложения от каталога на Starline Real Estate (100% директно придобиване със собствен капитал):";
      return jsonRes({
        reply: replyText,
        intent: "SEARCH",
        matchedProperties: matches,
        criteria: {},
        suggestedActions: [],
        followUps: [],
        provider: "starline-static-concierge",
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
