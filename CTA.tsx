import { useEffect, useRef, useState } from 'react';
import { Send, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Sea View Suite',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Hero background strip */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/14988157/pexels-photo-14988157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1600')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(8px) brightness(0.4)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy" />
      </div>

      <div
        className="ambient-blob w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow"
        style={{ background: 'rgba(201,168,76,0.1)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: CTA Copy */}
          <div>
            <p className="section-tag reveal">Book Your Appointment</p>
            <h2
              className="font-serif font-light mt-4 mb-6 text-white reveal"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              Begin Your Journey to
              <span className="gradient-text italic"> Coastal Paradise</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-10 reveal">
              Schedule a private tour of our show apartment, speak with a dedicated sales advisor,
              or simply ask us anything. We respond within 2 hours.
            </p>

            <div className="space-y-5 reveal">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <Phone size={16} className="text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">Call us directly</p>
                  <a href="tel:+99532000000" className="text-white font-medium hover:text-gold transition-colors">
                    +995 32 200 0000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <Mail size={16} className="text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">Email our team</p>
                  <a href="mailto:sales@courtyardbatumi.com" className="text-white font-medium hover:text-gold transition-colors">
                    sales@courtyardbatumi.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <MapPin size={16} className="text-gold" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">Visit our sales office</p>
                  <p className="text-white font-medium">6 Ninoshvili St, Batumi, 6000, Georgia</p>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mt-10 reveal">
              {['No Commission', '2-Hour Response', 'Private Tours Available', 'Multilingual Team'].map((badge) => (
                <div key={badge} className="badge-pill">{badge}</div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-right">
            <div className="glass rounded-3xl p-8">
              {!submitted ? (
                <>
                  <h3 className="font-serif text-2xl text-white font-light mb-6">
                    Request a Private Tour
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/40 text-xs mb-1 block">Full Name *</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-white/40 text-xs mb-1 block">Email *</label>
                        <input
                          type="email"
                          className="form-input"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-white/40 text-xs mb-1 block">Phone Number</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 234 567 8900"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-white/40 text-xs mb-1 block">I'm interested in</label>
                      <select
                        className="form-input"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        style={{ background: 'rgba(255,255,255,0.04)', color: 'white' }}
                      >
                        <option value="Studio Apartment">Studio Apartment — from $85,000</option>
                        <option value="Sea View Suite">Sea View Suite — from $145,000</option>
                        <option value="Deluxe Apartment">Deluxe Apartment — from $210,000</option>
                        <option value="Sky Penthouse">Sky Penthouse — from $480,000</option>
                        <option value="General Inquiry">General Inquiry / Investment</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-white/40 text-xs mb-1 block">Message (optional)</label>
                      <textarea
                        className="form-input resize-none"
                        rows={3}
                        placeholder="Tell us about your ideal residence or timeline..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
                    >
                      <span>Send My Request</span>
                      <Send size={14} />
                    </button>
                    <p className="text-white/20 text-xs text-center">
                      No spam. We respond within 2 hours during business hours.
                    </p>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center mb-6">
                    <ArrowRight size={28} className="text-gold" />
                  </div>
                  <h3 className="font-serif text-2xl text-white font-light mb-3">
                    Thank You, {form.name.split(' ')[0]}!
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                    Your request has been received. A dedicated advisor will contact you within
                    2 hours to arrange your private tour of Courtyard Batumi.
                  </p>
                  <button
                    className="btn-outline text-sm mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
