import { useEffect, useRef } from 'react';
import { Check, Zap, Crown, Building2 } from 'lucide-react';

const plans = [
  {
    icon: Building2,
    name: 'Studio',
    tagline: 'Perfect Entry Investment',
    price: 85000,
    area: '35-55',
    floor: 'Floors 5-12',
    badge: '',
    features: [
      'Fully furnished & equipped',
      'Hotel management optional',
      'Smart home system',
      'Pool & amenity access',
      'Balcony with garden view',
      'Basic concierge service',
    ],
    cta: 'Get Started',
    featured: false,
    roi: '10-11%',
  },
  {
    icon: Zap,
    name: 'Sea View Suite',
    tagline: 'Most Popular Choice',
    price: 145000,
    area: '65-90',
    floor: 'Floors 13-22',
    badge: 'Best Value',
    features: [
      'Black Sea panoramic views',
      'Premium furnishings included',
      'Smart home + automation',
      'Priority pool & beach access',
      'Dedicated concierge',
      'Hotel management included',
      'Annual owner event access',
      '12% avg. annual ROI',
    ],
    cta: 'Reserve Now',
    featured: true,
    roi: '11-13%',
  },
  {
    icon: Crown,
    name: 'Sky Penthouse',
    tagline: 'Ultimate Luxury',
    price: 480000,
    area: '180-280',
    floor: 'Floors 31-37',
    badge: '',
    features: [
      '360 panoramic views',
      'Custom interior design',
      'Private rooftop terrace',
      'Personal butler service',
      'Private elevator access',
      'Chauffeured transfers',
      'Priority resale program',
      '13-15% avg. annual ROI',
    ],
    cta: 'Schedule Viewing',
    featured: false,
    roi: '13-15%',
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-scale').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const formatPrice = (p: number) =>
    '$' + p.toLocaleString('en-US');

  return (
    <section id="pricing" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div
        className="ambient-blob w-96 h-96 top-0 left-1/2 -translate-x-1/2 animate-pulse-glow"
        style={{ background: 'rgba(201,168,76,0.06)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="section-tag reveal">Pricing & Availability</p>
          <h2
            className="font-serif font-light mt-4 mb-6 text-white reveal"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Transparent Pricing,
            <span className="gradient-text italic"> Exceptional Value</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto leading-relaxed reveal">
            All-inclusive pricing with no hidden fees. Flexible payment plans available
            with as little as 20% down and 0% developer financing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`reveal-scale rounded-3xl p-8 relative overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                  plan.featured
                    ? 'price-card-featured shadow-2xl shadow-gold/10'
                    : 'glass hover:glass-gold'
                }`}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                {/* Featured badge */}
                {plan.badge && (
                  <div className="absolute top-5 right-5 bg-gold text-navy text-xs font-bold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                  plan.featured ? 'bg-gold/20 border border-gold/40' : 'bg-white/5 border border-white/10'
                }`}>
                  <Icon size={22} className={plan.featured ? 'text-gold' : 'text-white/50'} strokeWidth={1.5} />
                </div>

                <p className={`text-xs font-semibold tracking-widest uppercase mb-1 ${plan.featured ? 'text-gold' : 'text-white/40'}`}>
                  {plan.tagline}
                </p>
                <h3 className="font-serif text-2xl text-white font-light mb-2">{plan.name}</h3>
                <p className="text-white/30 text-xs mb-6">{plan.area} m² · {plan.floor}</p>

                <div className="section-divider mb-6" />

                <div className="mb-8">
                  <p className="text-white/30 text-xs mb-1">Starting from</p>
                  <p className="font-serif text-4xl font-light">
                    <span className={plan.featured ? 'text-gold' : 'text-white'}>{formatPrice(plan.price)}</span>
                  </p>
                  <p className="text-white/30 text-xs mt-1">Est. ROI: {plan.roi} / year</p>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <Check
                        size={14}
                        className={`mt-0.5 flex-shrink-0 ${plan.featured ? 'text-gold' : 'text-white/40'}`}
                        strokeWidth={2.5}
                      />
                      <span className="text-white/60 text-sm">{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                    plan.featured
                      ? 'btn-primary w-full text-center'
                      : 'btn-outline w-full text-center'
                  }`}
                  onClick={() => {
                    const el = document.querySelector('#contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {plan.featured ? <span>{plan.cta}</span> : plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Payment Note */}
        <div className="mt-12 glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 reveal">
          <div>
            <h4 className="text-white font-semibold mb-1">Flexible Payment Plans Available</h4>
            <p className="text-white/40 text-sm">
              20% down payment · 0% developer financing · Multi-currency accepted · International mortgage assistance
            </p>
          </div>
          <button
            className="btn-primary text-sm whitespace-nowrap flex-shrink-0"
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Speak to a Sales Advisor</span>
          </button>
        </div>
      </div>
    </section>
  );
}
