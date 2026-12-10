import { domAnimation, LazyMotion } from 'motion/react';
import { lazy, Suspense, useEffect } from 'react';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';
import { useRoute } from './lib/router';

const About = lazy(() => import('./components/About/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./components/Services/Services').then((m) => ({ default: m.Services })));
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

  useEffect(() => {
    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');

    if (route.page === 'services') {
      document.title = 'Services — Chrommy Studios';
      if (metaDesc) {
        metaDesc.content = 'Explore Web Development and Poster Design services by Chrommy Studios.';
      }
      return;
    }

    if (route.page === 'service-detail') {
      document.title = `${route.service.title} — Chrommy Studios`;
      if (metaDesc) {
        metaDesc.content = route.service.description;
      }
      return;
    }

    document.title = 'Chrommy Studios';
    if (metaDesc) {
      metaDesc.content = 'Chrommy Studios — Web Development and Poster Design.';
    }
  }, [route]);

  return (
    <LazyMotion features={domAnimation} strict>
      <Navbar />
      <main id="main">
        {route.page === 'home' && (
          <>
            <Hero />
            <Suspense fallback={null}>
              <About />
              <Services />
              <Contact />
            </Suspense>
          </>
        )}

        {route.page === 'services' && (
          <Suspense fallback={null}>
            <AllServicesPage />
          </Suspense>
        )}

        {route.page === 'service-detail' && (
          <Suspense fallback={null}>
            <ServiceDetailPage service={route.service} />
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
