// lint-ok:tech-footprint (mahfouz-app/docs already ships plain JS: theme.js, copy.js, home.js, pricing.js, plugins.js)
//
// Cookie consent for mahfouz.app's visit counting (privacy.md, "Counting
// visits to this website"). Nothing is loaded and no cookie is set until the
// visitor accepts in the card; the choice is kept in localStorage under
// "mahfouz-cookies" ("accepted" or "rejected"). The privacy page's "Change
// your cookie choice" link reopens the card, the only place a choice is made.
//
// RUM holds production Terraform's `docs_rum_application` output (the docs
// RUM application's id and client token, both public). With either empty,
// this file does nothing.
(function () {
  var RUM = {
    applicationId: "8e72a84e-9cef-4f5c-a06e-711a5bac3c32",
    clientToken: "puba23742c5e622ecc19405e787a99b62c6",
    site: "datadoghq.com",
  };
  var KEY = "mahfouz-cookies";
  var SDK = "https://www.datadoghq-browser-agent.com/us1/v6/datadog-rum.js";

  if (!RUM.applicationId || !RUM.clientToken) return;

  function read() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function write(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {
      // Storage unavailable: the choice holds for this page only.
    }
  }

  var loaded = false;
  function startCounting() {
    if (loaded) {
      if (window.DD_RUM) window.DD_RUM.setTrackingConsent("granted");
      return;
    }
    loaded = true;
    var script = document.createElement("script");
    script.src = SDK;
    script.async = true;
    script.onload = function () {
      if (!window.DD_RUM) return;
      window.DD_RUM.init({
        applicationId: RUM.applicationId,
        clientToken: RUM.clientToken,
        site: RUM.site,
        service: "mahfouz-docs",
        env: "production",
        sessionSampleRate: 100,
        sessionReplaySampleRate: 0,
        trackUserInteractions: false,
        trackResources: false,
        trackLongTasks: false,
        defaultPrivacyLevel: "mask",
      });
    };
    document.head.appendChild(script);
  }

  function stopCounting() {
    if (window.DD_RUM) window.DD_RUM.setTrackingConsent("not-granted");
    // Drop the session cookie the SDK may have set.
    document.cookie = "_dd_s=; Max-Age=0; path=/";
    document.cookie = "_dd_s=; Max-Age=0; path=/; domain=" + location.hostname;
  }

  function icon(path) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", path);
    svg.appendChild(p);
    return svg;
  }

  function button(label, cls, path, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "button " + cls;
    b.appendChild(icon(path));
    b.appendChild(document.createTextNode(label));
    b.addEventListener("click", onClick);
    return b;
  }

  var card = null;
  function showCard() {
    if (card) {
      card.hidden = false;
      return;
    }
    card = document.createElement("section");
    card.className = "consent";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-labelledby", "consent-title");
    card.setAttribute("aria-describedby", "consent-text");

    var title = document.createElement("h2");
    title.id = "consent-title";
    title.textContent = "Cookies";

    var text = document.createElement("p");
    text.id = "consent-text";
    text.appendChild(
      document.createTextNode(
        "This site would like to set an analytics cookie. It isn't set unless you accept. The site needs no cookies to work. "
      )
    );
    var link = document.createElement("a");
    link.href = "/privacy/#counting-visits";
    link.textContent = "Privacy policy";
    text.appendChild(link);

    var actions = document.createElement("div");
    actions.className = "consent-actions";
    actions.appendChild(button("Reject", "button-secondary", "M6 6l12 12M18 6L6 18", function () { choose("rejected"); }));
    actions.appendChild(button("Accept", "button-primary", "M5 12l5 5L19 7", function () { choose("accepted"); }));

    card.appendChild(title);
    card.appendChild(text);
    card.appendChild(actions);
    document.body.appendChild(card);
  }

  function showChoice() {
    var value = read();
    var label = value === "accepted" ? "Accepted" : value === "rejected" ? "Rejected" : "Not chosen yet";
    document.querySelectorAll("[data-cookie-choice]").forEach(function (el) {
      el.textContent = label;
    });
  }

  function choose(value) {
    write(value);
    if (card) card.hidden = true;
    if (value === "accepted") startCounting();
    else stopCounting();
    showChoice();
  }

  function setUp() {
    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      el.hidden = false;
    });
    document.querySelectorAll("[data-cookie-change]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        showCard();
      });
    });
    showChoice();
    var value = read();
    if (value === "accepted") startCounting();
    else if (value !== "rejected") showCard();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setUp);
  else setUp();
})();
