import { useEffect, useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Can foreigners purchase apartments at Courtyard Batumi?',
    a: 'Yes, absolutely. Georgia has one of the most foreigner-friendly property ownership laws in the world. Non-residents can purchase freehold property with full title rights. There are no restrictions on foreign ownership, and the process typically takes 2-4 weeks from contract signing to title registration.',
  },
  {
    q: 'What is the expected rental yield on my apartment?',
    a: 'Based on our managed portfolio data from 2022-2024, studios average 10-11% annual yield, sea-view suites 11-13%, deluxe apartments 12-14%, and penthouses 13-15%. These figures are net of management fees. Batumi sees over 7 million tourists annually with consistently high occupancy rates.',
  },
  {
    q: 'How does the hotel management program work?',
    a: 'When enrolled in our management program, Courtyard\'s hospitality team handles all booking, guest check-in/out, cleaning, maintenance, and customer service. You receive monthly revenue reports and payments. You can also designate personal use periods — typically up to 60 days per year — with the balance being rented.',
  },
  {
    q: 'What payment options are available?',
    a: 'We accept multiple payment structures: (1) Full cash payment with a 5% discount; (2) 20% down payment with 0% developer financing for up to 36 months; (3) Staged construction payments; (4) International mortgage via our banking partners. We accept USD, EUR, GBP, RUB, AED, and Georgian Lari.',
  },
  {
    q: 'Does purchasing an apartment qualify me for Georgian residency?',
    a: 'Yes. Purchasing property worth $100,000 or more qualifies you to apply for a Georgian residency permit. The permit is renewable and gives you the right to live, work, and travel freely within Georgia. Our legal team can assist with the full residency application process.',
  },
  {
    q: 'Are the apartments delivered fully furnished?',
    a: 'All apartments are delivered with a base fit-out (flooring, kitchen cabinets, bathroom fixtures). Full furnishing packages are available at additional cost, curated by our interior design team. Penthouse clients receive bespoke interior design consultations. Turnkey options — fully furnished and move-in ready — are available for all unit types.',
  },
  {
    q: 'What are the ongoing ownership costs?',
    a: 'Monthly maintenance fees range from $80-$350 depending on unit size. These cover building maintenance, security, shared amenities upkeep, and management. Georgia has no annual property tax for the first 5 years after purchase. There is a small transfer tax upon resale (typically 2-5%).',
  },
  {
    q: 'When will construction be completed?',
    a: 'Courtyard Batumi Phase 1 (floors 1-20) is already complete and operational. Phase 2 (floors 21-37) is currently under construction with expected completion in Q3 2026. Purchasers of Phase 2 units receive pre-completion pricing with significant savings versus post-completion market value.',
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div
        className="ambient-blob w-80 h-80 bottom-20 right-10 animate-float"
        style={{ background: 'rgba(201,168,76,0.06)', animationDelay: '1s' }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="section-tag reveal">FAQ</p>
          <h2
            className="font-serif font-light mt-4 mb-6 text-white reveal"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Answers to Your
            <span className="gradient-text italic"> Questions</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto leading-relaxed reveal">
            Everything you need to know about purchasing, investing, and living at Courtyard Batumi.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <button
                className="w-full flex items-center justify-between py-5 px-2 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`text-sm font-medium pr-6 transition-colors duration-300 ${open === i ? 'text-gold' : 'text-white/80 group-hover:text-white'}`}>
                  {faq.q}
                </span>
                <span className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${open === i ? 'bg-gold/20 border border-gold/30' : 'bg-white/5 border border-white/10 group-hover:border-gold/20'}`}>
                  {open === i
                    ? <Minus size={14} className="text-gold" />
                    : <Plus size={14} className="text-white/50 group-hover:text-gold" />
                  }
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-500 ease-in-out"
                style={{
                  maxHeight: open === i ? '400px' : '0px',
                  opacity: open === i ? 1 : 0,
                }}
              >
                <p className="text-white/50 text-sm leading-relaxed px-2 pb-5">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-gold rounded-2xl p-6 text-center reveal">
          <p className="text-white/60 text-sm mb-3">Still have questions? Our advisors are available 24/7.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:+99532000000" className="btn-outline text-sm">
              Call +995 32 200 0000
            </a>
            <button
              className="btn-primary text-sm"
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Send a Message</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
