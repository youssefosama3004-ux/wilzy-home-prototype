/* 27 Dec 2026 · The Plan landing page now lives in journeys/, with the Zakat Calculator.
   plan.html keeps the Create a Tank screens; its own empty state sends people to the new page. */
(function () {
  function check() {
    var h = window.location.hash;
    if (h !== '' && h !== '#plan-empty') return;
    var flow = new URLSearchParams(window.location.search).has('flow');
    window.location.replace('journeys/' + (flow ? '?flow' : '') + '#plan');
  }
  window.addEventListener('hashchange', check);
  check();
})();
