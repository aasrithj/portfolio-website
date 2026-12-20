const portfolioEmail = "aasrithj2012@gmail.com";

function createMailtoUrl(subject, body) {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${portfolioEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}

function handleMailFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  if (form.dataset.mailForm === "newsletter") {
    const email = formData.get("email");
    window.location.href = createMailtoUrl(
      "Newsletter subscription request",
      `Please add ${email} to the newsletter.`,
    );
    return;
  }

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  window.location.href = createMailtoUrl("Portfolio contact message", body);
}

document.querySelectorAll("form[data-mail-form]").forEach((form) => {
  form.addEventListener("submit", handleMailFormSubmit);
});

const messageBox = document.querySelector(".contact-form .form-textarea");

function fitMessageBox() {
  messageBox.style.height = "auto";
  messageBox.style.height = `${messageBox.scrollHeight}px`;
}

messageBox.addEventListener("input", fitMessageBox);
window.addEventListener("resize", fitMessageBox);

const navToggle = document.querySelector(".nav-toggle");
const siteNavigation = document.querySelector("#site-navigation");

function setNavigationOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  siteNavigation.classList.toggle("is-open", isOpen);
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setNavigationOpen(!isOpen);
});

siteNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNavigationOpen(false);
});

let resizeTimer;

window.addEventListener("resize", () => {
  siteNavigation.classList.add("no-transition");
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    siteNavigation.classList.remove("no-transition");
  }, 200);
});
