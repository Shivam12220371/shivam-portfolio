const typewriter = document.getElementById("typewriter");
const phrases = ["digital experiences.", "full-stack applications.", "ideas into products.", "clean, useful software."];
let phraseIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  if (!typewriter) return;
  const phrase = phrases[phraseIndex];
  typewriter.textContent = phrase.slice(0, charIndex);
  let delay = deleting ? 38 : 72;
  if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1450; }
  else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 350; }
  charIndex += deleting ? -1 : 1;
  window.setTimeout(typeLoop, delay);
}
typeLoop();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const progress = document.getElementById("scrollProgress");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

document.getElementById("year").textContent = new Date().getFullYear();

