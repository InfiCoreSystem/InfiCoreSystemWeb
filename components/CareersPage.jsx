"use client";

import { useEffect, useState } from "react";

const OPENINGS = [
  {
    title: "Frontend Developer (React / Next.js)",
    type: "Full-time",
    location: "India (Remote / Hybrid)",
    experience: "1-4 years",
    summary:
      "Build fast, accessible product interfaces with React, Next.js, and modern CSS. You’ll work closely with design and backend teams to ship polished user experiences.",
  },
  {
    title: "Backend Developer (Node.js)",
    type: "Full-time",
    location: "India (Remote / Hybrid)",
    experience: "1-4 years",
    summary:
      "Design secure APIs, data models, and integrations for web and mobile products. Experience with PostgreSQL, REST APIs, and production deployments is a plus.",
  },
  {
    title: "Flutter Developer",
    type: "Full-time / Contract",
    location: "India (Remote)",
    experience: "1-3 years",
    summary:
      "Create high-quality cross-platform mobile apps with Flutter. You’ll own features from UI implementation to release-ready builds.",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time / Contract",
    location: "India (Remote)",
    experience: "1-4 years",
    summary:
      "Design clean, usable interfaces for web and mobile products. You’ll create wireframes, UI systems, and developer-ready designs that feel premium and practical.",
  },
];

const PERKS = [
  { title: "Real product work", text: "Work on real client and product builds across web, mobile, and enterprise systems." },
  { title: "Growth-focused team", text: "Learn modern stacks, clean delivery practices, and practical engineering workflows." },
  { title: "Flexible collaboration", text: "Remote-friendly work with clear communication and ownership." },
  { title: "Impact & ownership", text: "Your work ships. You’ll own features, not just tickets." },
];

export default function CareersPage() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setNavOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`} id="header">
        <div className="container nav-wrap">
          <a href="/" className="brand" aria-label="InfiCore System home">
            <img src="/logo.png" alt="" width="40" height="40" />
            <span className="brand-text">
              InfiCore<small>System</small>
            </span>
          </a>

          <nav className={`nav${navOpen ? " open" : ""}`} id="primaryNav" aria-label="Primary">
            <a href="/#services" onClick={() => setNavOpen(false)}>Services</a>
            <a href="/#solutions" onClick={() => setNavOpen(false)}>Solutions</a>
            <a href="/#process" onClick={() => setNavOpen(false)}>Process</a>
            <a href="/#portfolio" onClick={() => setNavOpen(false)}>Portfolio</a>
            <a href="/careers" className="active" onClick={() => setNavOpen(false)}>Careers</a>
            <a href="/#contact" onClick={() => setNavOpen(false)}>Contact</a>
            <a href="/#contact" className="nav-cta" onClick={() => setNavOpen(false)}>Get a Quote</a>
          </nav>

          <button
            className={`nav-toggle${navOpen ? " open" : ""}`}
            id="navToggle"
            aria-label="Toggle navigation"
            aria-expanded={navOpen}
            aria-controls="primaryNav"
            onClick={() => setNavOpen((o) => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero careers-hero" id="careers">
          <div className="hero-glow" aria-hidden="true"></div>
          <div className="container careers-hero-grid">
            <div className="hero-copy">
              <span className="pill reveal visible">
                <span className="pulse-dot"></span> Careers at InfiCore
              </span>
              <h1 className="reveal visible">
                Build meaningful products with
                <span className="type-line">
                  <span className="gradient-text">InfiCore System</span>
                </span>
              </h1>
              <p className="lead reveal visible">
                We’re a product-focused team building web, mobile, and enterprise software for real users.
                If you care about quality, ownership, and shipping useful products, we’d love to hear from you.
              </p>
              <div className="hero-actions reveal visible">
                <a href="#openings" className="btn btn-primary">
                  View Openings
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="mailto:systeminficore@gmail.com?subject=Career%20Application%20-%20InfiCore%20System" className="btn btn-ghost">
                  Apply by Email
                </a>
              </div>
            </div>

            <div className="careers-hero-card reveal visible" aria-label="Why work with us">
              <div className="careers-hero-card-inner">
                <p className="eyebrow" style={{ marginBottom: 12 }}>Why join us</p>
                <h2>Small team. Real impact.</h2>
                <ul className="careers-points">
                  <li>Work on production products, not demo-only tasks.</li>
                  <li>Modern stack: Next.js, React, Node.js, Flutter, PostgreSQL.</li>
                  <li>Clear communication and practical delivery.</li>
                  <li>Opportunity to grow with the company.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="perks">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Life at InfiCore</span>
              <h2>What you can expect</h2>
              <p>A focused environment where good work matters and learning is part of the process.</p>
            </div>
            <div className="services-grid careers-perks-grid">
              {PERKS.map((perk) => (
                <article className="service-card reveal visible" key={perk.title}>
                  <div className="service-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 8.8l6.5-.9L12 2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>{perk.title}</h3>
                  <p>{perk.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="openings">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Open positions</span>
              <h2>Current openings</h2>
              <p>Don’t see a perfect match? Send your profile anyway — we’re always happy to connect with good talent.</p>
            </div>

            <div className="careers-openings">
              {OPENINGS.map((job) => (
                <article className="career-job-card reveal visible" key={job.title}>
                  <div className="career-job-top">
                    <div>
                      <h3>{job.title}</h3>
                      <p>{job.summary}</p>
                    </div>
                    <a
                      className="btn btn-ghost career-apply-btn"
                      href={`mailto:systeminficore@gmail.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                    >
                      Apply
                    </a>
                  </div>
                  <div className="career-job-meta">
                    <span>{job.type}</span>
                    <span>{job.location}</span>
                    <span>{job.experience}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="apply">
          <div className="container contact-grid">
            <div className="contact-copy reveal visible">
              <span className="eyebrow">Apply</span>
              <h2>Ready to work with us?</h2>
              <p>
                Send your resume/portfolio and a short note about the role you’re interested in.
                Our team will get back to you if there’s a fit.
              </p>
              <ul className="contact-info">
                <li>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                  <a href="mailto:systeminficore@gmail.com?subject=Career%20Application%20-%20InfiCore%20System">systeminficore@gmail.com</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <a href="tel:+919529961128">9529961128</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  <span>India · Remote-friendly</span>
                </li>
              </ul>
            </div>

            <div className="contact-form reveal visible career-apply-card">
              <h3>What to include</h3>
              <ul className="check-list career-apply-list">
                <li>Your name and contact number</li>
                <li>The role you’re applying for</li>
                <li>Resume / CV link or attachment</li>
                <li>Portfolio, GitHub, or project links</li>
                <li>A short note about your experience</li>
              </ul>
              <a
                href="mailto:systeminficore@gmail.com?subject=Career%20Application%20-%20InfiCore%20System&body=Hi%20InfiCore%20Team%2C%0A%0AI%20would%20like%20to%20apply%20for%20the%20role%20of%20...%0A%0AName%3A%0APhone%3A%0AExperience%3A%0APortfolio%2FGitHub%3A%0AResume%20link%3A%0A%0ARegards%2C"
                className="btn btn-primary"
              >
                Send Application
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="/" className="brand">
              <img src="/logo.png" alt="" width="36" height="36" />
              <span className="brand-text">
                InfiCore<small>System</small>
              </span>
            </a>
            <p>
              Full-stack web, mobile, game and enterprise software company building secure digital
              products for government and growing brands.
            </p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#portfolio">Portfolio</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:systeminficore@gmail.com">systeminficore@gmail.com</a></li>
              <li><a href="tel:+919529961128">9529961128</a></li>
              <li><span style={{ color: "var(--muted)", fontSize: "0.88rem" }}>India · Serving globally</span></li>
            </ul>
          </div>
          <div>
            <h4>Work with us</h4>
            <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 14 }}>
              Looking for a team to build your next product?
            </p>
            <a href="/#contact" className="btn btn-primary" style={{ width: "fit-content" }}>Get a Quote</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} InfiCore System. All rights reserved.</p>
          <p>Built with care in India.</p>
        </div>
      </footer>
    </>
  );
}
