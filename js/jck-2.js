// Behaviour for jck-2.html
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// Phone menu
const burger = $(".burger"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

// Sections fade in as they are reached
document.documentElement.classList.add("js");
const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("in");
  reveal.unobserve(entry.target);
}), { rootMargin: "0px 0px -8% 0px" });
$$(".reveal").forEach(el => reveal.observe(el));

// Countdown to the doors opening: June 4, 2027, 9:30 AM Las Vegas time (PDT, UTC-7)
const opens = Date.UTC(2027, 5, 4, 16, 30), closes = Date.UTC(2027, 5, 7, 23, 0);
const timer = $("#timer"), title = $("#timerTitle");
const cells = { d: $("#tDays"), h: $("#tHours"), m: $("#tMins"), s: $("#tSecs") };
const pad = n => String(n).padStart(2, "0");
function tick() {
  const now = Date.now();
  let left = Math.max(0, opens - now);
  if (now >= opens) {
    timer.classList.add("live");
    title.textContent = now < closes ? "The show is on. Come and see us" : "Thank you for visiting. See you at the next JCK";
    left = 0;
  }
  const s = Math.floor(left / 1000);
  cells.d.textContent = Math.floor(s / 86400);
  cells.h.textContent = pad(Math.floor(s % 86400 / 3600));
  cells.m.textContent = pad(Math.floor(s % 3600 / 60));
  cells.s.textContent = pad(s % 60);
}
tick();
setInterval(tick, 1000);

// Appointment pop-up: 30-minute slots inside the show hours of the chosen day
const modal = $("#bookModal"), form = $("#bookForm"), err = $("#err"), result = $("#result");
const slots = $("#slots"), slotNote = $("#slotNote"), fTime = $("#fTime");
$$("[data-open-form]").forEach(b => b.addEventListener("click", () => { modal.showModal(); $("#fName").focus(); }));
modal.addEventListener("click", e => {
  const r = modal.getBoundingClientRect();
  const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (outside || e.target.closest("[data-close]")) modal.close();
});
const fmt = m => `${(Math.floor(m / 60) % 12) || 12}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;
const setTime = value => { fTime.value = value; $$("#slots button").forEach(b => b.setAttribute("aria-pressed", b.textContent === value)); };
function renderSlots() {
  const day = form.querySelector('input[name="Day"]:checked');
  slots.replaceChildren();
  if (!day) { slotNote.textContent = "Choose a day first."; return; }
  const start = +day.dataset.start, end = +day.dataset.end;
  slotNote.textContent = `Show hours: ${fmt(start)} – ${fmt(end)}`;
  for (let t = start; t + 30 <= end; t += 30) {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = fmt(t); b.setAttribute("aria-pressed", false);
    slots.append(b);
  }
  if (fTime.value && ![...slots.children].some(b => b.textContent === fTime.value)) setTime("");
  else setTime(fTime.value);
}
$$('input[name="Day"]').forEach(r => r.addEventListener("change", () => { renderSlots(); result.hidden = true; }));
slots.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { setTime(b.textContent); result.hidden = true; } });

// There is nowhere to send the request yet, so show the text to copy
form.addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#fEmail");
  const problem = !$("#fName").value.trim() ? "Please add your name." : !email.value || !email.validity.valid ? "Please add a valid email." : !form.querySelector('input[name="Day"]:checked') ? "Please pick a day." : !fTime.value ? "Please pick a time." : "";
  err.hidden = !problem; err.textContent = problem;
  if (problem) return;
  const lines = [["Booth", "24111 (JCK Las Vegas, June 4–7)"]];
  new FormData(form).forEach((value, key) => { if (value) lines.push([key, value]); });
  result.querySelector("pre").textContent = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
  result.hidden = false;
});
result.querySelector("[data-copy]").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(result.querySelector("pre").textContent); e.target.textContent = "Copied"; }
  catch { e.target.textContent = "Select the text above to copy"; }
});

// Phone button steps aside while the countdown is on screen
new IntersectionObserver(([entry]) => $(".mobile-cta").classList.toggle("away", entry.isIntersecting), { threshold: .15 })
  .observe($("#pass"));
