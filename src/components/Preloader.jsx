import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import logo from '../assets/images/logo.png'

export default function Preloader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.()
    }, 3200)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Radial glow behind logo */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(15,107,104,0.08) 0%, rgba(217,140,43,0.05) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Logo */}
      <motion.img
        src={logo}
        alt="NayePankh Foundation Logo"
        className="preloader-logo relative z-10"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Hindi text */}
      <motion.h1
        className="preloader-text relative z-10"
        style={{ fontFamily: 'var(--font-heading)' }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
      >
        नये पंख
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="preloader-subtitle relative z-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
      >
        Giving Hope Wings
      </motion.p>

      {/* Loading bar */}
      <motion.div
        className="relative z-10 mt-8 overflow-hidden rounded-full"
        style={{
          width: '120px',
          height: '3px',
          background: 'var(--color-beige)',
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--color-teal), var(--color-gold))',
            borderRadius: '9999px',
          }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        />
      </motion.div>
    </motion.div>
  )
}
