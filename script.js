/**
 * ============================================
 * ARJUN K M — PORTFOLIO SCRIPT
 * Orchestrates: Loader → Lenis → GSAP → Particles
 *               → Cursor → Nav → Magnetic → Copy
 * ============================================
 */

"use strict";

// ============================================
// LOADER
// ============================================
const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  // Wait for loader animation then reveal page
  setTimeout(() => {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.7,
      ease: "power2.inOut",
      onComplete: () => {
        loader.style.display = "none";
        initAll();
      },
    });
  }, 2000);
});

// ============================================
// MASTER INIT
// ============================================
function initAll() {
  initLenis();
  initCursor();
  initNav();
  initHeroAnimations();
  initScrollReveal();
  initParticles();
  initMagneticButtons();
  initEmailCopy();
  initMobileMenu();
  initProjectHover();
}

// ============================================
// LENIS SMOOTH SCROLL
// ============================================
let lenis;

function initLenis() {
  lenis = new Lenis({
    duration: 1.3,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical",
    smooth: true,
    smoothTouch: false,
    touchMultiplier: 2,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Sync GSAP ScrollTrigger with Lenis
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// ============================================
// CUSTOM CURSOR
// ============================================
function initCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");

  let dotX = 0,
    dotY = 0;
  let ringX = 0,
    ringY = 0;
  let mouseX = 0,
    mouseY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    dotX = mouseX;
    dotY = mouseY;
    gsap.set(dot, { x: dotX, y: dotY });
  });

  // Ring follows with lag
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    gsap.set(ring, { x: ringX, y: ringY });
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state on interactive elements
  const hoverEls = document.querySelectorAll(
    "a, button, .skill-card, .project-card, .social-link, .contact-email-display, .freelance-card, .achievement-card",
  );

  hoverEls.forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("hovered"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hovered"));
  });

  // Hide on touch devices
  if ("ontouchstart" in window) {
    dot.style.display = "none";
    ring.style.display = "none";
  }
}

// ============================================
// NAVIGATION
// ============================================
function initNav() {
  const nav = document.getElementById("navbar");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Compact nav on scroll
    if (scrollY > 60) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }

    // Hide nav on scroll down, show on scroll up
    if (scrollY > lastScroll && scrollY > 100) {
      gsap.to(nav, { y: -100, duration: 0.4, ease: "power2.inOut" });
    } else {
      gsap.to(nav, { y: 0, duration: 0.4, ease: "power2.inOut" });
    }

    lastScroll = scrollY;
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      }
    });
  });
}

// ============================================
// HERO ANIMATIONS
// ============================================
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  // Eyebrow
  tl.to(
    ".hero-eyebrow",
    {
      opacity: 1,
      y: 0,
      duration: 1,
    },
    0.2,
  );

  // Name words — slide up from overflow hidden
  tl.to(
    ".hero-name .word",
    {
      y: 0,
      duration: 1.1,
      stagger: 0.12,
      ease: "expo.out",
    },
    0.4,
  );

  // Role line
  tl.to(
    ".hero-role",
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
    },
    0.7,
  );

  // Tagline
  tl.to(
    ".hero-tagline",
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
    },
    0.9,
  );

  // CTA
  tl.to(
    ".hero-cta-group",
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
    },
    1.1,
  );

  // Scroll indicator
  tl.to(
    ".hero-scroll-indicator",
    {
      opacity: 1,
      duration: 0.8,
    },
    1.4,
  );

  // Stats
  tl.to(
    ".hero-stats",
    {
      opacity: 1,
      duration: 1,
    },
    0.8,
  );

  // Parallax on scroll
  gsap.to(".hero-name", {
    yPercent: -15,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.to(".hero-tagline, .hero-role", {
    yPercent: -8,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // Animated gradient text on hero name — subtle hue shift
  gsap.to(".hero-name .gradient-text", {
    backgroundPosition: "200% center",
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
  gsap.registerPlugin(ScrollTrigger);

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
        delay: (i % 3) * 0.06, // subtle stagger for adjacent elements
      },
    );
  });

  // Section label reveals — slide from left
  document.querySelectorAll(".section-label").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
        },
      },
    );
  });

  // Skill cards — staggered grid reveal
  const skillCards = document.querySelectorAll(".skill-card");
  gsap.fromTo(
    skillCards,
    { opacity: 0, y: 60, scale: 0.96 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 80%",
      },
    },
  );

  // Project cards — slide in from bottom
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card, i) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
        delay: i * 0.1,
      },
    );
  });

  // Stats counter animation
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((el) => {
    const text = el.textContent;
    if (text === "∞" || text === "2nd") return;

    const numMatch = text.match(/(\d+)/);
    if (!numMatch) return;

    const target = parseInt(numMatch[1]);
    const suffix = text.replace(/\d+/, "");

    gsap.fromTo(
      { val: 0 },
      { val: target },
      {
        duration: 2,
        ease: "power2.out",
        onUpdate: function () {
          el.textContent = Math.round(this.targets()[0].val) + suffix;
        },
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      },
    );
  });

  // About orb parallax
  gsap.to(".about-orb", {
    y: 30,
    ease: "none",
    scrollTrigger: {
      trigger: "#about",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
    },
  });

  // Contact section — headline split reveal
  gsap.fromTo(
    ".contact-headline",
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: {
        trigger: ".contact-headline",
        start: "top 85%",
      },
    },
  );

  // Social links — staggered slide in
  gsap.fromTo(
    ".social-link",
    { opacity: 0, x: 40 },
    {
      opacity: 1,
      x: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".social-links",
        start: "top 85%",
      },
    },
  );
}

// ============================================
// CANVAS PARTICLES
// ============================================
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let W,
    H,
    particles = [];

  const COLORS = [
    "rgba(10, 244, 252, 0.6)",
    "rgba(155, 93, 229, 0.5)",
    "rgba(0, 245, 212, 0.4)",
    "rgba(247, 37, 133, 0.35)",
  ];

  function resize() {
    W = canvas.width = canvas.parentElement.offsetWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }

  window.addEventListener("resize", resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * W;
      this.y = H + Math.random() * 200;
      this.size = Math.random() * 2 + 0.5;
      this.speedY = -(Math.random() * 0.6 + 0.2);
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.6 + 0.2;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.life = 0;
      this.maxLife = 200 + Math.random() * 400;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.life * 0.02) * 0.3;
      this.life++;

      if (this.life > this.maxLife || this.y < -20) {
        this.reset();
      }
    }

    draw() {
      const fade =
        this.life < 40
          ? this.life / 40
          : this.life > this.maxLife * 0.8
            ? 1 - (this.life - this.maxLife * 0.8) / (this.maxLife * 0.2)
            : 1;

      ctx.save();
      ctx.globalAlpha = this.alpha * fade;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Create initial particles
  for (let i = 0; i < 60; i++) {
    const p = new Particle();
    p.y = Math.random() * H; // spread vertically on init
    p.life = Math.random() * p.maxLife;
    particles.push(p);
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(loop);
  }

  loop();

  window.addEventListener("resize", () => {
    resize();
    particles = [];
    for (let i = 0; i < 60; i++) {
      const p = new Particle();
      p.y = Math.random() * H;
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }
  });
}

// ============================================
// MAGNETIC BUTTONS
// ============================================
function initMagneticButtons() {
  const magnetics = document.querySelectorAll(".magnetic");

  magnetics.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * 0.28;
      const deltaY = (e.clientY - centerY) * 0.28;

      gsap.to(btn, {
        x: deltaX,
        y: deltaY,
        duration: 0.5,
        ease: "power3.out",
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)",
      });
    });
  });
}

// ============================================
// EMAIL COPY TO CLIPBOARD
// ============================================
function initEmailCopy() {
  const emailEl = document.getElementById("emailCopy");
  const tooltip = document.getElementById("copyTooltip");
  const emailTxt = "arjunkm.dev@gmail.com";

  if (!emailEl) return;

  emailEl.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailTxt);
      tooltip.classList.add("visible");

      gsap.fromTo(
        tooltip,
        { y: 0, opacity: 0 },
        { y: -4, opacity: 1, duration: 0.3, ease: "power2.out" },
      );

      setTimeout(() => {
        gsap.to(tooltip, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => {
            tooltip.classList.remove("visible");
            gsap.set(tooltip, { y: 0 });
          },
        });
      }, 2000);
    } catch (err) {
      // Fallback: open mail client
      window.location.href = `mailto:${emailTxt}`;
    }
  });

  // Resume button — placeholder action
  const resumeBtn = document.getElementById("resumeBtn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      // In production, replace with actual resume PDF path
      // window.open('/resume-arjun-km.pdf', '_blank');
      alert(
        "Resume download will be available soon! Contact me at arjunkm.dev@gmail.com",
      );
    });
  }
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  let isOpen = false;

  hamburger.addEventListener("click", () => {
    isOpen = !isOpen;
    mobileMenu.classList.toggle("open", isOpen);

    // Animate hamburger bars
    const bars = hamburger.querySelectorAll("span");
    if (isOpen) {
      gsap.to(bars[0], {
        rotate: 45,
        y: 7,
        duration: 0.3,
        ease: "power2.inOut",
      });
      gsap.to(bars[1], { opacity: 0, duration: 0.2 });
      gsap.to(bars[2], {
        rotate: -45,
        y: -7,
        duration: 0.3,
        ease: "power2.inOut",
      });
    } else {
      gsap.to(bars[0], {
        rotate: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
      gsap.to(bars[1], { opacity: 1, duration: 0.2 });
      gsap.to(bars[2], {
        rotate: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    }

    // Stagger menu items
    if (isOpen) {
      gsap.fromTo(
        mobileLinks,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.2,
        },
      );
    }
  });

  // Close on link click
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      isOpen = false;
      mobileMenu.classList.remove("open");
      const bars = hamburger.querySelectorAll("span");
      gsap.to(bars[0], {
        rotate: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
      gsap.to(bars[1], { opacity: 1, duration: 0.2 });
      gsap.to(bars[2], {
        rotate: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    });
  });
}

// ============================================
// PROJECT CARD GLOW FOLLOW
// ============================================
function initProjectHover() {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Dynamic glow that follows cursor
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      // Subtle 3D tilt
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = -(y - centerY) / 30;
      const rotateY = (x - centerX) / 30;

      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 800,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.6)",
      });
    });
  });

  // Skill card shine effect
  const skillCards = document.querySelectorAll(".skill-card");
  skillCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `
        radial-gradient(
          circle at ${x}% ${y}%,
          rgba(255,255,255,0.06) 0%,
          rgba(255,255,255,0.025) 40%,
          rgba(255,255,255,0.015) 100%
        )
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.background = "var(--glass)";
    });
  });
}

// ============================================
// AMBIENT GLOW FOLLOW (hero section)
// ============================================
(function initAmbientGlow() {
  const hero = document.getElementById("hero");
  if (!hero) return;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Move blob 2 subtly towards mouse
    gsap.to(".blob-2", {
      x: (e.clientX - window.innerWidth / 2) * 0.04,
      y: (e.clientY - window.innerHeight / 2) * 0.04,
      duration: 2,
      ease: "power2.out",
    });
  });
})();

// ============================================
// TEXT SCRAMBLE EFFECT — Hero eyebrow
// ============================================
(function initTextScramble() {
  const el = document.querySelector(".hero-eyebrow");
  if (!el) return;

  const chars = "アイウエオカキクケコABCDEFGHIJK!@#$%&*";
  const original = "Available for Opportunities";

  function scramble(duration = 1200) {
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;

      if (progress < 1) {
        const revealedLength = Math.floor(progress * original.length);
        let display = "";
        for (let i = 0; i < original.length; i++) {
          if (i < revealedLength) {
            display += original[i];
          } else if (original[i] === " ") {
            display += " ";
          } else {
            display += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        // Only update text node (not the ::before pseudo)
        el.lastChild.textContent = display;
        requestAnimationFrame(step);
      } else {
        el.lastChild.textContent = original;
      }
    }

    requestAnimationFrame(step);
  }

  // Run after loader
  setTimeout(scramble, 2400);
})();

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
(function initScrollProgress() {
  const bar = document.createElement("div");
  Object.assign(bar.style, {
    position: "fixed",
    top: "0",
    left: "0",
    height: "2px",
    width: "0%",
    background: "linear-gradient(90deg, #9b5de5, #0af4fc)",
    zIndex: "9999",
    pointerEvents: "none",
    transition: "width 0.1s linear",
    boxShadow: "0 0 8px #0af4fc",
  });
  document.body.appendChild(bar);

  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const total = document.body.scrollHeight - window.innerHeight;
    bar.style.width = `${(scrolled / total) * 100}%`;
  });
})();

// ============================================
// SECTION ACTIVE HIGHLIGHT IN NAV
// ============================================
(function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.style.color = "";
            if (link.getAttribute("href") === `#${entry.target.id}`) {
              link.style.color = "var(--electric-blue)";
            }
          });
        }
      });
    },
    { threshold: 0.4 },
  );

  sections.forEach((s) => observer.observe(s));
})();

// ============================================
// PERFORMANCE: PAUSE ANIMATIONS WHEN TAB HIDDEN
// ============================================
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    gsap.globalTimeline.pause();
    if (lenis) lenis.stop();
  } else {
    gsap.globalTimeline.resume();
    if (lenis) lenis.start();
  }
});
