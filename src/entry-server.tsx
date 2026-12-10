import { domAnimation, LazyMotion } from 'motion/react';
import { renderToString } from 'react-dom/server';
import { About } from './components/About/About';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';
import { Process } from './components/Process/Process';
import { Services } from './components/Services/Services';

export function render(): string {
  return renderToString(
    <LazyMotion features={domAnimation} strict>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </LazyMotion>,
  );
}
