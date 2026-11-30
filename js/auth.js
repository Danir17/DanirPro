/* =====================================================
   АВТОРИЗАЦИЯ
   ===================================================== */
function switchTab(target){
  const tabsEl = document.querySelector('.tabs');
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === target));
  if(tabsEl) tabsEl.dataset.active = target;

  const loginForm = document.getElementById('loginForm');
  const regForm = document.getElementById('registerForm');
  if(!loginForm || !regForm) return;

  loginForm.classList.toggle('hidden', target !== 'login');
  regForm.classList.toggle('hidden', target !== 'register');

  const visibleForm = target === 'login' ? loginForm : regForm;
  visibleForm.classList.remove('form-enter');
  void visibleForm.offsetWidth;
  visibleForm.classList.add('form-enter');

  const loginErr = document.getElementById('loginErr');
  const regErr = document.getElementById('regErr');
  if(loginErr) loginErr.textContent = '';
  if(regErr) regErr.textContent = '';
}

function loginUser(name, email){
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('userName', name);
  set('userAvatar', name.charAt(0).toUpperCase());
  set('profileName', name);
  set('profileEmail', email);
  set('profileAvatar', name.charAt(0).toUpperCase());

  resetNavigation();

  const authEl = document.getElementById('auth');
  const appEl = document.getElementById('app');
  if(authEl) authEl.classList.add('hidden');
  if(appEl) appEl.classList.remove('hidden');

  renderStats();
  renderDiary();
  setTimeout(()=>{
    initAllCharts();
    animatePageIn(document.getElementById('page-dashboard'));
  }, 80);
}

function handleLogin(e){
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginErr');
  if(!email || !pass){ if(err) err.textContent='Заполните все поля'; return; }
  const name = email.split('@')[0] || 'Пользователь';
  loginUser(name.charAt(0).toUpperCase()+name.slice(1), email);
}

function handleRegister(e){
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const p1 = document.getElementById('regPass').value;
  const p2 = document.getElementById('regPass2').value;
  const err = document.getElementById('regErr');
  if(!name||!email||!p1||!p2){ if(err) err.textContent='Заполните все поля'; return; }
  if(p1.length<6){ if(err) err.textContent='Пароль должен быть минимум 6 символов'; return; }
  if(p1!==p2){ if(err) err.textContent='Пароли не совпадают'; return; }
  loginUser(name, email);
}

function logout(){
  const authEl = document.getElementById('auth');
  const appEl = document.getElementById('app');
  if(appEl) appEl.classList.add('hidden');
  if(authEl) authEl.classList.remove('hidden');
  const lf = document.getElementById('loginForm');
  const rf = document.getElementById('registerForm');
  if(lf) lf.reset();
  if(rf) rf.reset();
  const le = document.getElementById('loginErr');
  const re = document.getElementById('regErr');
  if(le) le.textContent='';
  if(re) re.textContent='';
  closeMobileMenu();
}