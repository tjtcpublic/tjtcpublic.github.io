import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("アプリのルート要素が見つかりません。");
}

app.innerHTML = `
  <main class="page">
    <section class="welcome-card" aria-labelledby="welcome-title">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true">W</span>
        <span>はじめての一歩</span>
      </div>

      <p class="eyebrow">A tiny TypeScript + Vite sample</p>
      <h1 id="welcome-title">Welcome<span class="accent">.</span></h1>
      <p class="intro">
        TypeScript と Vite で作った、シンプルなサンプルページです。<br />
        ここから自由にカスタマイズしてみましょう。
      </p>

      <div class="feature-list" aria-label="このサンプルの構成">
        <span class="feature"><span class="feature-dot typescript"></span>TypeScript</span>
        <span class="feature"><span class="feature-dot vite"></span>Vite</span>
        <span class="feature"><span class="feature-dot pages"></span>GitHub Pages</span>
      </div>

      <div class="counter-panel">
        <div>
          <p class="counter-label">クリックカウンター</p>
          <p class="counter-hint">ボタンを押して試してみてください</p>
        </div>
        <button class="counter-button" type="button" aria-label="クリック回数: 0">
          <span class="counter-value" aria-live="polite">0</span>
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <p class="footer-note">小さく始めて、少しずつ育てよう。</p>
    </section>
  </main>
`;

const counterButton = app.querySelector<HTMLButtonElement>(".counter-button");
const counterValue = app.querySelector<HTMLSpanElement>(".counter-value");

if (!counterButton || !counterValue) {
  throw new Error("カウンターの要素が見つかりません。");
}

let count = 0;

counterButton.addEventListener("click", () => {
  count += 1;
  counterValue.textContent = String(count);
  counterButton.setAttribute("aria-label", `クリック回数: ${count}`);
});
