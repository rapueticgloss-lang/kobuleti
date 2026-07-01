import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Alexander Petrov',
    role: 'Real Estate Investor, Moscow',
    avatar: 'AP',
    stars: 5,
    text: 'Courtyard Batumi exceeded every expectation. The panoramic sea views from my 24th-floor suite are breathtaking, and the rental yield has consistently outperformed projections at 13.8% annually. The management team handles everything perfectly.',
    date: 'November 2024',
    property: 'Sea View Suite, Floor 24',
  },
  {
    name: 'Elena Kirchner',
    role: 'Entrepreneur, Berlin',
    avatar: 'EK',
    stars: 5,
    text: 'I purchased two apartments as investment properties and could not be more satisfied. The process was seamless, the legal team was transparent, and the returns started immediately. Batumi is truly the Monaco of the Black Sea.',
    date: 'September 2024',
    property: 'Deluxe Apartment x2, Floor 27',
  },
  {
    name: 'James Whitmore',
    role: 'Finance Director, London',
    avatar: 'JW',
    stars: 5,
    text: 'After visiting three competing developments, Courtyard Batumi was in a class of its own. The quality of construction, the attention to detail, and the on-site hospitality set it apart. My penthouse is my favorite place on earth.',
    date: 'August 2024',
    property: 'Sky Penthouse, Floor 35',
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Business Owner, Dubai',
    avatar: 'FA',
    stars: 5,
    text: 'The team at Courtyard made buying internationally completely stress-free. Multi-currency payment, full legal support, and the apartment was delivered exactly as promised — furnished to the highest standard. Exceptional experience.',
    date: 'October 2024',
    property: 'Sea View Suite, Floor 19',
  },
  {
    name: 'Giorgi Beridze',
    role: 'Tech Entrepreneur, Tbilisi',
    avatar: 'GB',
    stars: 5,
    text: 'As a Georgian, I am proud that Courtyard Batumi represents the best our country can offer. The infinity pool at sunset, the Black Sea at my doorstep, the impeccable service — it is simply the finest address in Georgia.',
    date: 'December 2024',
    property: 'Deluxe Apartment, Floor 28',
  },
  {
    name: 'Sophie Marchand',
    role: 'Interior Designer, Paris',
    avatar: 'SM',
    stars: 5,
    text: 'As a design professional, I am incredibly selective. The interior quality of Courtyard surpassed my standards. Every material, every fixture, every detail is intentional and luxurious. I now recommend it to all my high-net-worth clients.',
    date: 'July 2024',
    property: 'Studio Apartment, Floor 10',
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="star fill-current" />
      ))}
    </div>
  );
}

export default function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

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

  const scrollTo = (dir: 'prev' | 'next') => {
    const len = reviews.length;
    const next = dir === 'next' ? (current + 1) % len : (current - 1 + len) % len;
    setCurrent(next);
  };

  return (
    <section id="reviews" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div
        className="ambient-blob w-96 h-96 top-10 -right-20 animate-pulse-glow"
        style={{ background: 'rgba(26,107,138,0.08)' }}
      />
      <div
        className="ambient-blob w-64 h-64 bottom-10 -left-10 animate-float"
        style={{ background: 'rgba(201,168,76,0.06)', animationDelay: '2s' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="reveal">
            <p className="section-tag">Owner Reviews</p>
            <h2
              className="font-serif font-light mt-4 text-white"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
            >
              Voices of Our
              <span className="gradient-text italic"> Community</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 reveal">
            <div className="text-right">
              <p className="font-serif text-4xl text-gold-light font-light">4.9</p>
              <StarRow count={5} />
              <p className="text-white/30 text-xs mt-1">340+ verified reviews</p>
            </div>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className="review-card p-6 reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <Quote size={24} className="text-gold/30 mb-4" />
              <p className="text-white/60 text-sm leading-relaxed mb-6">{review.text}</p>
              <div className="section-divider mb-4" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-gold font-semibold text-sm"
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{review.name}</p>
                    <p className="text-white/30 text-xs">{review.role}</p>
                  </div>
                </div>
                <StarRow count={review.stars} />
              </div>
              <p className="text-white/20 text-xs mt-3">{review.property} · {review.date}</p>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <div className="review-card p-6">
            <Quote size={24} className="text-gold/30 mb-4" />
            <p className="text-white/60 text-sm leading-relaxed mb-6">{reviews[current].text}</p>
            <div className="section-divider mb-4" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-gold font-semibold text-sm">
                  {reviews[current].avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{reviews[current].name}</p>
                  <p className="text-white/30 text-xs">{reviews[current].role}</p>
                </div>
              </div>
              <StarRow count={reviews[current].stars} />
            </div>
            <p className="text-white/20 text-xs mt-3">{reviews[current].property} · {reviews[current].date}</p>
          </div>
          <div className="flex justify-center items-center gap-4 mt-6">
            <button onClick={() => scrollTo('prev')} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/60 hover:text-gold hover:glass-gold transition-all">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-1.5">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-5 bg-gold' : 'w-1.5 bg-white/20'}`}
                />
              ))}
            </div>
            <button onClick={() => scrollTo('next')} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/60 hover:text-gold hover:glass-gold transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
