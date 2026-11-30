window.MoonlightPages = window.MoonlightPages || {};

window.MoonlightPages.dashboard = `
<section id="page-dashboard" class="page active">
  <div class="page-head">
    <h2>Доброе утро!</h2>
    <p>Вот как прошла ваша ночь</p>
  </div>

  <div class="hero" style="margin-bottom:14px">
    <div class="score-wrap">
      <svg class="score-ring" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="86" fill="none" stroke="var(--border)" stroke-width="14"/>
        <circle id="scoreCircle" cx="100" cy="100" r="86" fill="none" stroke="var(--primary)" stroke-width="14"
                stroke-linecap="round" stroke-dasharray="540" stroke-dashoffset="108"
                transform="rotate(-90 100 100)"/>
      </svg>
      <div class="score-center">
        <div>
          <div class="num" id="statScore">80</div>
          <div class="cap">Оценка сна</div>
        </div>
      </div>
    </div>
    <div class="hero-info">
      <h3 id="statDuration">Вы спали 7 ч 50 мин</h3>
      <p>Качество сна выше вашего среднего за неделю на 6%. Глубокий сон был продолжительным, пробуждений — минимальное количество.</p>
      <div class="kv">
        <div><span class="k">Засыпание</span><span class="v" id="statFall">23:15</span></div>
        <div><span class="k">Пробуждение</span><span class="v" id="statWake">07:05</span></div>
        <div><span class="k">Эффективность</span><span class="v" id="statEff">94%</span></div>
      </div>
    </div>
  </div>

  <div class="grid grid-4" style="margin-bottom:14px">
    <div class="stat">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg></div>
      <div class="lbl">Пульс покоя</div>
      <div class="val"><span id="statPulse">58</span> <small>уд/мин</small></div>
    </div>
    <div class="stat">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg></div>
      <div class="lbl">Дыхание</div>
      <div class="val"><span id="statBreath">14</span> <small>/мин</small></div>
    </div>
    <div class="stat">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-7 4 14 2-7h6"/></svg></div>
      <div class="lbl">Глубокий сон</div>
      <div class="val" id="statDeep">1 ч 42 м</div>
    </div>
    <div class="stat">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div>
      <div class="lbl">Латентность</div>
      <div class="val"><span id="statLatency">12</span> <small>мин</small></div>
    </div>
  </div>

  <div class="grid grid-dash" style="margin-bottom:14px">
    <div class="card">
      <div class="card-head">
        <div><h3>Гипнограмма</h3><div class="sub">Фазы сна за ночь</div></div>
        <span class="badge" id="statDurationBadge">7 ч 50 м</span>
      </div>
      <div class="chart-box tall"><canvas id="hypnogram"></canvas></div>
    </div>
    <div class="card">
      <div class="card-head">
        <div><h3>Фазы сна</h3><div class="sub">Распределение за ночь</div></div>
      </div>
      <div class="chart-box sm"><canvas id="phasesChart"></canvas></div>
      <ul class="legend">
        <li><span class="dot" style="background:var(--deep)"></span> Глубокий <span class="pct" id="pctDeep">22%</span></li>
        <li><span class="dot" style="background:var(--light)"></span> Лёгкий <span class="pct" id="pctLight">48%</span></li>
        <li><span class="dot" style="background:var(--rem)"></span> REM <span class="pct" id="pctRem">22%</span></li>
        <li><span class="dot" style="background:var(--awake)"></span> Бодрствование <span class="pct" id="pctAwake">8%</span></li>
      </ul>
    </div>
  </div>

  <div class="grid grid-dash">
    <div class="card">
      <div class="card-head">
        <div><h3>Умный будильник</h3><div class="sub">Пробуждение в оптимальной фазе сна</div></div>
        <span class="badge ok">Активен</span>
      </div>
      <div class="alarm-time" id="alarmDisplay">07:00</div>
      <div class="alarm-sub">Окно пробуждения: <span id="windowLabel">30 мин</span></div>
      <div class="field" style="margin-bottom:12px">
        <label>Время пробуждения</label>
        <input type="time" id="alarmTime" value="07:00">
      </div>
      <div class="field" style="margin-bottom:6px">
        <label>Окно пробуждения</label>
        <input type="range" class="slider" id="windowRange" min="10" max="90" step="5" value="30">
      </div>
      <div class="field" style="margin-bottom:12px">
        <label>Звук пробуждения</label>
        <select id="alarmSound">
          <option>Рассвет (мягкий)</option>
          <option>Птицы в лесу</option>
          <option>Волны</option>
          <option>Пианино</option>
          <option>Будильник (классика)</option>
        </select>
      </div>
      <div class="field" style="margin-bottom:14px">
        <label>Повторять</label>
        <div class="days" id="daysBox">
          <button type="button" class="day" data-day="1">Пн</button>
          <button type="button" class="day" data-day="2">Вт</button>
          <button type="button" class="day" data-day="3">Ср</button>
          <button type="button" class="day" data-day="4">Чт</button>
          <button type="button" class="day" data-day="5">Пт</button>
          <button type="button" class="day" data-day="6">Сб</button>
          <button type="button" class="day" data-day="0">Вс</button>
        </div>
      </div>
      <button class="btn primary block" id="saveAlarm">Сохранить настройки</button>
    </div>

    <div class="card">
      <div class="card-head">
        <div><h3>Дополнительно</h3><div class="sub">Помощь при пробуждении</div></div>
      </div>
      <div class="switch">
        <div><div class="t">Умный рассвет</div><div class="d">Плавное включение света за 30 мин</div></div>
        <button type="button" class="toggle on" data-toggle></button>
      </div>
      <div class="switch">
        <div><div class="t">Вибрация</div><div class="d">Дополнительно к звуку</div></div>
        <button type="button" class="toggle" data-toggle></button>
      </div>
      <div class="switch">
        <div><div class="t">Проверка пульса</div><div class="d">Отслеживание в момент пробуждения</div></div>
        <button type="button" class="toggle on" data-toggle></button>
      </div>
      <div class="switch">
        <div><div class="t">Умное откладывание</div><div class="d">Не более 2 раз по 5 минут</div></div>
        <button type="button" class="toggle" data-toggle></button>
      </div>
    </div>
  </div>
</section>
`;