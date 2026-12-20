/* Flush Gordon Plumbing: interactions
   - Mobile nav toggle
   - Suburb coverage checker
   - Quote form validation (demo: no data leaves the browser)
   - Scroll reveal + footer year
*/
(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
  }

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("open", !open);
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });

  /* ---------- Suburb checker ---------- */
  const suburbs = [
    "joondalup", "scarborough", "wanneroo", "stirling", "fremantle", "rockingham",
    "mandurah", "canning vale", "midland", "mundaring", "kalamunda", "ellenbrook",
    "perth", "subiaco", "victoria park", "leederville", "cottesloe", "morley",
    "armadale", "baldivis", "bassendean", "belmont", "cannington", "claremont",
    "guildford", "hillarys", "innaloo", "maylands", "mt lawley", "osborne park",
    "south perth", "swan view", "thornlie", "willetton", "darlington", "glen forrest"
  ];
  const suburbForm = document.getElementById("suburb-form");
  const suburbInput = document.getElementById("suburb");
  const suburbResult = document.getElementById("suburb-result");

  suburbForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = suburbInput.value.trim();
    const value = raw.toLowerCase();
    suburbResult.className = "suburb-result";

    if (!value) {
      suburbResult.textContent = "Pop in a suburb or postcode first.";
      suburbResult.classList.add("maybe");
      return;
    }

    // Perth metro postcodes sit roughly between 6000 and 6199 (plus Mandurah 621x)
    const isPostcode = /^\d{4}$/.test(value);
    const postcode = isPostcode ? Number(value) : null;
    const inMetro = isPostcode
      ? (postcode >= 6000 && postcode <= 6199) || (postcode >= 6208 && postcode <= 6214)
      : suburbs.includes(value);

    if (inMetro) {
      suburbResult.textContent = `Good news! ${raw} is inside our patrol zone. 🚀`;
      suburbResult.classList.add("ok");
    } else {
      suburbResult.textContent = `${raw} might be just outside our usual zone. Give us a call and we'll see what we can do.`;
      suburbResult.classList.add("maybe");
    }
  });

  /* ---------- Quote form ---------- */
  const form = document.getElementById("quote-form");
  const status = document.getElementById("form-status");

  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please tell us your name."),
    phone: (v) =>
      /^(\+61|0)[2-478]\d{8}$/.test(v.replace(/[\s()-]/g, ""))
        ? ""
        : "Please enter an Australian phone number, e.g. 0412 345 678.",
    email: (v) => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "That email doesn't look quite right."),
    service: (v) => (v ? "" : "Choose the service you need.")
  };

  function validateField(name) {
    const input = form.elements[name];
    const message = rules[name](input.value);
    const errorEl = document.getElementById(`${name}-error`);
    errorEl.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", `${name}-error`);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
    return !message;
  }

  // Re-check a flagged field as soon as it changes, so its error clears while
  // typing. Clearing on blur instead would shift the layout mid-click and make
  // the Send button jump away from the pointer.
  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    const recheck = () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(name);
    };
    input.addEventListener("input", recheck);
    input.addEventListener("change", recheck);
    input.addEventListener("blur", () => {
      if (input.value.trim()) validateField(name);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";
    const results = Object.keys(rules).map(validateField);
    const firstInvalid = Object.keys(rules).find((n, i) => !results[i]);

    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      status.textContent = "Nearly there. Please fix the highlighted fields.";
      return;
    }

    const firstName = form.elements.name.value.trim().split(" ")[0];
    const urgency = form.elements.urgency.value;
    status.classList.add("success");
    status.textContent =
      urgency === "Now"
        ? `Signal received, ${firstName}! A hero will call you within 15 minutes. (Demo only: nothing was sent.)`
        : `Thanks ${firstName}! We'll be in touch with your quote shortly. (Demo only: nothing was sent.)`;
    form.reset();
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(".card, .steps li, .zone-list li, .review, details");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 3) * 80}ms`;
      io.observe(el);
    });
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
