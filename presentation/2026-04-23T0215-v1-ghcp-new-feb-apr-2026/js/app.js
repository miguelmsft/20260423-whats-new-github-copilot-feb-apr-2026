import { transitionSlide, animateSlideContent } from './transitions.js';
import { initAdmin, getHiddenSlides } from './admin.js';

const TOTAL_SLIDES = 52;
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;
const LS_CURRENT = 'pres-current-slide';

const container = document.getElementById('slide-container');
const scaler = document.getElementById('slide-scaler');
const counter = document.getElementById('slide-counter');
const sectionLabel = document.getElementById('section-label');
const progressBar = document.getElementById('progress-bar');

let slides = [];     // All slide elements in DOM order
let currentIdx = 0;  // Absolute index (into slides[])
let isTransitioning = false;

function pad3(n) { return String(n).padStart(3, '0'); }

async function loadSlides() {
  const urls = [];
  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    urls.push(`${import.meta.env.BASE_URL}slides/slide-${pad3(i)}.html`);
  }
  const htmls = await Promise.all(urls.map(u => fetch(u).then(r => r.text())));
  htmls.forEach(html => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html.trim();
    const slide = tmp.querySelector('.slide');
    if (slide) container.appendChild(slide);
  });
  slides = Array.from(container.querySelectorAll('.slide'));
}

function visibleIndices() {
  const hidden = getHiddenSlides();
  const out = [];
  slides.forEach((_, i) => { if (!hidden.has(i)) out.push(i); });
  return out;
}

function fitToViewport() {
  const scaleX = window.innerWidth / DESIGN_WIDTH;
  const scaleY = window.innerHeight / DESIGN_HEIGHT;
  const scale = Math.min(scaleX, scaleY);
  scaler.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

function updateUI() {
  const visible = visibleIndices();
  const pos = visible.indexOf(currentIdx);
  const total = visible.length;
  const displayPos = (pos >= 0 ? pos : 0) + 1;
  counter.textContent = `${displayPos} / ${total}`;
  progressBar.style.width = `${(displayPos / total) * 100}%`;
  const slide = slides[currentIdx];
  sectionLabel.textContent = slide?.dataset.section || '';
}

function showSlideInstant(idx) {
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === idx);
    s.style.opacity = (i === idx) ? '1' : '0';
    s.style.visibility = (i === idx) ? 'visible' : 'hidden';
  });
  currentIdx = idx;
  localStorage.setItem(LS_CURRENT, String(idx));
  updateUI();
}

function goToSlide(targetIdx, direction) {
  if (isTransitioning) return;
  if (targetIdx < 0 || targetIdx >= slides.length) return;
  if (targetIdx === currentIdx) return;

  const oldSlide = slides[currentIdx];
  const newSlide = slides[targetIdx];
  const dir = direction || (targetIdx > currentIdx ? 'right' : 'left');

  isTransitioning = true;
  transitionSlide(oldSlide, newSlide, dir, () => {
    animateSlideContent(newSlide);
    setTimeout(() => { isTransitioning = false; }, 80);
  });
  currentIdx = targetIdx;
  localStorage.setItem(LS_CURRENT, String(targetIdx));
  updateUI();
}

function nextSlide() {
  const visible = visibleIndices();
  const pos = visible.indexOf(currentIdx);
  if (pos < 0 || pos >= visible.length - 1) return;
  goToSlide(visible[pos + 1], 'right');
}
function prevSlide() {
  const visible = visibleIndices();
  const pos = visible.indexOf(currentIdx);
  if (pos <= 0) return;
  goToSlide(visible[pos - 1], 'left');
}
function firstSlide() {
  const visible = visibleIndices();
  if (visible.length) goToSlide(visible[0], 'left');
}
function lastSlide() {
  const visible = visibleIndices();
  if (visible.length) goToSlide(visible[visible.length - 1], 'right');
}

function bindKeys() {
  window.addEventListener('keydown', (e) => {
    if (e.target.matches('input,textarea,select')) return;
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ':
        e.preventDefault(); nextSlide(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
        e.preventDefault(); prevSlide(); break;
      case 'Home': e.preventDefault(); firstSlide(); break;
      case 'End': e.preventDefault(); lastSlide(); break;
      case 'f': case 'F':
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
        break;
    }
  });
}

function bindTouch() {
  let startX = null;
  window.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; });
  window.addEventListener('touchend', (e) => {
    if (startX == null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { if (dx < 0) nextSlide(); else prevSlide(); }
    startX = null;
  });
}

async function init() {
  await loadSlides();

  initAdmin({
    goToSlide: (i) => {
      const hidden = getHiddenSlides();
      // skip to next non-hidden if target hidden
      let t = i;
      while (t < slides.length && hidden.has(t)) t++;
      if (t >= slides.length) t = i;
      goToSlide(t);
    },
    onHiddenChanged: () => updateUI()
  });

  // Start slide from localStorage, but must be visible
  let startIdx = parseInt(localStorage.getItem(LS_CURRENT) || '0', 10);
  if (isNaN(startIdx) || startIdx < 0 || startIdx >= slides.length) startIdx = 0;
  const hidden = getHiddenSlides();
  if (hidden.has(startIdx)) {
    const visible = visibleIndices();
    startIdx = visible[0] ?? 0;
  }

  showSlideInstant(startIdx);
  fitToViewport();
  window.addEventListener('resize', () => requestAnimationFrame(fitToViewport));
  bindKeys();
  bindTouch();
}

init();
