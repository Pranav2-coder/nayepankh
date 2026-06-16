import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

/* ─── Badge Data ─── */
const badges = [
  {
    id: 'tax',
    title: '80G Certified',
    description: 'Tax Benefits Available',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'registered',
    title: '12A Registered',
    description: 'Government Recognized',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h10" />
        <path d="M7 12h6" />
        <path d="m14.5 16 2 2 3.5-3.5" />
      </svg>
    ),
  },
  {
    id: 'govt',
    title: 'UP Govt Registered',
    description: 'Official NGO Status',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-4h6v4" />
        <path d="M9 10h1" />
        <path d="M14 10h1" />
        <path d="M9 14h1" />
        <path d="M14 14h1" />
      </svg>
    ),
  },
  {
    id: 'impact',
    title: '2L+ Lives',
    description: 'Impacted Across India',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

/* ─── Badge Card ─── */
function BadgeCard({ badge, index, isInView, prefersReducedMotion }) {
  const MotionTag = prefersReducedMotion ? 'div' : motion.div;

  return (
    <MotionTag
      {...(prefersReducedMotion
        ? {}
        : {
            initial: { opacity: 0, y: 20 },
            animate: isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 },
            transition: {
              duration: 0.55,
              delay: 0.1 + index * 0.1,
              ease: [0.25, 0.46, 0.45, 0.94],
            },
          })}
      className="flex items-center gap-4 py-5 px-2 sm:px-4 lg:px-6"
    >
      {/* Icon */}
      <div
        className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
        style={{
          backgroundColor: 'rgba(15, 107, 104, 0.08)',
          color: '#0F6B68',
        }}
      >
        {badge.icon}
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p
          className="text-sm sm:text-[0.9375rem] font-semibold text-charcoal leading-snug"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {badge.title}
        </p>
        <p
          className="text-xs sm:text-[0.8125rem] text-warm-gray leading-snug mt-0.5"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {badge.description}
        </p>
      </div>
    </MotionTag>
  );
}

/* ─── TrustStrip Component ─── */
export default function TrustStrip() {
  const stripRef = useRef(null);
  const isInView = useInView(stripRef, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      ref={stripRef}
      aria-label="Trust and certification badges"
      className="relative"
      style={{ backgroundColor: '#EDE3D6' }}
    >
      {/* Top subtle border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'rgba(0,0,0,0.04)' }}
        aria-hidden="true"
      />

      <div className="container-max mx-auto px-5 sm:px-8 lg:px-12 py-6 lg:py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-2 gap-x-4 lg:gap-x-0">
          {badges.map((badge, i) => (
            <div key={badge.id} className="relative flex">
              <BadgeCard
                badge={badge}
                index={i}
                isInView={isInView}
                prefersReducedMotion={prefersReducedMotion}
              />

              {/* Divider — only between items on desktop, not after the last */}
              {i < badges.length - 1 && (
                <div
                  className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-10"
                  style={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom subtle border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'rgba(0,0,0,0.04)' }}
        aria-hidden="true"
      />
    </section>
  );
}
