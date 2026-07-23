import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SynapseXLogo from './SynapseXLogo'
import SquashHamburger from './SquashHamburger'
import ScrambleText from './ScrambleText'

interface NavbarProps {
  entranceComplete: boolean
}

export default function Navbar({ entranceComplete }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [aboutHover, setAboutHover] = useState(false)
  const [metricsHover, setMetricsHover] = useState(false)
  const [downloadHover, setDownloadHover] = useState(false)
  const [mobileAboutHover, setMobileAboutHover] = useState(false)
  const [mobileMetricsHover, setMobileMetricsHover] = useState(false)
  const [mobileDownloadHover, setMobileDownloadHover] = useState(false)

  const scrollTo = (multiplier: number) => {
    window.scrollTo({
      top: window.innerHeight * multiplier,
      behavior: 'smooth',
    })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 h-20 w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Desktop */}
      <div className="hidden sm:flex items-center justify-between h-full px-4 sm:px-6 md:px-8">
        <div className="flex items-center gap-2">
          {/* Logo pill */}
          <motion.a
            href="#"
            className={`${
              menuOpen ? 'hidden md:flex' : 'flex'
            } items-center gap-2.5 h-12 px-5 bg-white/15 backdrop-blur-md rounded-[14px] text-white no-underline`}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.22)' }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <SynapseXLogo size={18} className="text-white" />
            <span className="text-[16px] font-medium tracking-tight text-white">
              SynapseX
            </span>
          </motion.a>

          {/* Expanding menu pill */}
          <motion.div
            className="h-12 rounded-[14px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
            animate={{ width: menuOpen ? 290 : 48 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex items-center justify-center shrink-0 transition-colors ${
                menuOpen
                  ? 'w-9 h-9 rounded-[11px] bg-white/10 hover:bg-white/20 ml-1.5'
                  : 'w-12 h-12 rounded-[14px]'
              }`}
            >
              <SquashHamburger isOpen={menuOpen} />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="flex items-center gap-6 pl-3 pr-5"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.25, delay: 0.05 }}
                >
                  <button
                    type="button"
                    className="text-[16px] font-normal text-white/85 hover:text-white bg-transparent border-none cursor-pointer"
                    onMouseEnter={() => setAboutHover(true)}
                    onMouseLeave={() => setAboutHover(false)}
                    onClick={() => scrollTo(1)}
                  >
                    <ScrambleText text="About" isHovered={aboutHover} />
                  </button>
                  <button
                    type="button"
                    className="text-[16px] font-normal text-white/85 hover:text-white bg-transparent border-none cursor-pointer"
                    onMouseEnter={() => setMetricsHover(true)}
                    onMouseLeave={() => setMetricsHover(false)}
                    onClick={() => scrollTo(2)}
                  >
                    <ScrambleText text="Metrics" isHovered={metricsHover} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Download button */}
        <motion.button
          type="button"
          className="h-12 px-6 bg-white rounded-full text-black flex items-center gap-2 text-[16px] font-medium border-none cursor-pointer"
          whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setDownloadHover(true)}
          onMouseLeave={() => setDownloadHover(false)}
        >
          <i className="bi bi-apple text-[18px]" aria-hidden="true" />
          <ScrambleText text="Download" isHovered={downloadHover} />
        </motion.button>
      </div>

      {/* Mobile */}
      <div className="flex sm:hidden items-center justify-between h-full px-4 gap-2">
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          {/* Logo pill — collapses when menu open */}
          <motion.a
            href="#"
            className="flex items-center gap-1.5 h-9 px-3 bg-white/15 backdrop-blur-md rounded-[10px] text-white no-underline overflow-hidden shrink-0"
            animate={{
              width: menuOpen ? 0 : 'auto',
              opacity: menuOpen ? 0 : 1,
              paddingLeft: menuOpen ? 0 : 12,
              paddingRight: menuOpen ? 0 : 12,
            }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <SynapseXLogo size={14} className="text-white shrink-0" />
            <span className="text-[13px] font-medium tracking-tight text-white whitespace-nowrap">
              SynapseX
            </span>
          </motion.a>

          {/* Menu capsule */}
          <motion.div
            className="h-9 rounded-[10px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
            animate={{ width: menuOpen ? '100%' : 36 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex items-center justify-center shrink-0 ${
                menuOpen
                  ? 'w-7 h-7 rounded-[8px] bg-white/10 ml-1'
                  : 'w-9 h-9 rounded-[10px]'
              }`}
            >
              <SquashHamburger isOpen={menuOpen} mobile />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="flex items-center gap-4 pl-2 pr-3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    type="button"
                    className="text-[13px] font-normal text-white/85 bg-transparent border-none cursor-pointer"
                    onMouseEnter={() => setMobileAboutHover(true)}
                    onMouseLeave={() => setMobileAboutHover(false)}
                    onClick={() => scrollTo(1)}
                  >
                    <ScrambleText text="About" isHovered={mobileAboutHover} />
                  </button>
                  <button
                    type="button"
                    className="text-[13px] font-normal text-white/85 bg-transparent border-none cursor-pointer"
                    onMouseEnter={() => setMobileMetricsHover(true)}
                    onMouseLeave={() => setMobileMetricsHover(false)}
                    onClick={() => scrollTo(2)}
                  >
                    <ScrambleText
                      text="Metrics"
                      isHovered={mobileMetricsHover}
                    />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.button
          type="button"
          className="h-9 px-3.5 bg-white rounded-full text-black flex items-center gap-1.5 text-[13px] font-medium border-none cursor-pointer shrink-0"
          whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setMobileDownloadHover(true)}
          onMouseLeave={() => setMobileDownloadHover(false)}
        >
          <i className="bi bi-apple text-[14px]" aria-hidden="true" />
          <ScrambleText text="Download" isHovered={mobileDownloadHover} />
        </motion.button>
      </div>
    </motion.nav>
  )
}
