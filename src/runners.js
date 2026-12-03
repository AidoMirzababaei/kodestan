// نوع اجرای هر درس. کلید = "پروژه:زبان"
// mode: "js" = اجرا در پنجره‌ی پیش‌نمایش، "local" = اجرا روی کامپیوتر (IDLE یا VS Code).
const canvas = `<canvas id="c" width="400" height="260" style="border:2px solid #ddd;border-radius:12px;max-width:100%"></canvas>`;

export const RUNNERS = {
  "draw:Python": { mode: "local" },
  "draw:JavaScript": {
    mode: "js",
    preview: { fa: `<canvas id="c" width="300" height="200" style="border:2px solid #ddd;border-radius:12px"></canvas>`, en: `<canvas id="c" width="300" height="200" style="border:2px solid #ddd;border-radius:12px"></canvas>` },
  },
  "fireworks:Python": { mode: "local" },
  "fireworks:JavaScript": { mode: "js", preview: { fa: canvas, en: canvas } },
  "intro:JavaScript": {
    mode: "js",
    preview: {
      fa: `<button>بزن روم</button><p id="message">متن اینجا عوض می‌شه</p>`,
      en: `<button>Click me</button><p id="message">The text here will change</p>`,
    },
  },
};
