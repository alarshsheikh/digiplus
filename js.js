window.addEventListener("scroll", () => {
  const nav = document.getElementById("mainNav");
  const light = window.scrollY <= 80;

  nav.className = `navbar navbar-expand-lg position-fixed w-100 top-0 ${light ? "navbar-dark" : "navbar-light bg-white"}`;
  nav.style.background = light ? "transparent" : "white";

  document.querySelectorAll(".nav-link, .fw-semibold").forEach(el => {
    el.classList.toggle("text-light", light);
    el.classList.toggle("text-dark", !light);
  });

  const phoneIcon = nav.querySelector(".fa-phone-volume");
  if (phoneIcon) {
    phoneIcon.classList.toggle("text-warning", light);
    phoneIcon.classList.toggle("text-dark", !light);
  }

  const logo = nav.querySelector(".navbar-brand img");
  if (logo) logo.src = light ? "img/logo-wide-white.png" : "img/logo-wide.png";
});

gsap.registerPlugin(ScrollTrigger);

[
  ".funnel-heading",
  ".approach-heading",
  ".empower-heading",
  ".empower",
  ".WEHAVAE",
  ".AGENCY",
  ".EMPRO",
  ".WETALK",
  ".GET",
  ".NREW",
  ".Lets"
].forEach(sel => {
  gsap.from(sel, {
    scrollTrigger: {
      trigger: sel,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    x: 150,
    opacity: 0,
    duration: 1.4,
    ease: "power1.inOut"  
  });
});
// Get button
const backToTopBtn = document.getElementById("backToTop");

// Show button after scrolling 200px
window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

// Smooth scroll to top
backToTopBtn.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
