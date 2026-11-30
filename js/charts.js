/* =====================================================
   ГРАФИКИ (Chart.js)
   ===================================================== */
function themeColors(){
  const cs = getComputedStyle(document.documentElement);
  return {
    muted:   cs.getPropertyValue('--muted').trim(),
    grid:    cs.getPropertyValue('--border').trim(),
    primary: cs.getPropertyValue('--primary').trim(),
    accent:  cs.getPropertyValue('--accent').trim(),
    teal:    cs.getPropertyValue('--teal').trim(),
    peach:   cs.getPropertyValue('--peach').trim(),
    deep:    cs.getPropertyValue('--deep').trim(),
    light:   cs.getPropertyValue('--light').trim(),
    rem:     cs.getPropertyValue('--rem').trim(),
    awake:   cs.getPropertyValue('--awake').trim()
  };
}
function baseScales(c){
  return {
    x:{ grid:{display:false}, ticks:{color:c.muted, font:{size:10}} },
    y:{ grid:{color:c.grid, drawBorder:false}, ticks:{color:c.muted, font:{size:10}}, border:{display:false} }
  };
}

function buildHypnogram(){
  const ctx = document.getElementById('hypnogram');
  if(!ctx) return;
  const c = themeColors();
  charts.hypnogram = new Chart(ctx,{
    type:'line',
    data:{ labels: CHART_DATA.hypnogram.labels, datasets:[{
      data: CHART_DATA.hypnogram.data, stepped:'before', borderWidth:2, borderColor:c.accent, pointRadius:0, tension:0, fill:false,
      segment:{ borderColor: seg => { const v = seg.p1.parsed.y; return [c.deep, c.light, c.rem, c.awake][v] || c.accent; } }
    }]},
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label: item => PHASE_NAMES[item.parsed.y] || '' } } },
      scales:{
        x: baseScales(c).x,
        y:{ min:-0.4, max:3.4, grid:{color:c.grid, drawBorder:false},
          ticks:{ color:c.muted, font:{size:10}, stepSize:1, callback:v => (['Глубокий','Лёгкий','REM','Бодрств.'][v] || '') },
          border:{display:false} }
      }
    }
  });
}

function buildPhases(){
  const ctx = document.getElementById('phasesChart');
  if(!ctx) return;
  const c = themeColors();
  const s = sleepStats;
  charts.phases = new Chart(ctx,{
    type:'doughnut',
    data:{ labels: PHASE_NAMES, datasets:[{
      data:[s.pDeep, s.pLight, s.pRem, s.pAwake],
      backgroundColor:[c.deep, c.light, c.rem, c.awake],
      borderWidth:0, hoverOffset:4
    }]},
    options:{
      responsive:true, maintainAspectRatio:false, cutout:'68%',
      plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label: x => ` ${x.label}: ${x.parsed}%` } } }
    }
  });
}

function buildHeartRate(){
  const ctx = document.getElementById('hrChart');
  if(!ctx) return;
  const c = themeColors();
  charts.hr = new Chart(ctx,{
    type:'line',
    data:{ labels: CHART_DATA.hr.labels, datasets:[{
      label:'Пульс', data: CHART_DATA.hr.data, borderColor:c.accent, backgroundColor:'transparent',
      fill:false, tension:.35, borderWidth:2, pointRadius:3, pointBackgroundColor:c.accent
    }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{ x: baseScales(c).x, y: { ...baseScales(c).y, suggestedMin:50, suggestedMax:72 } } }
  });
}

function buildBreathing(){
  const ctx = document.getElementById('brChart');
  if(!ctx) return;
  const c = themeColors();
  charts.br = new Chart(ctx,{
    type:'line',
    data:{ labels: CHART_DATA.br.labels, datasets:[{
      label:'Дыхание', data: CHART_DATA.br.data, borderColor:c.teal, backgroundColor:'transparent',
      fill:false, tension:.35, borderWidth:2, pointRadius:3, pointBackgroundColor:c.teal
    }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{ x: baseScales(c).x, y: { ...baseScales(c).y, suggestedMin:10, suggestedMax:20 } } }
  });
}

function buildNoise(){
  const ctx = document.getElementById('noiseChart');
  if(!ctx) return;
  const c = themeColors();
  charts.noise = new Chart(ctx,{
    type:'bar',
    data:{ labels: CHART_DATA.noise.labels, datasets:[{
      label:'Уровень шума', data: CHART_DATA.noise.data,
      backgroundColor:[c.primary,c.primary,c.primary,c.accent,c.peach,c.primary,c.primary,c.primary],
      borderRadius:4, barThickness:18
    }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{ x: baseScales(c).x, y: { ...baseScales(c).y, suggestedMax:50 } } }
  });
}

function buildWeek(){
  const ctx = document.getElementById('weekChart');
  if(!ctx) return;
  const c = themeColors();
  charts.week = new Chart(ctx,{
    type:'bar',
    data:{ labels: CHART_DATA.week.labels, datasets:[{
      label:'Часы сна', data: CHART_DATA.week.data,
      backgroundColor:c.primary, borderRadius:5, barThickness:26
    }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{ x: baseScales(c).x, y: { ...baseScales(c).y, suggestedMax:9 } } }
  });
}

function destroyCharts(){
  Object.values(charts).forEach(c => { try{ c.destroy(); }catch(e){} });
  charts = {};
  built = {};
}

function rebuildCharts(){
  destroyCharts();
  const active = document.querySelector('.page.active');
  if(!active) return;
  ensureChartsFor(active.id.replace('page-',''));
}

function ensureChartsFor(page){
  if(page==='dashboard'){
    if(!built.hypnogram){ buildHypnogram(); built.hypnogram=true; }
    if(!built.phases){ buildPhases(); built.phases=true; }
  }
  if(page==='stats'){
    if(!built.hr){ buildHeartRate(); built.hr=true; }
    if(!built.br){ buildBreathing(); built.br=true; }
    if(!built.noise){ buildNoise(); built.noise=true; }
  }
  if(page==='profile'){
    if(!built.week){ buildWeek(); built.week=true; }
  }
  window.__chartsReady = true;
}

function initAllCharts(){ ensureChartsFor('dashboard'); }