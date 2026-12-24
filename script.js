
// ==============================
// LOADER + INTRO SCREEN
// ==============================

const loader = document.getElementById("loader");
const num = document.getElementById("loaderNumber");
const hello = document.getElementById("helloScreen");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function startPortfolio() {

  if (!loader || !num || !hello) {
    console.error("Loader elements not found!");
    document.body.classList.add("portfolio-ready");
    return;
  }

  if (prefersReducedMotion) {
    num.textContent = "100%";
    loader.classList.add("done");
    hello.classList.remove("active", "leave");
    hello.setAttribute("aria-hidden", "true");
    document.body.classList.add("portfolio-ready");
    return;
  }

  let n = 0;

  const timer = setInterval(() => {

    n += Math.ceil(Math.random() * 7);

    if (n >= 100) {

      n = 100;
      clearInterval(timer);

      num.textContent = "100%";

      setTimeout(() => {

        loader.classList.add("done");

        hello.classList.add("active");
        hello.setAttribute("aria-hidden", "false");

        setTimeout(() => {

          hello.classList.add("leave");
          document.body.classList.add("portfolio-ready");

          setTimeout(() => {

            hello.classList.remove("active", "leave");
            hello.setAttribute("aria-hidden", "true");

          }, 1200);

        }, 2100);

      }, 650);

    } else {

      num.textContent = n + "%";

    }

  }, 35);

}

startPortfolio();


// ==============================
// CUSTOM CURSOR
// ==============================

const cursor = document.getElementById("cursor");

const isTouchDevice = window.matchMedia(
  "(pointer: coarse)"
).matches;

if (cursor && !isTouchDevice) {

  window.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

  });

  document.querySelectorAll(
    "a, button, .skill, .project"
  ).forEach((el) => {

    el.addEventListener("mouseenter", () => {
      cursor.classList.add("big");
    });

    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("big");
    });

  });

} else if (cursor) {

  cursor.style.display = "none";

}


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, obs) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");
          obs.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  revealElements.forEach((element) => {
    element.classList.add("show");
  });

}


// ==============================
// ACTIVE NAVIGATION ON SCROLL
// ==============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav nav a");

function updateActiveNavigation() {

  const scrollPosition = window.scrollY + 150;

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionBottom
    ) {

      navLinks.forEach((link) => {

        const isActive =
          link.getAttribute("href") === "#" + section.id;

        link.style.opacity = isActive ? "1" : ".55";

      });

    }

  });

}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);


// ==============================
// SMOOTH SCROLLING
// ==============================

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (e) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

    }

  });

});


// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

if (menuBtn && nav) {

  menuBtn.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuBtn.classList.toggle("active", isOpen);

    menuBtn.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  nav.querySelectorAll("nav a").forEach((link) => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");
      menuBtn.classList.remove("active");

      menuBtn.setAttribute("aria-expanded", "false");

    });

  });

}


// ==============================
// PORTRAIT 3D TILT EFFECT
// ==============================

const portrait = document.querySelector(".portrait-card");

if (portrait && !isTouchDevice && !prefersReducedMotion) {

  portrait.addEventListener("mousemove", (e) => {

    const rect = portrait.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    portrait.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-6px)
      scale(1.015)
    `;

    portrait.style.setProperty("--mouse-x", `${x}px`);
    portrait.style.setProperty("--mouse-y", `${y}px`);

  });

  portrait.addEventListener("mouseleave", () => {

    portrait.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0)
      scale(1)
    `;

  });

}
