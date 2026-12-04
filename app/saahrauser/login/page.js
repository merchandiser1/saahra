"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Playfair_Display, Cabin } from "next/font/google";
import { FiEye, FiEyeOff, FiArrowRight, FiArrowLeft, FiCheck } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import styles from "./login.module.css";
import {
  validateUsername,
  validateEmail,
  validatePassword,
  validateConfirm,
  validateCode,
  passwordRules,
} from "../../lib/auth/validation";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] });
const cabin = Cabin({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const emptyForm = { identifier: "", username: "", email: "", password: "", confirm: "", code: "" };

const copy = {
  login: ["WELCOME BACK", "Sign in to Saahra", "Enter your details to continue."],
  signup: ["JOIN SAAHRA", "Create your account", "Start your Saahra journey today."],
  forgot: ["ACCOUNT HELP", "Forgot password?", "Enter your registered email to get a verification code."],
  reset: ["ALMOST DONE", "Set a new password", "Enter the code from your email and choose a new password."],
};

async function api(path, body, method = "POST") {
  try {
    const res = await fetch(`/api/auth/${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    return { ok: res.ok, ...data };
  } catch {
    return { ok: false, message: "Network error. Please try again." };
  }
}

// Component ke bahar rakha hai taaki typing karte waqt input focus na khoye
function Field({ id, label, error, action, type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className={styles.field}>
      <div className={styles.row}>
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
        {action}
      </div>
      <div className={styles.passWrap}>
        <input
          id={id}
          name={id}
          type={isPassword && show ? "text" : type}
          className={`${styles.input} ${isPassword ? styles.hasEye : ""} ${error ? styles.invalid : ""}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.eye}
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <FiEyeOff size={19} /> : <FiEye size={19} />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className={styles.fieldError}>
          {error}
        </p>
      )}
    </div>
  );
}

function Strength({ password }) {
  const passed = passwordRules.filter((r) => r.test(password)).length;
  return (
    <div className={styles.strength}>
      <div className={styles.bars} aria-hidden="true">
        {passwordRules.map((r, i) => (
          <span key={r.label} className={i < passed ? styles.barOn : ""} />
        ))}
      </div>
      <ul className={styles.rules}>
        {passwordRules.map((r) => (
          <li key={r.label} className={r.test(password) ? styles.ruleOk : ""}>
            <FiCheck size={13} /> {r.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SubmitButton({ loading, children }) {
  return (
    <button type="submit" className={styles.primaryBtn} disabled={loading}>
      {loading ? (
        <span className={styles.spinner} aria-label="Please wait" />
      ) : (
        <>
          {children} <FiArrowRight size={18} />
        </>
      )}
    </button>
  );
}

export default function AuthPage() {
  const [view, setView] = useState("login");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [user, setUser] = useState(null);

  // Login page khula ho to peeche ka page scroll na ho
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  // Pehle se logged in? Access token expire ho to refresh token se naya lo
  useEffect(() => {
    let active = true;
    (async () => {
      let res = await api("me", null, "GET");
      if (!res.ok) res = await api("refresh");
      if (active && res.ok) setUser(res.user);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Resend code ka timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const switchView = (next, message = "") => {
    setView(next);
    setErrors({});
    setError("");
    setSuccess(message);
    setForm((f) => ({ ...f, password: "", confirm: "", code: "" }));
  };

  const bind = (key) => ({
    id: key,
    value: form[key],
    error: errors[key],
    onChange: (e) => {
      let value = e.target.value;
      if (key === "code") value = value.replace(/\D/g, "").slice(0, 6);
      setForm((f) => ({ ...f, [key]: value }));
      setErrors((x) => ({ ...x, [key]: "" }));
    },
  });

  // Errors dikhao; sab theek ho to true
  const check = (rules) => {
    const found = Object.fromEntries(Object.entries(rules).filter(([, v]) => v));
    setErrors(found);
    setError("");
    setSuccess("");
    return Object.keys(found).length === 0;
  };

  const send = async (path, body) => {
    setLoading(true);
    const res = await api(path, body);
    setLoading(false);
    if (!res.ok) setError(res.message);
    return res;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const valid = check({
      identifier: form.identifier.trim() ? "" : "Email or username is required.",
      password: form.password ? "" : "Password is required.",
    });
    if (!valid) return;

    const res = await send("login", { identifier: form.identifier, password: form.password });
    if (res.ok) {
      setSuccess("Login successful. Redirecting...");
      setLoading(true);
      window.location.replace("/"); // home page
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { username, email, password, confirm } = form;
    const valid = check({
      username: validateUsername(username),
      email: validateEmail(email),
      password: validatePassword(password),
      confirm: validateConfirm(password, confirm),
    });
    if (!valid) return;

    const res = await send("signup", { username, email, password, confirm });
    if (res.ok) {
      setForm({ ...emptyForm, identifier: email.trim() });
      setView("login");
      setSuccess(res.message);
    }
  };

  const requestCode = async () => {
    const res = await send("forgot-password", { email: form.email });
    if (res.ok) {
      setCooldown(60);
      switchView("reset", res.message);
    }
  };

  const handleForgot = (e) => {
    e.preventDefault();
    if (check({ email: validateEmail(form.email) })) requestCode();
  };

  const handleReset = async (e) => {
    e.preventDefault();
    const { email, code, password, confirm } = form;
    const valid = check({
      code: validateCode(code),
      password: validatePassword(password),
      confirm: validateConfirm(password, confirm),
    });
    if (!valid) return;

    const res = await send("reset-password", { email, code, password, confirm });
    if (res.ok) {
      setForm({ ...emptyForm, identifier: email.trim() });
      setUser(null);
      setView("login");
      setSuccess(res.message);
    }
  };

  const handleLogout = async () => {
    const res = await send("logout");
    if (res.ok) {
      setUser(null);
      switchView("login", res.message);
    }
  };

  const handleGoogle = () => {
    setSuccess("");
    setError("Google login is coming soon. Please use email and password.");
  };

  const [eyebrow, title, sub] = user
    ? ["MY ACCOUNT", `Hello, ${user.username}`, `You are signed in as ${user.email}.`]
    : copy[view];

  return (
    <main className={`${styles.page} ${cabin.className}`}>
      <Link href="/" className={styles.back}>
        <FiArrowLeft size={16} /> Back to Saahra
      </Link>

      <div className={styles.shell}>
        <section className={styles.card}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={`${styles.title} ${playfair.className}`}>{title}</h1>
          <p className={styles.sub}>{sub}</p>

          {!user && (view === "login" || view === "signup") && (
            <div className={styles.tabs}>
              {[["login", "Login"], ["signup", "Sign Up"]].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.tab} ${view === key ? styles.active : ""}`}
                  aria-pressed={view === key}
                  onClick={() => switchView(key)}
                  disabled={loading}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {error && <div className={styles.error} role="alert">{error}</div>}
          {success && <div className={styles.success} role="status">{success}</div>}

          {user && (
            <>
              <Link href="/" className={styles.primaryBtn}>
                Continue shopping <FiArrowRight size={18} />
              </Link>
              <button type="button" className={styles.googleBtn} onClick={handleLogout} disabled={loading}>
                Logout
              </button>
            </>
          )}

          {!user && view === "login" && (
            <form key="login" onSubmit={handleLogin} noValidate>
              <Field {...bind("identifier")} label="Email or Username" placeholder="you@example.com" autoComplete="username" />
              <Field
                {...bind("password")}
                label="Password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                action={
                  <button type="button" className={styles.forgot} onClick={() => switchView("forgot")}>
                    Forgot password?
                  </button>
                }
              />
              <SubmitButton loading={loading}>Continue</SubmitButton>

              <div className={styles.divider}><span>or</span></div>
              <button type="button" className={styles.googleBtn} onClick={handleGoogle}>
                <FcGoogle size={22} /> Continue with Google
              </button>
            </form>
          )}

          {!user && view === "signup" && (
            <form key="signup" onSubmit={handleSignup} noValidate>
              <Field {...bind("username")} label="Username" placeholder="yourusername" autoComplete="username" maxLength={20} />
              <p className={styles.hint}>3-20 characters, start with a letter. Letters, numbers, . and _ only.</p>
              <Field {...bind("email")} label="Email" type="email" placeholder="you@example.com" autoComplete="email" />
              <Field {...bind("password")} label="Password" type="password" placeholder="Create a strong password" autoComplete="new-password" />
              <Strength password={form.password} />
              <Field {...bind("confirm")} label="Confirm Password" type="password" placeholder="Repeat your password" autoComplete="new-password" />
              <SubmitButton loading={loading}>Sign Up</SubmitButton>
            </form>
          )}

          {!user && view === "forgot" && (
            <form key="forgot" onSubmit={handleForgot} noValidate>
              <Field {...bind("email")} label="Email" type="email" placeholder="you@example.com" autoComplete="email" />
              <SubmitButton loading={loading}>Send code</SubmitButton>
              <button type="button" className={styles.textBtn} onClick={() => switchView("login")}>
                <FiArrowLeft size={15} /> Back to login
              </button>
            </form>
          )}

          {!user && view === "reset" && (
            <form key="reset" onSubmit={handleReset} noValidate>
              <p className={styles.sentTo}>Email: <strong>{form.email}</strong></p>
              <Field {...bind("code")} label="Verification code" placeholder="000000" inputMode="numeric" autoComplete="one-time-code" />
              <Field {...bind("password")} label="New Password" type="password" placeholder="Create a new password" autoComplete="new-password" />
              <Strength password={form.password} />
              <Field {...bind("confirm")} label="Confirm New Password" type="password" placeholder="Repeat new password" autoComplete="new-password" />
              <SubmitButton loading={loading}>Change password</SubmitButton>
              <div className={styles.linksRow}>
                <button type="button" className={styles.textBtn} onClick={() => switchView("forgot")}>
                  Change email
                </button>
                <button type="button" className={styles.textBtn} onClick={requestCode} disabled={cooldown > 0 || loading}>
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}