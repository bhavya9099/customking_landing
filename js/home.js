// Home-page changes to the shared header and footer
document.querySelector(".topbar p").firstChild.textContent = "Custom jewelry in 5–7 business days ";
document.querySelector(".header .logo img").src = "assets/brand/preview/logo-ivory.png";
document.querySelector(".footer .logo img").src = "assets/brand/preview/logo-ivory.png";
document.querySelector(".header-tools .btn").textContent = "Start New Order";
// "My list" in the header becomes "Login"; there is no login page yet, so the link goes nowhere
const login = document.querySelector(".header-tools .list-pill");
login.textContent = "Login";
login.href = "#";
login.addEventListener("click", e => e.preventDefault());
document.querySelector('.nav a[href="index.html"]').setAttribute("aria-current", "page");
// Signature designs: product photos on #F4EFE2 (home page only).
// "rings" holds the new photos; the others still use the earlier ones from "cream".
const newRings = ["06-engagement-front", "03-solitaire-front", "09-fashion-crossover", "05-eternity", "ring-halo", "ring-three-stone", "ring-cathedral"];
document.querySelectorAll("#featured .card-media img").forEach(img => {
  const file = img.getAttribute("src").split("/").pop();
  const folder = newRings.includes(file.replace(".webp", "")) ? "rings" : "cream";
  img.src = `assets/brand/preview/${folder}/${file}`;
});
// Card text matched to the new photos (home page only)
Object.entries({
  "east-west": "Radiant-cut centre stone set sideways in a gold bezel.",
  "oval-solitaire": "One oval stone on a fine pavé band in yellow gold.",
  "halo": "Princess-cut centre on a pavé band.",
  "three-stone": "Three emerald-cut stones on a smooth gold band.",
  "cathedral": "Radiant-cut centre on a pavé band."
}).forEach(([id, text]) => {
  const button = document.querySelector(`#featured [data-add="${id}"]`);
  button.closest(".card-body").querySelector("p").textContent = text;
});
// No "Add to my list" buttons on the home page cards
document.querySelectorAll("#featured [data-add]").forEach(button => button.remove());
// Setting styles: photos from the "Rings made to be remembered" folder, matched to each box (home page only).
// Paths start from main.js's assets/ref/ prefix.
const NEW = "../brand/preview/styles/", OLD = NEW; // copies cropped to fill each box
const styleChanges = {
  "solitaire": { img: NEW + "03-solitaire-front", text: "One oval stone leads, on a fine pavé band." },
  "halo": { img: NEW + "ring-halo", text: "A princess-cut centre framed by a pavé band." },
  "three-stone": { img: NEW + "ring-three-stone" },
  "bezel": { img: OLD + "ring-bezel" },
  "east-west": { img: NEW + "06-engagement-front" },
  "toi-et-moi": { id: "crossover", name: "Crossover", img: NEW + "09-fashion-crossover", text: "Two pear stones meeting on a bypass band." },
  "cathedral": { img: NEW + "ring-cathedral", text: "A radiant-cut centre stone on a pavé band." },
  "antique": { id: "eternity", name: "Eternity", img: NEW + "05-eternity", text: "Stones all the way around the band." }
};
STYLES.forEach(style => Object.assign(style, styleChanges[style.id]));
const picker = document.getElementById("stylePicker");
picker.replaceWith(picker.cloneNode(false)); // drops the first listener before drawing again
stylePicker();
// Hero: sketch-to-ring slider
const s2r = document.getElementById("s2r");
s2r.querySelector("input").addEventListener("input", e => s2r.style.setProperty("--x", e.target.value + "%"));
// The other pages are removed for now (copies are in _backup-pages/). Links to them scroll
// to the closest part of the home page instead. Delete this block when the pages come back.
const removedPages = { "rings.html": "#featured", "design.html": "#enquiry", "contact.html": "#enquiry", "craft.html": ".section:has(.reel)" };
document.addEventListener("click", e => {
  const link = e.target.closest("a[href]");
  const target = link && removedPages[link.getAttribute("href").split(/[?#]/)[0]];
  if (!target) return;
  e.preventDefault();
  document.querySelector(".burger")?.setAttribute("aria-expanded", "false"); // close the phone menu
  document.getElementById("nav")?.classList.remove("open");
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
});
// Header menu: Home only for now. The full menu is NAV in main.js; delete these lines to show it again.
document.querySelectorAll('.nav a:not([href="index.html"])').forEach(link => link.remove());
// Second home page, listed after Home
document.querySelector("#nav").insertAdjacentHTML("beforeend", '<a href="home-2.html">Home-2</a><a href="jck.html">JCK</a><a href="jck-2.html">JCK-2</a>');
