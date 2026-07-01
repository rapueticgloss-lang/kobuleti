import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/35778733/pexels-photo-35778733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1200',
    alt: 'Batumi coastal cityscape at dusk',
    label: 'Coastal Promenade',
    span: 'lg:col-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/7974839/pexels-photo-7974839.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=800',
    alt: 'Hotel pool at night',
    label: 'Night Pool',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/27195986/pexels-photo-27195986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=800',
    alt: 'Luxury bedroom with sea view',
    label: 'Bedroom Suite',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/7722164/pexels-photo-7722164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=800',
    alt: 'Modern apartment panoramic view',
    label: 'Penthouse Living',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/14988157/pexels-photo-14988157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1200',
    alt: 'Batumi night skyline',
    label: 'Night Skyline',
    span: 'lg:col-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/36486483/pexels-photo-36486483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=800',
    alt: 'Rooftop infinity pool with mountain view',
    label: 'Infinity Pool',
    span: '',
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<null | typeof galleryImages[0]>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-scale').forEach((el, i) => {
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

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div
        className="ambient-blob w-96 h-96 top-20 -left-32 animate-pulse-glow"
        style={{ background: 'rgba(26,107,138,0.08)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-tag reveal">Visual Journey</p>
          <h2
            className="font-serif font-light mt-4 mb-6 text-white reveal"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            A Glimpse of Your
            <span className="gradient-text italic"> Future Home</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto leading-relaxed reveal">
            From sunrise sea views to glittering night skylines, every angle of Courtyard Batumi
            is a masterpiece of design and natural beauty.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]">
          {galleryImages.map((img, i) => (
            <div
              key={img.src}
              className={`img-card reveal-scale group cursor-pointer relative ${img.span}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <ZoomIn size={28} className="text-white" />
                  <span className="text-white text-sm font-medium tracking-wide">{img.label}</span>
                </div>
              </div>
              {/* Label badge */}
              <div className="absolute bottom-4 left-4 badge-pill opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {img.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightbox.src.replace('h=700', 'h=900')}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-wide">
            {lightbox.label}
          </p>
        </div>
      )}
    </section>
  );
}
