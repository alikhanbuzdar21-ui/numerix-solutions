// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function showToast(msg) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = "block";
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => (toast.style.display = "none"), 2600);
}

// Active nav highlight (based on current file name)
(function setActiveNav(){
  const path = window.location.pathname.split("/").pop() || "index.html";
  $$('nav a[data-page]').forEach(a => {
    if (a.getAttribute("data-page") === path) a.classList.add("active");
  });
})();

// Mobile menu
const burger = $("#burger");
const mobilePanel = $("#mobilePanel");
if (burger && mobilePanel) {
  burger.addEventListener("click", () => mobilePanel.classList.toggle("open"));
  $$("#mobilePanel a").forEach(a => a.addEventListener("click", () => mobilePanel.classList.remove("open")));
}

// Theme toggle (optional)
const themeBtn = $("#themeBtn");
if (themeBtn) {
  const saved = localStorage.getItem("theme");
  if (saved === "light") document.body.classList.add("light");

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  });
}

// FAQ accordion
$$(".faqItem").forEach(item => {
  const q = $(".faqQ", item);
  if (!q) return;
  q.addEventListener("click", () => item.classList.toggle("open"));
});

// Contact form demo validation
const form = $("#contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#name")?.value.trim();
    const email = $("#email")?.value.trim();
    const message = $("#message")?.value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in name, email, and message.");
      return;
    }

    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!okEmail) {
      showToast("Please enter a valid email address.");
      return;
    }

    form.reset();
    showToast("Message sent! (Front-end demo for assignment)");
  });
}

// Footer year
const year = $("#year");
if (year) year.textContent = new Date().getFullYear();