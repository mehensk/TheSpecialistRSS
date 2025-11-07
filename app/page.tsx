// app/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';

export default function HomePage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    type: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = 'Full name is required.';
    if (!formState.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!formState.type) newErrors.type = 'Please select an option.';
    if (!formState.message.trim()) newErrors.message = 'Message is required.';
    if (!formState.consent) newErrors.consent = 'You must agree to receive communication.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormState({
      ...formState,
      [name]: type === 'checkbox' ? checked : value,
    });

    // Clear error on change
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitStatus('loading');

    // ⚠️ REPLACE THIS WITH YOUR ACTUAL FORM HANDLER (e.g., Formspree, Netlify, custom API)
    try {
      // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formState) });
      await new Promise((resolve) => setTimeout(resolve, 800)); // simulate network
      setSubmitStatus('success');
      setFormState({ name: '', email: '', phone: '', type: '', message: '', consent: false });
      formRef.current?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      setSubmitStatus('error');
    }
  };

  // Auto-update copyright year
  useEffect(() => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
  }, []);

  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#home" aria-label="Home">
            <span className="logo" aria-hidden="true"></span>
            <span className="brand-text">
              <strong>The Specialist - Realty Solutions & Services</strong>
              <small>PRC Licensed Real Estate Broker</small>
            </span>
          </a>
          <nav className="menu" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#why">Why Us</a>
            <a className="btn btn-ghost" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="home" className="container">
        {/* Hero */}
        <section className="hero" aria-label="Hero">
          <div className="hero-copy card">
            <p className="kicker">Real Estate Solutions. Made Even Easier</p>
            <h1>Simple. Clear. Stress Free Property Decisions</h1>
            <p className="lead">
              Sales · Rentals · Documentation assistance across Metro Manila and nearby cities. Work with a licensed broker
              backed by a trusted network and decades of finance & admin expertise.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#contact">
                Consult with Us
              </a>
              <a className="btn" href="#services">
                Services
              </a>
            </div>
          </div>
          <figure
            className="hero-media"
            role="img"
            aria-label="City skyline and residential neighborhood"
          ></figure>
        </section>

        {/* About */}
        <section id="about" className="section">
          <h2>About</h2>
          <p className="muted">
            We help buyers, sellers, investors, and tenants navigate the Philippine real estate market with clarity and
            confidence. Expect honest advice, transparent process, and responsive communication from inquiry to closing.
          </p>
        </section>

        {/* Services */}
        <section id="services" className="section">
          <h2>Services</h2>
          <div className="grid cards-3">
            <article className="card">
              <h3>Property Sales</h3>
              <p className="muted">
                List or buy condos, houses, and lots. Comparable analysis and offer strategy included.
              </p>
            </article>
            <article className="card">
              <h3>Rentals</h3>
              <p className="muted">
                End-to-end rental support from listing to move‑in, including screening and paperwork.
              </p>
            </article>
            <article className="card">
              <h3>Documentation</h3>
              <p className="muted">
                Title & tax declaration transfer, estate/donation assistance, and coordination with BIR, LGU, and Registry
                of Deeds.
              </p>
            </article>
          </div>
        </section>

        {/* Why Us */}
        <section id="why" className="section">
          <h2>Why Choose Us</h2>
          <ul className="grid why-3" role="list">
            <li className="pill">
              <strong>Licensed & Experienced</strong>
              <br />
              <span className="muted">
                PRC accredited Real Estate Broker offering industry expertise and a smooth, hassle-free client experience.
              </span>
            </li>
            <li className="pill">
              <strong>Accessibility & Responsiveness</strong>
              <br />
              <span className="muted">Easy to reach, fast to respond, and simple to work with.</span>
            </li>
            <li className="pill">
              <strong>Trust & Integrity</strong>
              <br />
              <span className="muted">Transparent, ethical practices that prioritize client interests.</span>
            </li>
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact">
          <h2>Contact Us</h2>
          <div className="grid contact-grid">
            <form
              ref={formRef}
              id="contactForm"
              className="card"
              aria-label="Contact form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Juan Dela Cruz"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
                {errors.name && <small className="error">{errors.name}</small>}
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <small className="error">{errors.email}</small>}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="09XX-XXX-XXXX"
                  value={formState.phone}
                  onChange={handleChange}
                />
                {errors.phone && <small className="error">{errors.phone}</small>}
              </div>
              <div className="field">
                <label htmlFor="type">I'm interested in</label>
                <select
                  id="type"
                  name="type"
                  value={formState.type}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>Buying</option>
                  <option>Selling</option>
                  <option>Renting</option>
                  <option>Documentation (Title/Tax Dec, etc.)</option>
                  <option>Other</option>
                </select>
                {errors.type && <small className="error">{errors.type}</small>}
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us what you need help with…"
                  value={formState.message}
                  onChange={handleChange}
                  required
                ></textarea>
                {errors.message && <small className="error">{errors.message}</small>}
              </div>
              <label className="policy">
                <input
                  id="consent"
                  type="checkbox"
                  checked={formState.consent}
                  onChange={handleChange}
                  required
                />{' '}
                I agree to receive follow-up communication about my inquiry. The privacy and confidentiality of my data
                will be given due importance and protection.
              </label>
              {errors.consent && <small className="error">{errors.consent}</small>}

              <button
                className="btn btn-primary btn-contact"
                type="submit"
                disabled={submitStatus === 'loading'}
              >
                {submitStatus === 'loading' ? 'Sending…' : 'Send Inquiry'}
              </button>

              {submitStatus === 'success' && (
                <div id="successMsg" className="notice success" role="status">
                  Thanks! Your message was sent. We'll get back to you shortly.
                </div>
              )}
              {submitStatus === 'error' && (
                <div id="errorMsg" className="notice error" role="alert">
                  Sorry, something went wrong. Please try again or use the direct contact below.
                </div>
              )}
            </form>

            <aside className="card contact-card">
              <h3>Direct Contact</h3>
              <ul className="contact-list" role="list">
                <li>
                  Contact Via WhatsApp:{' '}
                  <a href="https://wa.me/639212303011" target="_blank" rel="noopener noreferrer">
                    +63 921 230 3011
                  </a>
                </li>
                <li>
                  Email: <a href="mailto:thespecialistrss@gmail.com">thespecialistrss@gmail.com</a>
                </li>
                <li>📍 Metro Manila, Philippines</li>
                <li>
                  🔗{' '}
                  <a
                    href="https://www.facebook.com/thespecialistrssofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>{' '}
                  · <a href="#">Instagram</a> · <a href="#">LinkedIn</a>
                </li>
                <li className="muted">PRC Real Estate Broker No.: 33422</li>
                <li className="muted">SEC Registration: 2023080114262-64</li>
              </ul>
            </aside>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <small>
            © <span id="year"></span> The Specialist - Realty Solutions & Services. All rights reserved 2025.
          </small>
          <small className="muted">
            This site does not store cookies and collects information only for responding to your inquiry.
          </small>
        </div>
      </footer>
    </>
  );
}