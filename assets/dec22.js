/* 22 Dec 2026 · Keeps the phone's browser bar (meta theme-color) the same colour as the
   screen's top bar: teal on Home, light on Plan and Learn light, dark on Learn dark. */
(function () {
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
  function topBarColour() {
    var bars = document.querySelectorAll('.wz-topbar');
    for (var i = 0; i < bars.length; i++) {
      var r = bars[i].getBoundingClientRect();
      if (r.height > 0 && r.top <= 1 && r.bottom > 0) {
        var c = getComputedStyle(bars[i]).backgroundColor;
        if (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') return c;
      }
    }
    return null;
  }
  var queued = false;
  function update() { queued = false; var c = topBarColour(); if (c && meta.content !== c) meta.content = c; }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  new MutationObserver(queue).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['data-state', 'data-variant', 'data-theme', 'class']
  });
  window.addEventListener('hashchange', queue);
  window.addEventListener('load', queue);
  setInterval(update, 1000);
  update();
})();
