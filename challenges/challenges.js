/* The level filter on /challenges/. Without this script the whole list shows. */
(function () {
  'use strict';
  var bar = document.querySelector('[data-level-filter]');
  if (!bar) return;
  var status = document.querySelector('[data-level-status]');
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('button'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.t-challenge-group'));

  function show(level) {
    var shown = 0;
    groups.forEach(function (group) {
      var left = 0;
      Array.prototype.forEach.call(group.querySelectorAll('li[data-level]'), function (item) {
        item.hidden = Boolean(level) && item.getAttribute('data-level') !== level;
        if (!item.hidden) left += 1;
      });
      group.hidden = left === 0;
      shown += left;
    });
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-level') === level));
    });
    return shown;
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var level = button.getAttribute('data-level');
      var shown = show(level);
      if (status) status.textContent = 'Showing ' + shown + ' ' + (level ? level + ' ' : '') + (shown === 1 ? 'Challenge.' : 'Challenges.');
    });
  });

  /* A link to a kind the filter has hidden must still land on it. */
  window.addEventListener('hashchange', function () {
    var target = document.getElementById(location.hash.slice(1));
    var group = target && target.closest('.t-challenge-group');
    if (group && group.hidden) { show(''); target.scrollIntoView(); }
  });
  bar.hidden = false;
})();
