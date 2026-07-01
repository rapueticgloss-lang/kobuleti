import { useEffect, useRef } from 'react';

const logos = [
  { name: 'Forbes', text: 'Forbes' },
  { name: 'CNN Travel', text: 'CNN Travel' },
  { name: 'Architectural Digest', text: 'Arch. Digest' },
  { name: 'Bloomberg', text: 'Bloomberg' },
  { name: 'The Guardian', text: 'The Guardian' },
  { name: 'Condé Nast', text: 'Condé Nast' },
  { name: 'Luxury Estates', text: 'Luxury Estates' },
  { name: 'Travel + Leisure', text: 'Travel + Leisure' },
];

const stats = [
  { number: '284', suffix: '', label: 'Residences Sold', sub: 'since opening' },
  { number: '96', suffix: '%', label: 'Occupancy Rate', sub: 'peak season' },
  { number: '12', suffix: '%', label: 'Annual ROI', sub: 'avg. rental yield' },
  { number: '4.9', suffix: '/5', label: 'Owner Satisfaction', sub: 'from 340+ reviews' },
];

export default function SocialProof() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="social-proof" ref={sectionRef} className="relative py-20 overflow-hidden">
      {/* Section divider top */}
      <div className="section-divider mb-16" />

      {/* Press Marquee */}
      <div className="mb-16 overflow-hidden">
        <p className="text-center text-white/30 text-xs tracking-[0.25em] uppercase mb-8">
          As featured in
        </p>
        <div className="flex gap-0" style={{ width: 'max-content' }}>
          <div className="animate-marquee flex gap-16 items-center">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="text-white/20 hover:text-gold/60 transition-colors duration-300 font-serif text-xl font-medium whitespace-nowrap cursor-default select-none"
              >
                {logo.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal glass rounded-2xl p-6 md:p-8 text-center group hover:glass-gold transition-all duration-500"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="stat-number mb-1 group-hover:text-gold transition-colors duration-300">
                {stat.number}
                <span className="text-2xl text-gold/60">{stat.suffix}</span>
              </div>
              <p className="text-white font-medium text-sm mb-1">{stat.label}</p>
              <p className="text-white/30 text-xs">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section divider bottom */}
      <div className="section-divider mt-16" />
    </section>
  );
}
