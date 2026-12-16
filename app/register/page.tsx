"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { useAuth } from "../../src/context/AuthContext";
import { registerUser } from "../../src/services/auth.service";
import { checkPassword } from "../../src/shared/password";

const RegisterPage = () => {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [field, setField] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [password, setPassword] = useState("");
  const rules = checkPassword(password);

  const showError = (fieldName: string, message: string) => {
    setField(fieldName);
    setError(message);
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || isLoading) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("username")).trim();
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    const confirmPassword = String(form.get("confirmPassword"));

    if (!name) return showError("username", "Enter your username.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showError("email", "Enter a valid email address.");
    }
    if (!password) return showError("password", "Enter your password.");
    if (!checkPassword(password).every((rule) => rule.met)) {
      return showError("password", "Meet all five password requirements.");
    }
    if (new TextEncoder().encode(password).length > 72) {
      return showError("password", "Use a shorter password (72 bytes maximum).");
    }
    if (password !== confirmPassword) {
      return showError("confirmPassword", "Passwords do not match");
    }

    setLoading(true);
    setError("");
    setField("");
    try {
      await registerUser({ name, email, password });
    } catch (error) {
      const message = isAxiosError(error) && error.response?.data?.error;
      setError(message || "We couldn't create your account. Please try again.");
      setLoading(false);
      return;
    }

    try {
      await login({ email, password });
      router.replace("/");
    } catch {
      window.location.replace("/login#account-created");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="brand-logo" aria-hidden="true" />
        <h1 id="auth-title" className="auth-title">Create your account</h1>
        <p className="auth-subtitle">Join BlogNest to read and share blogs.</p>

        <form method="post" noValidate onSubmit={handleSubmit} onInput={() => {
          setError("");
          setField("");
        }}>
          {error && !field && <p className="form-error" role="alert">{error}</p>}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <input
              className="form-input"
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="Choose a username"
              required
              maxLength={255}
              aria-invalid={field === "username"}
              aria-describedby="username-error"
            />
            {field === "username" && <p id="username-error" className="field-error" role="alert">{error}</p>}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              className="form-input"
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              maxLength={255}
              aria-invalid={field === "email"}
              aria-describedby="email-error"
            />
            {field === "email" && <p id="email-error" className="field-error" role="alert">{error}</p>}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                className="form-input"
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                required
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={field === "password"}
                aria-describedby="password-rules password-error"
              />
              <button
                className="show-password-btn"
                type="button"
                aria-controls="password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {field === "password" && <p id="password-error" className="field-error" role="alert">{error}</p>}
            <ul className="password-rules" id="password-rules" aria-live="polite">
              {rules.map(({ label, met }) => (
                <li key={label} className={met ? "met" : ""}>
                  <span aria-hidden="true">{met ? "✓" : "○"}</span> {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <div className="password-wrapper">
              <input
                className="form-input"
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                required
                aria-invalid={field === "confirmPassword"}
                aria-describedby="confirmPassword-error"
              />
              <button
                className="show-password-btn"
                type="button"
                aria-controls="confirmPassword"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "Hide" : "Show"}
              </button>
            </div>
            {field === "confirmPassword" && <p id="confirmPassword-error" className="field-error" role="alert">{error}</p>}
          </div>

          <button className="btn-primary" type="submit" disabled={loading || isLoading}>
            {loading || isLoading ? "Please wait..." : "Create account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
};

export default RegisterPage;
