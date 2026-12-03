// راهنماها و بررسی‌های خودکار برای هر چالش. کلید = "پروژه:زبان"

export const HINTS = {
  "draw:Python": {
    fa: ["به عدد داخل range نگاه کن: حلقه چند بار تکرار می‌شود؟", "شش‌ضلعی ۶ ضلع دارد و هر گوشه‌اش ۶۰ درجه می‌چرخد."],
    en: ["Look at the number inside range. How many times does the loop repeat?", "A hexagon has 6 sides, and each corner turns 60 degrees."],
  },
  "draw:JavaScript": {
    fa: ["ctx.arc(x، y، شعاع، زاویه‌ی شروع، زاویه‌ی پایان) یک دایره می‌کشد.", "یادت نرود قبل و بعدش ctx.beginPath() و ctx.fill() را بنویسی."],
    en: ["ctx.arc(x, y, radius, startAngle, endAngle) draws a circle.", "Don't forget ctx.beginPath() before it and ctx.fill() after it."],
  },
  "fireworks:Python": {
    fa: ["عدد داخل حلقه‌ی for را پیدا کن؛ الان ۱۵ است.", "range(15) را به range(30) تغییر بده."],
    en: ["Find the number in the for loop. It's 15 right now.", "Change range(15) to range(30)."],
  },
  "fireworks:JavaScript": {
    fa: ["در تابع burst، شرط حلقه‌ی for را نگاه کن: i < 40.", "یک رنگ جدید را بین کروشه‌های colors و با کاما اضافه کن."],
    en: ["In the burst function, look at the for loop condition: i < 40.", "Add a new color inside the colors brackets, separated by a comma."],
  },
  "intro:JavaScript": {
    fa: ["تابع کلیک فقط متن را عوض می‌کند. یک خط دیگر هم اضافه کن.", "برای عوض کردن رنگ از message.style.backgroundColor استفاده کن."],
    en: ["The click function only changes the text. Add one more line.", "Use message.style.backgroundColor to change the color."],
  },
};

export const CHECKS = {
  "draw:Python": [
    { test: /range\(\s*6\s*\)/, fail: { fa: "حلقه هنوز ۶ بار تکرار نمی‌شود. range(6) را امتحان کن.", en: "The loop doesn't repeat 6 times yet. Try range(6)." } },
    { test: /right\(\s*60\s*\)/, fail: { fa: "زاویه‌ی چرخش هنوز ۶۰ نیست. right(60) را امتحان کن.", en: "The turn angle isn't 60 yet. Try right(60)." } },
  ],
  "draw:JavaScript": [
    { test: /ctx\.arc\(/, fail: { fa: "هنوز دایره‌ای با ctx.arc کشیده نشده است.", en: "You haven't drawn a circle with ctx.arc yet." } },
  ],
  "fireworks:Python": [
    { test: /range\(\s*30\s*\)/, fail: { fa: "حلقه هنوز ۳۰ بار اجرا نمی‌شود. range(30) را امتحان کن.", en: "The loop doesn't run 30 times yet. Try range(30)." } },
  ],
  "fireworks:JavaScript": [
    { test: /i\s*<\s*80/, fail: { fa: "تعداد جرقه‌ها هنوز ۸۰ نیست. شرط i < 80 را امتحان کن.", en: "The number of sparks isn't 80 yet. Try i < 80." } },
    { test: /colors\s*=\s*\[([^\]]*,){5}[^\]]*\]/, fail: { fa: "رنگ تازه‌ای به colors اضافه نشده است.", en: "You haven't added a new color to colors yet." } },
  ],
  "intro:JavaScript": [
    { test: /style\.backgroundColor/, fail: { fa: "رنگ پس‌زمینه هنوز عوض نمی‌شود. از style.backgroundColor استفاده کن.", en: "The background color doesn't change yet. Use style.backgroundColor." } },
  ],
};
