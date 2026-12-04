// Ye file frontend aur backend dono use karte hain, taaki rules same rahein

export function validateUsername(value = "") {
  const v = value.trim();
  if (!v) return "Username is required.";
  if (v.length < 3 || v.length > 20) return "Username must be 3 to 20 characters.";
  if (!/^[A-Za-z]/.test(v)) return "Username must start with a letter.";
  if (!/^[A-Za-z0-9._]+$/.test(v)) return "Only letters, numbers, dot (.) and underscore (_) are allowed.";
  if (/[._]{2}/.test(v)) return "Dot or underscore cannot be repeated together.";
  if (/[._]$/.test(v)) return "Username cannot end with a dot or underscore.";
  return "";
}

export function validateEmail(value = "") {
  const v = value.trim();
  if (!v) return "Email is required.";
  if (v.length > 254 || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v))
    return "Please enter a valid email address.";
  return "";
}

export const passwordRules = [
  { label: "8+ characters", test: (p) => p.length >= 8 },
  { label: "Uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "Lowercase letter", test: (p) => /[a-z]/.test(p) },
  { label: "Number", test: (p) => /\d/.test(p) },
  { label: "Special character", test: (p) => /[^A-Za-z0-9\s]/.test(p) },
];

export function validatePassword(value = "") {
  if (!value) return "Password is required.";
  if (/\s/.test(value)) return "Password cannot contain spaces.";
  // bcrypt sirf pehle 72 bytes dekhta hai
  if (new TextEncoder().encode(value).length > 72) return "Password is too long.";
  if (!passwordRules.every((r) => r.test(value)))
    return "Password must be 8+ characters with uppercase, lowercase, number and special character.";
  return "";
}

export function validateConfirm(password = "", confirm = "") {
  if (!confirm) return "Please confirm your password.";
  if (password !== confirm) return "Passwords do not match.";
  return "";
}

export function validateCode(value = "") {
  return /^\d{6}$/.test(value) ? "" : "Enter the 6-digit code.";
}