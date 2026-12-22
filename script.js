const contactEndpoint = "/api/contact";
const newsletterEndpoint = "/api/newsletter";
let sendButtonTimer;
let subscribeButtonTimer;

function setSendButton(button, text, isDisabled) {
  button.textContent = text;
  button.disabled = isDisabled;
}

async function sendContactMessage(form) {
  const button = form.querySelector(".send-button");
  const defaultText = "Send →";

  clearTimeout(sendButtonTimer);
  setSendButton(button, "Sending…", true);

  try {
    const response = await fetch(contactEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });

    if (!response.ok) throw new Error("Request failed");

    showContactSuccess(form);
  } catch {
    setSendButton(button, "Try again", false);
    sendButtonTimer = setTimeout(() => setSendButton(button, defaultText, false), 3000);
  }
}

function showContactSuccess(form) {
  const formContainer = form.closest(".section-4-form-container");
  const formBox = form.closest(".parent-form-container");
  const successMessage = formBox.querySelector(".form-success");

  formContainer.style.minHeight = `${formContainer.offsetHeight}px`;
  form.reset();
  form.hidden = true;
  formBox.classList.add("is-sent");
  successMessage.hidden = false;
}

async function sendNewsletterSignup(form) {
  const button = form.querySelector('button[type="submit"]');
  const defaultText = "Subscribe";

  clearTimeout(subscribeButtonTimer);
  setSendButton(button, "Subscribing…", true);

  try {
    const response = await fetch(newsletterEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });

    if (!response.ok) throw new Error("Request failed");

    showNewsletterSuccess(form);
  } catch {
    setSendButton(button, "Try again", false);
    subscribeButtonTimer = setTimeout(() => setSendButton(button, defaultText, false), 3000);
  }
}

function showNewsletterSuccess(form) {
  const successMessage = form.parentElement.querySelector(".newsletter-success");

  form.reset();
  form.hidden = true;
  successMessage.hidden = false;
}

function handleMailFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;

  if (form.dataset.mailForm === "newsletter") {
    sendNewsletterSignup(form);
    return;
  }

  sendContactMessage(form);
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
