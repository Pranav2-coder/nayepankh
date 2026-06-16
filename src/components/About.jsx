import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  const values = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
      title: 'Compassion',
      description: 'Leading every initiative with empathy and genuine care for communities.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: 'Transparency',
      description: 'Every donation is tracked and reported with complete accountability.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: 'Community',
      description: 'Building lasting relationships that empower and uplift from within.',
    },
  ]

  return (
    <section
      id="about"
      className="section-padding"
      style={{ background: 'var(--color-beige)' }}
      aria-labelledby="about-title"
    >
      <div className="container-max" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className="section-label">About Us</span>
            <h2 id="about-title" className="section-title">
              Giving Hope Its Wings<br />
              <span style={{ color: 'var(--color-teal)' }}>Since 2020</span>
            </h2>
            <p className="section-description mb-6">
              NayePankh Foundation was born from a simple belief — that every child
              deserves the chance to soar. What started as a small group of passionate
              individuals in Uttar Pradesh has grown into a movement touching over
              2 lakh lives across India.
            </p>
            <p
              className="text-[0.9375rem] leading-relaxed mb-8"
              style={{ color: 'var(--color-warm-gray)' }}
            >
              We work on the ground, in the communities that need us most — providing
              education to children who have none, food to families facing hunger, skill
              training to women seeking independence, and healthcare awareness to
              underserved populations.
            </p>

            {/* Mission quote */}
            <div
              className="pl-5 py-3 mb-8"
              style={{ borderLeft: '3px solid var(--color-gold)' }}
            >
              <p
                className="text-lg"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontStyle: 'italic',
                  color: 'var(--color-charcoal)',
                  lineHeight: 1.6,
                }}
              >
                "We don't just give wings — we teach people to fly."
              </p>
            </div>

            <a href="#programs" className="btn-primary">
              Explore Our Programs
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </motion.div>

          {/* Right: Values */}
          <motion.div
            className="flex flex-col gap-6"
            initial={shouldReduceMotion ? {} : { opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Our Values heading */}
            <h3
              className="text-sm font-semibold uppercase tracking-[0.15em] mb-2"
              style={{ color: 'var(--color-teal)', fontFamily: 'var(--font-body)' }}
            >
              Our Core Values
            </h3>

            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="card p-6 md:p-8 flex gap-5 group"
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'rgba(15, 107, 104, 0.08)',
                    color: 'var(--color-teal)',
                  }}
                >
                  {value.icon}
                </div>
                <div>
                  <h4
                    className="text-lg font-semibold mb-1.5"
                    style={{
                      color: 'var(--color-charcoal)',
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    {value.title}
                  </h4>
                  <p
                    className="text-[0.9375rem] leading-relaxed"
                    style={{ color: 'var(--color-warm-gray)' }}
                  >
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Stat highlight */}
            <div
              className="rounded-2xl p-6 mt-2 text-center"
              style={{
                background: 'linear-gradient(135deg, var(--color-teal) 0%, var(--color-teal-dark) 100%)',
              }}
            >
              <div className="flex items-center justify-center gap-8 flex-wrap">
                <div>
                  <p className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>5+</p>
                  <p className="text-sm text-white/70">Years of Impact</p>
                </div>
                <div className="w-px h-10 bg-white/20 hidden sm:block" />
                <div>
                  <p className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>15+</p>
                  <p className="text-sm text-white/70">States Reached</p>
                </div>
                <div className="w-px h-10 bg-white/20 hidden sm:block" />
                <div>
                  <p className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>100%</p>
                  <p className="text-sm text-white/70">Transparent</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
