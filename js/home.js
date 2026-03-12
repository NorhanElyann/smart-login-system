// ============================================================
//  home.js  –  Logic for the Home page (home.html)
// ============================================================

// Redirect if not logged in
const user = Auth.getActive();
if (!user) window.location.href = "index.html";

// Fill in user data
document.getElementById("usernameEl").textContent = user.name;
document.getElementById("emailEl").textContent = user.email;

// Format join date
const joined = new Date(user.createdAt);
document.getElementById("joinedEl").textContent = joined.toLocaleDateString(
  "en-US",
  { month: "short", day: "numeric", year: "numeric" },
);

// Avatar: first letter of name
document.getElementById("avatarEl").textContent = user.name
  .charAt(0)
  .toUpperCase();

// Logout button
document.getElementById("logoutBtn").addEventListener("click", () => {
  Auth.clearActive();
  window.location.href = "index.html";
});
