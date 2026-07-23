import { motion } from 'framer-motion'

interface SquashHamburgerProps {
  isOpen: boolean
  mobile?: boolean
}

export default function SquashHamburger({
  isOpen,
  mobile = false,
}: SquashHamburgerProps) {
  const w = mobile ? 15 : 18
  const h = mobile ? 10 : 12
  const barH = mobile ? 1.2 : 1.5
  const centerY = (h - barH) / 2

  const spring = { type: 'spring' as const, stiffness: 300, damping: 20 }

  return (
    <div
      className="relative"
      style={{ width: w, height: h }}
      aria-hidden="true"
    >
      {/* Top bar */}
      <motion.span
        className="absolute left-0 right-0 bg-white rounded-full"
        style={{ height: barH, top: 0 }}
        animate={
          isOpen
            ? { rotate: 45, y: centerY }
            : { rotate: 0, y: 0 }
        }
        transition={spring}
      />
      {/* Middle bar */}
      <motion.span
        className="absolute left-0 right-0 bg-white rounded-full"
        style={{ height: barH, top: centerY }}
        animate={
          isOpen
            ? { opacity: 0, scaleX: 0 }
            : { opacity: 1, scaleX: 1 }
        }
        transition={spring}
      />
      {/* Bottom bar */}
      <motion.span
        className="absolute left-0 right-0 bg-white rounded-full"
        style={{ height: barH, bottom: 0 }}
        animate={
          isOpen
            ? { rotate: -45, y: -centerY }
            : { rotate: 0, y: 0 }
        }
        transition={spring}
      />
    </div>
  )
}
