const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("アプリのルート要素が見つかりません。");
}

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
