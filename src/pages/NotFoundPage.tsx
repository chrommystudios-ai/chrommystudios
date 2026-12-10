import { LiquidBlob } from '../components/Hero/LiquidBlob';
import { Link } from '../router';
import '../styles/pages.css';

export function NotFoundPage() {
  return (
    <section className="page-hero" aria-labelledby="not-found-heading">
      <div className="hero__blobs" aria-hidden="true">
        <LiquidBlob variant="top" />
      </div>

      <div className="container page-hero__inner">
        <span className="page-eyebrow">404 · Page Not Found</span>
        <h1 className="page-hero__title" id="not-found-heading">
          We could not find that page.
        </h1>
        <p className="page-hero__lead">
          The page you requested may have moved or does not exist. Explore our core services or return to the Chrommy Studios homepage.
        </p>

        <div className="page-actions">
          <Link className="btn-primary" href="/">
            Back to Home
          </Link>
          <Link className="btn-secondary" href="/web-development/">
            Web Development
          </Link>
          <Link className="btn-secondary" href="/ad-generation/">
            Ad Generation
          </Link>
          <Link className="btn-secondary" href="/contact/">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
