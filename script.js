/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP INVESTMENTS & CONSULTING — page builder
   ---------------------------------------------------------------------
   Builds every repeating block on the page from content.js: the service
   cards and their detail panels, the timeline, the consulting chain,
   the project control board, the sectors, the reasons, the steps and
   the consultation form.

   You should not need to edit this file. To change wording, contact
   details or services, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var C = window.ZONE_CONTENT || {};
  var T = C.TEXT || {};
  var SERVICES = C.SERVICES || [];

  var lastFocused = null;

  /* Which consultation option gets pre-selected when a visitor asks for
     a consultation from inside a service panel. */
  var SERVICE_TO_OPTION = {
    "investime":              zgT("Investim"),
    "keshillim-biznesor":     zgT("Këshillim biznesor"),
    "keshillim-teknik":       zgT("Këshillim teknik"),
    "menaxhim-projektesh":    zgT("Menaxhim projekti"),
    "zhvillim-strategjik":    zgT("Strategji biznesi"),
    "fizibilitet":            zgT("Fizibilitet"),
    "due-diligence":          zgT("Due Diligence"),
    "optimizim-operacional":  zgT("Optimizim operacional")
  };

  /* ---------------------------------------------------------------
     Icon set. Line art at a single weight so the eight service cards
     read as one family rather than eight borrowed symbols.
     --------------------------------------------------------------- */
  var ICONS = {
    investment:
      '<path d="M3 19.5h18"/><path d="M5 15.5l4.2-4.2 3 3 6.3-7"/><path d="M14.6 7.3H19v4.4"/>',
    consulting:
      '<path d="M4 4.8h12.2a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H8.4L4 20.5V4.8z"/><path d="M7.8 9.8h7.2"/><path d="M7.8 13.2h4.6"/>',
    technical:
      '<circle cx="12" cy="12" r="3.1"/><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.9 1.9M16.3 16.3l1.9 1.9M18.2 5.8l-1.9 1.9M7.7 16.3l-1.9 1.9"/>',
    project:
      '<path d="M4 3.6v16.8"/><rect x="7.2" y="5.6" width="9.6" height="3.2" rx="1.6"/><rect x="9.4" y="10.4" width="8.4" height="3.2" rx="1.6"/><rect x="7.2" y="15.2" width="6.2" height="3.2" rx="1.6"/>',
    strategy:
      '<path d="M5.2 21V3.4"/><path d="M5.2 4.6h11.6l-2.4 3.4 2.4 3.4H5.2"/>',
    feasibility:
      '<circle cx="10.8" cy="10.8" r="6.6"/><path d="m20.2 20.2-4.6-4.6"/><path d="M8.6 12.6v-2.2M11 12.6V8.4M13.4 12.6v-3.2"/>',
    diligence:
      '<path d="M12 3.2l7 2.9v5.4c0 4.3-2.9 7.9-7 9.3-4.1-1.4-7-5-7-9.3V6.1z"/><path d="m8.9 11.9 2.2 2.2 4.1-4.4"/>',
    operations:
      '<path d="M3.6 6.8h9.6M18.4 6.8h2"/><path d="M3.6 12h4.2M11.8 12h8.6"/><path d="M3.6 17.2h8.6M16.4 17.2h4"/><circle cx="15.4" cy="6.8" r="2.1"/><circle cx="9.8" cy="12" r="2.1"/><circle cx="14.4" cy="17.2" r="2.1"/>'
  };

  function icon(name) {
    var body = ICONS[name] || ICONS.consulting;
    return '<svg class="card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.4" stroke-linecap="round" aria-hidden="true">' + body + "</svg>";
  }

  /* --------------------------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }

  function setText(id, value) {
    var node = el(id);
    if (node) node.textContent = value;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ===================================================================
     Contact details, written into every place they appear
     =================================================================== */
  function fillContact() {
    var tel = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < tel.length; i++) {
      tel[i].setAttribute("href", "tel:" + (C.CALL_PHONE || ""));
    }

    var mail = document.querySelectorAll('a[href="mailto:EMAIL_ADDRESS"]');
    for (var j = 0; j < mail.length; j++) {
      mail[j].setAttribute("href", "mailto:" + (C.EMAIL || ""));
    }

    setText("contactPhone", C.DISPLAY_PHONE || "—");
    setText("contactEmail", C.EMAIL || "—");
    setText("contactAddress", C.ADDRESS || "—");
    setText("contactHours", C.HOURS || "—");

    setText("footerPhone", C.DISPLAY_PHONE || "—");
    setText("footerEmail", C.EMAIL || "—");
    setText("footerAddress", C.ADDRESS || "—");
    setText("footerHours", C.HOURS || "—");

    setText("year", String(new Date().getFullYear()));
  }

  function buildHeroFacts() {
    var wrap = el("heroFacts");
    if (!wrap) return;
    var facts = C.HERO_FACTS || [];
    var html = "";
    for (var i = 0; i < facts.length; i++) {
      html +=
        '<div class="fact">' +
          "<dt>" + esc(facts[i].label) + "</dt>" +
          "<dd>" + esc(facts[i].value) + "</dd>" +
        "</div>";
    }
    wrap.innerHTML = html;
  }

  /* ===================================================================
     Service cards
     =================================================================== */
  function buildServices() {
    var grid = el("servicesGrid");
    if (!grid) return;

    for (var i = 0; i < SERVICES.length; i++) {
      (function (item, index) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "card reveal";
        // Cards in a row arrive one after another, not all at once
        card.setAttribute("data-delay", String(index % 4));
        card.setAttribute("aria-label", item.title + " — " + (T.detajet || "Lexo më shumë"));

        card.innerHTML =
          '<span class="card__index">' + pad(index + 1) + "</span>" +
          icon(item.icon) +
          '<h3 class="card__title">' + esc(item.title) + "</h3>" +
          '<p class="card__text">' + esc(item.summary) + "</p>" +
          '<span class="card__more">' + esc(T.detajet || "Lexo më shumë") +
            ' <span aria-hidden="true">&rarr;</span></span>';

        card.addEventListener("click", function () {
          lastFocused = card;
          openDetail(index);
        });

        grid.appendChild(card);
      })(SERVICES[i], i);
    }
  }

  /* ===================================================================
     Timeline — Nga ideja te realizimi
     =================================================================== */
  function buildTrack() {
    var list = el("trackList");
    if (!list) return;
    var steps = C.TRACK || [];
    var html = "";
    for (var i = 0; i < steps.length; i++) {
      html +=
        '<li class="track__step">' +
          '<span class="track__marker" aria-hidden="true"></span>' +
          '<span class="track__num">' + pad(i + 1) + "</span>" +
          '<span class="track__name">' + esc(steps[i].name) + "</span>" +
          '<span class="track__note">' + esc(steps[i].note) + "</span>" +
        "</li>";
    }
    list.innerHTML = html;
  }

  /* ===================================================================
     Consulting chain
     =================================================================== */
  function buildChain() {
    var wrap = el("chain");
    if (!wrap) return;
    var links = C.CHAIN || [];
    var html = "";
    for (var i = 0; i < links.length; i++) {
      html +=
        '<div class="chain__link">' +
          '<span class="chain__step">' + pad(i + 1) + "</span>" +
          '<span class="chain__name">' + esc(links[i]) + "</span>" +
        "</div>";
    }
    wrap.innerHTML = html;
  }

  /* ===================================================================
     Project control board
     =================================================================== */
  function buildBoard() {
    var phaseWrap = el("phases");
    if (phaseWrap) {
      var phases = C.PHASES || [];
      var ph = "";
      for (var i = 0; i < phases.length; i++) {
        ph +=
          '<div class="phase">' +
            '<div class="phase__bar"><i></i></div>' +
            '<span class="phase__name">' + esc(phases[i]) + "</span>" +
          "</div>";
      }
      phaseWrap.innerHTML = ph;
    }

    var rows = el("controls");
    if (rows) {
      var controls = C.CONTROLS || [];
      var rh = "";
      for (var j = 0; j < controls.length; j++) {
        rh +=
          '<li class="board__row">' +
            '<span class="board__row-name">' + esc(controls[j].name) + "</span>" +
            '<span class="board__row-note">' + esc(controls[j].note) + "</span>" +
          "</li>";
      }
      rows.innerHTML = rh;
    }
  }

  function buildSectors() {
    var wrap = el("sectors");
    if (!wrap) return;
    var sectors = C.SECTORS || [];
    var html = "";
    for (var i = 0; i < sectors.length; i++) html += "<li>" + esc(sectors[i]) + "</li>";
    wrap.innerHTML = html;
  }

  function buildReasons() {
    var wrap = el("reasons");
    if (!wrap) return;
    var reasons = C.REASONS || [];
    var html = "";
    for (var i = 0; i < reasons.length; i++) {
      html +=
        '<div class="reason">' +
          '<span class="reason__mark" aria-hidden="true"></span>' +
          '<h3 class="reason__title">' + esc(reasons[i].title) + "</h3>" +
          '<p class="reason__text">' + esc(reasons[i].text) + "</p>" +
        "</div>";
    }
    wrap.innerHTML = html;
  }

  function buildSteps() {
    var wrap = el("steps");
    if (!wrap) return;
    var steps = C.STEPS || [];
    var html = "";
    for (var i = 0; i < steps.length; i++) {
      html +=
        '<li class="step">' +
          '<span class="step__num" aria-hidden="true">' + pad(i + 1) + "</span>" +
          '<h3 class="step__title">' + esc(steps[i].title) + "</h3>" +
          '<p class="step__text">' + esc(steps[i].text) + "</p>" +
        "</li>";
    }
    wrap.innerHTML = html;
  }

  /* ===================================================================
     Consultation form
     =================================================================== */
  function buildChips() {
    var wrap = el("requestChips");
    if (!wrap) return;
    var options = C.REQUEST_OPTIONS || [];
    var html = "";
    for (var i = 0; i < options.length; i++) {
      var id = "opt" + i;
      html +=
        '<label class="chip" for="' + id + '">' +
          '<input type="checkbox" id="' + id + '" name="service" value="' + esc(options[i]) + '">' +
          "<span>" + esc(options[i]) + "</span>" +
        "</label>";
    }
    wrap.innerHTML = html;
  }

  function selectedServices() {
    var boxes = document.querySelectorAll('#requestChips input[type="checkbox"]:checked');
    var out = [];
    for (var i = 0; i < boxes.length; i++) out.push(boxes[i].value);
    return out;
  }

  function preselect(option) {
    if (!option) return;
    var boxes = document.querySelectorAll('#requestChips input[type="checkbox"]');
    for (var i = 0; i < boxes.length; i++) {
      if (boxes[i].value === option) boxes[i].checked = true;
    }
  }

  function initForm() {
    var form = el("requestForm");
    if (!form) return;
    var status = el("formStatus");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.name.value.trim();
      var company = form.company.value.trim();
      var email = form.email.value.trim();
      var phone = form.phone.value.trim();
      var message = form.message.value.trim();
      var services = selectedServices();

      // Say what is missing and how to fix it, rather than just failing.
      if (!services.length) {
        status.textContent = T.zgjidhSherbim || "Zgjidhni së paku një shërbim.";
        var firstChip = document.querySelector('#requestChips input');
        if (firstChip) firstChip.focus();
        return;
      }

      if (!name || (!email && !phone)) {
        status.textContent = T.plotesoni || "Plotësoni emrin dhe email-in ose telefonin.";
        (name ? form.email : form.name).focus();
        return;
      }

      var subject = zgT("Kërkesë për konsultim — ") + services.join(", ");
      var body =
        zgT("Emri: ") + name + "\n" +
        zgT("Kompania: ") + (company || "—") + "\n" +
        zgT("Email: ") + (email || "—") + "\n" +
        zgT("Telefon: ") + (phone || "—") + "\n\n" +
        zgT("Shërbimet e zgjedhura:") + "\n- " + services.join("\n- ") + "\n\n" +
        zgT("Përshkrimi:\n") + (message || "—") + "\n";

      status.textContent = T.duke || "Po hapet klienti i email-it…";

      window.location.href =
        "mailto:" + (C.EMAIL || "") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /* ===================================================================
     Service detail panel
     =================================================================== */
  function openDetail(index) {
    var item = SERVICES[index];
    if (!item) return;

    var panel = el("detail");
    var body = el("detailBody");
    if (!panel || !body) return;

    var list = "";
    if (item.list && item.list.length) {
      list = '<p class="detail__subhead">' + esc(T.cfarePerfshin || "Çfarë përfshin") + "</p>" +
             '<ul class="detail__list">';
      for (var i = 0; i < item.list.length; i++) {
        list += "<li>" + esc(item.list[i]) + "</li>";
      }
      list += "</ul>";
    }

    var outcome = "";
    if (item.outcome) {
      outcome =
        '<p class="detail__subhead">' + esc(T.rezultati || "Rezultati") + "</p>" +
        '<div class="detail__outcome"><p>' + esc(item.outcome) + "</p></div>";
    }

    body.innerHTML =
      '<div class="detail__body">' +
        '<p class="detail__eyebrow">Shërbim</p>' +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
        '<p class="detail__headline">' + esc(item.headline || "") + "</p>" +
        '<p class="detail__text">' + esc(item.text || item.summary || "") + "</p>" +
        list +
        outcome +
        '<div class="detail__actions">' +
          '<button class="btn btn--primary" type="button" data-request="' + esc(item.id) + '">' +
            '<span class="btn__glide" aria-hidden="true"></span>' +
            esc(T.kerkoKonsultim || "Kërko konsultim") +
          "</button>" +
          '<a class="btn btn--ghost" href="tel:' + esc(C.CALL_PHONE || "") + '">' +
            esc(T.telefono || "Telefono") + " " + esc(C.DISPLAY_PHONE || "") +
          "</a>" +
        "</div>" +
      "</div>";

    var request = body.querySelector("[data-request]");
    if (request) {
      request.addEventListener("click", function () {
        var id = this.getAttribute("data-request");
        closeDetail();
        preselect(SERVICE_TO_OPTION[id]);
        var target = el("kontakt");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function initDetail() {
    var panel = el("detail");
    if (!panel) return;

    panel.addEventListener("click", function (event) {
      if (event.target.hasAttribute("data-close")) closeDetail();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* ===================================================================
     Mobile menu
     =================================================================== */
  function initMenu() {
    var btn = el("menuBtn");
    var menu = el("menu");
    if (!btn || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Hap menynë");
    }

    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Mbyll menynë" : "Hap menynë");
    });

    var links = menu.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) links[i].addEventListener("click", close);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    fillContact();
    buildHeroFacts();
    buildServices();
    buildTrack();
    buildChain();
    buildBoard();
    buildSectors();
    buildReasons();
    buildSteps();
    buildChips();
    initForm();
    initDetail();
    initMenu();

    // Anything built above needs registering with the reveal observer.
    if (window.ZoneMotion && window.ZoneMotion.refresh) window.ZoneMotion.refresh();
  });
})();
