// ============================================================
//  main.js  –  Assembles all modules into window.Auth
//  Load order in HTML: storage.js → validation.js → ui.js → main.js
// ============================================================

window.Auth = {
  // storage
  getUsers,
  saveUsers,
  setActive,
  getActive,
  clearActive,

  // validation
  validateName,
  validateEmail,
  validatePassword,
  validateConfirm,
  getStrength,

  // ui
  showError,
  clearError,
  showAlert,
  hideAlert,
};
