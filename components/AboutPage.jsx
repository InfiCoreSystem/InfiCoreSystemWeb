"use client";

import { useEffect, useState } from "react";

const VALUES = [
  {
    title: "Quality first",
    text: "We focus on clean engineering, reliable delivery, and products that are easy to use and maintain.",
  },
  {
    title: "Transparent process",
    text: "Clear communication, practical timelines, and honest updates at every stage of the project.",
  },
  {
    title: "Built for growth",
    text: "We design solutions that can scale with your business, users, and future requirements.",
  },
  {
    title: "Security & trust",
    text: "From admin workflows to customer data, we build with security and responsibility in mind.",
  },
];

export default function AboutPage() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 1024) setNavOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setNavOpen(false); };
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
            <a href="/" onClick={() => setNavOpen(false)}>Home</a>
            <a href="/#services" onClick={() => setNavOpen(false)}>Services</a>
            <a href="/#solutions" onClick={() => setNavOpen(false)}>Solutions</a>
            <a href="/about" className="active" onClick={() => setNavOpen(false)}>About Us</a>
            <a href="/careers" onClick={() => setNavOpen(false)}>Careers</a>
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
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero careers-hero" id="about-page">
          <div className="hero-glow" aria-hidden="true"></div>
          <div className="container careers-hero-grid">
            <div className="hero-copy">
              <span className="pill reveal visible">
                <span className="pulse-dot"></span> About InfiCore System
              </span>
              <h1 className="reveal visible">
                Building digital products
                <span className="type-line">
                  <span className="gradient-text">that people trust</span>
                </span>
              </h1>
              <p className="lead reveal visible">
                InfiCore System is a software development team focused on building web, mobile, and
                enterprise solutions. We help startups, businesses, and government teams turn ideas into
                reliable digital products.
              </p>
              <div className="hero-actions reveal visible">
                <a href="/#contact" className="btn btn-primary">Contact Us</a>
                <a href="/careers" className="btn btn-ghost">Join Our Team</a>
              </div>
            </div>

            <div className="careers-hero-card reveal visible">
              <div className="careers-hero-card-inner">
                <p className="eyebrow" style={{ marginBottom: 12 }}>Our mission</p>
                <h2>Simple, secure, scalable software.</h2>
                <ul className="careers-points">
                  <li>Deliver practical products that solve real problems.</li>
                  <li>Build with modern technology and clean design.</li>
                  <li>Support clients with transparency and long-term care.</li>
                  <li>Create digital experiences users enjoy.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="values">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Our values</span>
              <h2>What drives our work</h2>
              <p>The principles we follow while designing, building, and supporting every project.</p>
            </div>
            <div className="services-grid careers-perks-grid">
              {VALUES.map((item) => (
                <article className="service-card reveal visible" key={item.title}>
                  <div className="service-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 8.8l6.5-.9L12 2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="about-details">
          <div className="container contact-grid">
            <div className="contact-copy reveal visible">
              <span className="eyebrow">Who we are</span>
              <h2>A team focused on real outcomes</h2>
              <p>
                We work across design, development, and deployment to deliver complete digital solutions.
                From business websites to admin dashboards and mobile apps, we build products that are
                fast, secure, and ready for real-world use.
              </p>
              <ul className="contact-info">
                <li>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                  <a href="mailto:systeminficore@gmail.com">systeminficore@gmail.com</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <a href="tel:+919529961128">9529961128</a>
                </li>
              </ul>
            </div>
            <div className="contact-form reveal visible career-apply-card">
              <h3>What we do</h3>
              <ul className="check-list career-apply-list">
                <li>Website and web app development</li>
                <li>Mobile app development</li>
                <li>Admin dashboards and custom software</li>
                <li>UI/UX design and product improvement</li>
                <li>Support, maintenance, and scaling</li>
              </ul>
              <a href="/#contact" className="btn btn-primary">Start a Project</a>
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
            <p>Full-stack web, mobile, and software development company building secure digital products.</p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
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
            <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: 14 }}>Have an idea? Let’s build it together.</p>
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
