// The full-size WebP link remains usable without JavaScript or native dialogs.
(function () {
  var dialog = document.createElement('dialog');
  if (!dialog.showModal) return;
  dialog.className = 'wm-preview-dialog';
  dialog.setAttribute('aria-label', 'WaMover for Windows preview');
  dialog.innerHTML = '<div class="wm-preview-tools"><span>Preview with sample data</span>' +
    '<button type="button" aria-pressed="false">Zoom in</button>' +
    '<button type="button" autofocus>Close</button></div>' +
    '<div class="wm-preview-viewport" tabindex="0" role="region" aria-label="Screenshot"></div>';
  document.body.appendChild(dialog);
  var buttons = dialog.querySelectorAll('button');
  var viewport = dialog.querySelector('.wm-preview-viewport');
  function zoom(on) {
    viewport.classList.toggle('is-zoomed', on);
    buttons[0].setAttribute('aria-pressed', String(on));
    buttons[0].textContent = on ? 'Fit' : 'Zoom in';
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
  }
  buttons[0].onclick = function () { zoom(!viewport.classList.contains('is-zoomed')); };
  buttons[1].onclick = function () { dialog.close(); };
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
  document.querySelectorAll('.wm-preview-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      var original = link.querySelector('img');
      if (!original.naturalWidth) return;
      var image = new Image();
      image.alt = original.alt;
      image.src = original.currentSrc || original.src;
      viewport.textContent = '';
      viewport.appendChild(image);
      dialog.showModal();
      zoom(false);
      event.preventDefault();
    });
  });
})();
