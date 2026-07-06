const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");
const navShell = document.querySelector(".nav-shell");
const revealState = new WeakMap();

revealItems.forEach((item, index) => {
  item.style.setProperty("--delay", `${Math.min(index * 55, 220)}ms`);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const state = revealState.get(entry.target) || {
        lastTop: null,
        isVisible: false,
      };
      const currentTop = entry.boundingClientRect.top;
      const scrollingDown = state.lastTop === null ? true : currentTop < state.lastTop;
      const isReady = entry.isIntersecting && entry.intersectionRatio >= 0.15;

      state.lastTop = currentTop;

      if (isReady) {
        entry.target.classList.toggle("reveal-up", !scrollingDown);
        entry.target.classList.add("is-visible");
        state.isVisible = true;
      } else if (state.isVisible) {
        entry.target.classList.remove("is-visible");
        state.isVisible = false;
      }

      revealState.set(entry.target, state);
    });
  },
  { threshold: [0.15, 0.3], rootMargin: "0px 0px -10% 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

let activeNavLink = navLinks[0] || null;

function moveNavIndicator(link) {
  if (!navShell || !link || !navShell.contains(link)) return;

  const shellRect = navShell.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const width = Math.max(linkRect.width, 88);
  const x = linkRect.left - shellRect.left;

  navShell.style.setProperty("--indicator-x", `${x}px`);
  navShell.style.setProperty("--indicator-w", `${width}px`);
}

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
        if (isActive) activeNavLink = link;
      });
      moveNavIndicator(activeNavLink);
    });
  },
  { threshold: 0.38, rootMargin: "-18% 0px -42% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

window.addEventListener("load", () => moveNavIndicator(activeNavLink));
window.addEventListener("resize", () => moveNavIndicator(activeNavLink));
