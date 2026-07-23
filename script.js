/* ==================== Toggle Icon Navbar ==================== */
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
  menuIcon.onclick = () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
  };
}

/* ==================== Scroll Sections Active Links ==================== */
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  let top = window.scrollY;

  sections.forEach((sec) => {
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
      });
      let activeLink = document.querySelector("header nav a[href*=" + id + "]");
      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });

  /* ==================== Sticky Navbar ==================== */
  let header = document.querySelector("header");
  if (header) {
    header.classList.toggle("sticky", window.scrollY > 100);
  }

  /* ==================== Remove Toggle Icon & Navbar on Click ==================== */
  if (menuIcon && navbar) {
    menuIcon.classList.remove("bx-x");
    navbar.classList.remove("active");
  }
};

/* ==================== Scroll Reveal ==================== */
if (typeof ScrollReveal !== 'undefined') {
  ScrollReveal({
    distance: "80px",
    duration: 2000,
    delay: 200,
  });

  ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
  ScrollReveal().reveal(".home-img, .services-container, .portfolio-box, .contact form", { origin: "bottom" });
  ScrollReveal().reveal(".home-content h1, .about-img", { origin: "left" });
  ScrollReveal().reveal(".home-content p, .about-content", { origin: "right" });
}

/* ==================== Typed JS ==================== */
if (typeof Typed !== 'undefined' && document.querySelector('.multiple-text')) {
  const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'React Specialist', 'Web Developer', 'UI/UX Enthusiast'],
    typeSpeed: 90,
    backSpeed: 70,
    backDelay: 1200,
    loop: true
  });
}

/* ==================== Contact Form Submission ==================== */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    // Form submits via mailto standard behavior or provides instant feedback
    formStatus.textContent = "Thank you! Preparing your message...";
    setTimeout(() => {
      formStatus.textContent = "Your message form is ready to send.";
    }, 1500);
  });
}