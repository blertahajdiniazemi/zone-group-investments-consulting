/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP INVESTMENTS & CONSULTING — motion engine
   ---------------------------------------------------------------------
   Four jobs, all obeying the same rule: progression runs LEFT to RIGHT
   and UPWARD.

     1. REVEAL   — content rises into place as it enters the viewport.
     2. SPINE    — the trajectory indicator on the right edge fills as
                   you descend and names the section you are reading.
     3. SEQUENCE — the timeline draws its rail and activates its
                   milestones one after another, in order.
     4. DRAW     — the hero diagram and the project phase strip draw
                   themselves once, when they first come into view.

   Under prefers-reduced-motion everything is shown in its finished
   state immediately. Nothing is ever left invisible or half-drawn.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===================================================================
     1. REVEAL
     =================================================================== */
  var observer = null;

  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      // No support: show everything rather than hiding it.
      revealAll();
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    var items = document.querySelectorAll(".reveal:not(.is-revealed)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  function revealAll() {
    var all = document.querySelectorAll(".reveal");
    for (var i = 0; i < all.length; i++) all[i].classList.add("is-revealed");
  }

  /* ===================================================================
     2. THE SPINE
     One node per tracked section. It is built from the sections that
     actually exist, so adding or removing a section keeps it correct.
     =================================================================== */
  var sections = [];
  var nodes = [];
  var rail, fill, label;

  function initSpine() {
    var spine = document.getElementById("spine");
    rail = document.getElementById("spineRail");
    fill = document.getElementById("spineFill");
    label = document.getElementById("spineLabel");
    var list = document.getElementById("spineNodes");
    if (!spine || !rail || !list) return;

    var found = document.querySelectorAll("[data-spine]");
    if (found.length < 2) { spine.style.display = "none"; return; }

    // 26px between nodes reads as a scale rather than a row of dots.
    var height = Math.min(340, found.length * 26);
    rail.style.height = height + "px";

    var html = "";
    for (var i = 0; i < found.length; i++) {
      sections.push({
        el: found[i],
        name: found[i].getAttribute("data-spine"),
        id: found[i].id
      });
      var top = (i / (found.length - 1)) * height;
      html += '<li class="spine__node" style="top:' + top.toFixed(1) + 'px"></li>';
    }
    list.innerHTML = html;
    nodes = list.querySelectorAll(".spine__node");

    updateSpine();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function currentIndex() {
    // The section occupying the middle of the viewport is the one being
    // read, so that is the one the spine names.
    var mark = window.pageYOffset + window.innerHeight * 0.42;
    var index = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].el.offsetTop <= mark) index = i;
    }
    return index;
  }

  function updateSpine() {
    if (!rail) return;

    if (fill) {
      fill.style.height = (progress() * parseFloat(rail.style.height)).toFixed(1) + "px";
    }

    var index = currentIndex();

    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle("is-passed", i < index);
      nodes[i].classList.toggle("is-current", i === index);
    }

    if (label && sections[index]) {
      var text = pad(index + 1) + " · " + sections[index].name;
      if (label.getAttribute("data-text") !== text) {
        label.setAttribute("data-text", text);
        label.innerHTML = "<b>" + pad(index + 1) + "</b> " + escapeText(sections[index].name);
      }
    }

    markNav(sections[index] ? sections[index].id : null);
  }

  function markNav(id) {
    var links = document.querySelectorAll(".nav__link");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      links[i].classList.toggle("is-current", id && href === "#" + id);
    }
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      updateSpine();
      ticking = false;
    });
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function escapeText(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ===================================================================
     3. SEQUENCE — the timeline
     The rail draws across, and each milestone lights as the line
     reaches it. The interval is the draw duration divided by the number
     of milestones, so the two stay in step however many there are.
     =================================================================== */
  function initTimeline() {
    var track = document.getElementById("track");
    if (!track) return;

    var steps = track.querySelectorAll(".track__step");
    if (!steps.length) return;

    /* The rail should stop at the final milestone, not run past it into
       empty space. On phones the rail is vertical and CSS handles it. */
    var rail = track.querySelector(".track__rail");

    function fitRail() {
      if (!rail) return;
      if (window.innerWidth <= 900) {
        rail.style.width = "";
        rail.style.right = "";
        return;
      }
      var last = steps[steps.length - 1];
      rail.style.right = "auto";
      rail.style.width = (last.offsetLeft + 6) + "px";
    }

    fitRail();
    window.addEventListener("resize", fitRail, { passive: true });

    function activateAll() {
      for (var i = 0; i < steps.length; i++) steps[i].classList.add("is-active");
    }

    if (reduced || !("IntersectionObserver" in window)) {
      track.classList.add("is-running");
      activateAll();
      return;
    }

    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        watcher.unobserve(entry.target);

        track.classList.add("is-running");

        var interval = 2600 / steps.length;
        for (var i = 0; i < steps.length; i++) {
          (function (step, order) {
            setTimeout(function () {
              step.classList.add("is-active");
            }, 180 + order * interval);
          })(steps[i], i);
        }
      });
    }, { threshold: 0.22 });

    watcher.observe(track);
  }

  /* ===================================================================
     4. DRAW — hero diagram and project phase strip
     Both draw once, then stay drawn.
     =================================================================== */
  function initDrawOnView(id, runningClass, threshold) {
    var node = document.getElementById(id);
    if (!node) return;

    if (reduced || !("IntersectionObserver" in window)) {
      node.classList.add(runningClass);
      return;
    }

    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        watcher.unobserve(entry.target);
        node.classList.add(runningClass);
      });
    }, { threshold: threshold });

    watcher.observe(node);
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initSpine();
    initTimeline();
    initDrawOnView("heroChart", "is-drawn", 0.3);
    initDrawOnView("board", "is-running", 0.28);
  });

  // script.js calls this after it has built the cards and lists, so the
  // observer picks up elements that did not exist at load.
  window.ZoneMotion = {
    refresh: function () {
      if (observer) observeAll();
      else if (!("IntersectionObserver" in window)) revealAll();
    }
  };
})();
