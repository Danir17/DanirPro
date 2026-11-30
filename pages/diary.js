window.MoonlightPages = window.MoonlightPages || {};

window.MoonlightPages.diary = `
<section id="page-diary" class="page">
  <div class="page-head">
    <h2>Дневник сна</h2>
    <p>Ваши записи и наблюдения</p>
  </div>

  <div class="grid grid-dash">
    <div class="card">
      <div class="card-head">
        <div><h3>Добавить запись</h3><div class="sub">Как вы спали сегодня?</div></div>
      </div>
      <form id="diaryForm" class="form">
        <div class="field">
          <label>Дата</label>
          <input type="date" id="diaryDate" required>
        </div>
        <div class="field">
          <label>Заметка (Markdown)</label>
          <textarea id="diaryText" rows="5" placeholder="# Хороший сон&#10;&#10;Засыпал быстро, **просыпался** один раз.&#10;&#10;- Лёг спать в 23:00&#10;- Без кофеина после обеда"></textarea>
          <div class="hint-inline">
            Поддерживается Markdown: <code># заголовок</code>, <code>**жирный**</code>, <code>*курсив*</code>, <code>- список</code>, <code>[ссылка](url)</code>, <code>&#96;код&#96;</code>
          </div>
        </div>
        <div class="field">
          <label>Самочувствие</label>
          <select id="diaryMood">
            <option value="good">Отличное</option>
            <option value="mid">Среднее</option>
            <option value="bad">Плохое</option>
          </select>
        </div>
        <button class="btn primary" type="submit">Сохранить запись</button>
      </form>
    </div>

    <div class="card">
      <div class="card-head">
        <div><h3>Мои записи</h3><div class="sub"><span id="diaryCount">0</span> записей</div></div>
        <div class="diary-toolbar">
          <button type="button" class="btn ghost sm" id="importBtn" title="Импортировать одну запись из .md">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Импорт .md
          </button>
          <input type="file" id="importFile" accept=".md,.markdown,text/markdown,text/plain" style="display:none">
        </div>
      </div>
      <div id="diaryList"></div>
    </div>
  </div>
</section>
`;