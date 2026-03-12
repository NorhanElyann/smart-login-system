// ============================================================
//  ui.js  –  Shared UI helpers (errors, alerts)
// ============================================================

function showError(inputEl, msgEl, msg) {
  inputEl.classList.add("error-input");
  msgEl.textContent = msg;
  msgEl.classList.add("show");
}

function clearError(inputEl, msgEl) {
  inputEl.classList.remove("error-input");
  msgEl.classList.remove("show");
}

function showAlert(el, msg, type = "error") {
  const icon =
    type === "error"
      ? '<i class="fa-solid fa-triangle-exclamation"></i>'
      : '<i class="fa-solid fa-circle-check"></i>';
  el.className = `alert alert-${type} show`;
  el.innerHTML = `${icon} ${msg}`;
}

function hideAlert(el) {
  el.className = "alert";
}
