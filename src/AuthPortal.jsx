import React, { useState } from "react";
import "./AuthPortal.css";

export default function AuthPortal() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState("dark");

  const handleEmailSubmit = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!emailPattern.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage(
      "Email accepted. OTP authentication will be enabled after Supabase setup."
    );
  };

  const handleGoogleLogin = () => {
    setMessage(
      "Google sign-in will be available after authentication setup."
    );
  };

  return (
    <main className={`auth-portal ${theme}`}>
      <div className="portal-background" aria-hidden="true">
        <div className="portal-glow glow-one" />
        <div className="portal-glow glow-two" />
        <div className="portal-orbit orbit-one" />
        <div className="portal-orbit orbit-two" />
        <div className="portal-grid" />
      </div>

      <header className="portal-header">
        <a className="portal-brand" href="/" aria-label="Nivesh home">
          <span className="brand-symbol">N</span>
          <span>NIVESH</span>
        </a>

        <button
          className="theme-toggle"
          type="button"
          onClick={() =>
            setTheme((current) =>
              current === "dark" ? "light" : "dark"
            )
          }
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀ Light" : "☾ Dark"}
        </button>
      </header>

      <section className="portal-content">
        <div className="portal-eyebrow">
          <span className="eyebrow-dot" />
          YOUR MONEY. YOUR DIRECTION.
        </div>

        <h1>
          Make room for
          <br />
          <span>better decisions.</span>
        </h1>

        <p className="portal-description">
          A calmer way to understand your money, plan what matters,
          and move forward with confidence.
        </p>

        <div className="portal-login">
          <div className="login-heading">
            <h2>Welcome to Nivesh</h2>
            <p>Sign in to continue your financial journey.</p>
          </div>

          <form onSubmit={handleEmailSubmit}>
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <button className="continue-button" type="submit">
              Continue with email <span>→</span>
            </button>
          </form>

          <div className="login-divider">
            <span />
            <p>OR</p>
            <span />
          </div>

          <button
            className="google-button"
            type="button"
            onClick={handleGoogleLogin}
          >
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

          <p className="terms-text">
            By continuing, you agree to our Terms of Service
            and Privacy Policy.
          </p>
        </div>

        <div className="portal-footer">
          <span>Clarity over complexity.</span>
          <span>Built for your financial future.</span>
        </div>
      </section>
    </main>
  );
}