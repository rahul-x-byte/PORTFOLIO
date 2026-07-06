const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const hoverTargets = document.querySelectorAll("a, button, .project-card, .skill-card");
const cityBg = document.querySelector(".city-bg");
const body = document.body;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

function moveCursor(event) {
  mouseX = event.clientX;
  mouseY = event.clientY;
  cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
}

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateRing);
}

function clearCursorModes() {
  cursorRing.classList.remove("is-hovering", "cursor-nav", "cursor-project", "cursor-contact");
}

function setHoverState(target) {
  clearCursorModes();

  if (!target) return;

  if (target.closest(".project-card")) {
    cursorRing.classList.add("cursor-project");
    return;
  }

  if (target.closest(".nav-shell")) {
    cursorRing.classList.add("cursor-nav");
    return;
  }

  if (target.closest(".contact-grid, .social-rail")) {
    cursorRing.classList.add("cursor-contact");
    return;
  }

  if (target.matches("a, button")) {
    cursorRing.classList.add("is-hovering");
  }
}

function createRipple(event) {
  if (reduceMotion) return;

  const ripple = document.createElement("span");
  ripple.className = "cursor-ripple";
  ripple.style.left = `${event.clientX}px`;
  ripple.style.top = `${event.clientY}px`;
  body.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 650);
}

function updateParallax(event) {
  if (!cityBg || reduceMotion) return;

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const offsetX = ((event.clientX - centerX) / centerX) * 10;
  const offsetY = ((event.clientY - centerY) / centerY) * 8;

  cityBg.style.setProperty("--parallax-x", `${offsetX.toFixed(2)}px`);
  cityBg.style.setProperty("--parallax-y", `${offsetY.toFixed(2)}px`);
}

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", moveCursor);
  window.addEventListener("mousemove", updateParallax);
  window.addEventListener("click", createRipple);
  animateRing();
  hoverTargets.forEach((target) => {
    target.addEventListener("mouseenter", () => setHoverState(target));
    target.addEventListener("mouseleave", clearCursorModes);
  });
} else {
  cursorDot.style.display = "none";
  cursorRing.style.display = "none";
}

window.addEventListener("blur", clearCursorModes);
