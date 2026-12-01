/* =========================================================
   Brand to Revenue — consentimiento de cookies (Ley 81 de 2019, Panamá)
   Se carga ANTES de Google Tag Manager. Por defecto la medición
   no guarda cookies (Consent Mode v2 en "denied") hasta que la
   persona acepta. La decisión se guarda en este navegador.
   ========================================================= */
(function () {
  var KEY = "b2r_consent";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var DENIED = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  var GRANTED = { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" };

  gtag("consent", "default", Object.assign({ wait_for_update: 500 }, DENIED));
  var stored = read();
  if (stored === "granted") gtag("consent", "update", GRANTED);
  window.B2R_CONSENT = stored;

  function decide(v) {
    save(v);
    window.B2R_CONSENT = v;
    gtag("consent", "update", v === "granted" ? GRANTED : DENIED);
    if (v === "denied") clearGa();
    window.dataLayer.push({ event: "consent_" + v });
    hide();
  }

  function clearGa() {
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^_ga/.test(name)) {
        ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  var bar;
  function hide() { if (bar) bar.hidden = true; }
  function show() {
    if (!bar) build();
    bar.hidden = false;
  }

  function build() {
    var css = document.createElement("style");
    css.textContent =
      ".b2r-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:80;max-width:560px;margin:0 auto;" +
      "background:#1A1525;color:#fff;border-radius:18px;padding:18px 20px;display:grid;gap:14px;" +
      "font-family:Figtree,system-ui,sans-serif;font-size:15px;line-height:1.5}" +
      ".b2r-cookie[hidden]{display:none}" +
      ".b2r-cookie p{margin:0;color:#E7E3EF}" +
      ".b2r-cookie a{color:#fff;text-decoration:underline;text-underline-offset:3px}" +
      ".b2r-cookie .row{display:flex;gap:10px;flex-wrap:wrap}" +
      ".b2r-cookie button{font-family:Poppins,system-ui,sans-serif;font-weight:600;font-size:14px;border-radius:999px;" +
      "padding:10px 18px;min-height:42px;cursor:pointer;border:1px solid rgba(255,255,255,.35);background:none;color:#fff}" +
      ".b2r-cookie button.ok{background:#FFE600;border-color:#FFE600;color:#1A1525}" +
      "@media(min-width:720px){.b2r-cookie{left:24px;right:auto;bottom:24px;margin:0}}";
    document.head.appendChild(css);
    bar = document.createElement("div");
    bar.className = "b2r-cookie";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Cookies");
    bar.hidden = true;
    bar.innerHTML =
      '<p>Usamos cookies para medir qué funciona en esta web. Tú decides. ' +
      '<a href="privacidad.html#cookies">Más detalle</a>.</p>' +
      '<div class="row"><button type="button" class="ok" data-v="granted">Aceptar</button>' +
      '<button type="button" data-v="denied">Rechazar</button></div>';
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-v]");
      if (b) decide(b.getAttribute("data-v"));
    });
    document.body.appendChild(bar);
  }

  function init() {
    // Enlaces "Cookies" del footer reabren el aviso
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-cookie-prefs]");
      if (a) { e.preventDefault(); show(); }
    });
    if (stored !== "granted" && stored !== "denied") show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.B2R_COOKIES = { show: show, decide: decide };
})();
