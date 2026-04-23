const THEMES = ['github-cosmos', 'warm', 'corporate', 'cyberpunk'];

const LS = {
  THEME: 'pres-theme',
  NOTES: 'pres-notes',
  HIDDEN: 'pres-hidden-slides'
};

function getHidden() {
  try { return new Set(JSON.parse(localStorage.getItem(LS.HIDDEN) || '[]')); }
  catch { return new Set(); }
}
function setHidden(set) {
  localStorage.setItem(LS.HIDDEN, JSON.stringify([...set]));
}

let hiddenSlides = getHidden();
export function getHiddenSlides() { return hiddenSlides; }

export function initAdmin({ goToSlide, onHiddenChanged }) {
  // Theme
  const savedTheme = localStorage.getItem(LS.THEME) || 'github-cosmos';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const panel = document.getElementById('admin-panel');
  const overlay = document.getElementById('admin-overlay');
  const toggle = document.getElementById('admin-toggle');
  const notesBtn = document.getElementById('notes-toggle');
  const themeSelect = document.getElementById('admin-theme');
  const notesCheckbox = document.getElementById('admin-notes');
  const gotoInput = document.getElementById('admin-goto-input');
  const gotoBtn = document.getElementById('admin-goto-btn');
  const pdfBtn = document.getElementById('admin-pdf');
  const slideList = document.getElementById('admin-slide-list');
  const notesOverlay = document.getElementById('speaker-notes-overlay');

  themeSelect.value = savedTheme;
  themeSelect.addEventListener('change', () => {
    const v = themeSelect.value;
    document.documentElement.setAttribute('data-theme', v);
    localStorage.setItem(LS.THEME, v);
  });

  // Notes state
  const notesVisible = () => localStorage.getItem(LS.NOTES) === '1';
  const syncNotesUI = () => {
    const on = notesVisible();
    notesCheckbox.checked = on;
    notesBtn.classList.toggle('active', on);
    notesOverlay.classList.toggle('visible', on);
    if (on) updateNotesContent();
  };
  const toggleNotes = () => {
    localStorage.setItem(LS.NOTES, notesVisible() ? '0' : '1');
    syncNotesUI();
  };
  notesBtn.addEventListener('click', toggleNotes);
  notesCheckbox.addEventListener('change', () => {
    localStorage.setItem(LS.NOTES, notesCheckbox.checked ? '1' : '0');
    syncNotesUI();
  });
  window.addEventListener('keydown', (e) => {
    if (e.target.matches('input,textarea,select')) return;
    if (e.key.toLowerCase() === 'n') toggleNotes();
    if (e.key.toLowerCase() === 'a') openPanel();
  });

  function updateNotesContent() {
    const active = document.querySelector('.slide.active');
    if (!active) return;
    const notes = active.querySelector('.speaker-notes');
    notesOverlay.innerHTML = '<h4>Speaker Notes</h4>' + (notes ? notes.innerHTML : '<em>—</em>');
  }

  // Observe active slide change to refresh notes
  const container = document.getElementById('slide-container');
  new MutationObserver(() => { if (notesVisible()) updateNotesContent(); })
    .observe(container, { attributes: true, subtree: true, attributeFilter: ['class'] });

  // Go to slide
  gotoBtn.addEventListener('click', () => {
    const v = parseInt(gotoInput.value, 10);
    if (!isNaN(v)) { goToSlide(v - 1); closePanel(); }
  });
  gotoInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') gotoBtn.click(); });

  // PDF export
  pdfBtn.addEventListener('click', exportPdf);

  // Slide list
  function renderSlideList() {
    const slides = document.querySelectorAll('.slide');
    slideList.innerHTML = '';
    slides.forEach((slide, i) => {
      const title = (slide.querySelector('.slide-title')?.textContent || '').trim();
      const displayTitle = title.length > 48 ? title.slice(0, 45) + '…' : title;
      const label = displayTitle ? `Slide ${i + 1}: ${displayTitle}` : `Slide ${i + 1}`;
      const row = document.createElement('div');
      row.className = 'admin-slide-row';
      row.innerHTML = `
        <label><input type="checkbox" data-idx="${i}" ${hiddenSlides.has(i) ? '' : 'checked'}> ${label}</label>
        <button class="admin-goto" data-idx="${i}" title="Go to slide ${i + 1}">▶</button>
      `;
      slideList.appendChild(row);
    });
  }
  slideList.addEventListener('change', (e) => {
    const cb = e.target.closest('input[type="checkbox"]');
    if (!cb) return;
    const idx = parseInt(cb.dataset.idx, 10);
    if (cb.checked) hiddenSlides.delete(idx); else hiddenSlides.add(idx);
    setHidden(hiddenSlides);
    if (onHiddenChanged) onHiddenChanged();
  });
  slideList.addEventListener('click', (e) => {
    const btn = e.target.closest('.admin-goto');
    if (!btn) return;
    const idx = parseInt(btn.dataset.idx, 10);
    goToSlide(idx);
    closePanel();
  });

  function openPanel() { panel.classList.add('visible'); overlay.classList.add('visible'); renderSlideList(); }
  function closePanel() { panel.classList.remove('visible'); overlay.classList.remove('visible'); }
  toggle.addEventListener('click', openPanel);
  overlay.addEventListener('click', closePanel);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
  });

  // Initial notes state
  syncNotesUI();

  function exportPdf() {
    document.querySelectorAll('.slide').forEach((el, i) => {
      el.classList.toggle('print-hidden', hiddenSlides.has(i));
    });
    const stripped = [];
    document.querySelectorAll('.slide').forEach((el) => {
      stripped.push({ el, style: el.getAttribute('style') });
      el.style.opacity = '';
      el.style.visibility = '';
      el.style.transform = '';
    });
    const restore = () => {
      stripped.forEach(({ el, style }) => {
        if (style) el.setAttribute('style', style); else el.removeAttribute('style');
      });
      document.querySelectorAll('.slide.print-hidden').forEach((el) => el.classList.remove('print-hidden'));
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
  }
}
