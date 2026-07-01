import { useEffect, useRef } from 'react';
import {
  Waves,
  Sun,
  Utensils,
  Dumbbell,
  Car,
  Shield,
  Wifi,
  Coffee,
  Star,
  TrendingUp,
  MapPin,
  Clock,
} from 'lucide-react';

const features = [
  {
    icon: Waves,
    title: 'Beachfront Access',
    desc: 'Step directly from your residence onto Batumi\'s pristine Black Sea coast. A 5-star private beach experience at your doorstep.',
  },
  {
    icon: Sun,
    title: 'Infinity Pool',
    desc: 'Rooftop infinity pool with panoramic sea views, heated year-round, surrounded by a sun deck and exclusive cabanas.',
  },
  {
    icon: Utensils,
    title: 'Fine Dining',
    desc: 'Three world-class restaurants offering Georgian, Mediterranean and Asian cuisines, all with spectacular sea views.',
  },
  {
    icon: Dumbbell,
    title: 'Wellness & Spa',
    desc: 'Comprehensive fitness center, hammam, sauna and a 1,200m spa offering personalised treatments and wellness programs.',
  },
  {
    icon: Car,
    title: 'Valet & Parking',
    desc: 'Underground parking with 24/7 valet service, EV charging stations and secure bicycle storage for residents and guests.',
  },
  {
    icon: Shield,
    title: '24/7 Security',
    desc: 'State-of-the-art security systems with round-the-clock concierge, biometric access and dedicated security personnel.',
  },
  {
    icon: Wifi,
    title: 'Smart Living',
    desc: 'Fully integrated smart home technology. Control lighting, climate, security and entertainment from your smartphone.',
  },
  {
    icon: Coffee,
    title: 'Sky Lounge',
    desc: 'Exclusive rooftop lounge for residents, perfect for sunrise coffees or sunset cocktails with the Black Sea as your backdrop.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Returns',
    desc: 'Professionally managed rental program with an average 12% annual yield. Your apartment works for you when you are away.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    desc: 'Situated on Batumi\'s most prestigious coastal boulevard, minutes from the city center, casino and international airport.',
  },
  {
    icon: Clock,
    title: 'Concierge Service',
    desc: 'Dedicated personal concierge available 24/7 for reservations, transfers, yacht charters and every lifestyle need.',
  },
  {
    icon: Star,
    title: 'Hotel Management',
    desc: 'Optional 5-star hotel management service handles everything: rental, cleaning, maintenance for a truly passive investment.',
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-scale').forEach((el, i) => {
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
    <section id="amenities" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div
        className="ambient-blob w-96 h-96 -top-40 -right-40 animate-pulse-glow"
        style={{ background: 'rgba(201,168,76,0.06)' }}
      />
      <div
        className="ambient-blob w-80 h-80 bottom-20 -left-20 animate-float"
        style={{ background: 'rgba(26,107,138,0.07)', animationDelay: '3s' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="section-tag reveal">World-Class Amenities</p>
          <h2
            className="font-serif font-light mt-4 mb-6 reveal text-white"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Every Luxury You Could
            <span className="gradient-text italic"> Imagine</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed reveal">
            Courtyard Batumi redefines coastal living with an unmatched suite of amenities,
            curated to exceed the expectations of the most discerning residents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="feature-card glass rounded-2xl p-6 cursor-default reveal group transition-all duration-500 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 0.04}s` }}
              >
                <div className="feature-icon-wrap mb-4">
                  <Icon size={22} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-gold transition-colors duration-300">
                  {feat.title}
                </h3>
                <p className="text-white/40 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
