// بخش «ساخته‌شده با کدستان» و «این زبان‌ها کجا استفاده می‌شوند؟»
// پروژه‌های واقعی بچه‌ها را با اجازه‌ی آن‌ها اینجا اضافه کن: title, author, language, to (یا link) و در صورت داشتن image.

export const SECTION_TEXT = {
  fa: {
    statsChallenges: "چالش",
    statsLanguages: "زبان برنامه‌نویسی",
    statsLessons: "درس",
    statsCost: "هزینه",
    costValue: "رایگان",
    famousTitle: "این زبان‌ها کجا استفاده می‌شوند؟",
    famousIntro: "شرکت‌های بزرگ دنیا با همین زبان‌ها سایت و برنامه می‌سازند. اسم هر سایت را بزن تا ببینی.",
    famousNote: "این اطلاعات عمومی است. برای جزئیات بیشتر، خود سایت یا منبع رسمی شرکت را ببین.",
    showcaseTitle: "ساخته‌شده با کدستان",
    showcaseIntro: "نمونه‌هایی از کارهایی که بعد از هر چالش می‌توانی بسازی.",
    buildIt: "ساخت این پروژه",
    marquee: ["Python", "JavaScript", "PHP", "کد بنویس", "امتحان کن", "بساز و ببین", "کنجکاو باش"],
  },
  en: {
    statsChallenges: "challenges",
    statsLanguages: "programming languages",
    statsLessons: "lessons",
    statsCost: "cost",
    costValue: "Free",
    famousTitle: "Where are these languages used?",
    famousIntro: "Big companies around the world build websites and apps with these languages. Tap a name to visit the site.",
    famousNote: "This is general information. For details, visit the company's own site or official source.",
    showcaseTitle: "Built with Kodestan",
    showcaseIntro: "Examples of what you can build after each challenge.",
    buildIt: "Build this project",
    marquee: ["Python", "JavaScript", "PHP", "Write code", "Try it", "Build and see", "Stay curious"],
  },
};

export const FAMOUS = {
  python: {
    name: { fa: "پایتون", en: "Python" },
    sites: [
      { name: "Instagram", url: "https://instagram.com", use: { fa: "بخش سرور با Django، یک چارچوب پایتون", en: "Server side, built with Django, a Python framework" } },
      { name: "Spotify", url: "https://spotify.com", use: { fa: "تحلیل داده و سرویس‌های پشت صحنه با پایتون", en: "Data analysis and back-end services in Python" } },
      { name: "Dropbox", url: "https://dropbox.com", use: { fa: "بخش زیادی از سرور با پایتون نوشته شده", en: "A large part of its server code is written in Python" } },
    ],
  },
  javascript: {
    name: { fa: "جاوااسکریپت", en: "JavaScript" },
    sites: [
      { name: "Netflix", url: "https://netflix.com", use: { fa: "رابط کاربری وب با React", en: "Web interface built with React" } },
      { name: "Discord", url: "https://discord.com", use: { fa: "رابط کاربری با React و JavaScript", en: "Interface built with React and JavaScript" } },
      { name: "Airbnb", url: "https://airbnb.com", use: { fa: "بخش‌هایی از رابط کاربری با React", en: "Parts of its interface built with React" } },
    ],
  },
  php: {
    name: { fa: "PHP", en: "PHP" },
    sites: [
      { name: "Wikipedia", url: "https://wikipedia.org", use: { fa: "نرم‌افزار MediaWiki که ویکی‌پدیا روی آن اجرا می‌شود با PHP نوشته شده", en: "MediaWiki, the software behind Wikipedia, is written in PHP" } },
      { name: "Facebook", url: "https://facebook.com", use: { fa: "نسخه‌ی اولیه‌ی فیس‌بوک با PHP نوشته شده بود", en: "Facebook's early versions were written in PHP" } },
    ],
  },
};

export const SHOWCASE = [
  {
    title: { fa: "آتش‌بازی با canvas", en: "Fireworks with canvas" },
    author: { fa: "تیم کدستان", en: "Kodestan team" },
    language: "JavaScript",
    to: "/challenge/fireworks",
  },
  {
    title: { fa: "نقاشی با turtle", en: "Drawing with turtle" },
    author: { fa: "تیم کدستان", en: "Kodestan team" },
    language: "Python",
    to: "/challenge/draw",
  },
  {
    title: { fa: "صفحه‌ی معرفی با دکمه", en: "Intro page with a button" },
    author: { fa: "تیم کدستان", en: "Kodestan team" },
    language: "JavaScript",
    to: "/challenge/intro",
  },
];
