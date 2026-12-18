const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

// Mobile menu
const menu = $("#menu");
$("#menu-toggle").addEventListener("click", () => menu.classList.toggle("open"));
$$("#menu a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));

// Typing effect
const roles = ["Frontend Developer", "UI Designer", "Full Stack Developer"];
const typed = $("#typed");
let roleIdx = 0, charIdx = 0, deleting = false;

function type() {
  const word = roles[roleIdx];
  charIdx += deleting ? -1 : 1;
  typed.textContent = word.slice(0, charIdx);

  let delay = deleting ? 50 : 100;
  if (!deleting && charIdx === word.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

// Scroll reveal, skill bars and counters
function animateCount(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  const duration = 1200;
  (function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * p);
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("visible");
      $$("[data-width]", el).forEach((bar) => (bar.style.width = bar.dataset.width + "%"));
      $$("[data-count]", el).forEach(animateCount);
      observer.unobserve(el);
    });
  },
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => observer.observe(el));

// Active nav link on scroll
const links = $$("#menu a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);
$$("main section[id]").forEach((s) => sectionObserver.observe(s));

// Contact form validation (demo only, no backend)
const form = $("#contact-form");
const status = $("#form-status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, email, message } = Object.fromEntries(new FormData(form));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name.trim() || !emailOk || !message.trim()) {
    status.className = "error";
    status.textContent = "Please fill in all fields with a valid email.";
    return;
  }
  status.className = "ok";
  status.textContent = `Thanks, ${name.trim()}! Your message has been received.`;
  form.reset();
});

// Project image lightbox
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = '<img alt="" />';
document.body.append(lightbox);
const lightboxImg = $("img", lightbox);

$$(".card img").forEach((img) =>
  img.addEventListener("click", () => {
    lightboxImg.src = img.dataset.full;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  })
);
lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("open");
});

$("#year").textContent = new Date().getFullYear();
