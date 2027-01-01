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
      const s = document.createElement("script"); s.src = old.dataset.src; s.async = old.hasAttribute("async"); s.defer = old.hasAttribute("defer");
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
  panel.innerHTML = '<h2 id="alita-cookie-title">Your privacy matters</h2><p>AlitaBlog uses essential storage to keep the website working. With your permission, we may also use optional analytics, embedded social media and marketing technologies. Choose what you allow.</p><div class="alita-cookie-actions"><button type="button" class="primary" data-choice="accept">Allow cookies</button><button type="button" data-choice="deny">Reject</button><button type="button" data-choice="customize">Cookie settings</button></div><div class="alita-cookie-settings" id="alita-cookie-settings"><div class="alita-cookie-setting"><span>Essential (always active)</span><strong>On</strong></div><label class="alita-cookie-setting"><span>Analytics</span><input type="checkbox" data-category="analytics"></label><label class="alita-cookie-setting"><span>Embedded social media</span><input type="checkbox" data-category="social"></label><label class="alita-cookie-setting"><span>Marketing</span><input type="checkbox" data-category="marketing"></label><div class="alita-cookie-actions"><button type="button" class="primary" data-choice="save">Save my choices</button><button type="button" data-choice="deny">Reject</button></div></div><div class="alita-cookie-small">You can change your choice at any time using “Cookie settings” at the bottom of the page.</div>';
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

(() => {
  const API = "https://mekiuquhbnorwigijsqa.supabase.co/functions/v1/alitablog-push";
  const request = async (payload) => {
    const response = await fetch(API, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Notification service unavailable");
    return data;
  };
  const style = document.createElement("style");
  style.textContent = `
    #alita-push-card{position:fixed;z-index:10001;left:50%;transform:translateX(-50%);bottom:86px;width:min(340px,calc(100vw - 32px));background:#fff;color:#171717;border:1px solid #e8e8e8;border-radius:16px;box-shadow:0 12px 40px #0002;padding:16px;font:13px/1.5 Arial,sans-serif}
    #alita-push-card[hidden]{display:none}#alita-push-card strong{display:block;font-size:15px;margin-bottom:5px}#alita-push-card p{color:#666;margin:0 0 12px}
    #alita-push-card .push-actions{display:flex;gap:8px;flex-wrap:wrap}#alita-push-card button{border:1px solid #ddd;border-radius:999px;background:#fff;color:#222;padding:9px 12px;font-weight:800;font-size:11px;cursor:pointer}
    #alita-push-card button.primary{background:#c51f32;color:#fff;border-color:#c51f32}#alita-push-card button:disabled{opacity:.55;cursor:wait}#alita-push-status{font-size:11px;color:#777;margin-top:9px;min-height:16px}
    #alita-push-open{position:static;z-index:10000;border:0;border-radius:999px;background:#c51f32;color:#fff;padding:11px 15px;font-weight:800;box-shadow:0 5px 20px #0002;cursor:pointer}
    @media(max-width:520px){#alita-push-card{bottom:78px;width:calc(100vw - 20px)}#alita-push-open{padding:10px 12px;font-size:11px}}
  `;
  document.head.appendChild(style);
  const card = document.createElement("section");
  card.id = "alita-push-card";
  card.hidden = true;
  card.setAttribute("aria-label","AlitaBlog notifications");
  card.innerHTML = '<strong>Never miss a fresh story</strong><p>Get an alert when AlitaBlog publishes new stories. You can turn notifications off anytime.</p><div class="push-actions"><button class="primary" id="alita-push-enable">Turn on notifications</button><button id="alita-push-test" hidden>Send test alert</button><button id="alita-push-off" hidden>Turn off</button><button id="alita-push-close">Not now</button></div><div id="alita-push-status" role="status"></div>';
  const open = document.createElement("button");
  open.id = "alita-push-open";
  open.type = "button";
  open.textContent = "🔔 Notifications";
  open.hidden = false;
  const whatsapp = document.querySelector(".alita-wa-join");
  if (whatsapp) {
    const bar = document.createElement("div");
    bar.id = "alita-community-actions";
    bar.style.cssText = "position:fixed;z-index:10000;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:8px;width:max-content;max-width:calc(100% - 20px)";
    whatsapp.parentNode.insertBefore(bar, whatsapp);
    bar.append(whatsapp, open);
    whatsapp.style.cssText += ";position:static;left:auto;bottom:auto;transform:none;max-width:none;width:auto;margin:0;padding:10px 14px;white-space:normal";
    whatsapp.querySelector("small")?.remove();
    document.body.append(card);
    const mobile = document.createElement("style");
    mobile.textContent = "@media(max-width:520px){#alita-community-actions{bottom:10px;gap:6px;width:calc(100% - 16px)}#alita-community-actions .alita-wa-join{flex:1;justify-content:center;font-size:11px;padding:10px 8px}#alita-push-open{white-space:nowrap}}";
    document.head.appendChild(mobile);
  } else {
    document.body.append(card, open);
  }
  const status = card.querySelector("#alita-push-status");
  const enable = card.querySelector("#alita-push-enable");
  const test = card.querySelector("#alita-push-test");
  const off = card.querySelector("#alita-push-off");
  const close = () => { card.hidden = true; open.hidden = false; };
  off.addEventListener("click", async () => { off.disabled = true; status.textContent = "Turning notifications off…"; try { if (subscription) { await request({action:"unsubscribe",endpoint:subscription.endpoint}); await subscription.unsubscribe(); subscription = null; } enable.hidden = false; test.hidden = true; off.hidden = true; status.textContent = "Notifications turned off for this device."; } catch (error) { status.textContent = error.message || "Could not turn notifications off."; } finally { off.disabled = false; } });
  const b64 = (value) => { const pad = "=".repeat((4 - value.length % 4) % 4); const raw = atob((value + pad).replace(/-/g,"+").replace(/_/g,"/")); return Uint8Array.from(raw, c => c.charCodeAt(0)); };
  let registration, subscription;
  async function setup() {
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) throw new Error("This browser does not support web push. Try the latest Chrome or Edge.");
    registration = await navigator.serviceWorker.register("/sw.js", { scope:"/" });
    const config = await request({action:"config"});
    subscription = await registration.pushManager.getSubscription();
    return config.publicKey;
  }
  async function enablePush() {
    enable.disabled = true; status.textContent = "Setting up notifications…";
    try {
      const publicKey = await setup();
      const permission = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
      if (permission !== "granted") throw new Error("Notifications are blocked. Allow them in your browser site settings and try again.");
      if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey:b64(publicKey) });
      await request({action:"subscribe",subscription:subscription.toJSON()});
      status.textContent = "Notifications enabled on this device.";
      enable.hidden = true; test.hidden = false;
    } catch (error) { status.textContent = error.message || "Could not enable notifications."; }
    finally { enable.disabled = false; }
  }
  enable.addEventListener("click", enablePush);
  test.addEventListener("click", async () => {
    test.disabled = true; status.textContent = "Sending a test alert…";
    try { await request({action:"test",subscription:subscription.toJSON()}); status.textContent = "Test alert sent. Check your browser notifications."; }
    catch (error) { status.textContent = error.message || "Test alert failed."; }
    finally { test.disabled = false; }
  });
  card.querySelector("#alita-push-close").addEventListener("click", close);
  open.addEventListener("click", () => { card.hidden = !card.hidden; });
  (async () => {
    try {
      await setup();
      if (subscription) {
        await request({action:"subscribe",subscription:subscription.toJSON()});
        enable.hidden = true; test.hidden = false;
        status.textContent = "Notifications are enabled on this device.";
      }
      card.hidden = true;
    } catch (error) { status.textContent = error.message || "Notifications are not available."; card.hidden = true; }
  })();
})();
