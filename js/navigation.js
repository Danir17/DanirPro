/* =====================================================
   НАВИГАЦИЯ МЕЖДУ СТРАНИЦАМИ
   ===================================================== */
function resetNavigation(){
  currentPage = 'dashboard';
  isPageAnimating = false;
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active','leaving','to-left','to-right','from-left','from-right');
  });
  const dash = document.getElementById('page-dashboard');
  if(dash) dash.classList.add('active');
  document.querySelectorAll('#topMenu .menu-item, #mobileMenu .menu-item, #bottomNav button').forEach(b=>{
    b.classList.toggle('active', b.dataset.page === 'dashboard');
  });
}

let progressTimer;
function triggerProgress(){
  const bar = document.getElementById('topProgress');
  if(!bar) return;
  clearTimeout(progressTimer);
  bar.classList.add('active');
  bar.style.width = '0';
  void bar.offsetWidth;
  bar.style.width = '65%';
  progressTimer = setTimeout(() => {
    bar.style.width = '100%';
    progressTimer = setTimeout(() => {
      bar.classList.remove('active');
      progressTimer = setTimeout(() => { bar.style.width = '0'; }, 300);
    }, 200);
  }, 350);
}

function animatePageIn(pageEl){
  if(!pageEl) return;
  const items = pageEl.querySelectorAll('.page-head, .hero, .card, .stat');
  items.forEach((el, i) => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = `itemPopIn .55s cubic-bezier(.22,1,.36,1) ${i * 0.045}s both`;
  });
}

function goTo(page){
  if(page === currentPage || isPageAnimating) return;

  const newPageEl = document.getElementById('page-' + page);
  const oldPageEl = document.getElementById('page-' + currentPage);
  if(!newPageEl) return;

  triggerProgress();
  isPageAnimating = true;

  const oldIdx = PAGE_ORDER.indexOf(currentPage);
  const newIdx = PAGE_ORDER.indexOf(page);
  const direction = newIdx > oldIdx ? 'next' : 'prev';

  if(oldPageEl){
    oldPageEl.classList.remove('active', 'from-left', 'from-right');
    oldPageEl.classList.add('leaving', direction === 'next' ? 'to-left' : 'to-right');
  }

  newPageEl.classList.remove('leaving', 'to-left', 'to-right');
  newPageEl.classList.add('active', direction === 'next' ? 'from-right' : 'from-left');

  document.querySelectorAll('#topMenu .menu-item, #mobileMenu .menu-item, #bottomNav button').forEach(b=>{
    b.classList.toggle('active', b.dataset.page === page);
  });

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  ensureChartsFor(page);

  currentPage = page;

  setTimeout(() => {
    if(oldPageEl){
      oldPageEl.classList.remove('leaving', 'to-left', 'to-right');
    }
    newPageEl.classList.remove('from-right', 'from-left');
    isPageAnimating = false;
  }, 560);
}

function closeMobileMenu(){
  const mm = document.getElementById('mobileMenu');
  if(mm) mm.classList.remove('open');
}
function toggleMobileMenu(){
  const mm = document.getElementById('mobileMenu');
  if(mm) mm.classList.toggle('open');
}