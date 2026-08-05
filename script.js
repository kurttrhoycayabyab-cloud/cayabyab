const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const heroStrings = document.querySelector(".hero-strings");
const noteSymbols = ["♪", "♫", "♩", "♬"];

function spawnNotes(string, clientX) {
  const rect = string.getBoundingClientRect();
  const heroRect = heroStrings.getBoundingClientRect();
  const baseX = clientX - heroRect.left;
  const y = rect.top - heroRect.top + 15;

  for (let i = 0; i < 1; i++) {
    const note = document.createElement("span");
    note.className = "music-note";
    note.textContent = noteSymbols[Math.floor(Math.random() * noteSymbols.length)];
    note.style.left = baseX + (Math.random() * 90 - 45) + "px";
    note.style.top = y - 15 + "px";
    note.style.fontSize = 4.5 + Math.random() * 1 + "rem";
    note.style.animationDelay = i * 0.1 + "s";
    heroStrings.appendChild(note);
    note.addEventListener("animationend", () => note.remove());
  }
}

function pluck(string, e) {
  string.classList.remove("wiggling");
  void string.offsetWidth;
  string.classList.add("wiggling");
  spawnNotes(string, e.clientX);
}

document.querySelectorAll(".g-string").forEach((string) => {
  string.addEventListener("mouseenter", (e) => pluck(string, e));
  string.addEventListener("mousedown", (e) => pluck(string, e));
  string.addEventListener("animationend", () => {
    string.classList.remove("wiggling");
  });
});

document.querySelectorAll(".skill-card").forEach((card, i) => {
  card.style.transitionDelay = (i % 6) * 45 + "ms";
});

document.querySelectorAll(".contact-card").forEach((card, i) => {
  card.style.transitionDelay = i * 90 + "ms";
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("visible", entry.isIntersecting);
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
