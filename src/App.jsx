import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeServices from './components/HomeServices';
import Products from './components/Products';
import Services from './components/Services';
import Industries from './components/Industries';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import Questions from './components/Questions';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAgent from './components/AIAgent';
import { faqs } from './faqs';
import './App.css';
import './Home.css';

function App({ pageId }) {
  useEffect(() => {
    function reveal() {
      const reveals = document.querySelectorAll('.reveal');
      for (let i = 0; i < reveals.length; i++) {
        const elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 100) {
          reveals[i].classList.add('active');
        }
      }
    }
    // A link like /services#industries: go to that part once the page is drawn.
    if (window.location.hash.length > 1) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    window.addEventListener('scroll', reveal);
    reveal();
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  return (
    <div className="antialiased">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header pageId={pageId} />
      <main id="main" tabIndex={-1}>
        {pageId === 'home' && (
          <>
            <Hero />
            <HomeServices />
            <About />
          </>
        )}
        {pageId === 'products' && <Products />}
        {pageId === 'services' && (
          <>
            <Services />
            <Industries />
            <HowItWorks />
            <section className="home-section is-alt">
              <div className="wrap">
                <Questions title="Questions about custom AI agents" items={faqs.services} />
              </div>
            </section>
          </>
        )}
        <Booking />
        <Contact />
      </main>
      <Footer />
      <AIAgent />
    </div>
  );
}

export default App;
