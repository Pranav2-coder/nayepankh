import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import About from './components/About'
import Impact from './components/Impact'
import Programs from './components/Programs'
import FeaturedStory from './components/FeaturedStory'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Certificates from './components/Certificates'
import DonationCTA from './components/DonationCTA'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handlePreloaderComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-teal focus:text-white focus:rounded-lg"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content">
            <Hero />
            <TrustStrip />
            <About />
            <Impact />
            <Programs />
            <FeaturedStory />
            <Gallery />
            <Testimonials />
            <Certificates />
            <DonationCTA />
          </main>

          <Footer />
          <ScrollToTop />
        </>
      )}
    </>
  )
}

export default App
