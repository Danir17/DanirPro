window.MoonlightPages = window.MoonlightPages || {};

window.MoonlightPages.stats = `
<section id="page-stats" class="page">
  <div class="page-head">
    <h2>Статистика</h2>
    <p>Подробный анализ вашего сна</p>
  </div>
  <div class="grid grid-2" style="margin-bottom:14px">
    <div class="card">
      <div class="card-head">
        <div><h3>Пульс во сне</h3><div class="sub">Среднее: <span id="statPulse2">58</span> уд/мин</div></div>
        <span class="badge ok">Норма</span>
      </div>
      <div class="chart-box"><canvas id="hrChart"></canvas></div>
    </div>
    <div class="card">
      <div class="card-head">
        <div><h3>Частота дыхания</h3><div class="sub">Среднее: <span id="statBreath2">14</span> /мин</div></div>
        <span class="badge ok">Норма</span>
      </div>
      <div class="chart-box"><canvas id="brChart"></canvas></div>
    </div>
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="card-head">
      <div><h3>Ночные звуки</h3><div class="sub">Храп, разговоры, кашель</div></div>
      <span class="badge warn">2 эпизода</span>
    </div>
    <div class="chart-box sm"><canvas id="noiseChart"></canvas></div>
  </div>
  <div class="grid grid-4">
    <div class="stat"><div class="lbl">Средний сон за 7 дней</div><div class="val" id="statAvgWeek">7 ч 12 м</div></div>
    <div class="stat"><div class="lbl">Средняя оценка</div><div class="val" id="statAvgScore">76</div></div>
    <div class="stat"><div class="lbl">Лучшая ночь</div><div class="val" id="statBest">Ср · 8 ч 06 м</div></div>
    <div class="stat"><div class="lbl">Регулярность</div><div class="val" id="statReg">82%</div></div>
  </div>
</section>
`;