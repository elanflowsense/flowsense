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
    const name = slides[activeIndex].querySelector(".person b").textContent;
    status.textContent = `${activeIndex + 1} of ${slides.length} · ${name}`;
  }

  testimonialSlider.querySelector(".testimonial-prev").addEventListener("click", () => showTestimonial(activeIndex - 1));
  testimonialSlider.querySelector(".testimonial-next").addEventListener("click", () => showTestimonial(activeIndex + 1));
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
