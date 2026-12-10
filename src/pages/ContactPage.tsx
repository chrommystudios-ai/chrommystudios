import { useState, type FormEvent } from 'react';
import { LiquidBlob } from '../components/Hero/LiquidBlob';
import { siteContent } from '../data/content';
import { Link } from '../router';
import '../styles/pages.css';

export function ContactPage() {
  const page = siteContent.contactPage;
  const { details } = siteContent.contact;

  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [service, setService] = useState('Web Development');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project Inquiry (${service})${business.trim() ? ` — ${business.trim()}` : ''}`,
    );
    const bodyLines = [
      `Name: ${name.trim() || 'Not provided'}`,
      `Business / Organization: ${business.trim() || 'Not provided'}`,
      `Service Needed: ${service}`,
      '',
      'Project Details:',
      message.trim() || 'Looking to discuss a new project.',
    ];
    const mailtoUrl = `mailto:${details.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    setStatus(`Opening your email app to send this brief to ${details.email}.`);
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <section className="page-hero" aria-labelledby="contact-page-heading">
        <div className="hero__blobs" aria-hidden="true">
          <LiquidBlob variant="top" />
          <LiquidBlob variant="accent" />
        </div>

        <div className="container page-hero__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb__list">
              <li className="breadcrumb__item">
                <Link className="breadcrumb__link" href="/">
                  Home
                </Link>
              </li>
              <li className="breadcrumb__item" aria-hidden="true">
                /
              </li>
              <li className="breadcrumb__item">
                <span className="breadcrumb__current" aria-current="page">
                  Contact
                </span>
              </li>
            </ol>
          </nav>

          <span className="page-eyebrow">{page.eyebrow}</span>
          <h1 className="page-hero__title" id="contact-page-heading">
            {page.h1}
          </h1>
          <p className="page-hero__lead">{page.intro}</p>
        </div>
      </section>

      <section className="page-section" aria-labelledby="contact-channels-heading">
        <div className="container contact-page-grid">
          <div className="glass-card">
            <h2 className="glass-card__title" id="contact-channels-heading">
              Direct Contact Details
            </h2>
            <p className="glass-card__text">
              Reach out directly by phone or email. We respond to new website and ad generation inquiries remotely from Coimbatore, Tamil Nadu.
            </p>

            <ul className="glass-card__list">
              <li>
                <span className="glass-card__dot" aria-hidden="true" />
                <span>
                  <strong>Location &amp; Service Area:</strong> {details.location}
                </span>
              </li>
              <li>
                <span className="glass-card__dot" aria-hidden="true" />
                <span>
                  <strong>Phone:</strong>{' '}
                  <a className="contact__link" href={`tel:${details.phone.replace(/[^+\d]/g, '')}`}>
                    {details.phone}
                  </a>
                </span>
              </li>
              <li>
                <span className="glass-card__dot" aria-hidden="true" />
                <span>
                  <strong>Email:</strong>{' '}
                  <a className="contact__link" href={`mailto:${details.email}`}>
                    {details.email}
                  </a>
                </span>
              </li>
            </ul>

            <h3 className="glass-card__title" style={{ marginTop: 12 }}>
              What happens next
            </h3>
            <ul className="glass-card__list">
              {page.expectations.map((item) => (
                <li key={item}>
                  <span className="glass-card__dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="page-actions">
              <Link className="btn-secondary" href="/web-development/">
                Web Development
              </Link>
              <Link className="btn-secondary" href="/ad-generation/">
                Ad Generation
              </Link>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-heading">
            <h2 className="glass-card__title" id="contact-form-heading">
              Prepare a Project Brief
            </h2>

            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="inquiry-name">
                Your Name
              </label>
              <input
                id="inquiry-name"
                className="contact-form__input"
                type="text"
                required
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="inquiry-business">
                Business or Startup Name (Optional)
              </label>
              <input
                id="inquiry-business"
                className="contact-form__input"
                type="text"
                placeholder="Company or brand name"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
              />
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="inquiry-service">
                Service Needed
              </label>
              <select
                id="inquiry-service"
                className="contact-form__select"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="Web Development">Web Development (Business Site / Landing Page / Web App)</option>
                <option value="Ad Generation">Ad Generation (AI Product Ads / Social Creatives / Video)</option>
                <option value="Web Development + Ad Generation">Both Web Development &amp; Ad Generation</option>
              </select>
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="inquiry-message">
                Project Goals &amp; Timeline
              </label>
              <textarea
                id="inquiry-message"
                className="contact-form__textarea"
                required
                placeholder="Tell us what you want to build or promote, your city/market, and your preferred timeline."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button className="btn-primary" type="submit">
              Open Email Draft
            </button>

            <p className="contact-form__note">
              Submitting opens your default email client addressed to {details.email} with your brief pre-filled. You can also call us directly at {details.phone}.
            </p>
            {status ? (
              <p className="contact-form__status" role="status">
                {status}
              </p>
            ) : null}
          </form>
        </div>
      </section>
    </>
  );
}
