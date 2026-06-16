import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const stats = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    target: 50000,
    suffix: '+',
    label: 'Lives Impacted',
    description: 'Children and families supported',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    target: 10000,
    suffix: '+',
    label: 'Active Volunteers',
    description: 'Dedicated change-makers',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    target: 100000,
    suffix: '+',
    label: 'Meals Served',
    description: 'Through food distribution drives',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="8" y1="11" x2="13" y2="11" />
      </svg>
    ),
    target: 200,
    suffix: '+',
    label: 'Education Programs',
    description: 'Across multiple states',
  },
]

function formatNumber(num) {
  if (num >= 100000) return `${(num / 1000).toFixed(0).replace(/\B(?=(\d{2})+(?!\d))/g, ',')}K`
  if (num >= 1000) return num.toLocaleString('en-IN')
  return num.toString()
}

function AnimatedCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return
    hasAnimated.current = true

    const duration = 2000
    const startTime = performance.now()
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4)

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutQuart(progress)
      setCount(Math.floor(easedProgress * target))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, target])

  return (
    <span style={{ fontFamily: 'var(--font-heading)' }}>
      {formatNumber(count)}{suffix}
    </span>
  )
}

export default function Impact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="impact"
      className="section-padding"
      style={{ background: 'var(--color-soft-white)' }}
      aria-labelledby="impact-title"
    >
      <div className="container-max" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label justify-center">Our Impact</span>
          <h2 id="impact-title" className="section-title">
            Numbers That Tell Our Story
          </h2>
          <p className="section-description mx-auto text-center">
            Every number represents a life touched, a dream nurtured, and a future transformed.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="card p-6 md:p-8 text-center group"
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              {/* Icon */}
              <div
                className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full mb-4 md:mb-5 transition-colors duration-300 group-hover:scale-110"
                style={{
                  background: 'rgba(15, 107, 104, 0.08)',
                  color: 'var(--color-teal)',
                }}
              >
                {stat.icon}
              </div>

              {/* Number */}
              <div
                className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold mb-2"
                style={{ color: 'var(--color-charcoal)' }}
              >
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  isVisible={isInView}
                />
              </div>

              {/* Label */}
              <h3
                className="text-base md:text-lg font-semibold mb-1"
                style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
              >
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
