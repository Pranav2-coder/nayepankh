import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import featuredStoryImg from '../assets/images/featured-story.png';

const FeaturedStory = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const prefersReducedMotion = useReducedMotion();

  const imageVariants = {
    hidden: { opacity: 0, x: prefersReducedMotion ? 0 : -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, x: prefersReducedMotion ? 0 : 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.15,
      },
    },
  };

  const quoteVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.5,
      },
    },
  };

  return (
    <section
      id="stories"
      className="section-padding bg-soft-white"
      aria-labelledby="stories-heading"
      ref={sectionRef}
    >
      <div className="container-max">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="section-label" aria-hidden="true">
            Stories of Change
          </span>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 items-center lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left — Image with Paper Fold Effect */}
          <motion.div
            className="relative"
            variants={imageVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="featured-story-card relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src={featuredStoryImg}
                alt="Priya smiling while reading a book at her school desk, surrounded by classmates"
                className="w-full h-auto object-cover aspect-[4/3] lg:aspect-[3/4] xl:aspect-[4/3]"
                loading="lazy"
                decoding="async"
              />

              {/* Folded Corner Paper Effect */}
              <div
                className="absolute top-0 right-0 w-14 h-14 pointer-events-none"
                aria-hidden="true"
              >
                {/* The fold triangle */}
                <div
                  className="absolute top-0 right-0 w-0 h-0"
                  style={{
                    borderStyle: 'solid',
                    borderWidth: '0 3.5rem 3.5rem 0',
                    borderColor: 'transparent var(--color-cream) transparent transparent',
                  }}
                />
                {/* The shadow beneath the fold */}
                <div
                  className="absolute top-0 right-0 w-0 h-0"
                  style={{
                    borderStyle: 'solid',
                    borderWidth: '0 0 3.5rem 3.5rem',
                    borderColor: 'transparent transparent rgba(0,0,0,0.08) transparent',
                    transform: 'translate(0, 0)',
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right — Story Content */}
          <motion.div
            className="flex flex-col gap-6 lg:gap-8"
            variants={contentVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {/* Category Badge */}
            <div>
              <span
                className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest"
                style={{
                  backgroundColor: 'rgba(217, 140, 43, 0.12)',
                  color: 'var(--color-gold)',
                }}
              >
                Featured Story
              </span>
            </div>

            {/* Title */}
            <h2
              id="stories-heading"
              className="text-charcoal leading-tight"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              From Darkness to Light: Priya&apos;s Journey
            </h2>

            {/* Excerpt */}
            <p
              className="text-warm-gray leading-relaxed"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.0625rem',
                lineHeight: 1.85,
              }}
            >
              When 8-year-old Priya lost her parents, her world crumbled. With no
              one to turn to, her dreams of education seemed impossible. NayePankh
              Foundation stepped in, providing not just school supplies and tuition,
              but a community of care that helped her heal and grow. Today, Priya is
              a bright student who dreams of becoming a doctor — proof that a small
              act of kindness can change an entire life.
            </p>

            {/* Pull Quote */}
            <motion.blockquote
              className="relative pl-6 py-2"
              style={{
                borderLeft: '3px solid var(--color-gold)',
              }}
              variants={quoteVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              <p
                className="text-charcoal"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
                  lineHeight: 1.6,
                }}
              >
                &ldquo;NayePankh didn&apos;t just give me books. They gave me hope.&rdquo;
              </p>
              <footer
                className="mt-2 text-warm-gray"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              >
                — Priya, Age 12
              </footer>
            </motion.blockquote>

            {/* CTA Button */}
            <div className="pt-2">
              <motion.a
                href="#"
                className="btn-secondary"
                whileHover={prefersReducedMotion ? {} : { y: -2 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                aria-label="Read Priya's full story"
              >
                Read Full Story
                <span aria-hidden="true" className="ml-1">→</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStory;
