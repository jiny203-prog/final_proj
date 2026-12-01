// REDUCED — builds the painting list (left) and the transformations (right)
// from the WORKS list in works.js.

const list = document.getElementById('list');
const worksEl = document.getElementById('works');

// 1. Build both columns
WORKS.forEach(w => {
  // left: one row per oil painting
  const row = document.createElement('button');
  row.className = 'row';
  row.dataset.no = w.no;
  row.innerHTML =
    `<span>${w.no}</span><span>${w.title}</span><span>${w.artist}</span><span class="yr">${w.year}</span>`;
  row.addEventListener('click', () => {
    document.getElementById('w' + w.no).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  list.appendChild(row);

  // right: the transformation; the original appears on hover (or on tap on phones)
  const fig = document.createElement('article');
  fig.className = 'work';
  fig.id = 'w' + w.no;
  fig.dataset.no = w.no;
  fig.innerHTML = `
    <div class="info"><span>${w.no}</span><span>${w.title}</span><span class="yr">${w.year}</span></div>
    <div class="plate">
      <div class="swap" style="aspect-ratio:${w.t[0]} / ${w.t[1]}; width:min(100%, calc(70vh * ${w.t[0]} / ${w.t[1]}))">
        <img class="trans" src="images/transformations/${w.no}.jpg" width="${w.t[0]}" height="${w.t[1]}"
             alt="Transformation of ${w.title}" loading="lazy">
        <img class="orig" src="images/originals/${w.no}.jpg" width="${w.o[0]}" height="${w.o[1]}"
             alt="${w.title}, ${w.artist}, ${w.year}" loading="lazy">
      </div>
    </div>
    <div class="caption"><span>${w.artist}<span class="hint"> — Hover to see the original</span></span>
      <span class="palette" title="Colours used">${w.palette.map(c => `<i style="background:${c}"></i>`).join('')}<em>${w.palette.length} colours</em></span></div>`;
  worksEl.appendChild(fig);
});

// tap to switch on touch screens
const touch = window.matchMedia('(hover: none)').matches;
document.querySelectorAll('.swap').forEach(s => {
  if (touch) {
    s.closest('.work').querySelector('.hint').textContent = ' — Tap to see the original';
    s.addEventListener('click', () => s.classList.toggle('show'));
  }
});

// 2. Highlight the row of the transformation currently in view
const rows = {};
list.querySelectorAll('.row').forEach(r => (rows[r.dataset.no] = r));
let current = null;

function setActive(no) {
  if (no === current) return;
  if (current) rows[current].classList.remove('active');
  current = no;
  const r = rows[no];
  r.classList.add('active');
  // keep the active row visible inside the left list
  const top = r.offsetTop - list.offsetTop;
  if (top < list.scrollTop || top + r.offsetHeight > list.scrollTop + list.clientHeight) {
    list.scrollTo({ top: top - list.clientHeight / 3, behavior: 'smooth' });
  }
}

function onScroll() {
  const line = window.innerHeight * 0.35;
  let best = null;
  document.querySelectorAll('.work').forEach(el => {
    if (el.getBoundingClientRect().top <= line) best = el.dataset.no;
  });
  setActive(best || WORKS[0].no);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// open at a work when the address ends in #w12 etc.
if (location.hash && document.querySelector(location.hash)) {
  document.querySelector(location.hash).scrollIntoView();
}

// 3. Live clock (New York time), like the template
const clock = document.getElementById('clock');
function tick() {
  clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'America/New_York', hour12: false }) + ' NYC';
}
tick();
setInterval(tick, 1000);
