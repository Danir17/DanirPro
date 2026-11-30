window.MoonlightPages = window.MoonlightPages || {};

window.MoonlightPages.auth = `
<div class="auth-card">
  <div class="brand">
    <svg class="logo-mark" viewBox="0 0 24 24">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#FFC93C"/>
    </svg>
    <div>
      <h1>Moonlight</h1>
      <p>Трекер сна и умный будильник</p>
    </div>
  </div>

  <div class="tabs" data-active="login">
    <span class="tabs-indicator"></span>
    <button type="button" class="tab active" data-tab="login">Вход</button>
    <button type="button" class="tab" data-tab="register">Регистрация</button>
  </div>

  <form id="loginForm" class="form">
    <div class="field">
      <label>Email</label>
      <input type="email" id="loginEmail" placeholder="you@example.com" required>
    </div>
    <div class="field">
      <label>Пароль</label>
      <input type="password" id="loginPass" placeholder="••••••••" required>
    </div>
    <div class="row-between">
      <label class="check"><input type="checkbox"> Запомнить меня</label>
      <a href="#">Забыли пароль?</a>
    </div>
    <button class="btn primary block" type="submit">Войти</button>
    <p class="err" id="loginErr"></p>
  </form>

  <form id="registerForm" class="form hidden">
    <div class="field"><label>Имя</label><input type="text" id="regName" placeholder="Как вас зовут?" required></div>
    <div class="field"><label>Email</label><input type="email" id="regEmail" placeholder="you@example.com" required></div>
    <div class="field"><label>Пароль</label><input type="password" id="regPass" placeholder="Минимум 6 символов" required></div>
    <div class="field"><label>Повторите пароль</label><input type="password" id="regPass2" placeholder="Повторите пароль" required></div>
    <label class="check" style="font-size:12.5px;color:var(--muted)">
      <input type="checkbox" required> Согласен с условиями использования
    </label>
    <button class="btn primary block" type="submit">Создать аккаунт</button>
    <p class="err" id="regErr"></p>
  </form>

  <p class="hint" style="margin-top:16px">Демо-режим: введите любые данные для входа</p>
</div>
`;