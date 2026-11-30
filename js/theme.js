/* =====================================================
   ТЕМА + АКЦЕНТНЫЕ ЦВЕТА
   ===================================================== */
const ACCENTS = {
  blue:   { main:'#2A4BFF', dark:'#1E3AE0', soft:'#EBEFFF', darkSoft:'#1A2650' },
  purple: { main:'#7C5CFF', dark:'#6647E0', soft:'#F0EBFF', darkSoft:'#231A50' },
  teal:   { main:'#00B396', dark:'#009680', soft:'#E0F7F2', darkSoft:'#0F3A33' },
  pink:   { main:'#E5488A', dark:'#C73571', soft:'#FCE9F1', darkSoft:'#3D1528' },
  orange: { main:'#E89544', dark:'#C77A2F', soft:'#FCF1E3', darkSoft:'#3D2712' },
  green:  { main:'#22A45D', dark:'#19824A', soft:'#E3F5EB', darkSoft:'#0E3320' }
};

let currentAccent = 'blue';

const sunIcon = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
const moonIcon = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

function applyAccent(key){
  const a = ACCENTS[key] || ACCENTS.blue;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const root = document.documentElement;
  root.style.setProperty('--primary', a.main);
  root.style.setProperty('--primary-2', a.dark);
  root.style.setProperty('--primary-soft', isDark ? a.darkSoft : a.soft);
  try{ localStorage.setItem('moonlight-accent', key); }catch(e){}
  document.querySelectorAll('.accent-swatch').forEach(s=>{
    s.classList.toggle('active', s.dataset.accent === key);
  });
}

function setTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  try{ localStorage.setItem('moonlight-theme', theme); }catch(e){}
  const themeIcon = document.getElementById('themeIcon');
  if(themeIcon) themeIcon.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
  document.querySelectorAll('.theme-opt').forEach(b=>{
    b.classList.toggle('active', b.dataset.setTheme === theme);
  });
  applyAccent(currentAccent);
  if(window.__chartsReady && typeof rebuildCharts === 'function') rebuildCharts();
}

function toggleTheme(){
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
}

function selectAccent(key){
  currentAccent = key;
  applyAccent(currentAccent);
  if(window.__chartsReady && typeof rebuildCharts === 'function') rebuildCharts();
}

function initTheme(){
  let savedTheme = 'light', savedAccent = 'blue';
  try{
    savedTheme = localStorage.getItem('moonlight-theme') || 'light';
    savedAccent = localStorage.getItem('moonlight-accent') || 'blue';
  }catch(e){}
  currentAccent = savedAccent;
  setTheme(savedTheme);
  applyAccent(savedAccent);

  const btn = document.getElementById('themeBtn');
  if(btn) btn.addEventListener('click', toggleTheme);
}