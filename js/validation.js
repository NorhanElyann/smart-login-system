// ============================================================
//  validation.js  –  Form field validation rules
// ============================================================

function validateName(v) {
  if (!v.trim()) return "Full name is required.";
  if (v.trim().length < 3) return "Name must be at least 3 characters.";
  return null;
}

function validateEmail(v) {
  if (!v.trim()) return "Email address is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
    return "Please enter a valid email.";
  return null;
}

function validatePassword(v) {
  if (!v) return "Password is required.";
  if (v.length < 6) return "Password must be at least 6 characters.";
  return null;
}

function validateConfirm(pass, confirm) {
  if (!confirm) return "Please confirm your password.";
  if (pass !== confirm) return "Passwords do not match.";
  return null;
}

function getStrength(pass) {
  if (!pass) return { score: 0, label: "", color: "", pct: 0 };
  let score = 0;
  if (pass.length >= 6) score++;
  if (pass.length >= 10) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;
  const map = [
    { label: "", color: "", pct: 0 },
    { label: "Weak", color: "#ff4d6d", pct: 20 },
    { label: "Fair", color: "#ff9a3c", pct: 40 },
    { label: "Good", color: "#f0c040", pct: 60 },
    { label: "Strong", color: "#00d4aa", pct: 80 },
    { label: "Excellent", color: "#6c63ff", pct: 100 },
  ];
  return map[score];
}
