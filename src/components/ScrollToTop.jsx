import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/* ------------------------------------------------------------------ */
/*  Up-arrow icon                                                     */
/* ------------------------------------------------------------------ */
function ArrowUpIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  ScrollToTop Component                                             */
/* ------------------------------------------------------------------ */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 500);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className="fixed z-50 flex items-center justify-center rounded-full text-white cursor-pointer border-none"
          style={{
            bottom: '2rem',
            right: '2rem',
            width: '48px',
            height: '48px',
            backgroundColor: '#0F6B68',
            boxShadow: '0 4px 16px rgba(15, 107, 104, 0.3)',
            transition: 'background-color 0.2s, box-shadow 0.2s',
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          whileHover={{
            y: -3,
            boxShadow: '0 8px 28px rgba(15, 107, 104, 0.45)',
            backgroundColor: '#0A4F4D',
          }}
          whileFocus={{
            outline: '3px solid #D98C2B',
            outlineOffset: '3px',
          }}
          whileTap={{ scale: 0.92 }}
        >
          <ArrowUpIcon />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
