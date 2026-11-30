/* =====================================================
   EXCEL EXPORT / IMPORT
   ===================================================== */
function normalizeTimeCell(val){
  if(val instanceof Date){
    return `${String(val.getHours()).padStart(2,'0')}:${String(val.getMinutes()).padStart(2,'0')}`;
  }
  if(typeof val === 'number' && val >= 0 && val < 1){
    const totalMin = Math.round(val * 24 * 60);
    const h = String(Math.floor(totalMin / 60) % 24).padStart(2, '0');
    const m = String(totalMin % 60).padStart(2, '0');
    return `${h}:${m}`;
  }
  const str = String(val || '').trim();
  if(/^\d{1,2}:\d{2}$/.test(str)){
    const [h, m] = str.split(':');
    return `${h.padStart(2,'0')}:${m}`;
  }
  return str;
}

async function collectChartImages(){
  const pages = document.querySelectorAll('.page');
  const savedStyles = [];
  pages.forEach(p => {
    savedStyles.push({ el: p, display: p.style.display, position: p.style.position, top: p.style.top, left: p.style.left, width: p.style.width, zIndex: p.style.zIndex });
    p.style.display = 'block';
    p.style.position = 'fixed';
    p.style.top = '-99999px';
    p.style.left = '0';
    p.style.width = '1200px';
    p.style.zIndex = '-1';
  });

  try{
    ensureChartsFor('dashboard');
    ensureChartsFor('stats');
    ensureChartsFor('profile');

    await new Promise(r => setTimeout(r, 400));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    const images = {};
    for(const [key, chart] of Object.entries(charts)){
      if(!chart || !chart.canvas) continue;
      try{ images[key] = chart.toBase64Image('image/png', 1); }
      catch(err){ console.warn('Chart image failed:', key, err); }
    }
    return images;
  } finally {
    savedStyles.forEach(({ el, display, position, top, left, width, zIndex }) => {
      el.style.display = display || '';
      el.style.position = position || '';
      el.style.top = top || '';
      el.style.left = left || '';
      el.style.width = width || '';
      el.style.zIndex = zIndex || '';
    });
  }
}

async function exportToExcel(){
  if(typeof ExcelJS === 'undefined'){ showToast('Excel-библиотека не загрузилась', 'error'); return; }
  const exportBtn = document.getElementById('exportExcelBtn');
  const originalText = exportBtn.innerHTML;
  exportBtn.disabled = true;
  exportBtn.innerHTML = '⏳ Собираю графики…';

  try{
    const images = await collectChartImages();
    const wb = new ExcelJS.Workbook();
    wb.creator = 'Moonlight';
    wb.created = new Date();

    const headerFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2A4BFF' } };
    const headerFont = { bold: true, color: { argb: 'FFFFFFFF' }, size: 12 };
    const subFont    = { italic: true, color: { argb: 'FF4A5674' } };

    const wsStats = wb.addWorksheet('Статистика');
    wsStats.columns = [
      { header: 'Параметр', key: 'label', width: 30 },
      { header: 'Значение', key: 'value', width: 26 },
      { header: 'ID',       key: 'id',    width: 16 }
    ];
    wsStats.getRow(1).font = headerFont;
    wsStats.getRow(1).fill = headerFill;
    wsStats.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };
    wsStats.views = [{ state: 'frozen', ySplit: 1 }];

    const statRows = [
      ['Оценка сна (0–100)', sleepStats.score, 'score'],
      ['Часы сна', sleepStats.hours, 'hours'],
      ['Минуты сна', sleepStats.mins, 'mins'],
      ['Пульс покоя (уд/мин)', sleepStats.pulse, 'pulse'],
      ['Дыхание (/мин)', sleepStats.breath, 'breath'],
      ['Глубокий сон (мин)', sleepStats.deepMins, 'deepMins'],
      ['Латентность (мин)', sleepStats.latency, 'latency'],
      ['Эффективность (%)', sleepStats.eff, 'eff'],
      ['Засыпание', sleepStats.fall, 'fall'],
      ['Пробуждение', sleepStats.wake, 'wake'],
      ['Глубокий %', sleepStats.pDeep, 'pDeep'],
      ['Лёгкий %', sleepStats.pLight, 'pLight'],
      ['REM %', sleepStats.pRem, 'pRem'],
      ['Бодрствование %', sleepStats.pAwake, 'pAwake'],
      ['Средний сон за неделю', sleepStats.avgWeek, 'avgWeek'],
      ['Средняя оценка', sleepStats.avgScore, 'avgScore'],
      ['Лучшая ночь', sleepStats.best, 'best'],
      ['Регулярность (%)', sleepStats.reg, 'reg']
    ];
    statRows.forEach(([label, value, id]) => {
      const row = wsStats.addRow({ label, value, id });
      row.getCell(3).font = { color: { argb: 'FFA0A8BC' }, size: 10 };
    });

    const chartSheets = [
      { key: 'hypnogram', title: 'Гипнограмма', desc: 'Фазы сна за ночь (0 = Глубокий, 1 = Лёгкий, 2 = REM, 3 = Бодрствование)',
        headers: ['Время', 'Фаза'],
        dataFn: () => CHART_DATA.hypnogram.labels.map((label, i) => [label, PHASE_NAMES[CHART_DATA.hypnogram.data[i]] || '']) },
      { key: 'phases', title: 'Фазы сна', desc: 'Распределение фаз за ночь (в процентах)',
        headers: ['Фаза', 'Процент, %'],
        dataFn: () => PHASE_NAMES.map((name, i) => [name, [sleepStats.pDeep, sleepStats.pLight, sleepStats.pRem, sleepStats.pAwake][i]]) },
      { key: 'hr', title: 'Пульс во сне', desc: 'Пульс по часам, уд/мин',
        headers: ['Время', 'Пульс'],
        dataFn: () => CHART_DATA.hr.labels.map((label, i) => [label, CHART_DATA.hr.data[i]]) },
      { key: 'br', title: 'Дыхание', desc: 'Частота дыхания по часам, /мин',
        headers: ['Время', 'Дыхание'],
        dataFn: () => CHART_DATA.br.labels.map((label, i) => [label, CHART_DATA.br.data[i]]) },
      { key: 'noise', title: 'Ночные звуки', desc: 'Уровень шума по часам (условные единицы)',
        headers: ['Время', 'Уровень'],
        dataFn: () => CHART_DATA.noise.labels.map((label, i) => [label, CHART_DATA.noise.data[i]]) },
      { key: 'week', title: 'Сон за неделю', desc: 'Продолжительность сна, часы',
        headers: ['День', 'Часы'],
        dataFn: () => CHART_DATA.week.labels.map((label, i) => [label, CHART_DATA.week.data[i]]) }
    ];

    for(const { key, title, desc, headers, dataFn } of chartSheets){
      const ws = wb.addWorksheet(title);
      ws.columns = headers.map(h => ({ header: h, key: h, width: 20 }));
      ws.getRow(1).font = headerFont;
      ws.getRow(1).fill = headerFill;
      ws.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };
      dataFn().forEach(r => ws.addRow(r));

      const descRow = ws.addRow([desc]);
      descRow.font = subFont;
      ws.mergeCells(`A${descRow.number}:${String.fromCharCode(64 + headers.length)}${descRow.number}`);

      if(images[key]){
        const imageId = wb.addImage({ base64: images[key], extension: 'png' });
        ws.addImage(imageId, { tl: { col: 0, row: descRow.number + 1 }, ext: { width: 620, height: 340 } });
      }
    }

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `moonlight-export-${new Date().toISOString().slice(0,10)}.xlsx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Экспорт: статистика + ' + Object.keys(images).length + ' графиков');
  } catch(err){
    console.error(err);
    showToast('Ошибка экспорта: ' + err.message, 'error');
  } finally {
    exportBtn.disabled = false;
    exportBtn.innerHTML = originalText;
  }
}

async function handleImportExcel(e){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  if(typeof ExcelJS === 'undefined'){ showToast('Excel-библиотека не загрузилась', 'error'); e.target.value=''; return; }
  try{
    const buf = await file.arrayBuffer();
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buf);
    const statsSheet = wb.getWorksheet('Статистика');
    if(!statsSheet){ showToast('Лист «Статистика» не найден в файле', 'error'); e.target.value=''; return; }
    let updated = 0;
    const allowedKeys = Object.keys(DEFAULT_STATS);
    statsSheet.eachRow((row, rowNumber) => {
      if(rowNumber === 1) return;
      const idCell = row.getCell(3);
      let idVal = idCell.value;
      if(idVal && typeof idVal === 'object' && 'result' in idVal) idVal = idVal.result;
      const id = String(idVal == null ? '' : idVal).trim();
      if(!allowedKeys.includes(id)) return;
      const rawValue = row.getCell(2).value;
      let value = rawValue;
      if(value && typeof value === 'object' && 'result' in value) value = value.result;
      const def = DEFAULT_STATS[id];
      if(typeof def === 'number'){
        const num = typeof value === 'number' ? value : parseFloat(String(value).replace(',', '.'));
        if(isNaN(num)) return;
        sleepStats[id] = Math.round(num);
      } else if(id === 'fall' || id === 'wake'){
        sleepStats[id] = normalizeTimeCell(value);
      } else {
        sleepStats[id] = String(value == null ? '' : value);
      }
      updated++;
    });
    if(updated === 0){ showToast('В файле нет данных для импорта', 'error'); e.target.value=''; return; }
    fillDevInputs();
    renderStats();
    try{ localStorage.setItem('moonlight-stats', JSON.stringify(sleepStats)); }catch(e){}
    if(window.__chartsReady) rebuildCharts();
    showToast('Импортировано параметров: ' + updated);
  } catch(err){
    console.error(err);
    showToast('Ошибка чтения Excel-файла: ' + err.message, 'error');
  }
  e.target.value = '';
}