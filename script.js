/**
 * Smart Color-Changing Bottle — Interactive Page Script
 * Beginner-friendly vanilla JavaScript with zero external dependencies.
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initActiveNavOnScroll();
  initScrollReveal();
  initTemperatureDemo();
  initBuyDemo();
  initContactDemo();
});

/* --------------------------------------------------------------------------
   1. Mobile Hamburger Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (!navToggle || !primaryNav) return;

  const closeMenu = () => {
    primaryNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile drawer after clicking a section link
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* --------------------------------------------------------------------------
   2. Highlight Current Section Link in Navbar
   -------------------------------------------------------------------------- */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const matches = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", matches);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   3. Smooth Fade-In Animation as Sections Scroll into View
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Interactive Temperature Color-Changing Demo
   -------------------------------------------------------------------------- */
function initTemperatureDemo() {
  const slider = document.getElementById("temp-slider");
  const readout = document.getElementById("temp-readout");
  const demoBottle = document.getElementById("demo-bottle");
  const demoBadge = document.getElementById("demo-badge");
  const demoDesc = document.getElementById("demo-description");
  const presetBtns = document.querySelectorAll(".preset-btn");

  if (!slider || !readout || !demoBottle || !demoBadge || !demoDesc) return;

  const TEMP_STATES = {
    cold: {
      className: "state-cold",
      label: "Ice Cold",
      badgeBg: "var(--cold-soft)",
      badgeColor: "var(--cold)",
      description: "Band glows Glacier Blue—your drink is chilled and ready.",
    },
    neutral: {
      className: "state-neutral",
      label: "Mild / Ambient",
      badgeBg: "var(--neutral-soft)",
      badgeColor: "var(--neutral)",
      description: "Band stays Cool Graphite—ideal for room-temperature sipping.",
    },
    hot: {
      className: "state-hot",
      label: "Hot Beverage",
      badgeBg: "var(--hot-soft)",
      badgeColor: "var(--hot)",
      description: "Band shifts to Ember Coral—visual alert that your drink is hot.",
    },
  };

  function updateTemperatureUI(celsius) {
    const tempC = Number(celsius);
    const tempF = Math.round((tempC * 9) / 5 + 32);
    readout.textContent = `${tempC}°C (${tempF}°F)`;

    const stateKey = tempC < 10 ? "cold" : tempC < 45 ? "neutral" : "hot";
    const state = TEMP_STATES[stateKey];

    demoBottle.classList.remove("state-cold", "state-neutral", "state-hot");
    demoBottle.classList.add(state.className);

    demoBadge.textContent = state.label;
    demoBadge.style.backgroundColor = state.badgeBg;
    demoBadge.style.color = state.badgeColor;
    demoDesc.textContent = state.description;

    presetBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.temp) === tempC);
    });
  }

  slider.addEventListener("input", (event) => {
    updateTemperatureUI(event.target.value);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTemp = btn.dataset.temp;
      slider.value = targetTemp;
      updateTemperatureUI(targetTemp);
    });
  });

  updateTemperatureUI(slider.value);
}

/* --------------------------------------------------------------------------
   5. Buy Section Demo Options & Confirmation Modal (No Real Payment)
   -------------------------------------------------------------------------- */
function initBuyDemo() {
  const UNIT_PRICE = 39;
  let quantity = 1;
  let selectedFinish = "Obsidian Matte";

  const finishLabel = document.getElementById("selected-finish");
  const swatchBtns = document.querySelectorAll(".swatch-btn");
  const decreaseBtn = document.getElementById("qty-decrease");
  const increaseBtn = document.getElementById("qty-increase");
  const qtyValue = document.getElementById("qty-value");
  const totalDisplay = document.getElementById("buy-total");

  const buyNowBtn = document.getElementById("buy-now-btn");
  const modal = document.getElementById("buy-modal");
  const modalSummary = document.getElementById("modal-summary");
  const closeModalBtn = document.getElementById("close-modal-btn");

  if (!buyNowBtn || !modal || !closeModalBtn) return;

  function renderOrderSummary() {
    if (qtyValue) qtyValue.textContent = String(quantity);
    if (totalDisplay) totalDisplay.textContent = `$${quantity * UNIT_PRICE}`;
    if (finishLabel) finishLabel.textContent = selectedFinish;
  }

  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedFinish = btn.dataset.finish || "Obsidian Matte";
      swatchBtns.forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      renderOrderSummary();
    });
  });

  if (decreaseBtn) {
    decreaseBtn.addEventListener("click", () => {
      if (quantity > 1) {
        quantity -= 1;
        renderOrderSummary();
      }
    });
  }

  if (increaseBtn) {
    increaseBtn.addEventListener("click", () => {
      if (quantity < 10) {
        quantity += 1;
        renderOrderSummary();
      }
    });
  }

  const closeModal = () => {
    modal.hidden = true;
    buyNowBtn.focus();
  };

  buyNowBtn.addEventListener("click", () => {
    const total = quantity * UNIT_PRICE;
    if (modalSummary) {
      modalSummary.textContent = `You selected ${quantity} × Smart Color-Changing Bottle (${selectedFinish}) for $${total}.`;
    }
    modal.hidden = false;
    closeModalBtn.focus();
  });

  closeModalBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  renderOrderSummary();
}

/* --------------------------------------------------------------------------
   6. Contact Form Demo Validation (Front-End Only)
   -------------------------------------------------------------------------- */
function initContactDemo() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    feedback.classList.remove("success", "error");

    if (!name || !emailValid || !message) {
      feedback.textContent = "Please enter your name, a valid email address, and a message.";
      feedback.classList.add("error");
      return;
    }

    feedback.textContent = `Demo confirmation: Thanks, ${name}! (No real message was sent to a server.)`;
    feedback.classList.add("success");
    form.reset();
  });
}
