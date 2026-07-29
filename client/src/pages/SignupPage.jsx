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

export default function SignupPage() {
  const [activeRole, setActiveRole] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="auth-page">
      <AuthHeader />

      <main className="auth-main">
        <section className="auth-card auth-card--wide">
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">
            Join Carbonis to start your carbon risk intelligence journey.
          </p>

          <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
            <div className="auth-row">
              <label className="auth-label">
                Full name
                <input
                  type="text"
                  className="auth-input"
                  placeholder="Your full name"
                />
              </label>

              <label className="auth-label">
                Organisation
                <input
                  type="text"
                  className="auth-input"
                  placeholder="Your company or institution"
                />
              </label>
            </div>

            <label className="auth-label">
              Work email
              <input
                type="email"
                className="auth-input"
                placeholder="you@company.com"
              />
            </label>

            <div className="auth-row">
              <label className="auth-label">
                Password
                <div className="auth-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="auth-input auth-input--pw"
                    placeholder="Create a strong password"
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

              <label className="auth-label">
                Confirm password
                <div className="auth-input-wrapper">
                  <input
                    type={showConfirm ? "text" : "password"}
                    className="auth-input auth-input--pw"
                    placeholder="Repeat your password"
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowConfirm((v) => !v)}
                  >
                    {showConfirm ? "🙈" : "👁"}
                  </button>
                </div>
              </label>
            </div>

            <div className="role-section">
              <p className="role-label">I am a</p>
              <div className="role-toggle">
                {ROLES.map((role, i) => (
                  <button
                    key={role}
                    type="button"
                    className={`role-pill ${activeRole === i ? "role-pill--active" : "role-pill--ghost"}`}
                    onClick={() => setActiveRole(i)}
                  >
                    {activeRole === i && <span className="role-check">✓</span>}
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="auth-primary-btn">
              Create account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login" className="auth-switch-link">
              Log in
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
