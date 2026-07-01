import { useEffect, useRef, useState } from 'react';
import { BedDouble, Bath, Maximize2, Eye, ArrowRight } from 'lucide-react';

const residences = [
  {
    id: 1,
    type: 'Studio Apartment',
    floor: 'Floors 5-12',
    area: '45',
    beds: 1,
    baths: 1,
    view: 'City & Garden',
    price: '$85,000',
    priceNote: 'Starting from',
    image: 'https://images.pexels.com/photos/24807130/pexels-photo-24807130.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    features: ['Furnished & equipped', 'Smart home system', 'Balcony included', 'Hotel management opt.'],
    badge: '',
    roi: '10-11%',
  },
  {
    id: 2,
    type: 'Sea View Suite',
    floor: 'Floors 13-22',
    area: '75',
    beds: 1,
    baths: 2,
    view: 'Black Sea Panorama',
    price: '$145,000',
    priceNote: 'Starting from',
    image: 'https://images.pexels.com/photos/7722164/pexels-photo-7722164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    features: ['Sea-view balcony', 'Premium furnishings', 'Smart home system', 'Priority pool access'],
    badge: 'Best Seller',
    roi: '11-13%',
  },
  {
    id: 3,
    type: 'Deluxe Apartment',
    floor: 'Floors 23-30',
    area: '110',
    beds: 2,
    baths: 2,
    view: 'Full Sea & City',
    price: '$210,000',
    priceNote: 'Starting from',
    image: 'https://images.pexels.com/photos/27195986/pexels-photo-27195986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    features: ['Corner panoramic view', 'Private dining area', 'Jacuzzi in master bath', 'Dedicated concierge'],
    badge: '',
    roi: '12-14%',
  },
  {
    id: 4,
    type: 'Sky Penthouse',
    floor: 'Floors 31-37',
    area: '220',
    beds: 3,
    baths: 3,
    view: '360° Sea & Mountains',
    price: '$480,000',
    priceNote: 'Starting from',
    image: 'https://images.pexels.com/photos/37835990/pexels-photo-37835990.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    features: ['Private rooftop terrace', 'Personal butler service', 'Private elevator access', 'Custom interior design'],
    badge: 'Ultra Luxury',
    roi: '13-15%',
  },
];

export default function Residences() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);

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
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const activeRes = residences.find((r) => r.id === active) || residences[1];

  return (
    <section id="residences" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div
        className="ambient-blob w-96 h-96 -bottom-20 right-10 animate-pulse-glow"
        style={{ background: 'rgba(201,168,76,0.07)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="section-tag reveal">Our Residences</p>
          <h2
            className="font-serif font-light mt-4 mb-6 text-white reveal"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Choose Your
            <span className="gradient-text italic"> Perfect Residence</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto leading-relaxed reveal">
            From sophisticated studios to opulent sky penthouses, every residence is
            a masterwork of design with unrivalled views of the Black Sea.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {residences.map((res) => (
            <button
              key={res.id}
              onClick={() => setActive(res.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === res.id
                  ? 'bg-gold text-navy shadow-lg shadow-gold/20'
                  : 'glass text-white/60 hover:text-white hover:glass-gold'
              }`}
            >
              {res.type}
            </button>
          ))}
        </div>

        {/* Active Residence Display */}
        <div className="grid lg:grid-cols-5 gap-8 reveal-scale">
          {/* Image */}
          <div className="lg:col-span-3 img-card rounded-3xl overflow-hidden h-[400px] md:h-[520px] relative">
            <img
              src={activeRes.image}
              alt={activeRes.type}
              className="w-full h-full object-cover transition-all duration-700"
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
            {/* Floor tag */}
            <div className="absolute top-5 left-5 badge-pill">{activeRes.floor}</div>
            {/* Badge */}
            {activeRes.badge && (
              <div className="absolute top-5 right-5 bg-gold text-navy text-xs font-bold px-4 py-1.5 rounded-full">
                {activeRes.badge}
              </div>
            )}
            {/* Bottom info */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex gap-6">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <BedDouble size={16} className="text-gold" strokeWidth={1.5} />
                  {activeRes.beds} Bedroom{activeRes.beds > 1 ? 's' : ''}
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <Bath size={16} className="text-gold" strokeWidth={1.5} />
                  {activeRes.baths} Bath{activeRes.baths > 1 ? 's' : ''}
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <Maximize2 size={16} className="text-gold" strokeWidth={1.5} />
                  {activeRes.area} m²
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <Eye size={16} className="text-gold" strokeWidth={1.5} />
                  {activeRes.view}
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-serif text-3xl text-white font-light mb-2">{activeRes.type}</h3>
              <p className="text-white/40 text-sm mb-8">{activeRes.floor} · {activeRes.area}m² · {activeRes.view}</p>

              <div className="section-divider mb-8" />

              <div className="space-y-3 mb-8">
                {activeRes.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    <span className="text-white/60 text-sm">{f}</span>
                  </div>
                ))}
              </div>

              <div className="glass-gold rounded-2xl p-5 mb-6">
                <p className="text-white/40 text-xs mb-1">Estimated ROI</p>
                <p className="font-serif text-2xl gradient-text font-light">{activeRes.roi} / year</p>
                <p className="text-white/30 text-xs mt-1">Based on managed rental program</p>
              </div>
            </div>

            <div>
              <p className="text-white/30 text-xs mb-1">{activeRes.priceNote}</p>
              <p className="font-serif text-4xl text-white font-light mb-6">
                {activeRes.price}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  className="btn-primary text-sm flex-1 flex items-center justify-center gap-2"
                  onClick={() => {
                    const el = document.querySelector('#contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Book a Private Tour</span>
                  <ArrowRight size={14} />
                </button>
                <button className="btn-outline text-sm flex-1">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
