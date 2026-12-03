const STORAGE_KEY = "kodestan-progress";
const LANG_KEY = "kodestan-lang";
const DATES_KEY = "kodestan-dates";

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function saveProgress(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // بعضی مرورگرها اجازه‌ی ذخیره ندارند؛ برنامه بدون آن هم کار می‌کند.
  }
}

export function loadDates() {
  try {
    return JSON.parse(localStorage.getItem(DATES_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function saveDates(dates) {
  try {
    localStorage.setItem(DATES_KEY, JSON.stringify(dates));
  } catch {
    // ذخیره‌ی تاریخ اختیاری است.
  }
}

export function loadLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ذخیره‌ی زبان اختیاری است.
  }
}

export function fill(text, vars) {
  return Object.entries(vars).reduce(
    (out, [key, value]) => out.replace(`{${key}}`, value),
    text
  );
}

export function formatDate(iso, lang) {
  try {
    return new Date(iso).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-US");
  } catch {
    return "";
  }
}

// خطاهای رایج را به زبان ساده توضیح می‌دهد.
const ERROR_RULES = [
  { test: /NameError|is not defined/, fa: "یک اسم را پیدا نکرد. املای متغیر یا تابع را چک کن.", en: "A name isn't recognized. Check the spelling of your variable or function." },
  { test: /SyntaxError|Unexpected token|missing \)|Unexpected end/, fa: "یک علامت جا افتاده یا اضافی است، مثل : ( ) گیومه یا ;.", en: "A symbol is missing or extra, such as : ( ) quotes or ;." },
  { test: /IndentationError|unexpected indent|expected an indented block/, fa: "فاصله‌ی ابتدای خط‌ها درست نیست. خط‌های داخل حلقه باید هم‌اندازه باشند.", en: "The spaces at the start of lines are off. Lines inside a loop must line up." },
  { test: /ZeroDivisionError|Division by zero/, fa: "عدد را بر صفر تقسیم کرده‌ای!", en: "You tried to divide by zero!" },
  { test: /ValueError/, fa: "مقداری که دادی با نوعش نمی‌خواند؛ مثلاً متن به جای عدد.", en: "The value doesn't match what's expected, such as text where a number is needed." },
  { test: /is not a function/, fa: "چیزی که صدا زده‌ای تابع نیست.", en: "You called something that isn't a function." },
  { test: /TypeError/, fa: "نوع داده‌ها با هم جور نیستند.", en: "The types of the values don't match." },
];

export function friendlyError(text, lang) {
  const rule = ERROR_RULES.find((r) => r.test.test(text));
  return rule ? rule[lang] : null;
}
