import { domAnimation, LazyMotion } from 'motion/react';
import { useEffect } from 'react';
import { Footer } from './components/Footer/Footer';
import { Navbar } from './components/Navbar/Navbar';
import { syncDocumentSeo } from './data/seo';
import { AboutPage } from './pages/AboutPage';
import { AdGenerationPage } from './pages/AdGenerationPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { useRouter } from './lib/router';
import { RouterProvider } from './router';

function AppShell() {
  const { path } = useRouter();

  useEffect(() => {
    syncDocumentSeo(path);
  }, [path]);

  const renderPage = () => {
    switch (path) {
      case '/':
        return <HomePage />;
      case '/web-development/':
        return <WebDevelopmentPage />;
      case '/ad-generation/':
        return <AdGenerationPage />;
      case '/about/':
        return <AboutPage />;
      case '/contact/':
        return <ContactPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <Navbar />
      <main id="main">{renderPage()}</main>
      <Footer />
    </LazyMotion>
  );
}

export function App({ initialPath = '/' }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
