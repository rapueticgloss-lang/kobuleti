import { ArrowUp, Mail, Phone } from 'lucide-react';

const footerLinks = {
  'Residences': ['Studio Apartments', 'Sea View Suites', 'Deluxe Apartments', 'Sky Penthouses', 'Floor Plans', 'Virtual Tour'],
  'Investment': ['ROI Calculator', 'Rental Program', 'Market Analysis', 'Legal Process', 'Payment Plans', 'Tax Benefits'],
  'Resort': ['Infinity Pool', 'Fine Dining', 'Wellness Spa', 'Concierge', 'Beach Club', 'Events'],
  'Company': ['About Us', 'Our Team', 'Press & Media', 'Careers', 'Privacy Policy', 'Terms of Sale'],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* Top CTA Strip */}
      <div
        className="py-14 relative"
        style={{
          background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(26,107,138,0.05) 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-2">
              Ready to own your slice of paradise?
            </h3>
            <p className="text-white/40 text-sm">Limited residences remaining. Act before prices increase.</p>
          </div>
          <button
            className="btn-primary text-sm whitespace-nowrap"
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Book a Private Tour</span>
          </button>
        </div>
      </div>

      <div className="section-divider" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <p className="font-serif gradient-text text-2xl font-light leading-none">COURTYARD</p>
              <p className="text-white/30 text-xs tracking-[0.2em] uppercase mt-1">Batumi · Black Sea</p>
            </div>
            <p className="text-white/30 text-xs leading-relaxed mb-6">
              Georgia's most prestigious coastal resort residence. Luxury apartments with panoramic Black Sea views.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {['IG', 'FB', 'YT', 'TW'].map((label, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/40 hover:text-gold hover:glass-gold transition-all duration-300 text-xs font-semibold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/30 text-sm hover:text-gold transition-colors duration-200"
                      onClick={(e) => e.preventDefault()}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="section-divider mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-white/20 text-xs">
            <p>&copy; 2025 Courtyard Batumi. All rights reserved.</p>
            <span className="hidden sm:block">·</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold transition-colors" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors" onClick={(e) => e.preventDefault()}>Terms of Sale</a>
              <a href="#" className="hover:text-gold transition-colors" onClick={(e) => e.preventDefault()}>Cookie Policy</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white/20 text-xs">
              <Mail size={12} className="text-gold/40" />
              <span>sales@courtyardbatumi.com</span>
            </div>
            <div className="flex items-center gap-2 text-white/20 text-xs">
              <Phone size={12} className="text-gold/40" />
              <span>+995 32 200 0000</span>
            </div>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 glass rounded-full flex items-center justify-center text-white/40 hover:text-gold hover:glass-gold transition-all duration-300 ml-2"
              aria-label="Back to top"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
