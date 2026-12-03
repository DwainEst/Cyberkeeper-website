// Cyberkeeper site script: menu, sticky header, pricing toggle, reveal, enquiry links.
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // Year in footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-menu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Pricing toggle. Edit prices here and in index.html (the HTML holds the no-JS default).
  var plans = {
    individual: { scope: "1 person, up to 3 devices", checkup: "R1,500", care: "R5,000" },
    family: { scope: "Up to 5 people and your home network", checkup: "R3,000", care: "R10,000" },
    business: { scope: "Up to 5 users and your office network", checkup: "R4,000", care: "R14,500" }
  };
  var tabs = document.querySelectorAll(".segmented [data-plan]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var p = plans[tab.dataset.plan];
      if (!p) return;
      tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); });
      var set = function (sel, val) { var el = document.querySelector(sel); if (el) el.textContent = val; };
      set("[data-scope]", p.scope);
      set("[data-price-checkup]", p.checkup);
      set("[data-price-care]", p.care);
    });
  });

  // Enquiry buttons: pre-fill the email subject with the service clicked
  var mailto = document.getElementById("mailto-cta");
  document.querySelectorAll("[data-enquire]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!mailto) return;
      var subject = "Enquiry: " + btn.dataset.enquire;
      mailto.href = mailto.href.replace(/subject=[^&]*/, "subject=" + encodeURIComponent(subject));
    });
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".feature, .plan, .process li, .steps-dark li, .faq details, .about-card, .popia-card");
  if ("IntersectionObserver" in window) {
    revealEls.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
