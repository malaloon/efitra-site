// Nav background once the page scrolls
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Highlight the current section in the second bar
const subLinks = [...document.querySelectorAll(".subnav a")];
const sections = subLinks.map((a) => document.querySelector(a.getAttribute("href")));
const onSection = () => {
  let i = sections.findLastIndex((s) => s.getBoundingClientRect().top <= 160);
  subLinks.forEach((a, j) => a.classList.toggle("active", j === i));
};
window.addEventListener("scroll", onSection, { passive: true });
onSection();

// Fade sections in as they enter the viewport
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      reveal.unobserve(e.target);
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 80}ms`;
  reveal.observe(el);
});

// Grow the bars once they are visible
const bars = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in-view");
      bars.unobserve(e.target);
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll(".hbars").forEach((el) => bars.observe(el));

// Count-up for the headline numbers
const counter = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const to = Number(el.dataset.to);
      const start = performance.now();
      const step = (t) => {
        const p = Math.min((t - start) / 1200, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counter.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".num").forEach((el) => counter.observe(el));

// Mobile menu (same as the landing page)
(() => {
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (!nav || !menuBtn || !navLinks) return;
  const setMenu = (open) => {
    nav.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
})();
