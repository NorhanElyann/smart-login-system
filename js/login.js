// ============================================================
//  login.js  –  Logic for the Login page (index.html)
// ============================================================

// Redirect if already logged in
if (Auth.getActive()) window.location.href = "home.html";

const form = document.getElementById("loginForm");
const emailEl = document.getElementById("email");
const emailErr = document.getElementById("emailErr");
const passEl = document.getElementById("password");
const passErr = document.getElementById("passErr");
const alertBox = document.getElementById("alertBox");
const submitBtn = document.getElementById("submitBtn");
const togglePass = document.getElementById("togglePass");
const toggleIcon = document.getElementById("toggleIcon");

// Clear errors on input
emailEl.addEventListener("input", () => Auth.clearError(emailEl, emailErr));
passEl.addEventListener("input", () => Auth.clearError(passEl, passErr));

// Toggle password visibility
togglePass.addEventListener("click", () => {
  const show = passEl.type === "password";
  passEl.type = show ? "text" : "password";
  toggleIcon.className = show ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
});

// Form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  Auth.hideAlert(alertBox);

  const email = emailEl.value.trim();
  const password = passEl.value;

  let ok = true;
  const eErr = Auth.validateEmail(email);
  const pErr = Auth.validatePassword(password);

  if (eErr) {
    Auth.showError(emailEl, emailErr, eErr);
    ok = false;
  }
  if (pErr) {
    Auth.showError(passEl, passErr, pErr);
    ok = false;
  }
  if (!ok) return;

  submitBtn.classList.add("btn-loading");
  submitBtn.innerHTML = "Signing in&hellip;";

  await new Promise((r) => setTimeout(r, 800));

  const users = Auth.getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.password !== password) {
    submitBtn.classList.remove("btn-loading");
    submitBtn.innerHTML =
      '<i class="fa-solid fa-arrow-right-to-bracket"></i> Sign In';
    Auth.showAlert(alertBox, "Invalid email or password. Please try again.");
    return;
  }

  Auth.setActive(user);
  window.location.href = "home.html";
});
