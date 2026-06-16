import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

/* ── Testimonial Data ─────────────────────────────────────── */
const testimonials = [
  {
    id: 1,
    quote:
      'Contributing to NayePankh has been one of the most fulfilling decisions of my life. Seeing the direct impact of my donations on children\'s education gives me immense joy and purpose.',
    name: 'Rajesh Kumar',
    role: 'Regular Donor since 2021',
    initials: 'RK',
    avatarColor: 'bg-teal',
  },
  {
    id: 2,
    quote:
      'Volunteering with NayePankh opened my eyes to the power of community. Every food drive, every teaching session — it all matters. The team\'s dedication is truly inspiring.',
    name: 'Sneha Patel',
    role: 'Lead Volunteer, Delhi Chapter',
    initials: 'SP',
    avatarColor: 'bg-gold',
  },
  {
    id: 3,
    quote:
      'What sets NayePankh apart is their transparency and genuine care. They don\'t just collect donations — they build relationships and create lasting change in communities.',
    name: 'Dr. Amit Verma',
    role: 'Corporate Partner & Advisor',
    initials: 'AV',
    avatarColor: 'bg-teal',
  },
];

/* ── Star Icon ────────────────────────────────────────────── */
function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4 text-gold"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/* ── Single Testimonial Card ──────────────────────────────── */
function TestimonialCard({ testimonial, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="glass-card relative flex flex-col justify-between p-8 md:p-10 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] group"
      aria-label={`Testimonial from ${testimonial.name}`}
    >
      {/* Decorative quotation mark */}
      <svg
        className="absolute top-6 left-8 w-12 h-12 text-teal opacity-[0.08] pointer-events-none select-none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
      </svg>

      {/* Quote */}
      <blockquote className="relative z-10 mt-6 mb-8">
        <p className="font-[family-name:var(--font-body)] text-charcoal/90 text-[1.0625rem] leading-[1.85] tracking-[0.01em]">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Star rating */}
      <div className="flex items-center gap-1 mb-6" aria-label="5 out of 5 stars" role="img">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>

      {/* Author */}
      <footer className="flex items-center gap-4 pt-6 border-t border-charcoal/[0.06]">
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-full ${testimonial.avatarColor} flex items-center justify-center`}
        >
          <span className="text-white font-semibold text-sm tracking-wide select-none">
            {testimonial.initials}
          </span>
        </div>

        <div>
          <cite className="not-italic block font-semibold text-charcoal text-[0.9375rem] leading-snug">
            {testimonial.name}
          </cite>
          <span className="text-warm-gray text-[0.8125rem] leading-relaxed">
            {testimonial.role}
          </span>
        </div>
      </footer>
    </motion.article>
  );
}

/* ── Main Testimonials Section ────────────────────────────── */
export default function Testimonials() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="testimonials"
      className="section-padding bg-soft-white"
      aria-labelledby="testimonials-title"
    >
      <div className="container-max">
        {/* Section header */}
        <motion.header
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label justify-center">What People Say</span>
          <h2 id="testimonials-title" className="section-title">
            Voices of Impact
          </h2>
        </motion.header>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
