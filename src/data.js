// همه‌ی متن‌ها دو زبانه‌اند: fa (فارسی، راست‌چین) و en (انگلیسی، چپ‌چین).

export const TEXT = {
  fa: {
    dir: "rtl",
    pageTitle: "کدستان | راهت رو روشن  میکنه",
    langButton: "English",
    name: "کدستان",
    tagline: "نمی‌دونی از کجا شروع کنی؟ اول چند چالش‌ کوچک رو امتحان کن و ببین کدوم بیشتر به سلیقه ات نزدیکه!",
    questionOf: "سوال {n} از {total}",
    recommend: "پیشنهاد ما برای تو:",
    retake: "دوباره تست کن",
    pickChallenge: "یکی از چالش‌ها رو انتخاب کن",
    startChallenge: "شروع چالش",
    tryIt: "این را امتحان کردم",
    nextTask: "کار بعدی تو:",
    praise: "آفرین! 🎉",
    nextChallenge: "چالش بعدی",
    progress: "پیشرفت تو: {done} از {total}",
    saved: "پیشرفتت روی همین مرورگر ذخیره می‌شود.",
    navHome: "چالش‌ها",
    navLearn: "مسیر یادگیری",
    backHome: "برگشت به چالش‌ها",
    lockedMsg: "برای باز شدن مسیر یادگیری، هر سه چالش رو بگذرون و نوار پیشرفت رو پر کن!",
    unlockedMsg: "مسیر یادگیری باز شد! 🎉",
    openPath: "ورود به مسیر یادگیری",
    learnTitle: "مسیر یادگیری",
    learnIntro: "زبانی رو انتخاب کن که می‌خوای یادش بگیری.",
    learnLocked: "این بخش بعد از کامل کردن هر سه چالش باز می‌شه.",
    learnBack: "برگشت به مسیر یادگیری",
    notFound: "این صفحه پیدا نشد.",
  },
  en: {
    dir: "ltr",
    pageTitle: "Kodestan | Find your path",
    langButton: "فارسی",
    name: "Kodestan",
    tagline: "Not sure where to start? Try a few small challenges and see which one clicks!",
    questionOf: "Question {n} of {total}",
    recommend: "Our pick for you:",
    retake: "Take the quiz again",
    pickChallenge: "Pick a challenge",
    startChallenge: "Start challenge",
    tryIt: "I tried this!",
    nextTask: "Your next task:",
    praise: "Well done! 🎉",
    nextChallenge: "Next challenge",
    progress: "Your progress: {done} of {total}",
    saved: "Your progress is saved in this browser.",
    navHome: "Challenges",
    navLearn: "Learning path",
    backHome: "Back to challenges",
    lockedMsg: "To unlock the learning path, finish all three challenges and fill the progress bar!",
    unlockedMsg: "The learning path is unlocked! 🎉",
    openPath: "Go to the learning path",
    learnTitle: "Learning path",
    learnIntro: "Choose the language you want to learn.",
    learnLocked: "This section opens after you finish all three challenges.",
    learnBack: "Back to the learning path",
    notFound: "This page wasn't found.",
  },
};

export const QUESTIONS = [
  {
    q: { fa: "چه چیزی برات جذاب‌تره؟", en: "What excites you more?" },
    options: [
      { text: { fa: "صفحه‌های وب و دکمه‌های رنگی", en: "Web pages and colorful buttons" }, tags: ["intro"] },
      { text: { fa: "انیمیشن و بازی‌های کوچک", en: "Animations and little games" }, tags: ["fireworks"] },
      { text: { fa: "نقاشی و طراحی با دستور", en: "Drawing with commands" }, tags: ["draw"] },
    ],
  },
  {
    q: { fa: "چطور فکر کردن رو دوست داری؟", en: "How do you like to think?" },
    options: [
      { text: { fa: "منطقی و گام‌به‌گام", en: "Logical, step by step" }, tags: ["fireworks"] },
      { text: { fa: "تصویری و رنگی", en: "Visual and colorful" }, tags: ["draw"] },
      { text: { fa: "با آزمون و خطا", en: "Trial and error" }, tags: ["intro"] },
    ],
  },
  {
    q: { fa: "دوست داری نتیجه رو کی ببینی؟", en: "When do you want to see the result?" },
    options: [
      { text: { fa: "همین الان، با یک کلیک", en: "Right now, with one click" }, tags: ["intro"] },
      { text: { fa: "وقتی چند خط کد رو اجرا کنم", en: "When I run a few lines of code" }, tags: ["fireworks"] },
      { text: { fa: "وقتی یه چیز کامل ساختم", en: "When I finish something complete" }, tags: ["draw"] },
    ],
  },
];

export const PROJECTS = {
  draw: {
    icon: "🎨",
    title: { fa: "نقاشی با دستور", en: "Drawing with code" },
    summary: {
      fa: "با چند خط کد شکل بکش و ببین کدت چه تصویری می‌سازه.",
      en: "Draw shapes with a few lines of code and see the picture your code makes.",
    },
    languages: [
      {
        name: "Python",
        label: { fa: "با لاک‌پشت turtle", en: "with the turtle" },
        code: {
          fa: `import turtle

t = turtle.Turtle()
for i in range(4):
    t.forward(100)
    t.right(90)

turtle.done()`,
          en: `import turtle

t = turtle.Turtle()
for i in range(4):
    t.forward(100)
    t.right(90)

turtle.done()`,
        },
        todo: {
          fa: "حلقه را ۶ بار تکرار کن و زاویه را ۶۰ بگذار تا شش‌ضلعی بکشی.",
          en: "Repeat the loop 6 times and set the angle to 60 so you draw a hexagon.",
        },
      },
      {
        name: "JavaScript",
        label: { fa: "با canvas", en: "with canvas" },
        code: {
          fa: `const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "tomato";
ctx.fillRect(20, 20, 100, 100);`,
          en: `const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "tomato";
ctx.fillRect(20, 20, 100, 100);`,
        },
        todo: {
          fa: "یک دایره‌ی آبی با ctx.arc بکش.",
          en: "Draw a blue circle with ctx.arc.",
        },
      },
    ],
  },
  fireworks: {
    icon: "🎆",
    title: { fa: "آتش‌بازی با کد", en: "Fireworks with code" },
    summary: {
      fa: "با چند خط کد آتش‌بازی بساز و رنگ‌ها و تعدادش رو خودت تعیین کن.",
      en: "Build fireworks with a few lines of code and decide the colors and how many bursts there are.",
    },
    languages: [
      {
        name: "Python",
        label: { fa: "با turtle در IDLE", en: "with turtle in IDLE" },
        code: {
          fa: `import random
import time
import turtle

screen = turtle.Screen()
screen.bgcolor("midnight blue")
screen.tracer(0)

pen = turtle.Turtle()
pen.hideturtle()
colors = ["red", "yellow", "lime", "cyan", "violet"]

def burst(x, y):
    pen.clear()
    pen.color(random.choice(colors))
    for _ in range(12):
        pen.penup()
        pen.goto(x, y)
        pen.pendown()
        pen.setheading(random.randint(0, 359))
        pen.forward(random.randint(30, 80))
    screen.update()

for _ in range(15):
    burst(random.randint(-300, 300), random.randint(-150, 200))
    time.sleep(0.5)

turtle.done()`,
          en: `import random
import time
import turtle

screen = turtle.Screen()
screen.bgcolor("midnight blue")
screen.tracer(0)

pen = turtle.Turtle()
pen.hideturtle()
colors = ["red", "yellow", "lime", "cyan", "violet"]

def burst(x, y):
    pen.clear()
    pen.color(random.choice(colors))
    for _ in range(12):
        pen.penup()
        pen.goto(x, y)
        pen.pendown()
        pen.setheading(random.randint(0, 359))
        pen.forward(random.randint(30, 80))
    screen.update()

for _ in range(15):
    burst(random.randint(-300, 300), random.randint(-150, 200))
    time.sleep(0.5)

turtle.done()`,
        },
        todo: {
          fa: "تعداد انفجار رو از ۱۵ به ۳۰ تغییر بده و یک رنگ تازه به لیست colors اضافه کن.",
          en: "Change the number of bursts from 15 to 30 and add a new color to the colors list.",
        },
      },
      {
        name: "JavaScript",
        label: { fa: "با canvas و انیمیشن", en: "with canvas and animation" },
        code: {
          fa: `const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#b388ff"];
let sparks = [];

function burst(x, y) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;
    sparks.push({
      x: x,
      y: y,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed,
      life: 60,
      color: color,
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(10, 10, 30, 0.3)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.05) {
    burst(Math.random() * canvas.width, Math.random() * canvas.height * 0.5);
  }

  for (const s of sparks) {
    s.x += s.dx;
    s.y += s.dy;
    s.dy += 0.04;
    s.life -= 1;
    ctx.fillStyle = s.color;
    ctx.fillRect(s.x, s.y, 3, 3);
  }
  sparks = sparks.filter((s) => s.life > 0);

  requestAnimationFrame(animate);
}

ctx.fillStyle = "#0a0a1e";
ctx.fillRect(0, 0, canvas.width, canvas.height);
burst(canvas.width / 2, canvas.height / 2);
animate();`,
          en: `const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#b388ff"];
let sparks = [];

function burst(x, y) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;
    sparks.push({
      x: x,
      y: y,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed,
      life: 60,
      color: color,
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(10, 10, 30, 0.3)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.05) {
    burst(Math.random() * canvas.width, Math.random() * canvas.height * 0.5);
  }

  for (const s of sparks) {
    s.x += s.dx;
    s.y += s.dy;
    s.dy += 0.04;
    s.life -= 1;
    ctx.fillStyle = s.color;
    ctx.fillRect(s.x, s.y, 3, 3);
  }
  sparks = sparks.filter((s) => s.life > 0);

  requestAnimationFrame(animate);
}

ctx.fillStyle = "#0a0a1e";
ctx.fillRect(0, 0, canvas.width, canvas.height);
burst(canvas.width / 2, canvas.height / 2);
animate();`,
        },
        todo: {
          fa: "تعداد جرقه‌ها رو از ۴۰ به ۸۰ تغییر بده و یک رنگ تازه به آرایه‌ی colors اضافه کن.",
          en: "Change the number of sparks from 40 to 80 and add a new color to the colors array.",
        },
      },
    ],
  },
  intro: {
    icon: "🌐",
    title: { fa: "صفحه‌ی معرفی من", en: "My intro page" },
    summary: {
      fa: "یک دکمه بساز که با کلیک، متن صفحه رو عوض کند.",
      en: "Build a button that changes the text on the page when clicked.",
    },
    languages: [
      {
        name: "JavaScript",
        label: { fa: "با DOM", en: "with the DOM" },
        code: {
          fa: `const button = document.querySelector("button");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "سلام! برنامه‌نویس جدیدی اینجاست.";
});`,
          en: `const button = document.querySelector("button");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Hi! A new programmer is here.";
});`,
        },
        todo: {
          fa: "یک رنگ پس‌زمینه هم با کلیک عوض کن (style.backgroundColor).",
          en: "Also change the background color on click (style.backgroundColor).",
        },
      },
    ],
  },
};

// کلید هر درس برای ذخیره‌ی پیشرفت: "پروژه:زبان"
export const LESSON_KEYS = Object.entries(PROJECTS).flatMap(([tag, p]) =>
  p.languages.map((l) => `${tag}:${l.name}`)
);
