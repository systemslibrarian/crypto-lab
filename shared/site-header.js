/* Crypto Lab shared site header — behaviour.
 *
 * Loaded as a classic external script (CSP `script-src 'self'` allows it) by
 * every page that carries the header written by tools/site-header.js.
 *
 * Three jobs, each of which degrades to plain HTML without this file:
 *   1. Search. The header form is a GET to the catalog (`?q=`), which the
 *      catalog reads. With this script the query goes to `#q=` instead, the
 *      same address the catalog's own search keeps in the URL; on the catalog
 *      itself it is handed straight to the catalog's search field.
 *   2. The Sitemap panel on pages other than the catalog. The catalog keeps
 *      its own panel and its own handler, so this script leaves any panel that
 *      does not carry data-clh-panel alone.
 *   3. On phones, folding the search field to an icon that opens it.
 */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('clh-js');

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var header = document.querySelector('[data-clh]');
    if (!header) return;

    /* ── Search ─────────────────────────────────────────────────────────── */
    var form = header.querySelector('[data-clh-search]');
    var field = form && form.querySelector('input[name="q"]');
    var go = form && form.querySelector('.clh-search-go');
    var phone = window.matchMedia ? window.matchMedia('(max-width: 640px)') : null;

    function isPhone() { return !!(phone && phone.matches); }

    if (form && field) {
      form.addEventListener('submit', function (e) {
        var q = field.value.trim();
        if (isPhone() && !header.classList.contains('clh-search-open')) {
          e.preventDefault();
          header.classList.add('clh-search-open');
          field.focus();
          return;
        }
        e.preventDefault();
        if (!q) { field.focus(); return; }
        var catalogSearch = document.getElementById('demo-search');
        if (catalogSearch) {
          /* On the catalog: hand the query to the catalog's own search, which
             filters, ranks and keeps #q= in the URL, and bring its results into
             view. */
          catalogSearch.value = q;
          catalogSearch.dispatchEvent(new Event('input', { bubbles: true }));
          var band = document.getElementById('search');
          if (band) band.scrollIntoView({ block: 'start' });
          catalogSearch.focus({ preventScroll: true });
          field.value = '';
          header.classList.remove('clh-search-open');
          return;
        }
        var target = form.getAttribute('action') || './';
        window.location.href = target + '#q=' + encodeURIComponent(q);
      });

      field.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && header.classList.contains('clh-search-open')) {
          header.classList.remove('clh-search-open');
          if (go) go.focus();
        }
      });
      field.addEventListener('blur', function () {
        if (!field.value && isPhone()) {
          window.setTimeout(function () {
            if (document.activeElement !== field && document.activeElement !== go) header.classList.remove('clh-search-open');
          }, 150);
        }
      });
    }

    /* ── Sitemap panel (not the catalog's, which has its own handler) ──── */
    var panel = document.querySelector('[data-clh-panel]');
    var burger = header.querySelector('.clh-burger');
    if (!panel || !burger) return;
    var backdrop = document.getElementById('nav-menu-backdrop');
    var close = panel.querySelector('.clh-close');

    function setOpen(open) {
      panel.hidden = !open;
      if (backdrop) backdrop.hidden = !open;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('clh-menu-open', open);
      if (open) {
        (close || panel).focus();
      } else {
        burger.focus();
      }
    }

    burger.addEventListener('click', function () { setOpen(panel.hidden); });
    if (close) close.addEventListener('click', function () { setOpen(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) setOpen(false);
    });
    /* Keep Tab inside the open panel: it covers the page on a phone. */
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var items = panel.querySelectorAll('a[href], button');
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  });
})();
