import { useState } from "react";
import { Link } from "react-router-dom";

const ROLES = ["MSME", "Bank / Financial institution", "Regulator / Supervisor"];

function AuthHeader() {
  return (
    <header className="auth-header">
      <div className="auth-header-left">
        <span className="auth-logo-text">Carbonis</span>
        <span className="auth-tagline">
          Climate risk intelligence for the real economy
        </span>
      </div>
      <div className="auth-header-right">
        <button className="auth-header-link">Help</button>
        <button className="auth-header-link">Contact</button>
      </div>
    </header>
  );
}

export default function LoginPage() {
  const [activeRole, setActiveRole] = useState(2);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-page">
      <AuthHeader />

      <main className="auth-main">
        <section className="auth-card">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">
            Log in to access your carbon risk dashboards and reports.
          </p>

          <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
            <label className="auth-label">
              Email
              <input
                type="email"
                className="auth-input"
                placeholder="you@company.com"
              />
            </label>

            <label className="auth-label">
              Password
              <div className="auth-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  className="auth-input auth-input--pw"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </label>

            <button type="submit" className="auth-primary-btn">
              Login
            </button>

            <div className="auth-divider">
              <span />
              <p>or</p>
              <span />
            </div>

            <button type="button" className="auth-secondary-btn">
              SSO Login
            </button>
          </form>

          <div className="role-section">
            <p className="role-label">I am a</p>
            <div className="role-toggle">
              {ROLES.map((role, i) => (
                <button
                  key={role}
                  className={`role-pill ${activeRole === i ? "role-pill--active" : "role-pill--ghost"}`}
                  onClick={() => setActiveRole(i)}
                >
                  {activeRole === i && <span className="role-check">✓</span>}
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="auth-footer-row">
            <button className="auth-footer-link">Forgot password?</button>
            <span className="auth-footer-sep">|</span>
            <button className="auth-footer-link">Help</button>
            <span className="auth-footer-sep">|</span>
            <button className="auth-footer-link">Security disclaimer</button>
          </div>

          <p className="auth-switch">
            New to Carbonis?{" "}
            <Link to="/signup" className="auth-switch-link">
              Create an account
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
