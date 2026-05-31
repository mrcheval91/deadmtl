(function () {
  'use strict';

  // Inject current year wherever .js-year appears
  var yearEls = document.querySelectorAll('.js-year');
  var yr = new Date().getFullYear();
  for (var i = 0; i < yearEls.length; i++) {
    yearEls[i].textContent = yr;
  }

  // Status badge rendering
  // Reads data-status="setup|online|offline|pending|none" on any element
  // and appends a <span class="badge badge--{value}"> with label text
  var LABELS = {
    setup:   'Setup',
    online:  'Online',
    offline: 'Offline',
    pending: 'Pending',
    none:    'None'
  };

  var statusEls = document.querySelectorAll('[data-status]');
  for (var j = 0; j < statusEls.length; j++) {
    var el = statusEls[j];
    var val = el.getAttribute('data-status');
    if (!val || !LABELS[val]) continue;
    var badge = document.createElement('span');
    badge.className = 'badge badge--' + val;
    badge.textContent = LABELS[val];
    el.appendChild(badge);
  }
}());
