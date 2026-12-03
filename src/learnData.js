// مسیر یادگیری: هر زبان سه سطح و هر سطح چند درس دارد.
// درس‌های پایتون روی کامپیوتر اجرا می‌شوند (IDLE یا VS Code)؛ درس‌های جاوااسکریپت همین‌جا اجرا می‌شوند.

export const LEARN = {
  python: {
    icon: "🐍",
    name: { fa: "پایتون", en: "Python" },
    mode: "local",
    levels: [
      {
        name: { fa: "⭐ مبتدی", en: "⭐ Beginner" },
        lessons: [
          {
            title: { fa: "متغیر و چاپ کردن", en: "Variables and printing" },
            explain: {
              fa: "متغیر مثل یک جعبه است که یک مقدار را نگه می‌دارد. با print می‌توانی آن را نشان بدهی.",
              en: "A variable is a box that holds a value. Use print to show it.",
            },
            code: `name = "Aida"
age = 12
print("Hi", name)
print("Next year you will be", age + 1)`,
          },
          {
            title: { fa: "حلقه‌ی for", en: "The for loop" },
            explain: {
              fa: "با حلقه می‌توانی یک کار را چند بار تکرار کنی، بدون اینکه یک خط را چند بار بنویسی.",
              en: "A loop repeats a task without writing the same line many times.",
            },
            code: `for i in range(5):
    print("Step", i)`,
          },
        ],
      },
      {
        name: { fa: "⭐⭐ متوسط", en: "⭐⭐ Intermediate" },
        lessons: [
          {
            title: { fa: "تابع", en: "Functions" },
            explain: {
              fa: "تابع یک بخش از کد است که می‌توانی هر بار با یک ورودی صدایش بزنی.",
              en: "A function is a block of code you can call again and again with different inputs.",
            },
            code: `def greet(name):
    return "Hello " + name

print(greet("Aida"))
print(greet("Ailin"))`,
          },
          {
            title: { fa: "لیست‌ها", en: "Lists" },
            explain: {
              fa: "لیست چند مقدار را کنار هم نگه می‌دارد. با حلقه می‌توانی همه‌ی آن‌ها را بخوانی.",
              en: "A list keeps several values together. A loop lets you read each one.",
            },
            code: `colors = ["red", "blue", "green"]
for color in colors:
    print("I like", color)`,
          },
        ],
      },
      {
        name: { fa: "⭐⭐⭐ پیشرفته", en: "⭐⭐⭐ Advanced" },
        lessons: [
          {
            title: { fa: "کلاس و شیء", en: "Classes and objects" },
            explain: {
              fa: "کلاس قالبی است برای ساختن شیء‌ها. هر شیء داده‌ی خودش را دارد و کارهایی هم انجام می‌دهد.",
              en: "A class is a template for making objects. Each object keeps its own data and can do actions.",
            },
            code: `class Ball:
    def __init__(self, x):
        self.x = x

    def move(self):
        self.x += 5
        return self.x

ball = Ball(0)
print(ball.move(), ball.move())`,
          },
          {
            title: { fa: "مدیریت خطا", en: "Handling errors" },
            explain: {
              fa: "وقتی کد خطا می‌دهد، با try و except مانع از از کار افتادن برنامه میشویم بجاش پیام مناسب نشان داده می‌شود.",
              en: "With try and except, a program can handle an error and show a helpful message instead of crashing.",
            },
            code: `try:
    number = int("ten")
except ValueError:
    print("That is not a number!")`,
          },
        ],
      },
    ],
  },
  javascript: {
    icon: "⚡",
    name: { fa: "جاوااسکریپت", en: "JavaScript" },
    mode: "js",
    levels: [
      {
        name: { fa: "⭐ مبتدی", en: "⭐ Beginner" },
        lessons: [
          {
            title: { fa: "متغیر و نوشتن در صفحه", en: "Variables and writing to the page" },
            explain: {
              fa: "با const یک مقدار ثابت می‌سازی و با innerHTML آن را در صفحه نشان می‌دهی. دکمه‌ی اجرا را بزن!",
              en: "Use const to store a value and innerHTML to show it on the page. Press Run!",
            },
            code: `const name = "Aida";
document.body.innerHTML += "<p>Hi " + name + "!</p>";`,
          },
          {
            title: { fa: "دکمه و رویداد کلیک", en: "Buttons and click events" },
            explain: {
              fa: "با addEventListener می‌توانی بگویی وقتی کاربر دکمه را کلیک کرد چه کاری انجام شود.",
              en: "addEventListener tells the browser what to do when someone clicks a button.",
            },
            preview: `<button id="b">Click me</button>`,
            code: `document.getElementById("b").addEventListener("click", () => {
  document.body.insertAdjacentHTML("beforeend", "<p>Clicked!</p>");
});`,
          },
        ],
      },
      {
        name: { fa: "⭐⭐ متوسط", en: "⭐⭐ Intermediate" },
        lessons: [
          {
            title: { fa: "تابع و فلش", en: "Functions and arrows" },
            explain: {
              fa: "تابع‌ها کارهای تکراری را ساده می‌کنند. تابع فلشی یک روش کوتاه‌تر برای نوشتن تابع است.",
              en: "Functions make repeated work simple. Arrow functions are a shorter way to write them.",
            },
            code: `const greet = (name) => "Hello " + name;

document.body.innerHTML += "<p>" + greet("Ida") + "</p>";`,
          },
          {
            title: { fa: "آرایه و map", en: "Arrays and map" },
            explain: {
              fa: "map روی هر عضو آرایه یک کار انجام می‌دهد و یک آرایه‌ی جدید برمی‌گرداند.",
              en: "map runs a task on every item of an array and gives you a new array.",
            },
            code: `const numbers = [1, 2, 3];
const doubled = numbers.map((n) => n * 2);

document.body.innerHTML += "<p>" + doubled.join(", ") + "</p>";`,
          },
        ],
      },
      {
        name: { fa: "⭐⭐⭐ پیشرفته", en: "⭐⭐⭐ Advanced" },
        lessons: [
          {
            title: { fa: "انیمیشن با کلاس", en: "Animation with a class" },
            explain: {
              fa: "با requestAnimationFrame هر فریم را به‌روز می‌کنی تا توپ حرکت کند. عدد سرعت را عوض کن!",
              en: "requestAnimationFrame updates every frame so the ball moves. Change the speed and see what happens!",
            },
            preview: `<canvas id="c" width="300" height="160" style="border:2px solid #ddd;border-radius:12px;max-width:100%"></canvas>`,
            code: `const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

class Ball {
  constructor(color) {
    this.color = color;
    this.x = 0;
    this.y = 80;
  }
  move() {
    this.x += 2;
    if (this.x > canvas.width) this.x = 0;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 20, 0, Math.PI * 2);
    ctx.fill();
  }
}

const ball = new Ball("tomato");

function frame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ball.move();
  ball.draw();
  requestAnimationFrame(frame);
}

frame();`,
          },
          {
            title: { fa: "async و await", en: "async and await" },
            explain: {
              fa: "با async و await می‌توانی منتظر یک کار زمان‌بر بمانی، بدون اینکه صفحه قفل شود.",
              en: "async and await let you wait for a slow task without freezing the page.",
            },
            code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

(async () => {
  document.body.insertAdjacentHTML("beforeend", "<p>Loading...</p>");
  await wait(1000);
  document.body.insertAdjacentHTML("beforeend", "<p>Done!</p>");
})();`,
          },
        ],
      },
    ],
  },
};

// زبان PHP
LEARN.php = {
  icon: "🐘",
  name: { fa: "PHP", en: "PHP" },
  mode: "local",
  note: {
    fa: "این درس را در ترمینال اجرا کن: اول PHP را از php.net نصب کن، کد را در فایلی با پسوند .php ذخیره کن و بزن: php نام_فایل.php",
    en: "Run this lesson in a terminal: install PHP from php.net, save the code in a file ending in .php, then run: php yourfile.php",
  },
  levels: [
    {
      name: { fa: "⭐ مبتدی", en: "⭐ Beginner" },
      lessons: [
        {
          title: { fa: "متغیر و echo", en: "Variables and echo" },
          explain: {
            fa: "در PHP متغیرها با علامت $ شروع می‌شوند و با echo نشان داده می‌شوند.",
            en: "In PHP, variables start with $ and echo shows them.",
          },
          code: `<?php
$name = "Ida";
$age = 12;
echo "Hi " . $name . "\\n";
echo "Next year you will be " . ($age + 1) . "\\n";`,
        },
        {
          title: { fa: "حلقه‌ی for", en: "The for loop" },
          explain: {
            fa: "حلقه‌ی for یک کار را چند بار تکرار می‌کند.",
            en: "The for loop repeats a task several times.",
          },
          code: `<?php
for ($i = 1; $i <= 5; $i++) {
    echo "Step $i\\n";
}`,
        },
      ],
    },
    {
      name: { fa: "⭐⭐ متوسط", en: "⭐⭐ Intermediate" },
      lessons: [
        {
          title: { fa: "تابع", en: "Functions" },
          explain: {
            fa: "تابع با کلمه‌ی function ساخته می‌شود و با return یک مقدار برمی‌گرداند.",
            en: "A function is made with the word function and returns a value with return.",
          },
          code: `<?php
function greet($name) {
    return "Hello " . $name;
}

echo greet("Ida") . "\\n";
echo greet("Sara") . "\\n";`,
        },
        {
          title: { fa: "آرایه", en: "Arrays" },
          explain: {
            fa: "آرایه چند مقدار را کنار هم نگه می‌دارد و foreach همه‌ی آن‌ها را می‌خواند.",
            en: "An array holds several values, and foreach reads each one.",
          },
          code: `<?php
$colors = ["red", "blue", "green"];
foreach ($colors as $color) {
    echo "I like $color\\n";
}`,
        },
      ],
    },
    {
      name: { fa: "⭐⭐⭐ پیشرفته", en: "⭐⭐⭐ Advanced" },
      lessons: [
        {
          title: { fa: "کلاس و شیء", en: "Classes and objects" },
          explain: {
            fa: "کلاس قالب شیء‌هاست. هر شیء داده‌ی خودش را دارد و متدها کارها را انجام می‌دهند.",
            en: "A class is a template for objects. Each object has its own data, and methods do the work.",
          },
          code: `<?php
class Ball {
    public $x = 0;

    public function move() {
        $this->x += 5;
        return $this->x;
    }
}

$ball = new Ball();
echo $ball->move() . " " . $ball->move() . "\\n";`,
        },
        {
          title: { fa: "مدیریت خطا", en: "Handling errors" },
          explain: {
            fa: "با try و catch می‌توانی خطا را بگیری و پیام مناسب نشان دهی.",
            en: "With try and catch you can catch an error and show a helpful message.",
          },
          code: `<?php
try {
    throw new Exception("That is not a number!");
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\\n";
}`,
        },
      ],
    },
  ],
};

// قدم‌های بعدی هر مسیر
LEARN.python.next = [
  { fa: "بازی با pygame", en: "Games with pygame" },
  { fa: "تحلیل داده با pandas", en: "Data analysis with pandas" },
  { fa: "وب‌سایت با Flask یا Django", en: "Websites with Flask or Django" },
  { fa: "هوش مصنوعی و یادگیری ماشین", en: "AI and machine learning" },
];
LEARN.javascript.next = [
  { fa: "رابط کاربری با React", en: "User interfaces with React" },
  { fa: "سرور با Node.js", en: "Servers with Node.js" },
  { fa: "برنامه‌ی موبایل با React Native", en: "Mobile apps with React Native" },
];
LEARN.php.next = [
  { fa: "وب‌سایت‌های پویا و فرم‌ها", en: "Dynamic websites and forms" },
  { fa: "پایگاه داده با MySQL", en: "Databases with MySQL" },
  { fa: "چارچوب Laravel", en: "The Laravel framework" },
];

// کلید پیشرفت هر درس مسیر یادگیری
export function learnKey(language, li, i) {
  return `learn:${language}:${li}:${i}`;
}

export const LEARN_KEYS = Object.entries(LEARN).flatMap(([language, path]) =>
  path.levels.flatMap((level, li) => level.lessons.map((_, i) => learnKey(language, li, i)))
);
