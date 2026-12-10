import { About } from '../components/About/About';
import { Contact } from '../components/Contact/Contact';
import { Hero } from '../components/Hero/Hero';
import { Process } from '../components/Process/Process';
import { Services } from '../components/Services/Services';

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Process />
      <Contact />
    </>
  );
}
