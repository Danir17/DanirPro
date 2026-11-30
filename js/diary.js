/* =====================================================
   ДНЕВНИК СНА
   ===================================================== */
const MOOD_LABELS = { good:'Отличное', mid:'Среднее', bad:'Плохое' };
const MOOD_TO_CODE = { 'Отличное':'good', 'Среднее':'mid', 'Плохое':'bad' };
const MONTHS_SHORT = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];

let diaryEntries = [];

function uid(){ return 'e_' + Date.now() + '_' + Math.random().toString(36).slice(2,7); }

function isoDaysAgo(n){
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0,10);
}

function loadDiary(){
  try{
    const raw = localStorage.getItem('moonlight-diary');
    if(raw){
      const parsed = JSON.parse(raw);
      if(Array.isArray(parsed)){
        diaryEntries = parsed.filter(e => e && e.date && typeof e.text === 'string');
        return;
      }
    }
  }catch(e){}
  diaryEntries = [
    { id: uid(), date: isoDaysAgo(2), mood: 'good', text: '# Спокойный сон\n\n**Отличная** ночь. Засыпал быстро, просыпался один раз.' },
    { id: uid(), date: isoDaysAgo(3), mood: 'mid',  text: '# Поздний кофеин\n\nВыпил кофе после 18:00 — засыпал *дольше обычного*.' },
    { id: uid(), date: isoDaysAgo(4), mood: 'good', text: '# Тренировка вечером\n\nСон был глубоким, восстановление ощущается лучше:\n\n- пульс в норме\n- проснулся бодрым' }
  ];
}
function saveDiary(){
  try{ localStorage.setItem('moonlight-diary', JSON.stringify(diaryEntries)); }catch(e){}
}

function entryTitle(text){
  const firstLine = String(text).split('\n').find(l => l.trim());
  if(!firstLine) return 'Запись';
  const m = firstLine.match(/^#{1,3}\s+(.+)/);
  return (m ? m[1] : firstLine).slice(0, 80);
}

function renderEntry(e){
  const d = new Date(e.date + 'T00:00:00');
  const day = isNaN(d) ? '?' : d.getDate();
  const month = isNaN(d) ? '' : MONTHS_SHORT[d.getMonth()];
  const mood = MOOD_LABELS[e.mood] ? e.mood : 'mid';
  return `
    <div class="entry" data-id="${e.id}">
      <div class="date"><b>${day}</b>${month}</div>
      <div class="body">
        <h4>${escapeHtml(entryTitle(e.text))}</h4>
        <div class="md">${renderMarkdown(e.text)}</div>
        <span class="mood ${mood}">${MOOD_LABELS[mood]}</span>
      </div>
      <div class="entry-actions">
        <button class="entry-action download" data-download="${e.id}" title="Скачать .md">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </button>
        <button class="entry-action delete" data-del="${e.id}" title="Удалить">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
        </button>
      </div>
    </div>`;
}

function renderDiary(){
  const list = document.getElementById('diaryList');
  const count = document.getElementById('diaryCount');
  if(!list) return;
  if(!diaryEntries.length){
    list.innerHTML = '<div style="padding:24px 8px;text-align:center;color:var(--muted);font-size:13px">Пока нет записей. Добавьте первую или импортируйте .md файл.</div>';
  } else {
    const sorted = [...diaryEntries].sort((a,b)=> (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    list.innerHTML = sorted.map(renderEntry).join('');
  }
  if(count) count.textContent = diaryEntries.length;
}

function addEntry(date, mood, text){
  diaryEntries.push({ id: uid(), date, mood, text });
  saveDiary();
  renderDiary();
}

function deleteEntry(id){
  diaryEntries = diaryEntries.filter(e => e.id !== id);
  saveDiary();
  renderDiary();
}

function safeFilename(s){
  return String(s)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s\-_]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50) || 'entry';
}

function buildEntryMd(entry){
  const mood = entry.mood || 'mid';
  return `---
date: ${entry.date}
mood: ${mood}
---

${String(entry.text).replace(/\s+$/, '')}
`;
}

function downloadSingleEntry(entry){
  const md = buildEntryMd(entry);
  const title = entryTitle(entry.text);
  const fname = `${entry.date}-${safeFilename(title)}.md`;
  downloadBlob(md, fname);
  showToast('Файл сохранён: ' + fname);
}

function downloadBlob(content, filename, mime='text/markdown;charset=utf-8'){
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(()=> URL.revokeObjectURL(url), 1500);
}

function handleDiarySubmit(e){
  e.preventDefault();
  const dateVal = document.getElementById('diaryDate').value;
  const text = document.getElementById('diaryText').value;
  const mood = document.getElementById('diaryMood').value;
  if(!dateVal || !text.trim()){ showToast('Введите дату и текст', 'error'); return; }
  addEntry(dateVal, mood, text);
  e.target.reset();
  document.getElementById('diaryDate').valueAsDate = new Date();
  showToast('Запись добавлена');
}

function parseOneMd(text){
  const src = String(text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  let date = new Date().toISOString().slice(0,10);
  let mood = 'mid';
  let content = src;

  const fm = src.match(/^\s*---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if(fm){
    const meta = fm[1];
    content = fm[2];
    const dateM = meta.match(/^\s*date\s*:\s*(\d{4}-\d{2}-\d{2})\s*$/mi);
    if(dateM) date = dateM[1];
    const moodM = meta.match(/^\s*mood\s*:\s*(good|mid|bad)\s*$/mi);
    if(moodM) mood = moodM[1].toLowerCase();
  } else {
    const dm = src.match(/^\s*Дата\s*:\s*(\d{4}-\d{2}-\d{2})\s*$/mi);
    if(dm) date = dm[1];
    const mm = src.match(/^\s*Самочувствие\s*:\s*(Отличное|Среднее|Плохое)\s*$/mi);
    if(mm) mood = MOOD_TO_CODE[mm[1]] || 'mid';
    if(dm || mm){
      content = src
        .replace(/^\s*Дата\s*:\s*\d{4}-\d{2}-\d{2}\s*$/mi, '')
        .replace(/^\s*Самочувствие\s*:\s*\S+\s*$/mi, '')
        .replace(/^\s*---\s*$/m, '')
        .replace(/^\s*\n/, '');
    }
  }
  return { date, mood, text: content.replace(/\s+$/, '') };
}

async function handleImportMd(e){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  try{
    const text = await file.text();
    const parsed = parseOneMd(text);
    if(!parsed.text.trim()){ showToast('Файл пуст или не распознан', 'error'); e.target.value = ''; return; }
    const dup = diaryEntries.some(d => d.date === parsed.date && d.text.trim() === parsed.text.trim());
    if(dup){ showToast('Такая запись уже есть в дневнике', 'error'); e.target.value = ''; return; }
    diaryEntries.push({ id: uid(), date: parsed.date, mood: parsed.mood, text: parsed.text });
    saveDiary();
    renderDiary();
    showToast('Запись импортирована (' + parsed.date + ')');
  } catch(err){
    showToast('Ошибка чтения файла', 'error');
  }
  e.target.value = '';
}

function initDiary(){
  loadDiary();
  renderDiary();
  const dd = document.getElementById('diaryDate');
  if(dd) dd.valueAsDate = new Date();
}