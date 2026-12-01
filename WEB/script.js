const authDialog = document.getElementById("auth-dialog");
const authTitle = document.getElementById("auth-title");
const authSubmit = document.getElementById("auth-submit");
const authNameRow = document.getElementById("auth-name-row");
const authName = document.getElementById("auth-name");
const authPassword = document.getElementById("auth-password");
const authMessage = document.getElementById("auth-message");
const navigation = document.getElementById("main-navigation");
const menuButton = document.getElementById("mobile-menu-toggle");

function closeMobileMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", function () {
  navigation.classList.toggle("is-open");
  const menuIsOpen = navigation.classList.contains("is-open");
  menuButton.setAttribute("aria-expanded", menuIsOpen);
  menuButton.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", menuIsOpen);
});

document.querySelectorAll(".desktop-navigation__list a").forEach(function (link) {
  link.addEventListener("click", function () {
    closeMobileMenu();
  });
});

function openAuthForm(type) {
  const isSignup = type === "signup";
  closeMobileMenu();

  authTitle.textContent = isSignup ? "Sign up" : "Login";
  authSubmit.textContent = isSignup ? "Create account" : "Login";
  authNameRow.hidden = !isSignup;
  authName.required = isSignup;
  authPassword.autocomplete = isSignup ? "new-password" : "current-password";
  authMessage.textContent = "";
  authDialog.showModal();
}

document.querySelector('[data-auth-open="login"]').addEventListener("click", function () {
  openAuthForm("login");
});

document.querySelectorAll('[data-auth-open="signup"]').forEach(function (button) {
  button.addEventListener("click", function () {
    openAuthForm("signup");
  });
});

document.getElementById("auth-close").addEventListener("click", function () {
  authDialog.close();
});

document.getElementById("auth-form").addEventListener("submit", function (event) {
  event.preventDefault();
  authMessage.textContent = "Форма заполнена. Для настоящего входа или регистрации нужно подключить сервер.";
});
