import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Residences from './components/Residences';
import Benefits from './components/Benefits';
import Reviews from './components/Reviews';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  // Global IntersectionObserver for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    revealEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-navy min-h-screen relative">
      {/* Global ambient gradient background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 10% 20%, rgba(26,107,138,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 90% 80%, rgba(201,168,76,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 100% 100% at 50% 50%, rgba(10,22,40,1) 0%, transparent 100%)
          `,
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <SocialProof />
        <Features />
        <Gallery />
        <Residences />
        <Benefits />
        <Reviews />
        <Pricing />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;
