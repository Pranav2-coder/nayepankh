import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import logo from '../assets/images/logo.png';

/* ================================================================== */
/*  INLINE SVG ICONS                                                  */
/* ================================================================== */

/* ── Social icons ── */
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/* ── Contact icons ── */
function EnvelopeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 mt-0.5">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 mt-0.5">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 mt-0.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

/* ================================================================== */
/*  DATA                                                              */
/* ================================================================== */
const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Programs', href: '#programs' },
  { label: 'Impact Stories', href: '#stories' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

const programs = [
  { label: 'Education', href: '#programs' },
  { label: 'Women Empowerment', href: '#programs' },
  { label: 'Food Distribution', href: '#programs' },
  { label: 'Child Welfare', href: '#programs' },
  { label: 'Health Awareness', href: '#programs' },
];

const socialLinks = [
  { Icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com/nayepankh' },
  { Icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com/nayepankh' },
  { Icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com/nayepankh' },
  { Icon: LinkedInIcon, label: 'LinkedIn', href: 'https://linkedin.com/company/nayepankh' },
  { Icon: YouTubeIcon, label: 'YouTube', href: 'https://youtube.com/@nayepankh' },
];

/* ================================================================== */
/*  ANIMATION VARIANTS                                                */
/* ================================================================== */
const containerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

/* ================================================================== */
/*  FOOTER                                                            */
/* ================================================================== */
export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <footer
      ref={ref}
      className="relative"
      style={{ backgroundColor: '#0A2E2D' }}
      aria-label="Site footer"
    >
      {/* ── Main grid ── */}
      <div className="section-padding !pb-0">
        <motion.div
          className="container-max grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10"
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* ── Column 1: Brand ── */}
          <motion.div variants={fadeUp} className="lg:pr-6">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={logo}
                alt="NayePankh Foundation logo"
                className="w-[50px] h-[50px] object-contain rounded-lg"
              />
              <span
                className="font-heading text-lg font-semibold text-white"
              >
                NayePankh Foundation
              </span>
            </div>

            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Empowering underprivileged communities through education,
              nutrition, and holistic development since 2020.
            </p>

            {/* Social icons */}
            <nav aria-label="Social media links">
              <ul className="flex items-center gap-3 list-none p-0 m-0">
                {socialLinks.map(({ Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.6)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#0F6B68';
                        e.currentTarget.style.color = '#fff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                      }}
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ── Column 2: Quick Links ── */}
          <motion.div variants={fadeUp}>
            <h3 className="font-body text-sm font-semibold uppercase tracking-[0.15em] text-white mb-5">
              Quick Links
            </h3>
            <nav aria-label="Quick links">
              <ul className="list-none p-0 m-0 space-y-3">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                      style={{ color: 'rgba(255,255,255,0.55)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#1A8B87')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ── Column 3: Programs ── */}
          <motion.div variants={fadeUp}>
            <h3 className="font-body text-sm font-semibold uppercase tracking-[0.15em] text-white mb-5">
              Our Programs
            </h3>
            <nav aria-label="Programs">
              <ul className="list-none p-0 m-0 space-y-3">
                {programs.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm transition-colors duration-300 inline-block"
                      style={{ color: 'rgba(255,255,255,0.55)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#1A8B87')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ── Column 4: Contact ── */}
          <motion.div variants={fadeUp}>
            <h3 className="font-body text-sm font-semibold uppercase tracking-[0.15em] text-white mb-5">
              Get In Touch
            </h3>

            <ul className="list-none p-0 m-0 space-y-4 mb-6">
              <li>
                <a
                  href="mailto:info@nayepankh.com"
                  className="flex items-start gap-2.5 text-sm transition-colors duration-300"
                  style={{ color: 'rgba(255,255,255,0.55)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#1A8B87')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >
                  <EnvelopeIcon />
                  info@nayepankh.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex items-start gap-2.5 text-sm transition-colors duration-300"
                  style={{ color: 'rgba(255,255,255,0.55)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#1A8B87')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >
                  <PhoneIcon />
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                <MapPinIcon />
                Uttar Pradesh, India
              </li>
            </ul>

            <a
              href="#donate"
              className="btn-gold !text-sm !px-6 !py-2.5"
            >
              Donate Now
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="mt-14 border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
        <div className="container-max px-6 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} NayePankh Foundation. All rights reserved.
          </p>

          <p className="text-center order-first md:order-none">
            Made with <span className="text-red-400" aria-label="love">❤️</span> for a better world
          </p>

          <nav aria-label="Legal links" className="flex items-center gap-3">
            {['Accessibility', 'Privacy Policy', 'Terms'].map((link, i) => (
              <span key={link} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>}
                <a
                  href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="transition-colors duration-300 hover:text-white"
                  style={{ color: 'inherit' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#1A8B87')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'inherit')}
                >
                  {link}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
