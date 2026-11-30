/* =====================================================
   СТАТИСТИКА СНА + DEV-ПАНЕЛЬ
   ===================================================== */
const DEFAULT_STATS = {
  score: 80, hours: 7, mins: 50,
  pulse: 58, breath: 14, deepMins: 102, latency: 12, eff: 94,
  fall: '23:15', wake: '07:05',
  pDeep: 22, pLight: 48, pRem: 22, pAwake: 8,
  avgWeek: '7 ч 12 м', avgScore: 76, best: 'Ср · 8 ч 06 м', reg: 82
};
let sleepStats = { ...DEFAULT_STATS };

function formatDuration(mins){
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if(h > 0) return m > 0 ? `${h} ч ${m} м` : `${h} ч`;
  return `${m} м`;
}

function renderStats(){
  const s = sleepStats;
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  const setAttr = (id, name, val) => { const el = document.getElementById(id); if(el) el.setAttribute(name, val); };

  set('statScore', s.score);
  setAttr('scoreCircle', 'stroke-dashoffset', 540 * (1 - Math.max(0, Math.min(100, s.score)) / 100));
  set('statDuration', `Вы спали ${s.hours} ч ${s.mins} мин`);
  set('statDurationBadge', `${s.hours} ч ${s.mins} м`);
  set('statFall', s.fall);
  set('statWake', s.wake);
  set('statEff', s.eff + '%');
  set('statPulse', s.pulse);
  set('statPulse2', s.pulse);
  set('statBreath', s.breath);
  set('statBreath2', s.breath);
  set('statDeep', formatDuration(s.deepMins));
  set('statLatency', s.latency);
  set('pctDeep', s.pDeep + '%');
  set('pctLight', s.pLight + '%');
  set('pctRem', s.pRem + '%');
  set('pctAwake', s.pAwake + '%');
  set('statAvgWeek', s.avgWeek);
  set('statAvgScore', s.avgScore);
  set('statBest', s.best);
  set('statReg', s.reg + '%');

  if(window.__chartsReady && charts.phases){
    charts.phases.data.datasets[0].data = [s.pDeep, s.pLight, s.pRem, s.pAwake];
    charts.phases.update();
  }
}

function updateStatsFromDev(){
  const v = id => document.getElementById(id).value;
  sleepStats.score = parseInt(v('dev-score')) || 0;
  sleepStats.hours = parseInt(v('dev-hours')) || 0;
  sleepStats.mins = parseInt(v('dev-mins')) || 0;
  sleepStats.pulse = parseInt(v('dev-pulse')) || 0;
  sleepStats.breath = parseInt(v('dev-breath')) || 0;
  sleepStats.deepMins = parseInt(v('dev-deep')) || 0;
  sleepStats.latency = parseInt(v('dev-latency')) || 0;
  sleepStats.eff = parseInt(v('dev-eff')) || 0;
  sleepStats.fall = v('dev-fall');
  sleepStats.wake = v('dev-wake');
  sleepStats.pDeep = parseInt(v('dev-pdeep')) || 0;
  sleepStats.pLight = parseInt(v('dev-plight')) || 0;
  sleepStats.pRem = parseInt(v('dev-prem')) || 0;
  sleepStats.pAwake = parseInt(v('dev-pawake')) || 0;
  sleepStats.avgWeek = v('dev-avgweek');
  sleepStats.avgScore = parseInt(v('dev-avgscore')) || 0;
  sleepStats.best = v('dev-best');
  sleepStats.reg = parseInt(v('dev-reg')) || 0;
  renderStats();
  try{ localStorage.setItem('moonlight-stats', JSON.stringify(sleepStats)); }catch(e){}
}

function fillDevInputs(){
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.value = val; };
  set('dev-score', sleepStats.score);
  set('dev-hours', sleepStats.hours);
  set('dev-mins', sleepStats.mins);
  set('dev-pulse', sleepStats.pulse);
  set('dev-breath', sleepStats.breath);
  set('dev-deep', sleepStats.deepMins);
  set('dev-latency', sleepStats.latency);
  set('dev-eff', sleepStats.eff);
  set('dev-fall', sleepStats.fall);
  set('dev-wake', sleepStats.wake);
  set('dev-pdeep', sleepStats.pDeep);
  set('dev-plight', sleepStats.pLight);
  set('dev-prem', sleepStats.pRem);
  set('dev-pawake', sleepStats.pAwake);
  set('dev-avgweek', sleepStats.avgWeek);
  set('dev-avgscore', sleepStats.avgScore);
  set('dev-best', sleepStats.best);
  set('dev-reg', sleepStats.reg);
}

function resetStats(){
  sleepStats = { ...DEFAULT_STATS };
  try{ localStorage.removeItem('moonlight-stats'); }catch(e){}
  fillDevInputs();
  renderStats();
  showToast('Значения сброшены');
}

function initStats(){
  let saved = null;
  try{ saved = JSON.parse(localStorage.getItem('moonlight-stats')); }catch(e){}
  if(saved && typeof saved === 'object') Object.assign(sleepStats, saved);
  fillDevInputs();
  renderStats();
}