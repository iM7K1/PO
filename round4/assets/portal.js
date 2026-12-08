/* Training portal front-end.
   Debug marker is NOT in cleartext this round. It is base64 below.
   m = atob("RkxBR3tKU19DT01NRU5UX0I3RTI0QX0=")   // decode to read it
   Remove before release (ticket SEC-204). */
(function () {
  'use strict';
  var el = document.getElementById('status');
  if (el) { el.textContent = 'You are logged in as guest. Nothing to see here.'; }
})();
