import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

/* ── Certificate Data ─────────────────────────────────────── */
const certificates = [
  {
    id: 1,
    title: '80G Certificate',
    description:
      'Tax exemption certificate under Section 80G of the Income Tax Act. Your donations are eligible for tax deductions.',
    icon: 'shield',
  },
  {
    id: 2,
    title: '12A Registration',
    description:
      'Registered under Section 12A, granting income tax exemption to the organization on received donations.',
    icon: 'document',
  },
  {
    id: 3,
    title: 'UP Government Registration',
    description:
      'Officially registered with the Government of Uttar Pradesh as a recognized non-profit organization.',
    icon: 'building',
  },
  {
    id: 4,
    title: 'Media Recognition',
    description:
      'Featured in leading newspapers and media outlets for our impactful work across communities in India.',
    icon: 'newspaper',
  },
];

/* ── Icon Components ──────────────────────────────────────── */
function ShieldIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <line x1="8" y1="6" x2="8" y2="6.01" />
      <line x1="12" y1="6" x2="12" y2="6.01" />
      <line x1="16" y1="6" x2="16" y2="6.01" />
      <line x1="8" y1="10" x2="8" y2="10.01" />
      <line x1="12" y1="10" x2="12" y2="10.01" />
      <line x1="16" y1="10" x2="16" y2="10.01" />
      <line x1="8" y1="14" x2="8" y2="14.01" />
      <line x1="12" y1="14" x2="12" y2="14.01" />
      <line x1="16" y1="14" x2="16" y2="14.01" />
    </svg>
  );
}

function NewspaperIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
      aria-hidden="true"
    >
      <path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 01-2 2zm0 0a2 2 0 01-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8V6z" />
    </svg>
  );
}

const iconMap = {
  shield: ShieldIcon,
  document: DocumentIcon,
  building: BuildingIcon,
  newspaper: NewspaperIcon,
};

/* ── Arrow Icon ───────────────────────────────────────────── */
function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/* ── Single Certificate Card ──────────────────────────────── */
function CertificateCard({ certificate, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-60px' });

  const IconComponent = iconMap[certificate.icon];

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group relative flex flex-col bg-white rounded-2xl p-8 md:p-10 border border-charcoal/[0.06] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:border-teal/30"
    >
      {/* Icon circle */}
      <div className="w-16 h-16 rounded-full bg-beige border-2 border-beige flex items-center justify-center text-teal mb-6 transition-colors duration-300 group-hover:border-teal/20">
        <IconComponent />
      </div>

      {/* Title */}
      <h3 className="font-[family-name:var(--font-heading)] text-charcoal text-xl font-semibold mb-3 leading-snug">
        {certificate.title}
      </h3>

      {/* Description */}
      <p className="font-[family-name:var(--font-body)] text-warm-gray text-[0.9375rem] leading-[1.8] mb-6 flex-grow">
        {certificate.description}
      </p>

      {/* View link */}
      <a
        href="#"
        className="group/link inline-flex items-center gap-2 text-teal font-medium text-[0.9375rem] transition-colors duration-300 hover:text-teal-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal rounded-sm"
        aria-label={`View ${certificate.title}`}
      >
        View Certificate
        <ArrowRightIcon />
      </a>
    </motion.article>
  );
}

/* ── Main Certificates Section ────────────────────────────── */
export default function Certificates() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="certificates"
      className="section-padding bg-cream"
      aria-labelledby="certificates-title"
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
          <span className="section-label justify-center">Trust &amp; Recognition</span>
          <h2 id="certificates-title" className="section-title">
            Our Certifications
          </h2>
          <p className="section-description mx-auto">
            NayePankh Foundation is a fully registered and certified organization, ensuring complete
            transparency and accountability.
          </p>
        </motion.header>

        {/* Certificate grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {certificates.map((cert, i) => (
            <CertificateCard key={cert.id} certificate={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
