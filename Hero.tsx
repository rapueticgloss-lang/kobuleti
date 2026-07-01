import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';

// Using the actual photos provided in the brief + Pexels
const HERO_IMAGES = [
  'https://images.pexels.com/photos/33115247/pexels-photo-33115247.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/14988157/pexels-photo-14988157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/35778733/pexels-photo-35778733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 300);
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    setMousePos({
      x: (clientX / width - 0.5) * 20,
      y: (clientY / height - 0.5) * 20,
    });
  };

  const scrollToNext = () => {
    const el = document.querySelector('#social-proof');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background Slides */}
      {HERO_IMAGES.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1500"
          style={{ opacity: i === currentSlide ? 1 : 0, transitionDuration: '1500ms' }}
        >
          <img
            src={src}
            alt={`Batumi Courtyard Resort ${i + 1}`}
            className="w-full h-full object-cover"
            style={{
              transform: `scale(1.08) translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
              transition: 'transform 0.1s ease-out',
            }}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Ambient Blobs */}
      <div
        className="ambient-blob w-96 h-96 top-1/4 -left-20 animate-pulse-glow"
        style={{ background: 'rgba(201,168,76,0.12)' }}
      />
      <div
        className="ambient-blob w-64 h-64 bottom-1/3 right-10 animate-float"
        style={{ background: 'rgba(26,107,138,0.15)', animationDelay: '2s' }}
      />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Tag */}
        <div
          className={`inline-flex items-center gap-3 glass-gold rounded-full px-5 py-2 mb-8 transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-gold text-xs font-medium tracking-[0.15em] uppercase">
            Premier Coastal Residences · Batumi, Georgia
          </span>
        </div>

        {/* Main Heading */}
        <h1
          className={`font-serif mb-6 leading-none transition-all duration-1000 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)', fontWeight: 300 }}
        >
          <span className="text-white block">Where the Black Sea</span>
          <span className="gradient-text block italic" style={{ fontWeight: 400 }}>
            Meets Luxury Living
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-white/60 max-w-2xl mx-auto text-base lg:text-lg font-light leading-relaxed mb-10 transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Exclusive apartments at Courtyard Batumi — Georgia's most coveted address on the coast.
          Panoramic sea views, world-class amenities, and exceptional investment returns await.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-1000 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <button
            className="btn-primary text-sm w-full sm:w-auto"
            onClick={() => {
              const el = document.querySelector('#pricing');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Explore Residences</span>
          </button>
          <button
            className="btn-outline text-sm w-full sm:w-auto flex items-center gap-2 justify-center"
            onClick={() => {
              const el = document.querySelector('#gallery');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Play size={14} className="text-gold" />
            Virtual Tour
          </button>
        </div>

        {/* Stats Strip */}
        <div
          className={`flex flex-wrap justify-center gap-8 md:gap-16 transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {[
            { value: '37+', label: 'Floors' },
            { value: '284', label: 'Residences' },
            { value: '12%', label: 'Avg. ROI' },
            { value: '5★', label: 'Resort Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-2xl md:text-3xl font-light text-gold-light leading-none">
                {stat.value}
              </p>
              <p className="text-white/40 text-xs tracking-widest uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentSlide(i);
              if (intervalRef.current) clearInterval(intervalRef.current);
              intervalRef.current = setInterval(
                () => setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length),
                6000
              );
            }}
            className={`h-[2px] rounded-full transition-all duration-500 ${
              i === currentSlide ? 'w-8 bg-gold' : 'w-4 bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 hover:text-gold transition-colors duration-300 z-10 group"
      >
        <span className="text-xs tracking-widest uppercase">Discover</span>
        <ChevronDown
          size={18}
          className="animate-bounce group-hover:text-gold"
        />
      </button>
    </section>
  );
}
