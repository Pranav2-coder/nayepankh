import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import heroIllustration from '../assets/images/hero-illustration.png';

/* ─── Floating Particle ─── */
function FloatingParticle({ size, x, y, delay, duration }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div
        className="absolute rounded-full"
        style={{
          width: size,
          height: size,
          left: x,
          top: y,
          background: 'radial-gradient(circle, rgba(217,140,43,0.35) 0%, rgba(217,140,43,0) 70%)',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: 'radial-gradient(circle, rgba(217,140,43,0.35) 0%, rgba(217,140,43,0) 70%)',
      }}
      animate={{
        y: [0, -20, 0],
        opacity: [0.4, 0.8, 0.4],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    />
  );
}

/* ─── Stagger wrapper ─── */
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.12,
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

/* ─── Decorative dots grid ─── */
function DotsPattern() {
  const dots = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={col * 18 + 6}
          cy={row * 18 + 6}
          r="2.5"
          fill="#D98C2B"
          opacity="0.25"
        />
      );
    }
  }
  return (
    <svg
      width="96"
      height="96"
      viewBox="0 0 96 96"
      className="absolute -bottom-6 -left-6 lg:-bottom-10 lg:-left-10"
      aria-hidden="true"
    >
      {dots}
    </svg>
  );
}

/* ─── Hero Component ─── */
export default function Hero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });
  const prefersReducedMotion = useReducedMotion();

  /* Particles data */
  const particles = [
    { size: 10, x: '12%', y: '18%', delay: 0, duration: 5.5 },
    { size: 7, x: '78%', y: '12%', delay: 1.2, duration: 6.2 },
    { size: 12, x: '88%', y: '65%', delay: 0.6, duration: 7 },
    { size: 6, x: '5%', y: '72%', delay: 2, duration: 5 },
    { size: 9, x: '55%', y: '85%', delay: 1.5, duration: 6.8 },
  ];

  const MotionTag = prefersReducedMotion ? 'div' : motion.div;
  const MotionH1 = prefersReducedMotion ? 'h1' : motion.h1;
  const MotionP = prefersReducedMotion ? 'p' : motion.p;
  const MotionSpan = prefersReducedMotion ? 'span' : motion.span;
  const MotionImg = prefersReducedMotion ? 'img' : motion.img;

  const animProps = (i) =>
    prefersReducedMotion
      ? {}
      : {
          variants: fadeUpVariants,
          initial: 'hidden',
          animate: isInView ? 'visible' : 'hidden',
          custom: i,
        };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero – NayePankh Foundation"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          'linear-gradient(168deg, #F8F4EE 0%, #FBF8F3 40%, #F5F0E8 100%)',
      }}
    >
      {/* ── Background particles ── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {particles.map((p, i) => (
          <FloatingParticle key={i} {...p} />
        ))}
      </div>

      {/* ── Main content container ── */}
      <div className="container-max w-full mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-0 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 xl:gap-24">
          {/* ─── Left: Content ─── */}
          <div className="flex-1 max-w-xl lg:max-w-[580px] text-center lg:text-left">
            {/* Label */}
            <MotionSpan
              {...animProps(0)}
              className="section-label mb-5 justify-center lg:justify-start"
            >
              Empowering Lives Since 2020
            </MotionSpan>

            {/* Headline */}
            <MotionH1
              {...animProps(1)}
              className="font-heading text-[clamp(2.25rem,5.5vw,4rem)] font-bold leading-[1.12] tracking-tight text-charcoal mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Every Child Deserves
              <br />
              <span className="text-teal">A Chance To Soar</span>
            </MotionH1>

            {/* Description */}
            <MotionP
              {...animProps(2)}
              className="text-warm-gray text-base sm:text-[1.0625rem] leading-[1.85] mb-10 max-w-lg mx-auto lg:mx-0"
              style={{ fontFamily: "var(--font-body)" }}
            >
              NayePankh Foundation is dedicated to transforming lives through
              education, nourishment, and empowerment. Together, we give hope
              its wings.
            </MotionP>

            {/* CTA Buttons */}
            <MotionTag
              {...animProps(3)}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a href="#donate" className="btn-primary" aria-label="Donate now to NayePankh Foundation">
                {/* Heart Icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                Donate Now
              </a>

              <a href="#volunteer" className="btn-secondary" aria-label="Become a volunteer with NayePankh Foundation">
                Become a Volunteer
              </a>
            </MotionTag>
          </div>

          {/* ─── Right: Visual ─── */}
          <div className="flex-1 relative flex items-center justify-center max-w-md lg:max-w-[560px] w-full">
            {/* Wing shape background */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse 80% 70% at 55% 50%, rgba(15,107,104,0.05) 0%, transparent 70%)',
                transform: 'rotate(-8deg) scale(1.3)',
              }}
            />

            {/* Second subtle wing layer */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse 60% 80% at 45% 55%, rgba(15,107,104,0.04) 0%, transparent 65%)',
                transform: 'rotate(12deg) scale(1.15)',
              }}
            />

            {/* Decorative accent line */}
            <svg
              className="absolute -top-4 right-4 lg:-top-8 lg:right-0"
              width="80"
              height="80"
              viewBox="0 0 80 80"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="40"
                x2="60"
                y2="40"
                stroke="#D98C2B"
                strokeWidth="2"
                opacity="0.3"
              />
              <line
                x1="30"
                y1="10"
                x2="30"
                y2="70"
                stroke="#D98C2B"
                strokeWidth="2"
                opacity="0.2"
              />
            </svg>

            {/* Hero image with float animation */}
            <div className="relative">
              <DotsPattern />

              <MotionImg
                src={heroIllustration}
                alt="Illustration of children receiving support through NayePankh Foundation's education and nourishment programs"
                className="relative z-10 w-full h-auto rounded-2xl"
                style={{ maxWidth: '100%' }}
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, scale: 0.95 },
                      animate: isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.95 },
                      transition: {
                        duration: 0.9,
                        delay: 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      },
                    })}
              />

              {/* Floating bob animation wrapper */}
              {!prefersReducedMotion && (
                <motion.div
                  className="absolute inset-0 z-10 pointer-events-none"
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  aria-hidden="true"
                >
                  {/* This layer gives the floating effect — the image itself sits behind */}
                </motion.div>
              )}

              {/* Subtle golden glow beneath image */}
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-2xl"
                style={{ background: 'rgba(217,140,43,0.12)' }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom soft fade to next section ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, transparent, #F8F4EE)',
        }}
        aria-hidden="true"
      />
    </section>
  );
}
