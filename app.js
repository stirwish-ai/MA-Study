// app.js
(() => {
  const appEl = document.getElementById("app");
  if (appEl && window.MA_STUDIO?.mount && !appEl.dataset.mounted) {
    appEl.dataset.mounted = "1";
    window.MA_STUDIO.mount(appEl);
  }
})();
