import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

/* ------------------------------------------------------------------ */
/*  Floating golden particle                                          */
/* ------------------------------------------------------------------ */
function GoldenParticle({ size, left, delay, duration }) {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left,
        background:
          'radial-gradient(circle, rgba(217,140,43,0.55) 0%, rgba(217,140,43,0) 70%)',
      }}
      initial={{ y: 80, opacity: 0 }}
      animate={{
        y: [-20, -80, -20],
        opacity: [0, 0.7, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Heart SVG icon                                                    */
/* ------------------------------------------------------------------ */
function HeartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Lock icon                                                         */
/* ------------------------------------------------------------------ */
function LockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Receipt icon                                                      */
/* ------------------------------------------------------------------ */
function ReceiptIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2-3-2-3 2-3-2z" />
      <line x1="8" y1="8" x2="16" y2="8" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="8" y1="16" x2="12" y2="16" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared variants                                                   */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

/* ------------------------------------------------------------------ */
/*  DonationCTA Component                                             */
/* ------------------------------------------------------------------ */
export default function DonationCTA() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="donate"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(160deg, #0F6B68 0%, #0A4F4D 50%, #0F6B68 100%)',
      }}
      aria-labelledby="donation-heading"
    >
      {/* ── Warm gradient overlay ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(217,140,43,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(217,140,43,0.06) 0%, transparent 50%)',
        }}
      />

      {/* ── Decorative wing shape (CSS only) ── */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '500px',
          opacity: 0.04,
          background: `
            radial-gradient(ellipse 35% 60% at 30% 45%, white 0%, transparent 100%),
            radial-gradient(ellipse 35% 60% at 70% 45%, white 0%, transparent 100%),
            radial-gradient(ellipse 12% 30% at 50% 55%, white 0%, transparent 100%)
          `,
        }}
      />

      {/* ── Floating golden particles ── */}
      <GoldenParticle size={18} left="18%" delay={0} duration={6} />
      <GoldenParticle size={12} left="72%" delay={2} duration={7} />
      <GoldenParticle size={15} left="45%" delay={3.5} duration={5.5} />

      {/* ── Content ── */}
      <div className="section-padding relative z-10">
        <div className="container-narrow text-center">
          {/* Label */}
          <motion.p
            className="inline-block font-body text-xs font-semibold uppercase tracking-[0.25em] mb-5"
            style={{ color: '#D98C2B' }}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={0}
          >
            Make A Difference
          </motion.p>

          {/* Headline */}
          <motion.h2
            id="donation-heading"
            className="font-heading text-white leading-[1.15] mb-6"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 600,
            }}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={1}
          >
            Your Small Support
            <br className="hidden sm:block" /> Can Change A Life
          </motion.h2>

          {/* Description */}
          <motion.p
            className="font-body text-white/75 text-base sm:text-lg leading-relaxed max-w-[600px] mx-auto mb-10"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={2}
          >
            Every contribution, no matter how small, creates ripples of change.
            Your donation provides education, nutrition, and hope to those who
            need it most.
          </motion.p>

          {/* Donate Now button with pulse */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={3}
            className="mb-8"
          >
            <a
              href="#donate-form"
              className="btn-gold inline-flex items-center gap-2 text-lg px-10 py-4 relative"
              style={{
                animation: 'donateGlow 2.5s ease-in-out infinite',
              }}
            >
              <HeartIcon />
              Donate Now
            </a>
          </motion.div>

          {/* Trust notes */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            custom={4}
          >
            <span className="inline-flex items-center gap-2 text-white/70 text-sm font-body">
              <LockIcon />
              100% Secure Donation
            </span>
            <span className="inline-flex items-center gap-2 text-white/70 text-sm font-body">
              <ReceiptIcon />
              Tax Benefits Under 80G
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── Keyframe for pulse / glow ── */}
      <style>{`
        @keyframes donateGlow {
          0%, 100% {
            box-shadow: 0 4px 20px rgba(217, 140, 43, 0.25);
          }
          50% {
            box-shadow: 0 8px 40px rgba(217, 140, 43, 0.5);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .btn-gold {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
