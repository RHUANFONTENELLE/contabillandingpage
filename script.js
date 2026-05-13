const mobileToggle = document.querySelector(".mobile-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-links a, .nav-panel .btn");
const revealElements = document.querySelectorAll(".reveal");

function closeMobileMenu() {
  mobileToggle.classList.remove("is-active");
  navPanel.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  mobileToggle.setAttribute("aria-expanded", "false");
}

mobileToggle.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("is-open");
  mobileToggle.classList.toggle("is-active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  mobileToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navPanel.classList.contains("is-open")) {
    closeMobileMenu();
  }
});

// Observa os blocos da página e aplica a animação suave de entrada.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -70px 0px",
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// Realça o header após o início da rolagem para melhorar a leitura.
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.24)";
  } else {
    header.style.boxShadow = "none";
  }
});
