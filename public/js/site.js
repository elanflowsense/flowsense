// The web address of the booking calendar, between the quotes.
// This is Johnny's calendar for now. Swap it for Elan's when that link is ready.
// If it is empty, the booking pop-up says that scheduling isn't connected.
const BOOKING_URL = "https://calendar.app.google/L3Vv8qF7wKtuhieX7";

if (BOOKING_URL) {
  const link = document.getElementById("booking-link");
  link.href = BOOKING_URL;
  link.hidden = false;
  document.getElementById("booking-draft").hidden = true;
}

// Pop-ups: case studies and booking.
// If a pop-up opens another one, closing it returns focus to the button on the page.
let opener = null;

function closeDialog(dialog) {
  dialog.close();
  if (opener) opener.focus();
}

for (const button of document.querySelectorAll("[data-opens]")) {
  button.addEventListener("click", () => {
    const current = button.closest("dialog");
    if (current) {
      current.close();
    } else {
      opener = button.closest(".links.open") ? menu : button;
    }
    document.getElementById(button.dataset.opens).showModal();
  });
}

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target.closest("[data-closes]")) return closeDialog(dialog);
    // A click on the dark area around the pop-up closes it.
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    if (event.target === dialog && outside) closeDialog(dialog);
  });
}

// Case study tabs. Each set works on its own; arrow keys move between tabs.
for (const list of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];

  const select = (chosen) => {
    for (const tab of tabs) {
      const active = tab === chosen;
      tab.setAttribute("aria-selected", active);
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
  select(tabs[0]);
}

// Show one client quote at a time. The buttons wrap around in both directions.
const testimonialSlider = document.querySelector(".testimonial-slider");
if (testimonialSlider) {
  const slides = [...testimonialSlider.querySelectorAll(".quote-slide")];
  const status = testimonialSlider.querySelector(".testimonial-status");
  let activeIndex = 0;

  function showTestimonial(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
    });
    status.textContent = `${activeIndex + 1} of ${slides.length}`;
  }

  testimonialSlider.querySelector(".testimonial-prev").addEventListener("click", () => showTestimonial(activeIndex - 1));
  testimonialSlider.querySelector(".testimonial-next").addEventListener("click", () => showTestimonial(activeIndex + 1));
}

// Service cards turn over on hover, tap or keyboard.
for (const card of document.querySelectorAll(".service")) {
  const toggle = card.querySelector(".service-toggle");
  const back = card.querySelector(".service-back");
  const turn = (open) => {
    card.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    back.inert = !open;
  };
  turn(false);
  let hovered = false;
  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") { hovered = true; turn(true); }
  });
  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") { hovered = false; turn(false); }
  });
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return turn(false);
    if (!hovered || event.detail === 0) turn(!card.classList.contains("open"));
  });
  card.addEventListener("focusout", (event) => {
    if (!hovered && !card.contains(event.relatedTarget)) turn(false);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { turn(false); toggle.focus(); }
  });
}

// Copies the Ask AI question.
const copyQuestion = document.querySelector("[data-question]");
if (copyQuestion) {
  copyQuestion.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyQuestion.dataset.question);
      copyQuestion.textContent = "Question copied";
    } catch {
      copyQuestion.nextElementSibling.textContent = copyQuestion.dataset.question;
    }
  });
}

// Menu on phones and tablets.
const menu = document.querySelector(".menu");
const links = document.getElementById("links");

function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
}

menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", (event) => {
  if (event.target.closest("a, button")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

// Case studies: each stays at the top while the next one slides up over it.
// Only when every story fits on the screen, so nothing is ever cut off.
const work = document.getElementById("work");
if (work) {
  const rows = [...work.querySelectorAll(".case-row")];
  const wide = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");

  const banner = work.querySelector(".work-banner");

  function paint() {
    if (!work.classList.contains("stacked")) return;
    rows.forEach((row, index) => {
      const next = rows[index + 1];
      const covered = next ? Math.min(Math.max(1 - (next.getBoundingClientRect().top - banner.offsetHeight) / row.offsetHeight, 0), 1) : 0;
      row.style.setProperty("--covered", covered.toFixed(3));
      if (covered > 0.6) row.querySelector("video").pause();
    });
  }

  function layout() {
    work.classList.remove("stacked");
    // The longest story, plus 28px above and below, has to fit under the banner.
    const height = 56 + Math.max(...rows.map((row) => {
      const style = getComputedStyle(row);
      return row.offsetHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    }));
    // Each card fills the screen under the banner, so the next story stays out of sight.
    work.style.setProperty("--card-height", `${window.innerHeight - banner.offsetHeight}px`);
    work.style.setProperty("--banner-height", `${banner.offsetHeight}px`);
    work.classList.toggle("stacked", wide.matches && height + banner.offsetHeight <= window.innerHeight);
    paint();
  }

  window.addEventListener("scroll", () => requestAnimationFrame(paint), { passive: true });
  window.addEventListener("resize", layout);
  window.addEventListener("load", layout);
  document.fonts.ready.then(layout);
}
