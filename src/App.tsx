import { domAnimation, LazyMotion } from 'motion/react';
import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { Hero } from './components/Hero/Hero';
import { IntroPreloader } from './components/IntroPreloader/IntroPreloader';
import { Navbar } from './components/Navbar/Navbar';
import { PageTransition } from './components/PageTransition/PageTransition';
import { useFooterReveal } from './hooks/useFooterReveal';
import { normalizePath, registerRoutePreloader, useRoute } from './lib/router';
import { applyPageSeo } from './lib/seo';
import { initSmoothScroll } from './lib/smoothScroll';

const loadAbout = () => import('./components/About/About').then((m) => ({ default: m.About }));
const loadServices = () => import('./components/Services/Services').then((m) => ({ default: m.Services }));
const loadWebsitePricing = () =>
  import('./components/WebsitePricing/WebsitePricing').then((m) => ({ default: m.WebsitePricing }));
const loadContact = () => import('./components/Contact/Contact').then((m) => ({ default: m.Contact }));
const loadFooter = () => import('./components/Footer/Footer').then((m) => ({ default: m.Footer }));
const loadAllServicesPage = () =>
  import('./components/ServicePage/AllServicesPage').then((m) => ({ default: m.AllServicesPage }));
const loadServiceDetailPage = () =>
  import('./components/ServicePage/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }));

const About = lazy(loadAbout);
const Services = lazy(loadServices);
const WebsitePricing = lazy(loadWebsitePricing);
const Contact = lazy(loadContact);
const Footer = lazy(loadFooter);
const AllServicesPage = lazy(loadAllServicesPage);
const ServiceDetailPage = lazy(loadServiceDetailPage);

async function preloadRouteChunks(path: string): Promise<void> {
  const normalized = normalizePath(path);
  if (normalized === '/services') {
    await loadAllServicesPage();
    return;
  }
  if (normalized.startsWith('/services/')) {
    await loadServiceDetailPage();
    return;
  }
  await Promise.all([loadAbout(), loadServices(), loadWebsitePricing(), loadContact()]);
}

export function App() {
  const route = useRoute();
  const routeKey = route.page === 'service-detail' ? `${route.page}:${route.service.slug}` : route.page;
  const routePath =
    route.page === 'services'
      ? '/services'
      : route.page === 'service-detail'
        ? route.service.path
        : '/';

  useEffect(() => registerRoutePreloader(preloadRouteChunks), []);
  useEffect(() => initSmoothScroll(), []);
  useFooterReveal(routeKey);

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
      <div className="footer-reveal-stage">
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
      </div>
      <PageTransition />
      <IntroPreloader />
    </LazyMotion>
  );
}

export default App;
