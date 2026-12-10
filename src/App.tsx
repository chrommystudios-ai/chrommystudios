import { Analytics } from '@vercel/analytics/react';
import { domAnimation, LazyMotion } from 'motion/react';
import { lazy, Suspense } from 'react';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';

const About = lazy(() => import('./components/About/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./components/Services/Services').then((m) => ({ default: m.Services })));
const Process = lazy(() => import('./components/Process/Process').then((m) => ({ default: m.Process })));
const Contact = lazy(() => import('./components/Contact/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer/Footer').then((m) => ({ default: m.Footer })));

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Navbar />
      <main id="main">
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Services />
          <Process />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <Analytics />
    </LazyMotion>
  );
}

export default App;
