window.MoonlightPages = window.MoonlightPages || {};

window.MoonlightPages.profile = `
<section id="page-profile" class="page">
  <div class="page-head">
    <h2>Настройки</h2>
    <p>Профиль, оформление и управление аккаунтом</p>
  </div>

  <div class="card" style="margin-bottom:14px">
    <div class="profile-head">
      <div class="profile-avatar" id="profileAvatar">А</div>
      <div>
        <h3 id="profileName">Пользователь</h3>
        <p id="profileEmail">user@example.com</p>
      </div>
    </div>
  </div>

  <div class="card" style="margin-bottom:14px">
    <div class="card-head">
      <div><h3>Кастомизация</h3><div class="sub">Настройте внешний вид под себя</div></div>
    </div>
    <div class="customize-grid">
      <div>
        <div style="font-size:12.5px;font-weight:600;color:var(--text-2);margin-bottom:8px">Цветовая тема</div>
        <div class="theme-picker">
          <button type="button" class="theme-opt" data-set-theme="light"><div class="theme-preview light"></div>Светлая</button>
          <button type="button" class="theme-opt" data-set-theme="dark"><div class="theme-preview dark"></div>Тёмная</button>
        </div>
      </div>
      <div>
        <div style="font-size:12.5px;font-weight:600;color:var(--text-2);margin-bottom:8px">Акцентный цвет</div>
        <div class="accent-picker" id="accentPicker">
          <button type="button" class="accent-swatch" data-accent="blue" title="Синий"></button>
          <button type="button" class="accent-swatch" data-accent="purple" title="Фиолетовый"></button>
          <button type="button" class="accent-swatch" data-accent="teal" title="Бирюзовый"></button>
          <button type="button" class="accent-swatch" data-accent="pink" title="Розовый"></button>
          <button type="button" class="accent-swatch" data-accent="orange" title="Оранжевый"></button>
          <button type="button" class="accent-swatch" data-accent="green" title="Зелёный"></button>
        </div>
      </div>
    </div>
  </div>

  <div class="card" style="margin-bottom:14px">
    <div class="card-head">
      <div><h3>Параметры разработчика <span class="badge dev">DEV</span></h3>
        <div class="sub">Изменение статистики сна для тестирования</div>
      </div>
      <button class="btn ghost sm" id="resetStatsBtn">Сбросить</button>
    </div>
    <div class="dev-grid">
      <div class="field"><label>Оценка сна (0–100)</label><input type="number" min="0" max="100" id="dev-score" value="80"></div>
      <div class="field"><label>Часы сна</label><input type="number" min="0" max="24" id="dev-hours" value="7"></div>
      <div class="field"><label>Минуты сна</label><input type="number" min="0" max="59" id="dev-mins" value="50"></div>
      <div class="field"><label>Пульс покоя (уд/мин)</label><input type="number" min="30" max="120" id="dev-pulse" value="58"></div>
      <div class="field"><label>Дыхание (/мин)</label><input type="number" min="5" max="40" id="dev-breath" value="14"></div>
      <div class="field"><label>Глубокий сон (минуты)</label><input type="number" min="0" max="500" id="dev-deep" value="102"></div>
      <div class="field"><label>Латентность (мин)</label><input type="number" min="0" max="120" id="dev-latency" value="12"></div>
      <div class="field"><label>Эффективность (%)</label><input type="number" min="0" max="100" id="dev-eff" value="94"></div>
      <div class="field"><label>Засыпание</label><input type="time" id="dev-fall" value="23:15"></div>
      <div class="field"><label>Пробуждение</label><input type="time" id="dev-wake" value="07:05"></div>
      <div class="field"><label>Глубокий %</label><input type="number" min="0" max="100" id="dev-pdeep" value="22"></div>
      <div class="field"><label>Лёгкий %</label><input type="number" min="0" max="100" id="dev-plight" value="48"></div>
      <div class="field"><label>REM %</label><input type="number" min="0" max="100" id="dev-prem" value="22"></div>
      <div class="field"><label>Бодрствование %</label><input type="number" min="0" max="100" id="dev-pawake" value="8"></div>
      <div class="field"><label>Средний сон за неделю</label><input type="text" id="dev-avgweek" value="7 ч 12 м"></div>
      <div class="field"><label>Средняя оценка</label><input type="number" min="0" max="100" id="dev-avgscore" value="76"></div>
      <div class="field"><label>Лучшая ночь</label><input type="text" id="dev-best" value="Ср · 8 ч 06 м"></div>
      <div class="field"><label>Регулярность (%)</label><input type="number" min="0" max="100" id="dev-reg" value="82"></div>
    </div>
    <div class="dev-note">
      Изменения применяются сразу и сохраняются в браузере. Нажмите «Сбросить», чтобы вернуть значения по умолчанию.
    </div>
  </div>

  <div class="grid grid-2" style="margin-bottom:14px">
    <div class="card">
      <div class="card-head">
        <div><h3>Цели сна</h3><div class="sub">Персональные настройки</div></div>
      </div>
      <div class="field" style="margin-bottom:12px">
        <label>Желаемая длительность</label>
        <input type="text" value="8 ч 00 м">
      </div>
      <div class="field">
        <label>Целевое время засыпания</label>
        <input type="time" value="23:00">
      </div>
    </div>
    <div class="card">
      <div class="card-head">
        <div><h3>Аккаунт</h3><div class="sub">Управление профилем и данными</div></div>
      </div>
      <button type="button" class="btn ghost block" style="margin-bottom:10px">Изменить данные</button>
      <button type="button" class="btn ghost block" style="margin-bottom:10px" id="exportExcelBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Экспорт в Excel
      </button>
      <button type="button" class="btn ghost block" style="margin-bottom:10px" id="importExcelBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        Импорт из Excel
      </button>
      <input type="file" id="importExcelFile" accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" style="display:none">
      <button type="button" class="btn ghost block" id="logoutBtn2">Выйти из аккаунта</button>
    </div>
  </div>

  <div class="card">
    <div class="card-head">
      <div><h3>Сон за неделю</h3><div class="sub">Продолжительность, часы</div></div>
      <span class="badge">Среднее 7 ч 12 м</span>
    </div>
    <div class="chart-box tall"><canvas id="weekChart"></canvas></div>
  </div>
</section>
`;