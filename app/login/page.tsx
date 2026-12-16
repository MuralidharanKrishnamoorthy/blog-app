"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { useAuth } from "../../src/context/AuthContext";

const LoginPage = () => {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [field, setField] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const showError = (fieldName: string, message: string) => {
    setField(fieldName);
    setError(message);
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || isLoading) return;

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return showError("email", "Enter a valid email address.");
    }
    if (!password) return showError("password", "Enter your password.");

    setLoading(true);
    setError("");
    setField("");
    try {
      await login({ email, password });
      const next = new URLSearchParams(window.location.search).get("next");
      const destination = next?.startsWith("/") ? new URL(next, window.location.origin) : null;
      router.replace(
        destination?.origin === window.location.origin
          ? `${destination.pathname}${destination.search}${destination.hash}`
          : "/",
      );
    } catch (error) {
      const message = isAxiosError(error) && error.response?.data?.error;
      setError(message || "We couldn't log you in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="brand-logo" aria-hidden="true" />
        <h1 id="auth-title" className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Log in to continue to BlogNest.</p>
        <p id="account-created" role="status">Account created. Please log in.</p>

        <form method="post" noValidate onSubmit={handleSubmit} onInput={() => {
          setError("");
          setField("");
        }}>
          {error && !field && <p className="form-error" role="alert">{error}</p>}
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
                autoComplete="current-password"
                placeholder="Enter your password"
                required
                aria-invalid={field === "password"}
                aria-describedby="password-error"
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
          </div>

          <button className="btn-primary" type="submit" disabled={loading || isLoading}>
            {loading || isLoading ? "Please wait..." : "Log in"}
          </button>
        </form>

        <p className="auth-footer">
          New here? <Link href="/register">Create account</Link>
        </p>
      </section>
    </main>
  );
};

export default LoginPage;
