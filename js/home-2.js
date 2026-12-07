// Behaviour for home-2.html
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Phone menu
const burger = $(".burger"), nav = $("#nav");
const setMenu = open => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

// Hero: sketch-to-ring slider
const s2r = $("#s2r");
s2r.querySelector("input").addEventListener("input", e => s2r.style.setProperty("--x", e.target.value + "%"));

// Videos play only while on screen
const videos = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
  if (isIntersecting && !reduced) target.play().catch(() => {});
  else target.pause();
}), { threshold: .25 });
$$("video[data-auto]").forEach(v => videos.observe(v));

// Sections fade in as they are reached
document.documentElement.classList.add("js");
const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("in");
  reveal.unobserve(entry.target);
}), { rootMargin: "0px 0px -8% 0px" });
$$(".reveal").forEach(el => reveal.observe(el));

// Highlight the menu item for the section being read
const current = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
  const link = nav.querySelector(`a[href="#${target.id}"]`);
  if (!link) return;
  if (isIntersecting) link.setAttribute("aria-current", "true");
  else link.removeAttribute("aria-current");
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => current.observe(s));

// Design rail arrows
$$("[data-rail]").forEach(b => b.addEventListener("click", () => {
  const rail = $("#rail");
  rail.scrollBy({ left: Number(b.dataset.rail) * rail.clientWidth * .8, behavior: reduced ? "auto" : "smooth" });
}));

// Tapping a category or design pre-fills the order form
const form = $("#orderForm");
$$("[data-pick]").forEach(link => link.addEventListener("click", () => {
  form.querySelector(`input[name="Make"][value="${link.dataset.pick}"]`).checked = true;
  const details = form.elements["Details"];
  const note = link.dataset.note && `Based on: ${link.dataset.note}`;
  if (note && !details.value.includes(note)) details.value = [details.value, note].filter(Boolean).join("\n");
}));

// Order form: there is nowhere to send it yet, so show the text to copy
const result = $("#result");
form.addEventListener("submit", e => {
  e.preventDefault();
  const lines = new Map();
  new FormData(form).forEach((value, key) => { if (value) lines.set(key, [...(lines.get(key) || []), value]); });
  result.querySelector("pre").textContent = [...lines].map(([k, v]) => `${k}: ${v.join(", ")}`).join("\n");
  result.hidden = false;
});
result.querySelector("button").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(result.querySelector("pre").textContent); e.target.textContent = "Copied"; }
  catch { e.target.textContent = "Select the text above to copy"; }
});

// Phone order button steps aside when the form is visible
new IntersectionObserver(([entry]) => $(".mobile-cta").classList.toggle("away", entry.isIntersecting))
  .observe($("#order"));
