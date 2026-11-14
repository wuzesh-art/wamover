/* WaMover site script — progressive enhancement only; every link works without JS. ES5 for older browsers. */
(function () {
  var doc = document, html = doc.documentElement;
  var ua = navigator.userAgent || '';
  // iPadOS reports as Mac; treat touch Macs as tablets
  var isTablet = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isPhoneOS = /Android|iPhone|iPod|Mobile|Windows Phone/i.test(ua) || isTablet;
  var isMac = /Macintosh/.test(ua) && !isPhoneOS;
  if (isPhoneOS) html.className += ' is-mobile';
  if (isMac) html.className += ' is-mac';

  var DL_URL = location.origin + '/download';
  var sheet = doc.getElementById('wm-sheet');
  var lastFocus = null;

  function openSheet() {
    if (!sheet) return;
    lastFocus = doc.activeElement;
    sheet.hidden = false;
    var b = sheet.querySelector('[data-sheet-email]');
    if (b) b.focus();
    doc.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    if (!sheet) return;
    sheet.hidden = true;
    doc.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Download buttons: phones get the "send to computer" sheet; desktops go to /thank-you which starts the download.
  var dls = doc.querySelectorAll('[data-dl]');
  for (var i = 0; i < dls.length; i++) {
    dls[i].addEventListener('click', function (e) {
      if (isPhoneOS) { e.preventDefault(); openSheet(); }
    });
  }

  if (sheet) {
    var subject = 'WaMover download link for my computer';
    var body = 'Open this on your Windows PC to download WaMover:\n\n' + DL_URL + '\n\nYou will need a USB cable for each phone.';
    var email = sheet.querySelector('[data-sheet-email]');
    if (email) email.href = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    var share = sheet.querySelector('[data-sheet-share]');
    if (share) {
      if (!navigator.share) share.style.display = 'none';
      share.addEventListener('click', function () {
        navigator.share({ title: 'WaMover for Windows', text: 'Download WaMover on your computer:', url: DL_URL })['catch'](function () {});
      });
    }
    var copy = sheet.querySelector('[data-sheet-copy]');
    if (copy) copy.addEventListener('click', function () {
      var label = copy.querySelector('span');
      var done = function () { if (label) label.textContent = 'Link copied'; setTimeout(function () { if (label) label.textContent = 'Copy link'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(DL_URL).then(done, fallback);
      } else fallback();
      function fallback() {
        var t = doc.createElement('textarea'); t.value = DL_URL; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        doc.body.appendChild(t); t.select(); try { doc.execCommand('copy'); done(); } catch (err) {} doc.body.removeChild(t);
      }
    });
    sheet.addEventListener('click', function (e) { if (e.target === sheet || (e.target.closest && e.target.closest('[data-sheet-close]'))) closeSheet(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
  }

  // Mac visitors: make the Mac waitlist the visually primary action
  if (isMac) {
    var macs = doc.querySelectorAll('[data-mac-waitlist]');
    for (var m = 0; m < macs.length; m++) {
      var txt = macs[m].lastChild;
      if (txt && txt.nodeType === 3) txt.nodeValue = 'Mac version: get notified';
    }
  }

  // Close the mobile menu after choosing a link or tapping outside
  var menu = doc.querySelector('.wm-menu');
  if (menu) doc.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });

  // Thank-you page: on a phone, don't try to download an .exe
  if (doc.body.className.indexOf('wm-thanks') > -1 && isPhoneOS) openSheet();
})();
