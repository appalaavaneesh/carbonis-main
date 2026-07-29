import { Link } from "react-router-dom";
import Reveal from "./components/Reveal";

// Top navigation
function Navbar() {
  return (
    <header className="nav">
      <div className="shell nav-inner">
        <div className="nav-left">
          <span className="brand-text">Carbonis</span>
        </div>

        {/* Everything else pushed to the right */}
        <div className="nav-right">
          <nav className="nav-links">
            <a href="#pain">Why Carbonis</a>
            <a href="#solution">Overview</a>
            <a href="#difference">Benefits</a>
          </nav>
          <div className="nav-actions">
            <Link to="/login" className="nav-login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

// Hero section
function Hero() {
  return (
    <section className="hero-section">
      <div className="shell hero-grid">
        <Reveal className="hero-left">
          <span className="hero-pill">Carbon risk intelligence</span>
          <h1>Your carbon journey starts here.</h1>
          <p className="hero-sub">
            Carbonis turns emissions and activity data into decision‑grade
            climate risk signals for MSMEs, banks, and regulators.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Get report</button>
            <button className="btn-ghost">Talk to us</button>
          </div>
          <p className="hero-caption">
            Identify, quantify, and mitigate transition, regulatory, and
            financial risk hidden in Scope 1, 2, and 3 emissions.
          </p>
        </Reveal>

        <Reveal delay={120} className="hero-right">
          <div className="hero-card">
            <div className="hero-card-header">
              <span className="badge">Portfolio overview</span>
              <span className="hero-chip">Climate risk</span>
            </div>

            <div className="hero-metric">
              <div>
                <p className="metric-label">Estimated total exposure</p>
                <p className="metric-value">₹ 11.9 Cr</p>
                <p className="metric-trend">−22% year‑on‑year</p>
              </div>
              <div className="metric-status">
                <span className="dot dot-warning" />
                <span>In progress</span>
              </div>
            </div>

            <div className="hero-bar">
              <div className="hero-bar-header">
                <span>% of financed emissions scored</span>
                <span className="hero-bar-value">30%</span>
              </div>
              <div className="hero-bar-track">
                <div className="hero-bar-fill" />
              </div>
              <div className="hero-bar-legend">
                <span>Active initiatives 30%</span>
                <span>Remaining 70%</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Pain points timeline (replaces simple boxes)
function PainPoints() {
  return (
    <section id="pain" className="section section-pain">
      <div className="shell section-pain-inner">
        <Reveal className="section-header">
          <span className="section-kicker">Why Carbonis</span>
          <h2>What are your carbon pain points?</h2>
          <p>
            Most teams still treat climate as a reporting problem. Carbonis
            treats it as a core risk signal.
          </p>
        </Reveal>

        <div className="pain-timeline">
          <Reveal delay={60} className="pain-row">
            <div className="pain-index">01</div>
            <div className="pain-body">
              <h3>Slow data collection</h3>
              <p>
                Hours lost chasing spreadsheets, vendor emails, and invoices
                before you even see your baseline.
              </p>
            </div>
            <div className="pain-tag">Data friction</div>
          </Reveal>

          <Reveal delay={140} className="pain-row">
            <div className="pain-index">02</div>
            <div className="pain-body">
              <h3>Carbon reduction confusion</h3>
              <p>
                Emissions numbers without clear risk context, action plans, or
                financial impact.
              </p>
            </div>
            <div className="pain-tag">No playbook</div>
          </Reveal>

          <Reveal delay={220} className="pain-row">
            <div className="pain-index">03</div>
            <div className="pain-body">
              <h3>No proof, no progress</h3>
              <p>
                Difficult to convince boards, lenders, and regulators without
                credible dashboards and audit trails.
              </p>
            </div>
            <div className="pain-tag">Missing trust</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Solution section (dark, grid)
function Solution() {
  return (
    <section id="solution" className="section section-solution">
      <div className="shell">
        <Reveal className="section-header section-header-center">
          <span className="section-kicker">Platform overview</span>
          <h2>Carbonis has the solution.</h2>
          <p>
            A single infrastructure layer that maps emissions to regulatory,
            credit, and operational risk, then guides you to mitigation.
          </p>
        </Reveal>

        <div className="solution-grid">
          <Reveal delay={60} className="solution-card">
            <h3>Measurement made easy</h3>
            <p>
              Plug in accounting, procurement, and operations data to build a
              defensible Scope 1–3 baseline.
            </p>
          </Reveal>
          <Reveal delay={120} className="solution-card">
            <h3>Streamlined data collection</h3>
            <p>
              Automated supplier surveys, activity data capture, and spend‑based
              estimates reduce manual work.
            </p>
          </Reveal>
          <Reveal delay={180} className="solution-card">
            <h3>Interactive risk dashboards</h3>
            <p>
              Turn emissions into portfolio heatmaps, stress tests, and risk
              scores for decision‑makers.
            </p>
          </Reveal>
          <Reveal delay={240} className="solution-card">
            <h3>Your first reduction strategy</h3>
            <p>
              Scenario tools suggest efficiency levers and carbon instruments
              that fit your balance sheet.
            </p>
          </Reveal>
          <Reveal delay={300} className="solution-card">
            <h3>Progress tracked</h3>
            <p>
              Monitor reductions against regulatory pathways, internal targets,
              and financing covenants.
            </p>
          </Reveal>
          <Reveal delay={360} className="solution-card">
            <h3>Comprehensive reporting</h3>
            <p>
              Export‑ready outputs aligned with RBI, SEBI BRSR Core, EU CBAM,
              ISO 14064, and GHG Protocol guidance.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Difference section (dark gradient)
function Difference() {
  return (
    <section id="difference" className="section section-diff">
      <div className="shell">
        <Reveal className="section-header section-header-center section-header-light">
          <span className="section-kicker section-kicker-dark">
            Who we empower
          </span>
          <h2>The Carbonis difference.</h2>
          <p>
            Built for CFOs, CROs, risk, and sustainability teams that need
            climate data to behave like financial data.
          </p>
        </Reveal>

        <div className="diff-grid">
          <Reveal delay={80} className="diff-card">
            <h3>Regulators &amp; compliance</h3>
            <p>
              Anticipate climate stress tests, disclosure mandates, and
              prudential guidance before they become binding.
            </p>
          </Reveal>
          <Reveal delay={150} className="diff-card">
            <h3>Financial institutions</h3>
            <p>
              Detect mispriced climate risk in loan books and identify stranded
              assets early across MSME portfolios.
            </p>
          </Reveal>
          <Reveal delay={220} className="diff-card">
            <h3>MSMEs &amp; supply chains</h3>
            <p>
              Protect access to capital and contracts by meeting buyer and
              lender climate requirements.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div className="footer-left">
          <span className="brand-text-sm">Carbonis</span>
          <p className="footer-tagline">
            Climate risk infrastructure for emerging markets.
          </p>
        </div>
        <div className="footer-links">
          <a href="#solution">Platform</a>
          <a href="#difference">Use cases</a>
          <a href="#pain">Resources</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Solution />
        <Difference />
      </main>
      <Footer />
    </div>
  );
}
