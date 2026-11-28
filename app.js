const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
document.documentElement.classList.add("js");

// Mobile menu
const menu = $("#menu");
const menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
$$(".menu a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }),
);

// Typing effect
const roles = ["Web Developer", "MERN Stack Developer", "Problem Solver"];
let role = 0,
  length = roles[0].length,
  deleting = true;
function type() {
  length += deleting ? -1 : 1;
  $("#typed").textContent = roles[role].slice(0, length);
  let delay = deleting ? 45 : 90;
  if (!deleting && length === roles[role].length) {
    deleting = true;
    delay = 1600;
  } else if (deleting && length === 0) {
    deleting = false;
    role = (role + 1) % roles.length;
    delay = 300;
  }
  setTimeout(type, delay);
}
if (!reduceMotion) setTimeout(type, 1800);

// Reveal elements on scroll
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((el) => observer.observe(el));
} else {
  $$(".reveal").forEach((el) => el.classList.add("show"));
}

// Scroll progress bar and active navigation link
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $("#progress").style.transform =
    `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  let current = "";
  $$("main section").forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.4)
      current = section.id;
  });
  $$(".menu a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`),
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Project filter
$$(".filter").forEach((button) =>
  button.addEventListener("click", () => {
    $$(".filter").forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", b === button);
    });
    const filter = button.dataset.filter;
    $$(".project").forEach((card) => {
      card.classList.toggle(
        "hidden",
        filter !== "all" && !card.dataset.type.split(" ").includes(filter),
      );
    });
  }),
);

// Card glow follows the mouse
$$(".card").forEach((card) =>
  card.addEventListener("mousemove", (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - box.left}px`);
    card.style.setProperty("--y", `${e.clientY - box.top}px`);
  }),
);

// 3D tilt on the code window
const codeWindow = $("#codeWindow");
if (!reduceMotion) {
  codeWindow.addEventListener("mousemove", (e) => {
    const box = codeWindow.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    codeWindow.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  codeWindow.addEventListener("mouseleave", () => {
    codeWindow.style.transform = "";
  });
}

// Copy email and phone
$$(".copy").forEach((button) =>
  button.addEventListener("click", async () => {
    const label = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied ✓";
    } catch {
      getSelection().selectAllChildren(button.previousElementSibling);
      button.textContent = "Selected";
    }
    setTimeout(() => {
      button.textContent = label;
    }, 1800);
  }),
);

$("#year").textContent = new Date().getFullYear();
