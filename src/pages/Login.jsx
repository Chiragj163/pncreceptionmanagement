import React, { useState, useEffect } from "react";
import { API_URL } from "../api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Sync with saved dark/light theme on startup
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: username.trim(),
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      onLogin(data.user);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Inline SVGs ---
  const userIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );

  const lockIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );

  const eyeIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const eyeOffIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

  const arrowRightIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );

  const sunIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );

  const moonIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );

  const shieldIcon = (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );

  const isDark = theme === "dark";

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-body-tertiary position-relative p-3">
      {/* Top-Right Theme Switch */}
      <div className="position-absolute top-0 end-0 p-3 p-sm-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="btn btn-sm bg-body text-body border shadow-sm rounded-3 px-3 py-2 d-flex align-items-center gap-2"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          style={{ fontSize: "0.8rem" }}
        >
          <span className={isDark ? "text-warning d-flex" : "text-primary d-flex"}>
            {isDark ? sunIcon : moonIcon}
          </span>
          <span className="fw-medium">{isDark ? "Light" : "Dark"}</span>
        </button>
      </div>

      {/* Main Login Card */}
      <div
        className="card bg-body border shadow-sm rounded-4 overflow-hidden w-100"
        style={{ maxWidth: "400px" }}
      >
        <div className="card-body p-4 p-sm-5">
          {/* Brand Logo & Title */}
          <div className="text-center mb-4">
            <div
              className="d-inline-flex align-items-center justify-content-center p-2 rounded-3 bg-body-tertiary border shadow-sm mb-3"
              style={{ width: "54px", height: "54px" }}
            >
              <img
                src="/reception/images.svg"
                alt="Reception Logo"
                className="object-fit-contain"
                style={{ width: "34px", height: "34px" }}
              />
            </div>
            <h5 className="fw-bold text-body mb-1">Reception Management</h5>
            <p className="text-body-secondary mb-0" style={{ fontSize: "0.84rem" }}>
              Sign in to access the visitor portal
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div
              className="alert alert-danger border-0 bg-danger-subtle text-danger rounded-3 py-2 px-3 mb-4 text-center fw-medium"
              style={{ fontSize: "0.84rem" }}
            >
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-3">
              <label
                htmlFor="login-username"
                className="form-label fw-semibold text-body-secondary mb-1"
                style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                Username
              </label>
              <div className="input-group">
                <span className="input-group-text bg-body-tertiary text-body-secondary border-0 ps-3">
                  {userIcon}
                </span>
                <input
                  id="login-username"
                  type="text"
                  className="form-control bg-body-tertiary text-body border-0 py-2 pe-3 shadow-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                  autoFocus
                  autoComplete="username"
                  style={{ fontSize: "0.9rem" }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label
                htmlFor="login-password"
                className="form-label fw-semibold text-body-secondary mb-1"
                style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                Password
              </label>
              <div className="input-group">
                <span className="input-group-text bg-body-tertiary text-body-secondary border-0 ps-3">
                  {lockIcon}
                </span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  className="form-control bg-body-tertiary text-body border-0 py-2 shadow-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  style={{ fontSize: "0.9rem" }}
                />
                <button
                  type="button"
                  className="btn bg-body-tertiary border-0 text-body-secondary pe-3"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? eyeOffIcon : eyeIcon}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 py-2 rounded-3 shadow-sm d-flex align-items-center justify-content-center gap-2 fw-medium"
              disabled={loading}
              style={{ fontSize: "0.9rem" }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  {arrowRightIcon}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="card-footer bg-body-tertiary border-top py-2.5 px-4 d-flex align-items-center justify-content-center gap-1.5 text-body-secondary">
          {shieldIcon}
          <small style={{ fontSize: "0.74rem" }}>Authorized Personnel Only</small>
        </div>
      </div>
    </div>
  );
}

export default Login;