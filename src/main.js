import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <main class="page">
    <section class="card" aria-labelledby="form-title">
      <p class="eyebrow">Node.js + Vite</p>
      <h1 id="form-title">Базовий сайт з формою</h1>
      <p class="subtitle">Проєкт зібраний заново на Vite і готовий до подальшого розвитку.</p>

      <form class="auth-form">
        <label>
          <span>Ім'я</span>
          <input type="text" name="name" placeholder="Введіть ваше ім'я" />
        </label>

        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="name@example.com" />
        </label>

        <label>
          <span>Пароль</span>
          <input type="password" name="password" placeholder="••••••••" />
        </label>

        <button type="submit">Надіслати</button>
      </form>
    </section>
  </main>
`;

app.querySelector('.auth-form').addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Форму відправлено');
});
