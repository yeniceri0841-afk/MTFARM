const navbar = document.getElementById("navbar");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const links = [...navLinks.querySelectorAll("a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
}
burger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) setMenu(false);
});

function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
  let current = 0;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= 140) current = i;
  });
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) current = sections.length - 1;
  links.forEach((a, i) => a.classList.toggle("active", i === current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const items = document.querySelectorAll(".feature, .shot, .step, .license");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  items.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

const lightbox = document.getElementById("lightbox");
const lightImg = lightbox.querySelector("img");
document.querySelectorAll(".zoom").forEach((b) => {
  b.addEventListener("click", () => {
    const img = b.querySelector("img");
    lightImg.src = img.src;
    lightImg.alt = img.alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener("click", () => { lightbox.hidden = true; });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { lightbox.hidden = true; setMenu(false); }
});
