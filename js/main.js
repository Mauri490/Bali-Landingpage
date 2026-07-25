(function () {
  'use strict';

  /**
   * ---------------------------------------------------------------
   * WhatsApp configuration
   * ---------------------------------------------------------------
   * TODO before launch: replace WHATSAPP_NUMBER with the real
   * business number in international format, digits only, no
   * leading "+" and no spaces (e.g. "491511234567" for a German
   * mobile number). Left as an obvious placeholder so the button
   * never accidentally messages a real stranger's WhatsApp.
   */
  var WHATSAPP_NUMBER = 'REPLACE_WITH_WHATSAPP_NUMBER';
  var WHATSAPP_MESSAGE =
    'Hallo! Ich möchte mich für die private Bali-Luxusreise mit SERAYA bewerben ' +
    'und sende in Kürze mein kurzes Vorstellungsvideo.';

  function buildWhatsAppUrl() {
    var base = 'https://wa.me/' + WHATSAPP_NUMBER;
    return base + '?text=' + encodeURIComponent(WHATSAPP_MESSAGE);
  }

  function wireWhatsAppLinks() {
    var links = document.querySelectorAll('.js-whatsapp-cta');
    var url = buildWhatsAppUrl();
    links.forEach(function (link) {
      link.setAttribute('href', url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /**
   * ---------------------------------------------------------------
   * Mobile navigation toggle
   * ---------------------------------------------------------------
   */
  function wireMobileNav() {
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('mobileNav');
    if (!toggle || !menu) return;

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('data-open', 'false');
    }

    function openMenu() {
      toggle.setAttribute('aria-expanded', 'true');
      menu.setAttribute('data-open', 'true');
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /**
   * ---------------------------------------------------------------
   * Gentle scroll-reveal for content cards
   * Respects prefers-reduced-motion — skips entirely if set.
   * ---------------------------------------------------------------
   */
  function wireScrollReveal() {
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var targets = document.querySelectorAll(
      '.feature-card, .timeline__item, .testimonial-card, .apply__card, .steps__item'
    );

    if (prefersReduced || !('IntersectionObserver' in window) || !targets.length) {
      return;
    }

    targets.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 500ms ease, transform 500ms ease';
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * ---------------------------------------------------------------
   * Footer year
   * ---------------------------------------------------------------
   */
  function setFooterYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', function () {
    wireWhatsAppLinks();
    wireMobileNav();
    wireScrollReveal();
    setFooterYear();
  });
})();
