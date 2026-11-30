/* =====================================================
   BOOTSTRAP — точка входа
   ===================================================== */
(function bootstrap(){
  // 1. Инжектим страницы
  const authEl = document.getElementById('auth');
  if(authEl) authEl.innerHTML = MoonlightPages.auth;

  const pagesContainer = document.getElementById('pagesContainer');
  if(pagesContainer){
    pagesContainer.innerHTML =
      MoonlightPages.dashboard +
      MoonlightPages.stats +
      MoonlightPages.diary +
      MoonlightPages.profile;
  }

  // 2. Инициализация модулей (элементы уже в DOM)
  initTheme();
  initStats();
  initDiary();
  initAlarm();

  // 3. Единая делегация событий
  setupEventDelegation();

  // 4. Ресайз-хендлер
  window.addEventListener('resize', handleResize);
})();

function setupEventDelegation(){
  document.addEventListener('click', handleClick);
  document.addEventListener('submit', handleSubmit);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
}

function handleClick(e){
  // Auth tabs
  const tab = e.target.closest('.tab[data-tab]');
  if(tab){ switchTab(tab.dataset.tab); return; }

  // Навигация: меню + bottom nav
  const menuItem = e.target.closest('.menu-item[data-page], #bottomNav button[data-page]');
  if(menuItem){ goTo(menuItem.dataset.page); return; }

  // Burger
  if(e.target.closest('#burger')){ toggleMobileMenu(); return; }

  // Выйти
  if(e.target.closest('#logoutBtn') || e.target.closest('#logoutBtn2')){ logout(); return; }

  // Тема
  if(e.target.closest('#themeBtn')){ toggleTheme(); return; }
  const themeOpt = e.target.closest('.theme-opt[data-set-theme]');
  if(themeOpt){ setTheme(themeOpt.dataset.setTheme); return; }
  const swatch = e.target.closest('.accent-swatch[data-accent]');
  if(swatch){ selectAccent(swatch.dataset.accent); return; }

  // Переключатели
  const toggle = e.target.closest('[data-toggle]');
  if(toggle){ toggle.classList.toggle('on'); return; }
  const day = e.target.closest('#daysBox .day');
  if(day){ day.classList.toggle('on'); return; }

  // Будильник
  if(e.target.closest('#saveAlarm')){ saveAlarm(); return; }

  // DEV / Excel / Импорт .md
  if(e.target.closest('#resetStatsBtn')){ resetStats(); return; }
  if(e.target.closest('#exportExcelBtn')){ exportToExcel(); return; }
  if(e.target.closest('#importExcelBtn')){ document.getElementById('importExcelFile').click(); return; }
  if(e.target.closest('#importBtn')){ document.getElementById('importFile').click(); return; }

  // Дневник: удалить / скачать
  const delBtn = e.target.closest('[data-del]');
  if(delBtn){ deleteEntry(delBtn.dataset.del); showToast('Запись удалена'); return; }
  const dlBtn = e.target.closest('[data-download]');
  if(dlBtn){
    const entry = diaryEntries.find(x => x.id === dlBtn.dataset.download);
    if(entry) downloadSingleEntry(entry);
    return;
  }

  // Клик вне мобильного меню
  const mm = document.getElementById('mobileMenu');
  if(mm && mm.classList.contains('open') && !mm.contains(e.target) && !e.target.closest('#burger')){
    closeMobileMenu();
  }
}

function handleSubmit(e){
  if(e.target.id === 'loginForm'){ handleLogin(e); return; }
  if(e.target.id === 'registerForm'){ handleRegister(e); return; }
  if(e.target.id === 'diaryForm'){ handleDiarySubmit(e); return; }
}

function handleInput(e){
  if(e.target.closest('.dev-grid input')){ updateStatsFromDev(); return; }
}

function handleChange(e){
  if(e.target.id === 'alarmTime'){ handleAlarmTimeChange(); return; }
  if(e.target.id === 'windowRange'){ handleWindowRangeChange(); return; }
  if(e.target.id === 'importFile'){ handleImportMd(e); return; }
  if(e.target.id === 'importExcelFile'){ handleImportExcel(e); return; }
}