// Nav background once the page scrolls
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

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

// Hero mockup: detect, review, send, answer, then loop
const user = document.getElementById("m-user");
const review = document.getElementById("m-review");
const items = review.querySelectorAll("li");
const sendBtn = review.querySelector(".review-btn");
const answer = document.getElementById("m-ai");
const status = document.getElementById("m-status");
const marks = user.querySelectorAll("mark");
marks.forEach((m) => (m.dataset.real = m.textContent));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function demo() {
  for (;;) {
    user.classList.remove("detect", "swap");
    marks.forEach((m) => (m.textContent = m.dataset.real));
    review.classList.remove("show");
    items.forEach((li) => li.classList.remove("on"));
    sendBtn.classList.remove("go");
    answer.classList.remove("show");
    status.textContent = "Reading work_contract.pdf…";
    await wait(1400);

    status.textContent = "Detecting personal details on your computer…";
    user.classList.add("detect");
    await wait(1300);

    status.textContent = "Waiting for your review";
    review.classList.add("show");
    for (const li of items) {
      await wait(380);
      li.classList.add("on");
    }
    await wait(500);
    sendBtn.classList.add("go");
    await wait(900);

    status.textContent = "Sent to Claude: placeholders only";
    review.classList.remove("show");
    user.classList.add("swap");
    marks.forEach((m) => (m.textContent = m.dataset.t));
    await wait(2200);

    status.textContent = "Answer restored on your computer";
    user.classList.remove("swap");
    marks.forEach((m) => (m.textContent = m.dataset.real));
    answer.classList.add("show");
    await wait(5000);
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) demo();
else {
  user.classList.add("detect");
  answer.classList.add("show");
  status.textContent = "Answer restored on your computer";
}

// Mode switcher
const flow = document.getElementById("flow");
const flowDesc = document.getElementById("flow-desc");
const descs = {
  closed: "A model running on your own computer answers. Your documents, questions and answers never leave the device, and it works offline.",
  private: "Personal data is removed on your computer. You review the list, only the cleaned text goes to the cloud, and the real values are put back in the answer locally.",
  open: "Straight to the cloud model: fast, not private, and clearly labelled. A document is only shared after you say yes to that document.",
};
document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    const mode = tab.dataset.mode;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    flow.dataset.mode = mode;
    flow.querySelectorAll("[data-closed]").forEach((el) => (el.textContent = el.dataset[mode]));
    flowDesc.textContent = descs[mode];
  })
);

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const setMenu = (open) => {
  nav.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
