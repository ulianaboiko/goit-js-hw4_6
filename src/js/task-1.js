import { error, success, defaults } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

defaults.styling = "brighttheme";

const keys = ["a", "v", "f", "r", "u", "b", "l", "k", "s", "w"];
let currentKeyIndex = 0;

const currentKey = document.querySelector("#key");

const startNewGame = () => {
  currentKeyIndex = Math.floor(Math.random() * keys.length);
  currentKey.textContent = keys[currentKeyIndex];
  success({
    text: "Нова гра почалася! Натисни правильну клавішу.",
    delay: 1000,
  });
};

const handleKey = (event) => {
  if (event.key === keys[currentKeyIndex]) {
    currentKeyIndex = Math.floor(Math.random() * keys.length);
    currentKey.textContent = keys[currentKeyIndex];
    success({
      text: "Правильно! Натисни наступну клавішу.",
      delay: 1000,
    });
  } else {
    error({
      text: `Ви натиснули неправильну клавішу, потрібно було натиснути ${keys[currentKeyIndex]}`,
      delay: 1000,
    });
  }
};

document.addEventListener("keydown", handleKey);

document.addEventListener("keypress", (event) => {
  event.preventDefault();
});

document.querySelector("#newGame").addEventListener("click", startNewGame);

startNewGame();
