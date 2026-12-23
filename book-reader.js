window.MA_BOOK_READER = (() => {
  const DB_NAME = "ma_digital_books_v1";
  const STORE = "books";

  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveImportedBook(record) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getImportedBook(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  function renderViewer(container, book, imported) {
    if (imported && imported.mime === "application/pdf" && imported.blob) {
      const url = URL.createObjectURL(imported.blob);
      container.innerHTML = `
        <div class="head-row">
          <h4>${book.title} (${book.code})</h4>
          <a class="btn" href="${url}" target="_blank" rel="noopener">Open Full Screen</a>
        </div>
        <iframe src="${url}" style="width:100%;height:72vh;border:0;border-radius:10px;margin-top:.5rem"></iframe>
      `;
      return;
    }

    if (imported && typeof imported.text === "string") {
      const pages = imported.text.split(/\f|\n{4,}/).filter(Boolean);
      let idx = 0;
      const drawPage = () => {
        container.innerHTML = `
          <div class="head-row">
            <h4>${book.title} — Page ${idx + 1} / ${Math.max(1, pages.length)}</h4>
            <div style="display:flex;gap:.4rem">
              <button type="button" class="btn" id="pg-prev">Prev</button>
              <button type="button" class="btn gold" id="pg-next">Next</button>
            </div>
          </div>
          <pre style="white-space:pre-wrap;margin-top:.6rem;line-height:1.6">${pages[idx] || imported.text}</pre>
        `;
        container.querySelector("#pg-prev")?.addEventListener("click", () => {
          idx = Math.max(0, idx - 1);
          drawPage();
        });
        container.querySelector("#pg-next")?.addEventListener("click", () => {
          idx = Math.min(pages.length - 1, idx + 1);
          drawPage();
        });
      };
      drawPage();
      return;
    }

    if (window.MA_TEXTBOOK_API?.renderFullNotesInto) {
      window.MA_TEXTBOOK_API.renderFullNotesInto(container, book.id, 1);
    } else {
      container.innerHTML = `<p class="meta">Import a PDF, TXT, or JSON textbook to read ${book.title} offline.</p>`;
    }
  }

  async function mount(shelfEl, readerEl) {
    if (!shelfEl || !readerEl) return;
    let activeStage = "ALL";
    let activeBook = window.MA_STAGE_BOOKS.getShelf("ALL")[0];

    const drawShelf = async () => {
      const books = window.MA_STAGE_BOOKS.getShelf(activeStage);
      const importedFlags = await Promise.all(books.map((b) => getImportedBook(b.id)));

      const filterBtns = ["ALL", "N-G7", "OL", "AL"]
        .map((st) => `<button type="button" class="tab${activeStage === st ? " active" : ""}" data-st="${st}">${st === "ALL" ? "All Stages" : st}</button>`)
        .join("");

      const cards = books.map((b, i) => {
        const hasFile = Boolean(importedFlags[i]);
        return `
          <article class="card">
            <div class="head-row">
              <strong>${b.title}</strong>
              <span class="badge">${hasFile ? "Imported Book" : b.code}</span>
            </div>
            <p class="meta" style="margin-top:.25rem">${b.grades}</p>
            <div style="display:flex;gap:.4rem;margin-top:.5rem;flex-wrap:wrap">
              <button type="button" class="btn gold" data-read="${b.id}">Read Book</button>
              <label class="btn" style="cursor:pointer">
                Import PDF/TXT/JSON
                <input type="file" accept=".pdf,.txt,.md,.json" data-import="${b.id}" hidden>
              </label>
            </div>
          </article>
        `;
      }).join("");

      shelfEl.innerHTML = `
        <div class="tabs">${filterBtns}</div>
        <div style="display:grid;gap:.55rem;margin-top:.6rem">${cards}</div>
      `;

      shelfEl.querySelectorAll("[data-st]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStage = btn.dataset.st;
          drawShelf();
        });
      });

      shelfEl.querySelectorAll("[data-read]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const book = window.MA_STAGE_BOOKS.getShelf("ALL").find((x) => x.id === btn.dataset.read);
          if (!book) return;
          activeBook = book;
          const imp = await getImportedBook(book.id);
          renderViewer(readerEl, book, imp);
        });
      });

      shelfEl.querySelectorAll("[data-import]").forEach((input) => {
        input.addEventListener("change", async () => {
          const file = input.files?.[0];
          const book = window.MA_STAGE_BOOKS.getShelf("ALL").find((x) => x.id === input.dataset.import);
          if (!file || !book) return;

          if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
            await saveImportedBook({ id: book.id, name: file.name, mime: "application/pdf", blob: file });
          } else {
            const text = await file.text();
            await saveImportedBook({ id: book.id, name: file.name, mime: file.type || "text/plain", text });
          }
          activeBook = book;
          const imp = await getImportedBook(book.id);
          renderViewer(readerEl, book, imp);
          drawShelf();
        });
      });
    };

    await drawShelf();
    if (activeBook) {
      renderViewer(readerEl, activeBook, await getImportedBook(activeBook.id));
    }
  }

  return { mount, saveImportedBook, getImportedBook };
})();
