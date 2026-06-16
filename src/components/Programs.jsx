import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const programs = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8M8 11h5" />
      </svg>
    ),
    title: 'Education',
    description: 'Bridging educational gaps through tutoring, scholarships, and school supplies for underprivileged children across multiple states.',
    gradient: 'linear-gradient(135deg, rgba(15,107,104,0.1) 0%, rgba(15,107,104,0.04) 100%)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    title: 'Women Empowerment',
    description: 'Empowering women through skill development, vocational training, self-defense workshops, and entrepreneurship support.',
    gradient: 'linear-gradient(135deg, rgba(217,140,43,0.1) 0%, rgba(217,140,43,0.04) 100%)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: 'Food Distribution',
    description: 'Organizing regular food drives to combat hunger and ensure nutritional support for communities in need across the nation.',
    gradient: 'linear-gradient(135deg, rgba(15,107,104,0.1) 0%, rgba(217,140,43,0.06) 100%)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: 'Child Welfare',
    description: 'Providing holistic care including healthcare, recreational activities, mentorship, and safe spaces for children to grow and thrive.',
    gradient: 'linear-gradient(135deg, rgba(217,140,43,0.1) 0%, rgba(15,107,104,0.04) 100%)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Health Awareness',
    description: 'Conducting health camps, awareness drives, mental health support, and providing access to basic medical facilities in rural areas.',
    gradient: 'linear-gradient(135deg, rgba(15,107,104,0.08) 0%, rgba(15,107,104,0.03) 100%)',
  },
]

export default function Programs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="programs"
      className="section-padding"
      style={{ background: 'var(--color-cream)' }}
      aria-labelledby="programs-title"
    >
      <div className="container-max" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label justify-center">What We Do</span>
          <h2 id="programs-title" className="section-title">
            Programs That Create Impact
          </h2>
          <p className="section-description mx-auto text-center">
            Our initiatives address critical needs across education, health, nutrition, and empowerment.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {programs.map((program, index) => (
            <motion.article
              key={program.title}
              className="card p-7 md:p-9 group cursor-pointer"
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={shouldReduceMotion ? {} : { y: -8 }}
            >
              {/* Icon Circle */}
              <div
                className="w-16 h-16 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
                style={{
                  background: program.gradient,
                  color: 'var(--color-teal)',
                }}
              >
                {program.icon}
              </div>

              {/* Title */}
              <h3
                className="text-xl md:text-[1.375rem] font-semibold mb-3"
                style={{
                  color: 'var(--color-charcoal)',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {program.title}
              </h3>

              {/* Description */}
              <p
                className="text-[0.9375rem] leading-relaxed mb-5"
                style={{ color: 'var(--color-warm-gray)' }}
              >
                {program.description}
              </p>

              {/* Learn More Link */}
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-medium no-underline group/link"
                style={{ color: 'var(--color-teal)' }}
                onClick={(e) => e.preventDefault()}
              >
                Learn More
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover/link:translate-x-1"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
                <span
                  className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 group-hover/link:w-full transition-all duration-300"
                  style={{ background: 'var(--color-teal)' }}
                />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
