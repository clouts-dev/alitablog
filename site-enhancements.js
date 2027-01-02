// Google Reader Revenue Manager (AlitaBlog open-access product).
// This shared file is loaded from the <head> on the site's HTML pages.
(() => {
  if (window.__ALITABLOG_RRM_INITIALIZED__) return;
  window.__ALITABLOG_RRM_INITIALIZED__ = true;

  (self.SWG_BASIC = self.SWG_BASIC || []).push(basicSubscriptions => {
    basicSubscriptions.init({
      type: "NewsArticle",
      isPartOfType: ["Product"],
      isPartOfProductId: "CAowiqnPDA:openaccess",
      clientOptions: { theme: "light", lang: "en-GB" },
    });
  });

  const swgScript = document.createElement("script");
  swgScript.async = true;
  swgScript.type = "application/javascript";
  swgScript.src = "https://news.google.com/swg/js/v1/swg-basic.js";
  document.head.appendChild(swgScript);
})();

// Google AdSense Auto ads — load only after the visitor allows marketing technologies.
(() => {
  if (document.querySelector('script[data-alita-adsense="true"]')) return;
  const placeholder = document.createElement("script");
  placeholder.type = "text/plain";
  placeholder.async = true;
  placeholder.setAttribute("crossorigin", "anonymous");
  placeholder.dataset.consentCategory = "marketing";
  placeholder.dataset.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4790081828306768";
  placeholder.dataset.alitaAdsense = "true";
  document.head.appendChild(placeholder);
})();

// AlitaBlog responsive Display, In-feed and In-article ad units — render only after Marketing consent.
(() => {
  const CLIENT = "ca-pub-4790081828306768";
  const addDisplayUnit = (anchor, position) => {
    if (!anchor || document.querySelector("ins.adsbygoogle[data-alita-display=true]")) return;
    const wrap = document.createElement("div");
    wrap.className = "alita-display-ad-wrap";
    wrap.style.cssText = "max-width:100%;margin:28px auto;padding:8px 0;overflow:hidden;";
    const label = document.createElement("p");
    label.textContent = "Advertisement";
    label.style.cssText = "margin:0 0 7px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
    const ad = document.createElement("ins");
    ad.className = "adsbygoogle";
    ad.style.cssText = "display:block;min-height:100px;";
    ad.setAttribute("data-ad-client", CLIENT);
    ad.setAttribute("data-ad-slot", "4469783803");
    ad.setAttribute("data-ad-format", "auto");
    ad.setAttribute("data-full-width-responsive", "true");
    ad.setAttribute("data-alita-display", "true");
    wrap.append(label, ad);
    if (position === "after") anchor.insertAdjacentElement("afterend", wrap);
    else anchor.insertAdjacentElement("beforebegin", wrap);
  };

  const articleBody = document.querySelector("main .body");
  if (articleBody) {
    const paragraphs = articleBody.querySelectorAll("p");
    if (paragraphs.length >= 3) addDisplayUnit(paragraphs[2], "after");
    else addDisplayUnit(articleBody, "after");

    // Place the In-article unit after paragraph six, only on sufficiently long articles.
    if (paragraphs.length >= 7 && !document.querySelector("ins.adsbygoogle[data-alita-inarticle=true]")) {
      const wrap = document.createElement("div");
      wrap.className = "alita-inarticle-ad-wrap";
      wrap.style.cssText = "max-width:100%;margin:30px auto;padding:12px 0;overflow:hidden;";
      const label = document.createElement("p");
      label.textContent = "Advertisement";
      label.style.cssText = "margin:0 0 8px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.cssText = "display:block;text-align:center;";
      ad.setAttribute("data-ad-layout", "in-article");
      ad.setAttribute("data-ad-format", "fluid");
      ad.setAttribute("data-ad-client", CLIENT);
      ad.setAttribute("data-ad-slot", "4553544281");
      ad.setAttribute("data-alita-inarticle", "true");
      wrap.append(label, ad);
      paragraphs[5].insertAdjacentElement("afterend", wrap);
    }
    // Place the responsive Multiplex unit at the end of article content.
    if (!document.querySelector("ins.adsbygoogle[data-alita-multiplex=true]")) {
      const wrap = document.createElement("div");
      wrap.className = "alita-multiplex-ad-wrap";
      wrap.style.cssText = "max-width:100%;margin:34px auto 28px;padding:12px 0;overflow:hidden;";
      const label = document.createElement("p");
      label.textContent = "Advertisement";
      label.style.cssText = "margin:0 0 9px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.cssText = "display:block;";
      ad.setAttribute("data-ad-format", "autorelaxed");
      ad.setAttribute("data-ad-client", CLIENT);
      ad.setAttribute("data-ad-slot", "2390415375");
      ad.setAttribute("data-alita-multiplex", "true");
      wrap.append(label, ad);
      articleBody.insertAdjacentElement("afterend", wrap);
    }
  } else {
    const homepageStories = document.querySelector("main .news-layout");
    if (homepageStories) addDisplayUnit(homepageStories, "after");
  }

  // NG Adverts 300x250 unit — homepage right-hand story column, loaded only after Marketing consent.
(() => {
  if (document.getElementById("adm-container-13333")) return;
  const rightColumn = document.querySelector("main .news-layout #columnTwo");
  if (!rightColumn) return;
  const stories = rightColumn.querySelectorAll(":scope > .story");
  const wrap = document.createElement("div");
  wrap.className = "alita-ngadverts-wrap";
  wrap.style.cssText = "width:100%;max-width:300px;min-height:250px;margin:18px auto 24px;padding:8px 0;overflow:hidden;text-align:center;";
  const label = document.createElement("p");
  label.textContent = "Advertisement";
  label.style.cssText = "margin:0 0 8px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
  const container = document.createElement("div");
  container.id = "adm-container-13333";
  container.style.cssText = "width:100%;min-height:250px;margin:0 auto;";
  const loader = document.createElement("script");
  loader.type = "text/plain";
  loader.async = true;
  loader.setAttribute("data-cfasync", "false");
  loader.dataset.consentCategory = "marketing";
  loader.dataset.ngadverts = "true";
  loader.dataset.src = "https://app.ngadverts.com/display/items.php?13333&7361&300&250&4&0&5";
  wrap.append(label, container, loader);
  if (stories.length >= 2) stories[1].insertAdjacentElement("afterend", wrap);
  else rightColumn.appendChild(wrap);
})();

// NG Adverts 336x280 Large Rectangle — article body, loaded only after Marketing consent.
(() => {
  if (document.getElementById("adm-container-13334")) return;
  const articleBody = document.querySelector("main .body");
  if (!articleBody) return;
  const paragraphs = articleBody.querySelectorAll("p");
  if (paragraphs.length < 5) return;

  const wrap = document.createElement("div");
  wrap.className = "alita-ngadverts-large-wrap";
  wrap.style.cssText = "width:100%;max-width:336px;min-height:280px;margin:30px auto;padding:10px 0;overflow:hidden;text-align:center;";
  const label = document.createElement("p");
  label.textContent = "Advertisement";
  label.style.cssText = "margin:0 0 8px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
  const container = document.createElement("div");
  container.id = "adm-container-13334";
  container.style.cssText = "width:100%;max-width:336px;min-height:280px;margin:0 auto;";
  const loader = document.createElement("script");
  loader.type = "text/plain";
  loader.async = true;
  loader.setAttribute("data-cfasync", "false");
  loader.dataset.consentCategory = "marketing";
  loader.dataset.ngadverts = "true";
  loader.dataset.src = "https://app.ngadverts.com/display/items.php?13334&7361&336&280&4&0&18";
  wrap.append(label, container, loader);
  paragraphs[4].insertAdjacentElement("afterend", wrap);
})();

// NG Adverts 300x600 Large Skyscraper — desktop article-side placement, loaded only after Marketing consent.
(() => {
  if (document.getElementById("adm-container-13335")) return;
  const articleBody = document.querySelector("main .body");
  if (!articleBody) return;
  const paragraphs = articleBody.querySelectorAll("p");
  if (paragraphs.length < 3) return;

  const wrap = document.createElement("aside");
  wrap.className = "alita-ngadverts-skyscraper-wrap";
  wrap.setAttribute("aria-label", "Advertisement");
  wrap.style.cssText = "float:right;clear:right;width:300px;max-width:100%;min-height:600px;margin:8px 0 24px 28px;padding:10px 0;overflow:hidden;text-align:center;";
  const label = document.createElement("p");
  label.textContent = "Advertisement";
  label.style.cssText = "margin:0 0 8px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
  const container = document.createElement("div");
  container.id = "adm-container-13335";
  container.style.cssText = "width:300px;max-width:100%;min-height:600px;margin:0 auto;";
  const loader = document.createElement("script");
  loader.type = "text/plain";
  loader.async = true;
  loader.setAttribute("data-cfasync", "false");
  loader.dataset.consentCategory = "marketing";
  loader.dataset.ngadverts = "true";
  loader.dataset.src = "https://app.ngadverts.com/display/items.php?13335&7361&300&600&4&0&10";
  wrap.append(label, container, loader);
  paragraphs[1].insertAdjacentElement("afterend", wrap);

  const responsive = document.createElement("style");
  responsive.textContent = "@media(max-width:1100px){.alita-ngadverts-skyscraper-wrap{float:none!important;clear:both!important;margin:24px auto!important;}}";
  document.head.appendChild(responsive);
})();

// NG Adverts 320x100 Mobile Banner — mobile-only placement, loaded after Marketing consent.
(() => {
  if (document.getElementById("adm-container-13336")) return;
  const articleBody = document.querySelector("main .body");
  const homepage = document.querySelector("main .news-layout");
  if (!articleBody && !homepage) return;

  const wrap = document.createElement("div");
  wrap.className = "alita-ngadverts-mobile-banner";
  wrap.setAttribute("aria-label", "Advertisement");
  wrap.style.cssText = "display:none;width:100%;max-width:320px;min-height:100px;margin:24px auto;padding:8px 0;overflow:hidden;text-align:center;";
  const label = document.createElement("p");
  label.textContent = "Advertisement";
  label.style.cssText = "margin:0 0 7px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
  const container = document.createElement("div");
  container.id = "adm-container-13336";
  container.style.cssText = "width:320px;max-width:100%;min-height:100px;margin:0 auto;";
  const loader = document.createElement("script");
  loader.type = "text/plain";
  loader.async = true;
  loader.setAttribute("data-cfasync", "false");
  loader.dataset.consentCategory = "marketing";
  loader.dataset.ngadverts = "true";
  loader.dataset.src = "https://app.ngadverts.com/display/items.php?13336&7361&320&100&4&0&22";
  wrap.append(label, container, loader);

  if (articleBody) {
    const paragraphs = articleBody.querySelectorAll("p");
    if (paragraphs.length >= 8) paragraphs[7].insertAdjacentElement("afterend", wrap);
    else articleBody.insertAdjacentElement("afterend", wrap);
  } else {
    homepage.insertAdjacentElement("afterend", wrap);
  }

  const responsive = document.createElement("style");
  responsive.textContent = "@media(max-width:767px){.alita-ngadverts-mobile-banner{display:block!important}}";
  document.head.appendChild(responsive);
})();

// NG Adverts 728x90 Leaderboard — desktop/tablet placement, loaded after Marketing consent.
(() => {
  if (document.getElementById("adm-container-13337")) return;
  const articleBody = document.querySelector("main .body");
  const homepage = document.querySelector("main .news-layout");
  if (!articleBody && !homepage) return;

  const wrap = document.createElement("div");
  wrap.className = "alita-ngadverts-leaderboard-wrap";
  wrap.setAttribute("aria-label", "Advertisement");
  wrap.style.cssText = "width:100%;max-width:728px;min-height:90px;margin:24px auto;padding:8px 0;overflow:hidden;text-align:center;";
  const label = document.createElement("p");
  label.textContent = "Advertisement";
  label.style.cssText = "margin:0 0 7px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:center;text-transform:uppercase;letter-spacing:.08em;";
  const container = document.createElement("div");
  container.id = "adm-container-13337";
  container.style.cssText = "width:728px;max-width:100%;min-height:90px;margin:0 auto;";
  const loader = document.createElement("script");
  loader.type = "text/plain";
  loader.async = true;
  loader.setAttribute("data-cfasync", "false");
  loader.dataset.consentCategory = "marketing";
  loader.dataset.ngadverts = "true";
  loader.dataset.src = "https://app.ngadverts.com/display/items.php?13337&7361&728&90&4&0&1";
  wrap.append(label, container, loader);

  if (articleBody) {
    const headline = articleBody.querySelector("h1");
    if (headline) headline.insertAdjacentElement("afterend", wrap);
    else articleBody.insertAdjacentElement("afterbegin", wrap);
  } else {
    const storyColumns = homepage.querySelector("#columnOne, #columnTwo");
    if (storyColumns) storyColumns.insertAdjacentElement("beforebegin", wrap);
    else homepage.insertAdjacentElement("beforebegin", wrap);
  }

  const responsive = document.createElement("style");
  responsive.textContent = "@media(max-width:767px){.alita-ngadverts-leaderboard-wrap{display:none!important}}";
  document.head.appendChild(responsive);
})();

// Place one native In-feed unit after the third story in the homepage's first story column.
  const feed = document.querySelector("main .news-layout #columnOne, main .news-layout .story-list");
  const stories = feed ? feed.querySelectorAll(":scope > .story") : [];
  if (feed && stories.length >= 3 && !document.querySelector("ins.adsbygoogle[data-alita-infeed=true]")) {
    const wrap = document.createElement("div");
    wrap.className = "alita-infeed-ad-wrap";
    wrap.style.cssText = "width:100%;max-width:100%;margin:8px 0 4px;padding:12px;border:1px solid #eee;border-radius:10px;background:#fff;overflow:hidden;";
    const label = document.createElement("p");
    label.textContent = "Advertisement";
    label.style.cssText = "margin:0 0 8px;color:#888;font:10px/1.4 Arial,sans-serif;text-align:left;text-transform:uppercase;letter-spacing:.08em;";
    const ad = document.createElement("ins");
    ad.className = "adsbygoogle";
    ad.style.cssText = "display:block;width:100%;";
    ad.setAttribute("data-ad-format", "fluid");
    ad.setAttribute("data-ad-layout-key", "-ia+d-d-4h+9j");
    ad.setAttribute("data-ad-client", CLIENT);
    ad.setAttribute("data-ad-slot", "2363183574");
    ad.setAttribute("data-alita-infeed", "true");
    wrap.append(label, ad);
    stories[2].insertAdjacentElement("afterend", wrap);
  }
})();

(() => {
  const KEY = "alita_cookie_consent_v1";
  const readChoice = () => { try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (_) { return null; } };
  const writeChoice = (choice) => {
    const value = JSON.stringify({ ...choice, savedAt: new Date().toISOString(), version: 1 });
    try { localStorage.setItem(KEY, value); } catch (_) {}
    try { document.cookie = "alita_cookie_consent=" + encodeURIComponent(value) + "; Path=/; Max-Age=15552000; SameSite=Lax; Secure"; } catch (_) {}
  };
  const loadPermittedScripts = (choice) => {
    document.querySelectorAll('script[type="text/plain"][data-consent-category][data-src]').forEach((old) => {
      if (choice[old.dataset.consentCategory] !== true || old.dataset.loaded === "true") return;
      const s = document.createElement("script"); s.src = old.dataset.src; s.async = old.hasAttribute("async"); s.defer = old.hasAttribute("defer"); if (old.hasAttribute("crossorigin")) s.setAttribute("crossorigin", old.getAttribute("crossorigin")); if (old.hasAttribute("data-cfasync")) s.setAttribute("data-cfasync", old.getAttribute("data-cfasync")); s.onload = () => { if (old.dataset.alitaAdsense !== "true") return; document.querySelectorAll("ins.adsbygoogle[data-alita-display=true], ins.adsbygoogle[data-alita-infeed=true], ins.adsbygoogle[data-alita-inarticle=true], ins.adsbygoogle[data-alita-multiplex=true]").forEach((ad) => { if (ad.dataset.alitaRequested === "true") return; try { (window.adsbygoogle = window.adsbygoogle || []).push({}); ad.dataset.alitaRequested = "true"; } catch (error) { console.warn("AlitaBlog ad could not be initialized:", error); } }); };
      old.dataset.loaded = "true"; old.replaceWith(s);
    });
  };
  const css = [
    '#alita-cookie-panel{position:fixed;z-index:100000;left:18px;bottom:18px;width:min(460px,calc(100vw - 36px));background:#fff;color:#181818;border:1px solid #e8e8e8;border-radius:18px;box-shadow:0 18px 60px #0003;padding:20px;font:14px/1.55 Arial,sans-serif}',
    '#alita-cookie-panel[hidden]{display:none}#alita-cookie-panel h2{font-size:18px;line-height:1.25;margin:0 0 8px;font-weight:800}#alita-cookie-panel p{margin:0 0 13px;color:#555}',
    '#alita-cookie-panel .alita-cookie-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#alita-cookie-panel button{border:1px solid #ddd;border-radius:999px;padding:10px 15px;font-weight:800;font-size:12px;cursor:pointer;background:#fff;color:#171717}',
    '#alita-cookie-panel button.primary{background:#c51f32;color:#fff;border-color:#c51f32}#alita-cookie-panel button:hover{filter:brightness(.96)}#alita-cookie-panel .alita-cookie-small{font-size:11px;color:#777;margin-top:10px}',
    '#alita-cookie-panel .alita-cookie-settings{border-top:1px solid #eee;margin-top:14px;padding-top:12px;display:none}#alita-cookie-panel .alita-cookie-settings.open{display:block}',
    '#alita-cookie-panel .alita-cookie-setting{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:7px 0;border-bottom:1px solid #f1f1f1;font-size:13px}#alita-cookie-panel input{accent-color:#c51f32;width:17px;height:17px}',
    '#alita-cookie-settings-link{position:fixed;z-index:9998;left:12px;bottom:12px;border:1px solid #ddd;border-radius:999px;background:#fff;color:#333;padding:7px 11px;font:700 11px Arial,sans-serif;box-shadow:0 3px 14px #0002;cursor:pointer}#alita-cookie-settings-link[hidden]{display:none}',
    '@media(max-width:520px){#alita-cookie-panel{left:10px;bottom:10px;width:calc(100vw - 20px);padding:17px;border-radius:15px}#alita-cookie-settings-link{left:8px;bottom:8px}}'
  ].join('');
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
  const panel = document.createElement("section"); panel.id = "alita-cookie-panel"; panel.setAttribute("role","dialog"); panel.setAttribute("aria-modal","false"); panel.setAttribute("aria-labelledby","alita-cookie-title"); panel.hidden = true;
  panel.innerHTML = '<h2 id="alita-cookie-title">Your privacy matters</h2><p>AlitaBlog uses essential storage to keep the website working. With your permission, we may also use optional analytics, embedded social media and marketing technologies. Choose what you allow.</p><div class="alita-cookie-actions"><button type="button" class="primary" data-choice="accept">Accept all cookies</button><button type="button" data-choice="deny">Reject</button><button type="button" data-choice="customize">Cookie settings</button></div><div class="alita-cookie-settings" id="alita-cookie-settings"><div class="alita-cookie-setting"><span>Essential (always active)</span><strong>On</strong></div><label class="alita-cookie-setting"><span>Analytics</span><input type="checkbox" data-category="analytics"></label><label class="alita-cookie-setting"><span>Embedded social media</span><input type="checkbox" data-category="social"></label><label class="alita-cookie-setting"><span>Marketing</span><input type="checkbox" data-category="marketing"></label><div class="alita-cookie-actions"><button type="button" class="primary" data-choice="save">Save my choices</button><button type="button" data-choice="deny">Reject</button></div></div><div class="alita-cookie-small">You can change your choice at any time using “Cookie settings” at the bottom of the page.</div>';
  document.body.appendChild(panel);
  const reopen = document.createElement("button"); reopen.id = "alita-cookie-settings-link"; reopen.type = "button"; reopen.textContent = "Cookie settings"; reopen.hidden = true; document.body.appendChild(reopen);
  const settings = panel.querySelector("#alita-cookie-settings");
  const show = (openSettings = false) => { panel.hidden = false; reopen.hidden = true; settings.classList.toggle("open", openSettings); };
  const hide = () => { panel.hidden = true; reopen.hidden = false; };
  const set = (choice) => { writeChoice(choice); loadPermittedScripts(choice); hide(); };
  const existing = readChoice();
  if (existing) { loadPermittedScripts(existing); hide(); } else { show(false); }
  reopen.addEventListener("click", () => show(true));
  panel.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => {
    const action = button.dataset.choice;
    if (action === "customize") { const saved = readChoice() || {}; panel.querySelectorAll("input[data-category]").forEach((input) => { input.checked = saved[input.dataset.category] === true; }); settings.classList.add("open"); return; }
    if (action === "deny") { set({ essential:true, analytics:false, social:false, marketing:false }); return; }
    if (action === "accept") { set({ essential:true, analytics:true, social:true, marketing:true }); return; }
    if (action === "save") { const choice = { essential:true }; panel.querySelectorAll("input[data-category]").forEach((input) => { choice[input.dataset.category] = input.checked; }); set(choice); }
  }));
})();


// Remove the retired AlitaBlog custom push worker before the OneSignal migration.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => {
      const workerUrl = registration.active?.scriptURL || registration.waiting?.scriptURL || registration.installing?.scriptURL || "";
      if (new URL(workerUrl, location.href).pathname === "/sw.js") {
        registration.pushManager?.getSubscription().then((subscription) => subscription?.unsubscribe()).catch(() => {});
        registration.unregister().catch(() => {});
      }
    });
  }).catch(() => {});
}


// OneSignal Web SDK v16 — shared head-loaded integration for all AlitaBlog pages.
(() => {
  const APP_ID = "fcc1e02d-53c4-49ba-a10b-19d8fede39d3";
  if (window.__alitaOneSignalInitQueued) return;
  window.__alitaOneSignalInitQueued = true;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async (OneSignal) => {
    await OneSignal.init({ appId: APP_ID });
  });
  const sdk = document.createElement("script");
  sdk.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
  sdk.defer = true;
  sdk.onerror = () => { window.__alitaOneSignalInitQueued = false; };
  document.head.appendChild(sdk);
})();



// AlitaBlog newsletter signup — homepage and every article page.
(() => {
  if (document.getElementById("alita-newsletter")) return;

  const css = `
    #alita-newsletter{max-width:1050px;margin:38px auto;padding:28px 30px;background:#fffaf0;border:1px solid #f0dfb4;border-radius:16px;color:#171717;font-family:Arial,sans-serif}
    #alita-newsletter .alita-newsletter-kicker{margin:0 0 7px;color:#c51f32;font-size:10px;font-weight:900;letter-spacing:.16em;text-transform:uppercase}
    #alita-newsletter h2{margin:0 0 8px;font-size:clamp(21px,3vw,28px);line-height:1.2;font-weight:900;color:#171717}
    #alita-newsletter .alita-newsletter-copy{margin:0 0 18px;color:#555;font-size:14px;line-height:1.6}
    #alita-newsletter form{display:flex;gap:10px;align-items:stretch;max-width:680px}
    #alita-newsletter input[type=email]{flex:1;min-width:0;border:1px solid #d9d2c4;border-radius:8px;padding:13px 14px;background:#fff;color:#171717;font-size:14px}
    #alita-newsletter button{border:0;border-radius:8px;padding:0 22px;background:#c51f32;color:#fff;font-size:13px;font-weight:800;cursor:pointer}
    #alita-newsletter button:disabled{opacity:.65;cursor:wait}
    #alita-newsletter .alita-newsletter-consent{display:flex;align-items:flex-start;gap:9px;margin-top:13px;color:#555;font-size:12px;line-height:1.5}
    #alita-newsletter .alita-newsletter-consent input{margin:2px 0 0;accent-color:#c51f32}
    #alita-newsletter .alita-newsletter-status{min-height:18px;margin:10px 0 0;color:#333;font-size:12px}
    #alita-newsletter .alita-newsletter-status.error{color:#b42318}
    #alita-newsletter a{color:#c51f32;text-decoration:underline}
    @media(max-width:560px){#alita-newsletter{margin:28px 12px;padding:22px 18px}#alita-newsletter form{flex-direction:column}#alita-newsletter button{min-height:46px}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const section = document.createElement("section");
  section.id = "alita-newsletter";
  section.setAttribute("aria-labelledby", "alita-newsletter-title");
  section.innerHTML = `
    <p class="alita-newsletter-kicker">The AlitaBlog newsletter</p>
    <h2 id="alita-newsletter-title">Get the stories that move people.</h2>
    <p class="alita-newsletter-copy">Join the list for important Nigerian news, entertainment, viral stories and fresh updates from AlitaBlog.</p>
    <form id="alita-newsletter-form">
      <input id="alita-newsletter-email" type="email" name="email" autocomplete="email" placeholder="Enter your email address" aria-label="Email address" required>
      <button type="submit">Join newsletter</button>
    </form>
    <label class="alita-newsletter-consent"><input id="alita-newsletter-consent" type="checkbox" required><span>I agree to receive the AlitaBlog newsletter by email. I can unsubscribe at any time. See the <a href="/privacy-policy.html">Privacy Policy</a>.</span></label>
    <p class="alita-newsletter-status" id="alita-newsletter-status" role="status" aria-live="polite"></p>
  `;

  const articleBody = document.querySelector("main .body");
  const homepageMain = document.querySelector("main .news-layout");
  const footer = document.querySelector("footer");
  if (articleBody) {
    articleBody.insertAdjacentElement("afterend", section);
  } else if (homepageMain && footer) {
    footer.parentNode.insertBefore(section, footer);
  } else if (footer) {
    footer.parentNode.insertBefore(section, footer);
  } else {
    document.body.appendChild(section);
  }

  const form = section.querySelector("#alita-newsletter-form");
  const emailInput = section.querySelector("#alita-newsletter-email");
  const consent = section.querySelector("#alita-newsletter-consent");
  const button = form.querySelector("button");
  const status = section.querySelector("#alita-newsletter-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim().toLowerCase();
    if (!emailInput.checkValidity()) { emailInput.reportValidity(); return; }
    if (!consent.checked) {
      status.textContent = "Please tick the consent box before subscribing.";
      status.classList.add("error");
      consent.focus();
      return;
    }

    button.disabled = true;
    status.classList.remove("error");
    status.textContent = "Adding your email to the newsletter list…";

    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async (OneSignal) => {
      try {
        await OneSignal.User.addEmail(email);
        try {
          await OneSignal.User.addTags({
            newsletter_subscribed: "true",
            newsletter_consent: "email",
            newsletter_consent_date: new Date().toISOString(),
            newsletter_signup_source: location.pathname
          });
        } catch (tagError) {
          console.warn("AlitaBlog newsletter tags could not be saved:", tagError);
        }
        status.textContent = "Thank you — your email has been added to the AlitaBlog newsletter list.";
        form.reset();
      } catch (error) {
        console.error("AlitaBlog newsletter signup failed:", error);
        status.textContent = "We could not complete your subscription just now. Please try again shortly.";
        status.classList.add("error");
      } finally {
        button.disabled = false;
      }
    });
  });
})();


// AlitaBlog branded editorial news cards for published article hero images.
// Supports the archive's existing figure.hero, figure.hero-image and img.hero structures.
// It never substitutes the logo or invents a photograph for a text/video-only story.
(() => {
  const main = document.querySelector("main.wrap");
  if (!main || document.querySelector(".alita-news-card")) return;
  const headline = main.querySelector("h1");
  if (!headline) return;

  const mediaFigure = main.querySelector("figure.hero img, figure.hero-image img, img.hero, main figure img:not(.brand-logo)");
  const ogImage = document.querySelector('meta[property="og:image"]')?.content?.trim();
  if (!mediaFigure && !ogImage) return; // No story photograph available: do not invent one.

  const category = main.querySelector(".cat")?.textContent?.trim() || "NEWS";
  const date = main.querySelector("time")?.textContent?.trim() || "";
  const description = main.querySelector(".dek")?.textContent?.trim() || "";
  const card = document.createElement("figure");
  card.className = "alita-news-card";
  card.setAttribute("aria-label", "AlitaBlog branded news card: " + headline.textContent.trim());

  const image = mediaFigure ? mediaFigure.cloneNode(true) : document.createElement("img");
  if (!mediaFigure) { image.src = ogImage; image.alt = headline.textContent.trim(); }
  image.removeAttribute("width");
  image.removeAttribute("height");
  image.className = "alita-news-card-image";
  image.loading = "eager";
  image.decoding = "async";
  card.appendChild(image);

  const brand = document.createElement("div");
  brand.className = "alita-news-card-brand";
  const logo = document.createElement("img");
  logo.src = "/alitablog-logo.svg";
  logo.alt = "AlitaBlog";
  brand.appendChild(logo);
  const label = document.createElement("span");
  label.textContent = category.toUpperCase();
  brand.appendChild(label);
  card.appendChild(brand);

  const copy = document.createElement("figcaption");
  copy.className = "alita-news-card-copy";
  const title = document.createElement("strong");
  title.textContent = headline.textContent.trim();
  copy.appendChild(title);
  if (description) {
    const dek = document.createElement("span");
    dek.textContent = description;
    copy.appendChild(dek);
  }
  const stamp = document.createElement("small");
  stamp.textContent = date ? date + "  •  ALITABLOG" : "ALITABLOG  •  A VOICE THAT MOVES PEOPLE";
  copy.appendChild(stamp);
  card.appendChild(copy);

  const sourceFigure = mediaFigure?.closest("figure");
  if (sourceFigure && sourceFigure.parentElement === main) {
    sourceFigure.replaceWith(card);
  } else if (mediaFigure) {
    mediaFigure.replaceWith(card);
  } else {
    const dek = main.querySelector(".dek");
    (dek || headline).insertAdjacentElement("afterend", card);
  }

  const css = document.createElement("style");
  css.textContent = `
    .alita-news-card{position:relative;isolation:isolate;overflow:hidden;width:100%;aspect-ratio:16/9;max-height:560px;margin:26px 0 32px;border-radius:12px;background:#111;box-shadow:0 10px 28px rgba(0,0,0,.14)}
    .alita-news-card-image{position:absolute;z-index:0;inset:0;width:100%;height:100%;max-height:none;object-fit:cover;object-position:center;margin:0;border:0;border-radius:0}
    .alita-news-card:after{content:"";position:absolute;z-index:1;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,transparent 34%,rgba(0,0,0,.12) 48%,rgba(0,0,0,.88) 100%)}
    .alita-news-card-brand{position:absolute;z-index:2;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 20px}
    .alita-news-card-brand img{display:block;width:clamp(112px,23%,190px);max-height:42px;object-fit:contain;object-position:left center;filter:drop-shadow(0 2px 4px #0008)}
    .alita-news-card-brand span{background:#f2bd25;color:#171717;padding:7px 11px;border-radius:3px;font:900 10px/1 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase}
    .alita-news-card-copy{position:absolute;z-index:2;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:8px;padding:clamp(16px,3vw,30px);color:#fff}
    .alita-news-card-copy strong{max-width:950px;font:900 clamp(20px,3.6vw,42px)/1.08 Arial,sans-serif;letter-spacing:-.035em;text-wrap:balance;text-shadow:0 2px 8px #0008}
    .alita-news-card-copy span{max-width:780px;color:#f3f3f3;font:500 clamp(11px,1.35vw,15px)/1.4 Arial,sans-serif}
    .alita-news-card-copy small{align-self:flex-start;margin-top:3px;padding-top:9px;border-top:2px solid #f2bd25;color:#f2bd25;font:800 9px/1.2 Arial,sans-serif;letter-spacing:.13em;text-transform:uppercase}
    @media(max-width:560px){.alita-news-card{aspect-ratio:4/3;border-radius:8px}.alita-news-card-brand{padding:11px 12px}.alita-news-card-brand img{width:112px;max-height:30px}.alita-news-card-brand span{font-size:8px;padding:6px 8px}.alita-news-card-copy{gap:6px;padding:14px}.alita-news-card-copy strong{font-size:clamp(19px,6vw,27px)}.alita-news-card-copy span{font-size:11px;line-height:1.3}.alita-news-card-copy small{font-size:8px}}
  `;
  document.head.appendChild(css);
})();


// AlitaBlog compact social dock — exactly one WhatsApp CTA and one social rail per page.
(() => {
  if (window.__ALITA_COMMUNITY_DOCK_INITIALIZED__) return;
  window.__ALITA_COMMUNITY_DOCK_INITIALIZED__ = true;

  const profiles=[
    ["Facebook","https://www.facebook.com/TheAlitaBlog/",'<path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/>'],
    ["Instagram","https://www.instagram.com/thealitablog/",'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6.5" r="1"/>'],
    ["X","https://x.com/TheAlitaBlog",'<path d="M4 4h4.2l11.8 16h-4.2zM20 4l-6.5 7.2M4 20l6.5-7.2"/>'],
    ["YouTube","https://www.youtube.com/@TheAlitaBlog",'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z"/>'],
    ["TikTok","https://www.tiktok.com/@thealitablog",'<path d="M14 3v11.1a4.1 4.1 0 1 1-3-4V7a7.2 7.2 0 1 0 6.2 7.1V8.7c1.3 1 2.8 1.5 4.3 1.5V7a5.5 5.5 0 0 1-4.5-4z"/>']
  ];

  const dock = document.getElementById("alita-community-actions") || document.createElement("div");
  dock.id = "alita-community-actions";
  if (!dock.isConnected) document.body.appendChild(dock);

  // Older article templates may contain their own floating CTA. Adopt one and
  // remove every duplicate before rendering the shared dock.
  const existingButtons = Array.from(document.querySelectorAll("a.alita-wa-join"));
  let wa = existingButtons.shift() || document.createElement("a");
  existingButtons.forEach(button => button.remove());
  wa.className = "alita-wa-join";
  wa.href = "https://whatsapp.com/channel/0029Vb9UDOcC6ZvoGxvqYt16";
  wa.target = "_blank";
  wa.rel = "noopener noreferrer";
  wa.setAttribute("aria-label","Join the AlitaBlog WhatsApp Channel");
  wa.innerHTML = '<span class="wa-icon" aria-hidden="true">✆</span><span>Join our WhatsApp Channel</span>';
  if (wa.parentElement !== dock) dock.appendChild(wa);

  // Remove any stale duplicate social rails, then create one fresh rail.
  dock.querySelectorAll(".alita-social-mini").forEach((rail, index) => { if (index > 0) rail.remove(); });
  if (!dock.querySelector(".alita-social-mini")) {
    const rail=document.createElement("nav");rail.className="alita-social-mini";
    rail.setAttribute("aria-label","AlitaBlog social media links");
    profiles.forEach(([name,url,svg])=>{
      const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";
      a.title="AlitaBlog on "+name;a.setAttribute("aria-label","Visit AlitaBlog on "+name);
      a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+svg+'</svg>';
      rail.appendChild(a);
    });
    dock.insertBefore(rail,wa);
  }

  if (!document.getElementById("alita-social-mini-styles")) {
    const style=document.createElement("style");style.id="alita-social-mini-styles";
    style.textContent=`
      #alita-community-actions{position:fixed;z-index:10000;left:50%;bottom:16px;transform:translateX(-50%);display:flex;flex-flow:row nowrap;align-items:center;justify-content:flex-start;gap:9px;width:max-content;max-width:calc(100vw - 20px);overflow-x:auto;overflow-y:hidden;padding:3px 2px;scrollbar-width:none}
      #alita-community-actions::-webkit-scrollbar{display:none}
      .alita-social-mini{display:flex;flex:0 0 auto;flex-flow:row nowrap;align-items:center;gap:8px;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}
      .alita-social-mini a{display:grid;flex:0 0 38px;place-items:center;width:38px;height:38px;border:1px solid #e5e5e5;border-radius:50%;background:#fff;color:#222;text-decoration:none;box-shadow:0 5px 16px #0002}
      .alita-social-mini a:hover{background:#f2bd25;transform:translateY(-2px)}
      .alita-social-mini svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
      .alita-wa-join{position:static!important;left:auto!important;bottom:auto!important;transform:none!important;max-width:none!important;display:flex;flex:0 0 auto;align-items:center;gap:9px;padding:9px 13px;border:2px solid #f2bd25;border-radius:999px;background:#c51f32;color:#fff!important;box-shadow:0 5px 18px #0003;font:800 12px/1.2 Arial,sans-serif;text-decoration:none!important;text-align:center;white-space:nowrap}
      .alita-wa-join:hover{background:#a91728}.alita-wa-join .wa-icon{display:inline-grid;place-items:center;width:27px;height:27px;border-radius:50%;background:#fff;color:#168b49;font-size:17px;flex:0 0 27px}
      body{padding-bottom:82px}
      @media(max-width:540px){#alita-community-actions{bottom:10px;gap:7px;max-width:calc(100vw - 12px)}.alita-social-mini{gap:6px}.alita-social-mini a{flex-basis:32px;width:32px;height:32px}.alita-social-mini svg{width:15px;height:15px}.alita-wa-join{gap:6px;padding:7px 9px;font-size:10px}.alita-wa-join .wa-icon{width:22px;height:22px;flex-basis:22px}}
    `;
    document.head.appendChild(style);
  }
})();
