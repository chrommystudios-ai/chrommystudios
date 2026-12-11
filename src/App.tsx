import { domAnimation, LazyMotion } from 'motion/react';
import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';
import { useRoute } from './lib/router';
import { applyPageSeo } from './lib/seo';

const About = lazy(() => import('./components/About/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./components/Services/Services').then((m) => ({ default: m.Services })));
const WebsitePricing = lazy(() =>
  import('./components/WebsitePricing/WebsitePricing').then((m) => ({ default: m.WebsitePricing })),
);
const Contact = lazy(() => import('./components/Contact/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer/Footer').then((m) => ({ default: m.Footer })));
const AllServicesPage = lazy(() =>
  import('./components/ServicePage/AllServicesPage').then((m) => ({ default: m.AllServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('./components/ServicePage/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);

export function App() {
  const route = useRoute();
  const routeKey = route.page === 'service-detail' ? `${route.page}:${route.service.slug}` : route.page;
  const routePath =
    route.page === 'services'
      ? '/services'
      : route.page === 'service-detail'
        ? route.service.path
        : '/';

  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [routeKey]);

  useEffect(() => {
    applyPageSeo(routePath);
  }, [routePath]);

  return (
    <LazyMotion features={domAnimation} strict>
      <Navbar />
      <main id="main" className="site-main">
        {route.page === 'home' && (
          <>
            <Hero />
            <Suspense fallback={null}>
              <About />
              <Services />
              <WebsitePricing />
              <Contact />
            </Suspense>
          </>
        )}

        {route.page === 'services' && (
          <Suspense fallback={<div className="site-main" aria-hidden="true" />}>
            <AllServicesPage key="services" />
          </Suspense>
        )}

        {route.page === 'service-detail' && (
          <Suspense fallback={<div className="site-main" aria-hidden="true" />}>
            <ServiceDetailPage key={route.service.slug} service={route.service} />
          </Suspense>
        )}
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </LazyMotion>
  );
}

export default App;
