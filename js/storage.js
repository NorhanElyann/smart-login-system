// ============================================================
//  storage.js  –  LocalStorage helpers (users & active session)
// ============================================================

const USERS_KEY = "sls_users";
const ACTIVE_KEY = "sls_active";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function setActive(user) {
  localStorage.setItem(ACTIVE_KEY, JSON.stringify(user));
}

function getActive() {
  return JSON.parse(localStorage.getItem(ACTIVE_KEY) || "null");
}

function clearActive() {
  localStorage.removeItem(ACTIVE_KEY);
}
