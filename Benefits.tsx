import { useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const leftBenefits = [
  'Freehold ownership with full title deed',
  'Georgian residency permit eligibility',
  'No property taxes for the first 5 years',
  'Managed rental with guaranteed minimum yield',
  'Fully furnished turnkey options available',
  'Professional property management included',
];

const rightBenefits = [
  'Direct airport transfers with private driver',
  'Flexible payment plans: 20% down, 0% interest',
  'Multi-currency transactions accepted',
  'International mortgage assistance available',
  'Annual owner appreciation events & perks',
  'Priority resale program with broker network',
];

export default function Benefits() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el, i) => {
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
    <section id="benefits" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-light/30 to-transparent pointer-events-none" />
      <div
        className="ambient-blob w-96 h-96 top-1/3 right-0 animate-float"
        style={{ background: 'rgba(201,168,76,0.07)', animationDelay: '1s' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top: Full-width feature */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left image */}
          <div className="reveal-left">
            <div className="img-card rounded-3xl overflow-hidden h-[480px] relative">
              <img
                src="https://images.pexels.com/photos/27051764/pexels-photo-27051764.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800"
                alt="Luxury living room with ocean view"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold text-sm">Avg. Annual Return</p>
                    <p className="font-serif text-3xl gradient-text font-light">12.4%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/40 text-xs">Based on 2023-2024</p>
                    <p className="text-white/40 text-xs">rental data</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <ArrowRight size={20} className="text-gold" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Benefits list */}
          <div className="reveal-right">
            <p className="section-tag">Why Courtyard Batumi</p>
            <h2
              className="font-serif font-light mt-4 mb-6 text-white"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
            >
              An Investment in Beauty,
              <span className="gradient-text italic"> Security & Returns</span>
            </h2>
            <p className="text-white/50 mb-10 leading-relaxed">
              Beyond a residence, Courtyard Batumi is a proven investment asset in one of
              Europe's fastest-growing tourist destinations with over 7 million annual visitors.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {leftBenefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <CheckCircle2 size={18} className="text-gold mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" strokeWidth={1.5} />
                  <span className="text-white/60 text-sm leading-snug group-hover:text-white/80 transition-colors duration-200">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: Dual columns */}
        <div className="glass rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-xl text-white font-light mb-6">
                Ownership <span className="gradient-text">Privileges</span>
              </h3>
              <div className="space-y-4">
                {leftBenefits.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
                    <div className="timeline-dot mt-1.5" />
                    <span className="text-white/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-serif text-xl text-white font-light mb-6">
                Financial <span className="gradient-text">Benefits</span>
              </h3>
              <div className="space-y-4">
                {rightBenefits.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
                    <div className="timeline-dot mt-1.5" />
                    <span className="text-white/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
