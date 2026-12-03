// -------------------------------------------------------
// JEROM'S PORTFOLIO — beginner-friendly vanilla JavaScript
// -------------------------------------------------------

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");

// Mobile navigation: open/close menu and close it after a link is selected.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation for the hero role.
const typedRole = document.getElementById("typedRole");
const roles = ["BCA (AI & Data Analytics) Student", "Curious Problem Solver", "Future Data & Tech Professional"];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  typedRole.textContent = currentRole.substring(0, letterIndex);

  if (!deleting && letterIndex < currentRole.length) {
    letterIndex++;
    setTimeout(typeRole, 75);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 35);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1300 : 350);
  }
}
typeRole();

// Light/dark mode. The chosen mode stays while the page is open.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const lightModeOn = document.body.classList.contains("light-mode");
  themeToggle.textContent = lightModeOn ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightModeOn ? "Switch to dark mode" : "Switch to light mode");
});

// Reveal elements as they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the navigation link for the section currently in view.
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

// Back-to-top button appears after scrolling down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Placeholder project/certificate links should not navigate to an empty page.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this sample link with your real project, repository, or certificate URL.");
    }
  });
});

// Contact form validation. This does NOT send data to a server.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("subject"),
    document.getElementById("message")
  ];

  let allValid = true;
  fields.forEach((field) => {
    const isEmpty = field.value.trim() === "";
    const isInvalidEmail = field.type === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());

    field.classList.toggle("invalid", isEmpty || isInvalidEmail);
    if (isEmpty || isInvalidEmail) allValid = false;
  });

  if (!allValid) {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.className = "form-feedback error";
    return;
  }

  formFeedback.textContent = "Looks good! This is a front-end demo only. Connect a backend or form service to send messages.";
  formFeedback.className = "form-feedback success";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});

// Show the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
