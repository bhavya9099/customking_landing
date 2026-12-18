// Behaviour for jck.html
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

// Countdown to the first day of the show (June 4, 2027)
const countdown = $("#countdown");
const days = Math.ceil((new Date(2027, 5, 4) - new Date()) / 864e5);
if (days > 1) countdown.textContent = `${days} days to go`;
else if (days === 1) countdown.textContent = "Tomorrow";
else if (days === 0) countdown.textContent = "Starts today";
// once the show has started, the card keeps showing the date

// Time picker: 30-minute slots inside the show hours of the chosen date
const timeBtn = $("#timeBtn"), timePop = $("#timePop"), timeInput = $("#timeInput"), timeVal = $("#timeVal"), timeErr = $("#timeErr");
const slots = $("#slots"), slotNote = $("#slotNote");
const fmt = m => `${(Math.floor(m / 60) % 12) || 12}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;
const setPop = open => { timePop.hidden = !open; timeBtn.setAttribute("aria-expanded", open); };
const clearTime = () => { timeInput.value = ""; timeVal.textContent = "Select a time"; timeVal.classList.add("ph"); };
function renderSlots() {
  const day = $('#bookForm input[name="Date"]:checked');
  slots.replaceChildren();
  if (!day) { slotNote.textContent = "Choose a date first, then pick a time."; return; }
  const start = +day.dataset.start, end = +day.dataset.end;
  slotNote.textContent = `Show hours on ${day.value}: ${fmt(start)} – ${fmt(end)}`;
  let group = "";
  for (let t = start; t + 30 <= end; t += 30) {
    const g = t < 720 ? "Morning" : "Afternoon";
    if (g !== group) {
      const label = document.createElement("p");
      label.className = "slot-group"; label.textContent = group = g;
      slots.append(label);
    }
    const b = document.createElement("button");
    b.type = "button"; b.textContent = fmt(t);
    b.setAttribute("aria-pressed", b.textContent === timeInput.value);
    slots.append(b);
  }
  if (timeInput.value && ![...slots.children].some(b => b.textContent === timeInput.value)) clearTime();
}
timeBtn.addEventListener("click", () => { renderSlots(); setPop(timePop.hidden); });
$$('#bookForm input[name="Date"]').forEach(r => r.addEventListener("change", renderSlots));
slots.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  timeInput.value = b.textContent; timeVal.textContent = b.textContent; timeVal.classList.remove("ph"); timeErr.hidden = true;
  $$("#slots button").forEach(x => x.setAttribute("aria-pressed", x === b));
  setPop(false); timeBtn.focus();
});
document.addEventListener("click", e => { if (!timePop.hidden && !e.target.closest("#timeField")) setPop(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !timePop.hidden) { setPop(false); timeBtn.focus(); } });

// Appointment form: there is nowhere to send it yet, so show the text to copy
const form = $("#bookForm"), result = $("#result");
form.addEventListener("submit", e => {
  e.preventDefault();
  if (!timeInput.value) { timeErr.hidden = false; renderSlots(); setPop(true); return; }
  const lines = [["Booth", "24111 (JCK Las Vegas, June 4–7)"]];
  new FormData(form).forEach((value, key) => { if (value) lines.push([key, value]); });
  result.querySelector("pre").textContent = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
  result.hidden = false;
});
result.querySelector("button").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(result.querySelector("pre").textContent); e.target.textContent = "Copied"; }
  catch { e.target.textContent = "Select the text above to copy"; }
});

// Phone button steps aside when the form is visible
new IntersectionObserver(([entry]) => $(".mobile-cta").classList.toggle("away", entry.isIntersecting))
  .observe($("#book"));
