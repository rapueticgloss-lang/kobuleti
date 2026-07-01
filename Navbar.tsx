import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Residences', href: '#residences' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'nav-scrolled py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex flex-col cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span
              className="font-serif gradient-text leading-none"
              style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', fontWeight: 500 }}
            >
              COURTYARD
            </span>
            <span
              className="text-gold-light tracking-[0.22em] uppercase"
              style={{ fontSize: '0.55rem', letterSpacing: '0.22em' }}
            >
              Batumi · Black Sea
            </span>
          </div>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 relative group ${
                    activeLink === link.href ? 'text-gold' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1px] bg-gold transition-all duration-300 ${
                      activeLink === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+99532000000" className="text-sm text-white/60 hover:text-gold transition-colors duration-300">
              +995 32 200 0000
            </a>
            <button
              className="btn-primary text-xs"
              style={{ padding: '0.6rem 1.6rem' }}
              onClick={() => handleNavClick('#contact')}
            >
              <span>Book a Tour</span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-white/80 hover:text-gold transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute top-5 right-6 cursor-pointer text-white/70 hover:text-gold transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          <X size={28} />
        </div>
        <div className="flex flex-col items-center gap-2 mb-4">
          <span className="font-serif gradient-text text-4xl font-light">COURTYARD</span>
          <span className="text-gold/60 tracking-widest text-xs uppercase">Batumi · Black Sea</span>
        </div>
        {navLinks.map((link, i) => (
          <button
            key={link.href}
            onClick={() => handleNavClick(link.href)}
            className="text-2xl font-light text-white/80 hover:text-gold transition-colors duration-300 tracking-wide"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            {link.label}
          </button>
        ))}
        <button
          className="btn-primary mt-6 text-sm"
          onClick={() => handleNavClick('#contact')}
        >
          <span>Book a Private Tour</span>
        </button>
        <a href="tel:+99532000000" className="text-white/40 text-sm">+995 32 200 0000</a>
      </div>
    </>
  );
}
