/* Business contact details. Fill these in before launch.
   While `email` is empty, forms show the enquiry text for copying and send nothing. */
const SITE = { email: "", phone: "", address: "" };

const R = "assets/ref/";

const PRODUCTS = [
  { id: "east-west", name: "East-West Engagement Ring", img: "06-engagement-front", cat: "engagement", tag: "Signature", text: "Emerald-cut centre stone set sideways on a pavé band.", big: true },
  { id: "oval-solitaire", name: "Oval Solitaire Ring", img: "03-solitaire-front", cat: "solitaire", tag: "Classic", text: "One oval stone on a fine yellow gold band." },
  { id: "crossover", name: "Crossover Ring", img: "09-fashion-crossover", cat: "fashion", tag: "Statement", text: "Two pear stones meeting on a bypass band." },
  { id: "eternity", name: "Eternity Band", img: "05-eternity", cat: "band", tag: "Bridal", text: "Stones all the way around, in the metal you choose." },
  { id: "halo", name: "Princess Vine Ring", img: "ring-halo", cat: "engagement", tag: "Detailed", text: "Princess-cut centre with a leaf-pattern shoulder." },
  { id: "three-stone", name: "Three-Stone Ring", img: "ring-three-stone", cat: "engagement", tag: "Timeless", text: "Emerald centre with tapered baguettes." },
  { id: "toi-et-moi", name: "Toi et Moi Ring", img: "ring-toi-et-moi", cat: "fashion", tag: "Trending", text: "Two shapes, side by side, made for two stories." },
  { id: "bezel", name: "Marquise Bezel Ring", img: "ring-bezel", cat: "solitaire", tag: "Modern", text: "Marquise stone wrapped in a smooth gold rim." },
  { id: "cathedral", name: "Cathedral Pavé Ring", img: "ring-cathedral", cat: "engagement", tag: "Elevated", text: "Raised arches that lift the centre stone." },
  { id: "antique", name: "Antique Cushion Ring", img: "ring-antique", cat: "solitaire", tag: "Vintage", text: "Elongated cushion in a warm bezel setting." }
];

const STYLES = [
  { id: "solitaire", name: "Solitaire", img: "ring-solitaire", text: "A single stone with nothing competing for attention." },
  { id: "halo", name: "Vine", img: "ring-halo", text: "Leaf detailing along the shoulders frames a bold centre." },
  { id: "three-stone", name: "Three-stone", img: "ring-three-stone", text: "Past, present and future across three stones." },
  { id: "bezel", name: "Bezel", img: "ring-bezel", text: "A metal rim protects the stone. Great for everyday wear." },
  { id: "east-west", name: "East-west", img: "ring-east-west", text: "An elongated stone turned sideways for a modern line." },
  { id: "toi-et-moi", name: "Toi et moi", img: "ring-toi-et-moi", text: "\"You and me\": two stones set together." },
  { id: "cathedral", name: "Cathedral", img: "ring-cathedral", text: "Sweeping arches raise the centre stone higher." },
  { id: "antique", name: "Antique", img: "ring-antique", text: "Old-world cushion shape with a soft, warm glow." }
];

const FAQS = [
  ["Can I design a ring from my own idea?", "Yes. Share a sketch, a photo or a description and we turn it into a design you can review."],
  ["Do I see the ring before it is made?", "You get a 3D design preview first. Production starts only after you approve it."],
  ["Which metals can I choose?", "Yellow, white and rose gold in 14K or 18K, as well as platinum."],
  ["Natural or lab-grown diamonds?", "Both. Tell us your preference and budget and we will suggest options."],
  ["How long does a custom ring take?", "It depends on the design. We confirm the timeline with your quote, before you commit."],
  ["How do I find my ring size?", "A local jeweler can measure it in a minute. You can also tell us you are unsure and we will guide you."]
];

const NAV = [["index.html", "Home"], ["rings.html", "Ring Collection"], ["design.html", "Design Your Ring"], ["craft.html", "Our Craft"], ["contact.html", "Contact"]];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const logo = file => `<a class="logo" href="index.html"><img src="assets/brand/${file}.png" width="426" height="66" alt="Custom King home"></a>`;

/* ---------- Saved ring list ---------- */
const store = {
  get() { try { return JSON.parse(localStorage.getItem("ck-list")) || []; } catch { return []; } },
  set(v) { try { localStorage.setItem("ck-list", JSON.stringify(v)); } catch { /* storage unavailable */ } }
};
let saved = store.get().filter(id => PRODUCTS.some(p => p.id === id));
const savedNames = () => saved.map(id => PRODUCTS.find(p => p.id === id).name);

function syncSaved() {
  $$("[data-add]").forEach(b => {
    const on = saved.includes(b.dataset.add);
    b.setAttribute("aria-pressed", on);
    b.textContent = on ? "✓ In my list" : "Add to my list";
  });
  $$("[data-count]").forEach(e => e.textContent = saved.length);
  $$("[data-tray]").forEach(e => e.textContent = saved.length ? savedNames().join(", ") : "Nothing added yet. Pick the rings you love.");
}

/* ---------- Layout ---------- */
function layout() {
  const page = location.pathname.split("/").pop() || "index.html";
  $("#header").outerHTML = `
  <div class="topbar"><p>Custom Jewellery in 4-5 Days <svg viewBox="0 0 12 16" aria-hidden="true"><path d="M7 0 0 9h5l-1 7 8-10H7z"/></svg></p></div>
  <header class="header"><div class="wrap">${logo("logo-original")}
    <nav class="nav" id="nav" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    <div class="header-tools">
      <a class="list-pill" href="contact.html">My list <i data-count>0</i></a>
      <a class="btn btn-gold btn-sm" href="design.html">Start your ring</a>
      <button class="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false">☰</button>
    </div>
  </div></header>`;

  const contact = [SITE.phone, SITE.email, SITE.address].filter(Boolean);
  $("#footer").outerHTML = `
  <footer class="footer"><div class="wrap">
    <div class="cols">
      <div>${logo("logo-white")}<p style="max-width:34ch">Custom engagement rings, bands and statement pieces, designed with you from the first idea to the finished ring.</p></div>
      <div><h5>Rings</h5><ul><li><a href="rings.html?cat=engagement">Engagement</a></li><li><a href="rings.html?cat=solitaire">Solitaire</a></li><li><a href="rings.html?cat=band">Bands</a></li><li><a href="rings.html?cat=fashion">Fashion</a></li></ul></div>
      <div><h5>Explore</h5><ul>${NAV.slice(1).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
      <div><h5>Contact</h5><ul>${contact.length ? contact.map(c => `<li>${esc(c)}</li>`).join("") : "<li>Phone, email and address to be added</li>"}<li><a href="contact.html">Send an enquiry</a></li></ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Custom King</span><span>Photography and video are temporary placeholders.</span></div>
  </div></footer>`;

  const burger = $(".burger"), nav = $("#nav");
  burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
}

/* ---------- Products ---------- */
const card = (p, big, dir = R) => `
  <article class="card${big ? " big" : ""}" data-cat="${p.cat}">
    <div class="card-media"><span class="tag">${p.tag}</span><img src="${dir}${p.img}.webp" alt="${p.name}" loading="lazy"></div>
    <div class="card-body"><h3>${p.name}</h3><p>${p.text}</p>
      <button type="button" class="btn btn-line btn-sm btn-block add" data-add="${p.id}">Add to my list</button></div>
  </article>`;

function products() {
  const featured = $("#featured");
  if (featured) featured.innerHTML = PRODUCTS.slice(0, 9).map(p => card(p, p.big, `${R}cream/`)).join(""); // Signature designs: #F4EFE2 photo backdrops

  const all = $("#collection");
  if (!all) return;
  all.innerHTML = PRODUCTS.map(p => card(p, false)).join("");
  const buttons = $$("[data-filter]");
  const apply = cat => {
    if (!buttons.some(b => b.dataset.filter === cat)) cat = "all";
    buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === cat));
    $$(".card", all).forEach(c => c.hidden = cat !== "all" && c.dataset.cat !== cat);
  };
  buttons.forEach(b => b.addEventListener("click", () => apply(b.dataset.filter)));
  apply(new URLSearchParams(location.search).get("cat") || "all");
}

/* ---------- Setting style picker (home) ---------- */
function stylePicker() {
  const row = $("#stylePicker");
  if (!row) return;
  row.innerHTML = STYLES.map((s, i) => `<button type="button" class="style-btn" data-i="${i}" aria-pressed="false"><img src="${R}${s.img}.webp" alt="" loading="lazy">${s.name}</button>`).join("");
  const show = i => {
    const s = STYLES[i];
    $$(".style-btn", row).forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    $("#styleImg").src = `${R}${s.img}.webp`;
    $("#styleImg").alt = `${s.name} ring setting`;
    $("#styleName").textContent = s.name;
    $("#styleText").textContent = s.text;
    $("#styleLink").href = `design.html?style=${s.id}`;
  };
  row.addEventListener("click", e => { const b = e.target.closest(".style-btn"); if (b) show(+b.dataset.i); });
  show(0);
}

/* ---------- Ring designer ---------- */
const TINT = { "Yellow gold": "none", "White gold": "grayscale(1) brightness(1.02)", "Rose gold": "hue-rotate(-20deg) saturate(.95)", "Platinum": "grayscale(1) brightness(.97) contrast(1.05)" };

function designer() {
  const form = $("#designForm");
  if (!form) return;
  const wanted = new URLSearchParams(location.search).get("style");
  const start = STYLES.some(s => s.id === wanted) ? wanted : STYLES[0].id;
  $("#designStyles").innerHTML = STYLES.map(s => `<label class="style-btn"><input type="radio" name="Style" value="${s.name}" data-img="${s.img}"${s.id === start ? " checked" : ""}><img src="${R}${s.img}.webp" alt="">${s.name}</label>`).join("");

  const update = () => {
    const d = new FormData(form);
    const style = $('input[name="Style"]:checked', form);
    const img = $("#previewImg");
    img.src = `${R}${style.dataset.img}.webp`;
    img.alt = `${style.value} ring preview`;
    img.style.filter = TINT[d.get("Metal")];
    $("#engravePreview").textContent = d.get("Engraving");
    $("#caratOut").value = `${Number(d.get("Carat")).toFixed(2)} ct`;
    const rows = [["Style", style.value], ["Metal", `${d.get("Metal")}${d.get("Metal") === "Platinum" ? "" : " " + d.get("Karat")}`], ["Stone", `${d.get("Diamond")} ${d.get("Shape").toLowerCase()}`], ["Carat", $("#caratOut").value], ["Ring size", d.get("Ring size")], ["Budget", d.get("Budget")]];
    $("#summary").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $$('input[name="Karat"]', form).forEach(i => i.disabled = d.get("Metal") === "Platinum");
  };
  form.addEventListener("input", update);
  update();
}

/* ---------- Enquiry forms ---------- */
function forms() {
  $$("form[data-enquiry]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new Map();
    for (const [k, v] of new FormData(form)) {
      if (!String(v).trim()) continue;
      data.set(k, data.has(k) ? `${data.get(k)}, ${v}` : v);
    }
    if (data.has("Carat")) data.set("Carat", `${Number(data.get("Carat")).toFixed(2)} ct`);
    if (data.get("Metal") === "Platinum") data.delete("Karat");
    if (saved.length) data.set("My ring list", savedNames().join(", "));
    const text = [...data].map(([k, v]) => `${k}: ${v}`).join("\n");

    let box = $(".result", form);
    if (!box) { box = document.createElement("div"); box.className = "result"; box.setAttribute("role", "status"); form.append(box); }
    const head = SITE.email
      ? "<b>Your enquiry is ready.</b> Your email app should open. Press send there to deliver it."
      : "<b>Not sent yet.</b> This form is not connected to an inbox in the preview build. You can copy your enquiry below.";
    box.innerHTML = `${head}<pre>${esc(text)}</pre><button type="button" class="btn btn-dark btn-sm">Copy enquiry</button>`;
    $("button", box).addEventListener("click", async ev => {
      try { await navigator.clipboard.writeText(text); ev.target.textContent = "Copied"; }
      catch { ev.target.textContent = "Select the text above to copy"; }
    });
    if (SITE.email) location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Custom ring enquiry")}&body=${encodeURIComponent(text)}`;
    box.scrollIntoView({ block: "nearest" });
  }));
}

/* ---------- Motion ---------- */
function motion() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const videos = $$("video[data-auto]");
  if (calm) videos.forEach(v => v.controls = true);
  if (!("IntersectionObserver" in window)) return;
  if (!calm) {
    const play = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 });
    videos.forEach(v => play.observe(v));
    document.documentElement.classList.add("js");
    const show = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); show.unobserve(e.target); } }), { threshold: .06 });
    $$(".reveal").forEach(el => show.observe(el));
  }
}

layout();
products();
stylePicker();
designer();
$$("[data-faq]").forEach(el => el.innerHTML = FAQS.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join(""));
forms();
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const id = b.dataset.add;
  saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
  store.set(saved);
  syncSaved();
});
syncSaved();
motion();
