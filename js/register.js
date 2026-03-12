// ============================================================
//  register.js  –  Logic for the Register page (register.html)
// ============================================================

// Redirect if already logged in
if (Auth.getActive()) window.location.href = "home.html";

const form = document.getElementById("registerForm");
const nameEl = document.getElementById("fullname");
const nameErr = document.getElementById("nameErr");
const emailEl = document.getElementById("email");
const emailErr = document.getElementById("emailErr");
const passEl = document.getElementById("password");
const passErr = document.getElementById("passErr");
const confirmEl = document.getElementById("confirm");
const confirmErr = document.getElementById("confirmErr");
const alertBox = document.getElementById("alertBox");
const submitBtn = document.getElementById("submitBtn");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

// Clear errors on input
nameEl.addEventListener("input", () => Auth.clearError(nameEl, nameErr));
emailEl.addEventListener("input", () => Auth.clearError(emailEl, emailErr));
passEl.addEventListener("input", () => {
  Auth.clearError(passEl, passErr);
  updateStrength();
});
confirmEl.addEventListener("input", () =>
  Auth.clearError(confirmEl, confirmErr),
);

// Password strength indicator
function updateStrength() {
  const s = Auth.getStrength(passEl.value);
  strengthFill.style.width = s.pct + "%";
  strengthFill.style.background = s.color;
  strengthText.textContent = s.label ? `Strength: ${s.label}` : "";
  strengthText.style.color = s.color;
}

// Toggle password visibility
document.getElementById("togglePass").addEventListener("click", () => {
  const show = passEl.type === "password";
  passEl.type = show ? "text" : "password";
  document.getElementById("toggleIcon").className = show
    ? "fa-regular fa-eye-slash"
    : "fa-regular fa-eye";
});

document.getElementById("toggleConfirm").addEventListener("click", () => {
  const show = confirmEl.type === "password";
  confirmEl.type = show ? "text" : "password";
  document.getElementById("toggleIconConfirm").className = show
    ? "fa-regular fa-eye-slash"
    : "fa-regular fa-eye";
});

// Form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  Auth.hideAlert(alertBox);

  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const password = passEl.value;
  const confirm = confirmEl.value;

  let ok = true;
  const nErr = Auth.validateName(name);
  const eErr = Auth.validateEmail(email);
  const pErr = Auth.validatePassword(password);
  const cErr = Auth.validateConfirm(password, confirm);

  if (nErr) {
    Auth.showError(nameEl, nameErr, nErr);
    ok = false;
  }
  if (eErr) {
    Auth.showError(emailEl, emailErr, eErr);
    ok = false;
  }
  if (pErr) {
    Auth.showError(passEl, passErr, pErr);
    ok = false;
  }
  if (cErr) {
    Auth.showError(confirmEl, confirmErr, cErr);
    ok = false;
  }
  if (!ok) return;

  submitBtn.classList.add("btn-loading");
  submitBtn.innerHTML = "Creating account&hellip;";

  await new Promise((r) => setTimeout(r, 900));

  const users = Auth.getUsers();
  const exists = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );

  if (exists) {
    submitBtn.classList.remove("btn-loading");
    submitBtn.innerHTML =
      '<i class="fa-solid fa-user-plus"></i> Create Account';
    Auth.showAlert(alertBox, "An account with this email already exists.");
    return;
  }

  const newUser = {
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  Auth.saveUsers(users);

  Auth.showAlert(alertBox, "Account created! Redirecting to login…", "success");
  submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Done!';

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
});
