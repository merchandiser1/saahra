"use client";
import { useState } from "react";
import Link from "next/link";
import { Playfair_Display, Cabin } from "next/font/google";
import { FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import styles from "./login.module.css";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] });
const cabin = Cabin({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function AuthPage() {
  const [tab, setTab] = useState("login");

  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const switchTab = (t) => {
    setTab(t);
    setError("");
    setSuccess("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!loginId.trim() || !loginPass) {
      setError("Please enter your email/username and password.");
      return;
    }
    // TODO: yaha apni login API call lagao
    console.log("LOGIN:", { loginId, loginPass });
    setSuccess("Login successful (demo).");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!username.trim() || !email.trim() || !pass || !confirm) {
      setError("Please fill in all the fields.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!strongPassword.test(pass)) {
      setError(
        "Password must be 8+ characters with uppercase, lowercase, number and special character."
      );
      return;
    }
    if (pass !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    // TODO: yaha apni signup API call lagao
    console.log("SIGNUP:", { username, email, pass });
    setSuccess("Account created successfully (demo).");
  };

  const handleGoogle = () => {
    // TODO: yaha Google login lagao (NextAuth / Firebase)
    console.log("Google login clicked");
  };

  return (
    <main className={`${styles.page} ${cabin.className}`}>
      <Link href="/" className={styles.back}>
        ← Back to Saahra
      </Link>

      <div className={styles.card}>
        <p className={styles.eyebrow}>WELCOME BACK</p>

        <h1 className={`${styles.title} ${playfair.className}`}>
          {tab === "login" ? "Sign in to Saahra" : "Create your account"}
        </h1>
        <p className={styles.sub}>
          {tab === "login"
            ? "Enter your details to continue."
            : "Start building your digital space today."}
        </p>

        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tab} ${tab === "login" ? styles.active : ""}`}
            onClick={() => switchTab("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={`${styles.tab} ${tab === "signup" ? styles.active : ""}`}
            onClick={() => switchTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>{success}</div>}

        {tab === "login" && (
          <form onSubmit={handleLogin} noValidate>
            <label className={styles.label} htmlFor="loginId">
              Email or Username
            </label>
            <input
              id="loginId"
              type="text"
              className={styles.input}
              placeholder="you@example.com"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              autoComplete="username"
            />

            <div className={styles.row}>
              <label className={styles.label} htmlFor="loginPass">
                Password
              </label>
              <Link href="/forgot-password" className={styles.forgot}>
                Forgot password?
              </Link>
            </div>
            <div className={styles.passWrap}>
              <input
                id="loginPass"
                type={showLoginPass ? "text" : "password"}
                className={styles.input}
                placeholder="Enter your password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.eye}
                onClick={() => setShowLoginPass(!showLoginPass)}
                aria-label="Toggle password"
              >
                {showLoginPass ? <FiEyeOff size={19} /> : <FiEye size={19} />}
              </button>
            </div>

            <button type="submit" className={styles.primaryBtn}>
              Continue <FiArrowRight size={18} />
            </button>

            <div className={styles.divider}>
              <span>or</span>
            </div>

            <button
              type="button"
              className={styles.googleBtn}
              onClick={handleGoogle}
            >
              <FcGoogle size={22} />
              Continue with Google
            </button>
          </form>
        )}

        {tab === "signup" && (
          <form onSubmit={handleSignup} noValidate>
            <label className={styles.label} htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className={styles.input}
              placeholder="yourusername"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />

            <label className={styles.label} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className={styles.input}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />

            <label className={styles.label} htmlFor="pass">
              Password
            </label>
            <div className={styles.passWrap}>
              <input
                id="pass"
                type={showPass ? "text" : "password"}
                className={styles.input}
                placeholder="Create a strong password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                autoComplete="new-password"
              />
              <button
                type="button"
                className={styles.eye}
                onClick={() => setShowPass(!showPass)}
                aria-label="Toggle password"
              >
                {showPass ? <FiEyeOff size={19} /> : <FiEye size={19} />}
              </button>
            </div>
            <p className={styles.hint}>
              8+ characters with uppercase, lowercase, number and special
              character.
            </p>

            <label className={styles.label} htmlFor="confirm">
              Confirm Password
            </label>
            <div className={styles.passWrap}>
              <input
                id="confirm"
                type={showConfirm ? "text" : "password"}
                className={styles.input}
                placeholder="Repeat your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
              />
              <button
                type="button"
                className={styles.eye}
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label="Toggle confirm password"
              >
                {showConfirm ? <FiEyeOff size={19} /> : <FiEye size={19} />}
              </button>
            </div>

            <button type="submit" className={styles.primaryBtn}>
              Sign Up <FiArrowRight size={18} />
            </button>
          </form>
        )}
      </div>
    </main>
  );
}