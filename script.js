const toggle = document.querySelector("#nav-toggle");
const links = document.querySelector("#nav-links");
const year = document.querySelector("#year");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    links.classList.toggle("open", !expanded);
  });

  links.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("open");
      toggle.focus();
    }
  });
}

if (year) year.textContent = String(new Date().getFullYear());
