// 글림 웹사이트 공통 동작: 메뉴·바닥글 넣기, 바로가기 표시, 프로그램 주소, 아카이브 크게 보기.
const MENU = [
  ['home', '/Home', 'index.html'],
  ['about', '/About Glim', 'about.html'],
  ['typefaces', '/Typefaces', 'typefaces.html'],
  ['program', '/Program', 'program.html'],
  ['archive', '/Archive', 'archive.html'],
];
const page = document.body.dataset.page;

for (const nav of document.querySelectorAll('nav.menu')) {
  nav.setAttribute('aria-label', 'Menu');
  nav.innerHTML = MENU.map(([cat, label, href]) =>
    `<a data-cat="${cat}" href="${href}"${cat === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

const foot = document.querySelector('footer.foot');
if (foot) foot.innerHTML =
  `<span class="brand"><a class="glim-logo" href="index.html" aria-label="글림 Home"><i></i></a><span>Type Foundry — Custom &amp; Retail</span></span>` +
  `<span class="copy">© 2026 GLIM</span>`;

// 바로가기: 지금 보는 섹션 표시
const jump = document.querySelector('.jump');
if (jump) {
  const links = [...jump.querySelectorAll('a')];
  const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) for (const a of links) a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
  }, { rootMargin: '-30% 0px -60% 0px' });
  secs.forEach(s => io.observe(s));
}

// 프로그램: 지금 접속한 주소(localhost·같은 와이파이 IP)에 맞춰 링크, 서버가 켜졌는지 점 표시
for (const a of document.querySelectorAll('a[data-port]')) {
  const url = `${location.protocol}//${location.hostname}:${a.dataset.port}/`;
  a.href = url;
  const dot = document.querySelector(`.dot[data-port="${a.dataset.port}"]`);
  if (dot) fetch(url, { mode: 'no-cors' }).then(() => { dot.classList.add('on'); dot.title = '실행 중'; }, () => { dot.title = '꺼져 있음'; });
}

// 아카이브: 72장 + 크게 보기 (← → 이동, Esc 닫기)
const grid = document.querySelector('.archive');
if (grid) {
  const N = 72, src = i => `assets/archive/${String(i + 1).padStart(2, '0')}.png`;
  grid.innerHTML = Array.from({ length: N }, (_, i) =>
    `<button type="button" data-i="${i}" aria-label="${i + 1} / ${N} 크게 보기"><img src="${src(i)}" alt="" loading="lazy"></button>`).join('');
  const lb = document.querySelector('.lightbox'), img = lb.querySelector('.lb-img'), count = lb.querySelector('.lb-count');
  let cur = 0;
  const show = i => { cur = (i + N) % N; img.src = src(cur); count.textContent = `${String(cur + 1).padStart(2, '0')} / ${N}`; };
  grid.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; show(+b.dataset.i); lb.showModal(); });
  lb.querySelector('[data-act=prev]').onclick = () => show(cur - 1);
  lb.querySelector('[data-act=next]').onclick = () => show(cur + 1);
  lb.querySelector('[data-act=close]').onclick = () => lb.close();
  lb.addEventListener('click', e => { const r = lb.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) lb.close(); }); // 바깥(어두운 곳) 클릭 = 닫기
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  lb.addEventListener('close', () => grid.querySelector(`[data-i="${cur}"]`)?.focus());
}
