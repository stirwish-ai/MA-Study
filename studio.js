// studio.js
window.MA_STUDIO = window.MA_STUDIO || {
  mount(el) {
    if (!el) return;
    el.innerHTML = `
      <div class="head-row">
        <h3 style="margin:0">Study Studio</h3>
        <span class="badge">Offline Ready</span>
      </div>
      <p class="meta" style="margin-top:.4rem">
        Use <strong>Books &amp; Reader</strong> to import PDF/TXT/JSON books or <strong>Syllabus Notes</strong> to filter all 80 Cambridge Pakistan packs.
      </p>
    `;
  }
};
