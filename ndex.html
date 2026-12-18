<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<title>لیست کارها</title>
<meta name="claude:search" content="A Persian right-to-left to-do list with a points game. Finishing a task earns points, marking a task as failed costs points, and the running total sits in the top right corner. Each task can have an optional countdown timer of up to 24 hours. Tasks and score are remembered in the browser. Green and white look with a button to switch between light and dark themes.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#15803d">
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="کارها">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;800&display=swap" rel="stylesheet">
<style>
  :root {
    --bg: #eef3f7; --surface: #ffffff; --ink: #14202b; --muted: #6b7b8a;
    --line: #d9e2ea; --accent: #15803d; --accent-ink: #ffffff; --bad: #d63b3b; --good: #1a8f55;
    box-sizing: border-box;
    padding-top: env(safe-area-inset-top, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --bg: #0f171e; --surface: #17222c; --ink: #e8eef3; --muted: #8fa1b0;
      --line: #263441; --accent: #4ade80; --accent-ink: #0b1218; --bad: #ff7070; --good: #4cd08a; color-scheme: dark;
    }
  }
  :root[data-theme="dark"] {
    --bg: #0f171e; --surface: #17222c; --ink: #e8eef3; --muted: #8fa1b0;
    --line: #263441; --accent: #4ade80; --accent-ink: #0b1218; --bad: #ff7070; --good: #4cd08a; color-scheme: dark;
  }
  * { box-sizing: border-box; }
  html { scroll-padding-top: env(safe-area-inset-top, 0px); }
  body { margin: 0; background: var(--bg); color: var(--ink); font-family: "Vazirmatn", Tahoma, system-ui, sans-serif; line-height: 1.7; min-height: 100vh; }
  main { max-width: 520px; margin: 0 auto; padding: 64px 16px 48px; }
  h1 { font-size: 2rem; font-weight: 800; margin: 0 0 4px; }
  .sub { color: var(--muted); margin: 0 0 24px; }

  /* کادر امتیاز: ثابت در گوشهٔ بالا سمت راست صفحه */
  .score {
    position: fixed; top: calc(12px + env(safe-area-inset-top, 0px)); right: 12px; z-index: 5;
    display: flex; align-items: baseline; gap: 8px; padding: 4px 16px;
    background: var(--surface); border: 1.5px solid var(--line); border-radius: 999px;
    color: var(--muted); transition: transform .2s;
  }
  .score b { font-size: 1.4rem; font-weight: 800; color: var(--ink); }
  .score.pos b { color: var(--good); }
  .score.neg b { color: var(--bad); }
  .score.pop { transform: scale(1.12); }
  @media (prefers-reduced-motion: reduce) { .score { transition: none; } }

  .add { display: flex; gap: 8px; margin-bottom: 20px; }
  input[type="text"] { flex: 1; min-width: 0; padding: 12px 14px; font: inherit; color: var(--ink); background: var(--surface); border: 1.5px solid var(--line); border-radius: 10px; }
  button { font: inherit; cursor: pointer; }
  .btn-add { padding: 0 20px; border: 0; border-radius: 10px; font-weight: 600; background: var(--accent); color: var(--accent-ink); }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .filters { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .filters button { padding: 4px 14px; border-radius: 999px; border: 1.5px solid var(--line); background: transparent; color: var(--muted); }
  .filters button[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
  ul { list-style: none; margin: 0; padding: 0; background: var(--surface); border: 1.5px solid var(--line); border-radius: 12px; }
  li { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid var(--line); }
  li:last-child { border-bottom: 0; }
  li input { width: 20px; height: 20px; accent-color: var(--accent); }
  li span.t { flex: 1; word-break: break-word; }
  li.done span.t { text-decoration: line-through; color: var(--muted); }
  li.failed span.t { color: var(--muted); }
  .pts { font-size: .85rem; font-weight: 600; }
  li.done .pts { color: var(--good); }
  li.failed .pts { color: var(--bad); }
  .fail { padding: 2px 10px; border-radius: 8px; border: 1.5px solid var(--line); background: transparent; color: var(--muted); }
  .fail:hover { color: var(--bad); border-color: var(--bad); }
  .del { border: 0; background: transparent; color: var(--muted); font-size: 1.1rem; padding: 4px 8px; border-radius: 6px; }
  .del:hover { color: var(--bad); }
  .empty { padding: 28px 16px; text-align: center; color: var(--muted); }
  footer { display: flex; justify-content: space-between; margin-top: 12px; color: var(--muted); font-size: .9rem; }
  .clear { border: 0; background: transparent; color: var(--accent); }
  .timer-pick { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: -8px 0 20px; color: var(--muted); font-size: .9rem; }
  select, input[type="number"] { font: inherit; color: var(--ink); background: var(--surface); border: 1.5px solid var(--line); border-radius: 8px; padding: 4px 8px; }
  input[type="number"] { width: 5rem; }
  .clock { font-size: .85rem; font-variant-numeric: tabular-nums; color: var(--muted); white-space: nowrap; }
  .clock.late { color: var(--bad); font-weight: 600; }
  .theme-btn { position: fixed; top: calc(12px + env(safe-area-inset-top, 0px)); left: 12px; z-index: 5; width: 44px; height: 44px; border-radius: 999px; border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); font-size: 1.2rem; line-height: 1; }
  .rules { margin-top: 20px; color: var(--muted); font-size: .85rem; }
</style>
</head>
<body>
<div class="score" id="score" aria-live="polite"><span>امتیاز</span><b id="scoreVal">۰</b></div>
<button class="theme-btn" id="themeBtn" aria-label="تغییر تم"></button>
<main>
  <h1>لیست کارها</h1>
  <p class="sub">کار رو انجام بده و امتیاز بگیر. اگه نشد، امتیاز منفی می‌خوری.</p>

  <div class="add">
    <input type="text" id="input" placeholder="مثلاً: خرید نان" aria-label="کار جدید">
    <button class="btn-add" id="addBtn">افزودن</button>
  </div>

  <div class="timer-pick">
    <label for="timerMode">تایمر:</label>
    <select id="timerMode">
      <option value="none">بدون تایمر</option>
      <option value="day">یک روز (۲۴ ساعت)</option>
      <option value="custom">ساعت دلخواه</option>
    </select>
    <input type="number" id="hours" min="0.25" max="24" step="0.25" value="1" aria-label="مدت تایمر به ساعت" hidden>
    <span id="hoursLbl" hidden>ساعت</span>
  </div>

  <div class="filters" id="filters">
    <button data-f="all" aria-pressed="true">همه</button>
    <button data-f="active" aria-pressed="false">در انتظار</button>
    <button data-f="done" aria-pressed="false">انجام‌شده</button>
    <button data-f="failed" aria-pressed="false">ناموفق</button>
  </div>

  <ul id="list"></ul>

  <footer>
    <span id="count"></span>
    <button class="clear" id="clearBtn">پاک کردن کارهای تمام‌شده</button>
  </footer>
  <p class="rules">تایمر هر کار از لحظهٔ افزودنش شروع می‌شه و حداکثر ۲۴ ساعته. اگه زمان تموم بشه، کار خودکار «ناموفق» می‌شه و ۵− امتیاز می‌خوری.<br>جبران: کاری که اول «نشد» خورده و بعد انجام بشه، ۳+ بونوس هم می‌گیره.<br>تیک زدن: ۱۰+ امتیاز. دکمهٔ «نشد»: ۵− امتیاز. حذف کار، امتیازش رو برنمی‌گردونه.</p>
</main>

<script>
  // ۱) امتیاز هر وضعیت. اگه خواستی عددها رو اینجا عوض کن.
  const PTS = { active: 0, done: 10, failed: -5 };
  const COMEBACK_BONUS = 3; // بونوس جبران: کاری که اول ناموفق بوده و بعد انجام شده

  let tasks = [];
  let score = 0;
  let filter = "all";

  // ۲) خوندن اطلاعات ذخیره‌شده (کارهای قدیمی با done=true رو هم به وضعیت جدید تبدیل می‌کنیم)
  try { tasks = JSON.parse(localStorage.getItem("tasks") || "[]"); } catch (e) { tasks = []; }
  tasks.forEach(t => { if (!t.status) t.status = t.done ? "done" : "active"; delete t.done; });
  let stored = null;
  try { stored = localStorage.getItem("score"); } catch (e) {}
  score = stored !== null ? Number(stored) : tasks.reduce((s, t) => s + PTS[t.status], 0);

  function save() {
    try { localStorage.setItem("tasks", JSON.stringify(tasks)); localStorage.setItem("score", String(score)); } catch (e) {}
  }

  const list = document.getElementById("list");
  const input = document.getElementById("input");
  const scoreBox = document.getElementById("score");

  // ۳) تغییر وضعیت یک کار: اختلاف امتیاز قبلی و جدید به مجموع اضافه می‌شه
  function setStatus(t, next) {
    score += PTS[next] - PTS[t.status];
    // اگه کار از «انجام‌شده» خارج بشه، بونوسش هم پس گرفته می‌شه (تا نشه با رفت‌وبرگشت امتیاز ساخت)
    if (t.status === "done" && t.comeback) { score -= COMEBACK_BONUS; t.comeback = false; }
    // ناموفق ← انجام‌شده: بونوس جبران
    if (t.status === "failed" && next === "done") { score += COMEBACK_BONUS; t.comeback = true; }
    if (next !== "failed") t.expired = false;
    // اگه کاری که زمانش تموم شده رو برگردونی، بدون تایمر می‌شه (وگرنه دوباره فوری ناموفق می‌شد)
    if (next === "active" && t.due && t.due <= Date.now()) t.due = null;
    t.status = next;
    save(); render(true);
  }

  function fmt(n) { return n.toLocaleString("fa-IR"); }

  // تبدیل رقم‌های انگلیسی یک متن به فارسی
  function toFa(s) { return s.replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]); }

  // میلی‌ثانیه را به قالب ساعت:دقیقه:ثانیه تبدیل می‌کند
  function fmtClock(ms) {
    const s = Math.floor(Math.abs(ms) / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return [h, m, sec].map(n => String(n).padStart(2, "0")).join(":");
  }

  // هر ثانیه همهٔ ساعت‌های روی صفحه را به‌روز می‌کند (بدون ساختن دوبارهٔ لیست)
  function tick() {
    document.querySelectorAll(".clock").forEach(el => {
      const left = Number(el.dataset.due) - Date.now();
      if (left > 0) {
        el.textContent = "⏱ " + toFa(fmtClock(left));
        el.classList.remove("late");
      } else {
        el.textContent = "⏰ دیرکرد " + toFa(fmtClock(left));
        el.classList.add("late");
      }
    });
  }
  setInterval(tick, 1000);

  // هر ثانیه چک می‌کنه: کاری که تایمرش تموم شده و هنوز در انتظاره، خودکار «ناموفق» می‌شه و جریمه می‌خوره
  function checkExpired() {
    const now = Date.now();
    let changed = false;
    tasks.forEach(t => {
      if (t.status === "active" && t.due && t.due <= now) {
        score += PTS.failed - PTS.active;
        t.status = "failed"; t.expired = true;
        changed = true;
      }
    });
    if (changed) { save(); render(true); }
  }
  setInterval(checkExpired, 1000);

  // تم: اگه قبلاً انتخاب کرده بودی همون، وگرنه تم سیستم. دکمهٔ بالا سمت چپ بین روشن و تاریک جابه‌جا می‌کنه
  const themeBtn = document.getElementById("themeBtn");
  function currentTheme() {
    return document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function applyTheme(mode) {
    document.documentElement.dataset.theme = mode;
    themeBtn.textContent = mode === "dark" ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", mode === "dark" ? "تم روشن" : "تم تاریک");
  }
  try { const saved = localStorage.getItem("theme"); if (saved) document.documentElement.dataset.theme = saved; } catch (e) {}
  applyTheme(currentTheme());
  themeBtn.onclick = () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  };

  function render(animate) {
    const shown = tasks.filter(t => filter === "all" || t.status === filter);
    list.innerHTML = "";
    if (shown.length === 0) {
      list.innerHTML = '<li class="empty">' + (tasks.length ? "کاری در این بخش نیست." : "هنوز کاری اضافه نکردی. اولین کار رو بنویس.") + "</li>";
    }
    shown.forEach(t => {
      const li = document.createElement("li");
      li.className = t.status;

      const cb = document.createElement("input");
      cb.type = "checkbox"; cb.checked = t.status === "done";
      cb.setAttribute("aria-label", "انجام شد");
      cb.onchange = () => setStatus(t, cb.checked ? "done" : "active");

      const text = document.createElement("span");
      text.className = "t"; text.textContent = t.text;

      const pts = document.createElement("span");
      pts.className = "pts";
      if (t.status === "done") pts.textContent = "+" + fmt(PTS.done + (t.comeback ? COMEBACK_BONUS : 0));
      if (t.status === "failed") pts.textContent = fmt(PTS.failed) + (t.expired ? " ⏰ زمانش تموم شد" : "");

      const fail = document.createElement("button");
      fail.className = "fail";
      fail.textContent = t.status === "failed" ? "برگردان" : "نشد";
      fail.setAttribute("aria-label", t.status === "failed" ? "برگردوندن کار به حالت در انتظار" : "نتونستم این کار رو انجام بدم");
      fail.onclick = () => setStatus(t, t.status === "failed" ? "active" : "failed");

      const del = document.createElement("button");
      del.className = "del"; del.textContent = "✕"; del.setAttribute("aria-label", "حذف کار");
      del.onclick = () => { tasks = tasks.filter(x => x.id !== t.id); save(); render(); };

      li.append(cb, text, pts);
      // اگه کار تایمر داره و هنوز در انتظاره، ساعتش رو نشون بده
      if (t.due && t.status === "active") {
        const clock = document.createElement("span");
        clock.className = "clock"; clock.dataset.due = t.due;
        li.append(clock);
      }
      if (t.status !== "done") li.append(fail);
      li.append(del);
      list.append(li);
    });

    document.getElementById("count").textContent = fmt(tasks.filter(t => t.status === "active").length) + " کار در انتظار";
    document.getElementById("scoreVal").textContent = fmt(score);
    tick();
    scoreBox.classList.toggle("pos", score > 0);
    scoreBox.classList.toggle("neg", score < 0);
    if (animate) {
      scoreBox.classList.add("pop");
      setTimeout(() => scoreBox.classList.remove("pop"), 200);
    }
  }

  function add() {
    const text = input.value.trim();
    if (!text) return;
    // تعیین زمان پایان: بدون تایمر، یک روز، یا ساعت دلخواه (بین ۱۵ دقیقه تا ۲۴ ساعت)
    const mode = document.getElementById("timerMode").value;
    let due = null;
    if (mode === "day") due = Date.now() + 24 * 3600 * 1000;
    if (mode === "custom") {
      const box = document.getElementById("hours");
      const h = Math.min(24, Math.max(0.25, Number(box.value) || 1));
      box.value = h;
      due = Date.now() + h * 3600 * 1000;
    }
    tasks.unshift({ id: Date.now(), text: text, status: "active", due: due });
    input.value = ""; save(); render();
  }
  document.getElementById("addBtn").onclick = add;
  // کادر ساعت فقط وقتی «ساعت دلخواه» انتخاب شده دیده بشه
  document.getElementById("timerMode").onchange = e => {
    const custom = e.target.value === "custom";
    document.getElementById("hours").hidden = !custom;
    document.getElementById("hoursLbl").hidden = !custom;
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") add(); });

  document.getElementById("filters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    filter = b.dataset.f;
    document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    render();
  });

  // پاک کردن کارهای تمام‌شده: فقط از لیست حذف می‌شن، امتیازشون می‌مونه
  document.getElementById("clearBtn").onclick = () => { tasks = tasks.filter(t => t.status === "active"); save(); render(); };

  render();
  checkExpired(); // کارهایی که وقتی صفحه بسته بود زمانشون تموم شده

  // PWA: ثبت service worker تا اپ نصب‌شدنی و آفلاین بشه
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
</script>
</body>
</html>
