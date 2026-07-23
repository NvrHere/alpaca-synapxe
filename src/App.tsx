import { useCallback, useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'
import Navbar from './components/Navbar'
import ScrambleIn from './components/ScrambleIn'
import SynapseXLogo from './components/SynapseXLogo'

const VIDEOS = {
  hero: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_083515_290e5a10-0b95-41af-a5e2-32b6389baa4d.mp4',
  cinematic:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_092455_089c54f8-3b03-4966-9df1-e9746063d0ef.mp4',
  metrics:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4',
  technology:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095750_32a52ce0-2005-45c9-9093-41f03fde9530.mp4',
  footer:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_080203_fd7f4f85-3a86-4837-8192-85e7bfe68e75.mp4',
} as const

const METRICS = [
  { value: '2.4ms', label: 'Synaptic Latency' },
  { value: '99.7%', label: 'Signal Accuracy' },
  { value: '140B', label: 'Neural Parameters' },
] as const

const TECH_ITEMS = [
  {
    title: 'Cortical Mapping',
    desc: 'Real-time spatial reconstruction of active neural regions.',
  },
  {
    title: 'Signal Isolation',
    desc: 'Separates cognitive intent from biological noise.',
  },
  {
    title: 'State Prediction',
    desc: 'Anticipates cognitive transitions before they occur.',
  },
  {
    title: 'Loop Feedback',
    desc: 'Closed-loop adjustment based on outcome correlation.',
  },
] as const

const LAYERS = [
  { layer: 'Layer 1', name: 'Capture' },
  { layer: 'Layer 2', name: 'Process' },
  { layer: 'Layer 3', name: 'Interface' },
] as const

const easeOutCubic = [0.215, 0.61, 0.355, 1] as const

function App() {
  const [entranceComplete, setEntranceComplete] = useState(false)
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const lastMouseX = useRef<number | null>(null)
  const isSeeking = useRef(false)
  const pendingTime = useRef<number | null>(null)
  const cinematicRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setEntranceComplete(true), 800)
    return () => clearTimeout(t)
  }, [])

  // Hero video: mouse scrub with seek chaining
  const seekTo = useCallback((time: number) => {
    const video = heroVideoRef.current
    if (!video || !video.duration) return

    const clamped = Math.max(0, Math.min(time, video.duration - 0.01))

    if (isSeeking.current) {
      pendingTime.current = clamped
      return
    }

    isSeeking.current = true
    video.currentTime = clamped
  }, [])

  useEffect(() => {
    const video = heroVideoRef.current
    if (!video) return

    video.pause()
    video.currentTime = 0

    const onSeeked = () => {
      isSeeking.current = false
      if (pendingTime.current !== null) {
        const next = pendingTime.current
        pendingTime.current = null
        seekTo(next)
      }
    }

    video.addEventListener('seeked', onSeeked)
    return () => video.removeEventListener('seeked', onSeeked)
  }, [seekTo])

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const video = heroVideoRef.current
      if (!video || !video.duration) return

      if (lastMouseX.current === null) {
        lastMouseX.current = e.clientX
        return
      }

      const deltaX = e.clientX - lastMouseX.current
      lastMouseX.current = e.clientX

      // Sensitivity 0.8: delta-based scrub
      const timeDelta = (deltaX / window.innerWidth) * video.duration * 0.8
      seekTo(video.currentTime + timeDelta)
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [seekTo])

  // Section 2 scroll-driven 3D text
  const { scrollYProgress } = useScroll({
    target: cinematicRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 32,
    mass: 1.8,
  })

  const yScaleValue = useTransform(smoothProgress, [0, 1], [60, -120])
  const textOpacity = useTransform(smoothProgress, [0.3, 0.5], [0, 1])
  const textTransform = useMotionTemplate`perspective(400px) rotateX(24deg) translateY(${yScaleValue}px) translateZ(15px)`

  return (
    <div
      className="relative w-full min-h-screen"
      style={{ fontFamily: '"Space Mono", monospace' }}
    >
      <Navbar entranceComplete={entranceComplete} />

      {/* ── SECTION 1: Hero ── */}
      <section className="relative h-screen h-[100dvh] w-full overflow-hidden flex flex-col">
        <video
          ref={heroVideoRef}
          src={VIDEOS.hero}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          playsInline
          preload="auto"
        />

        {/* Dot grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            backgroundImage:
              'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            opacity: 0.05,
          }}
        />

        {/* TRANSCENDENCE watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-[2] select-none"
          aria-hidden="true"
        >
          <span
            className="uppercase text-center leading-none"
            style={{
              fontFamily: '"Anton SC", sans-serif',
              fontSize: 'clamp(120px, 30vw, 521px)',
              letterSpacing: '-4px',
              opacity: 0.1,
              transform: 'translateY(50px)',
              background:
                'radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextFillColor: 'transparent',
            }}
          >
            TRANSCENDENCE
          </span>
        </div>

        {/* Hero content */}
        <motion.div
          className="relative z-10 flex flex-col flex-1 px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: entranceComplete ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex-1" />

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            {/* Left column */}
            <div className="flex flex-col gap-4">
              <h1 className="text-white font-light leading-[0.95] tracking-[-0.03em] text-[clamp(40px,10vw,100px)]">
                <ScrambleIn
                  text="Brain"
                  delay={200}
                  triggered={entranceComplete}
                />
                <br />
                <ScrambleIn
                  text="And Body"
                  delay={500}
                  triggered={entranceComplete}
                />
              </h1>

              <motion.p
                className="max-w-sm text-[13px] sm:text-[15px] text-white/60 leading-relaxed"
                initial={{ opacity: 0, y: 25 }}
                animate={
                  entranceComplete
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 25 }
                }
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                  ease: easeOutCubic,
                }}
              >
                Built at the intersection of neuroscience and artificial
                intelligence. SynapseX continuously maps neural pathways,
                cognitive load, and physiological states into a single adaptive
                intelligence layer.
              </motion.p>
            </div>

            {/* Right heading */}
            <h1 className="text-white font-light leading-[0.95] tracking-[-0.03em] text-[clamp(40px,10vw,100px)] text-left md:text-right">
              <ScrambleIn
                text="One"
                delay={700}
                triggered={entranceComplete}
              />
              <br />
              <ScrambleIn
                text="Network"
                delay={1000}
                triggered={entranceComplete}
              />
            </h1>
          </div>
        </motion.div>
      </section>

      {/* ── SECTION 2: Cinematic Text ── */}
      <section
        ref={cinematicRef}
        className="relative h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center"
      >
        <video
          src={VIDEOS.cinematic}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />

        {/* Top gradient */}
        <div
          className="absolute top-0 left-0 right-0 h-[180px] z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #010103, transparent)',
          }}
        />

        <div className="relative z-10 max-w-5xl w-full flex items-center justify-center">
          <motion.p
            className="font-sans font-normal text-[22px] sm:text-[30px] md:text-[36px] lg:text-[42px] text-white leading-[1.35] tracking-[-0.02em] select-none px-6 sm:px-12 text-center"
            style={{
              transform: textTransform,
              opacity: textOpacity,
              transformStyle: 'preserve-3d',
            }}
          >
            A neural-AI interface built on the architecture of the human nervous
            system. SynapseX translates synaptic activity into computational
            intelligence. Every signal becomes measurable, structured, and
            visible. It continuously reconstructs internal state as a dynamic
            neural map. Biological noise is filtered into actionable cognitive
            patterns.
          </motion.p>
        </div>
      </section>

      {/* ── SECTION 3: Metrics ── */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
        <video
          src={VIDEOS.metrics}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="relative z-10 pt-32 pb-32 px-6 max-w-6xl w-full">
          <motion.p
            className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-20 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2 }}
          >
            Performance Metrics
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            {METRICS.map((metric, i) => (
              <motion.div
                key={metric.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
              >
                <div className="text-white text-[clamp(48px,10vw,96px)] font-light tracking-[-0.04em] leading-none">
                  {metric.value}
                </div>
                <div className="text-white/40 text-[13px] sm:text-[15px] mt-4 tracking-wide">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Technology ── */}
      <section className="relative h-screen h-[100dvh] w-full overflow-hidden flex flex-col px-8 sm:px-12 md:px-16 py-12 sm:py-16">
        <video
          src={VIDEOS.technology}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="relative z-10 flex flex-col flex-1">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <motion.h2
              className="text-white font-light text-[clamp(36px,8vw,72px)] leading-[0.95] tracking-[-0.03em]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.0 }}
            >
              Adaptive
              <br />
              Intelligence
            </motion.h2>

            <motion.p
              className="text-white/50 text-[13px] sm:text-[15px] leading-relaxed max-w-xs md:text-right md:pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.0, delay: 0.2 }}
            >
              The system learns your neural baseline within 72 hours. From
              there, every cognitive state is mapped, predicted, and optimized
              in real time.
            </motion.p>
          </div>

          <div className="flex-1" />

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.3 }}
          >
            {TECH_ITEMS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <h3 className="text-white text-[14px] sm:text-[16px] font-normal mb-2">
                  {item.title}
                </h3>
                <p className="text-white/40 text-[12px] sm:text-[14px] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 5: Architecture ── */}
      <section className="relative min-h-screen w-full bg-black flex items-center justify-center">
        <div className="max-w-3xl w-full px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.0 }}
          >
            <p className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-8">
              Architecture
            </p>
            <h2 className="text-white font-light text-[clamp(28px,6vw,56px)] leading-[1.15] tracking-[-0.02em] mb-10">
              Three layers. Zero friction.
            </h2>
            <p className="text-white/45 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto">
              Sensor layer captures raw bioelectric signals. Processing layer
              isolates intent. Interface layer delivers structured output to any
              connected system.
            </p>
          </motion.div>

          <motion.div
            className="mt-20 flex flex-col items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            {LAYERS.map((item) => (
              <div
                key={item.layer}
                className="w-full max-w-md h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6"
              >
                <span className="text-white/30 text-[12px] tracking-[0.15em] uppercase">
                  {item.layer}
                </span>
                <span className="text-white text-[16px] sm:text-[18px] font-light">
                  {item.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative bg-black overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[400px]">
          {/* Left video */}
          <div className="w-full md:w-1/2 h-[300px] md:h-auto relative overflow-hidden">
            <video
              src={VIDEOS.footer}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* Right content */}
          <div className="w-full md:w-1/2 flex flex-col justify-between p-10 sm:p-16">
            <div>
              <div className="flex items-center gap-2.5 mb-8">
                <SynapseXLogo size={18} className="text-white/70" />
                <span className="text-[15px] font-medium text-white/70 tracking-tight">
                  SynapseX
                </span>
              </div>
              <p className="text-white/40 text-[14px] sm:text-[15px] leading-relaxed max-w-sm">
                The next evolution of human-machine interaction. Built for those
                who refuse to be limited by biology alone.
              </p>
            </div>

            <p className="text-white/25 text-[12px] mt-12">
              (c) 2026 SynapseX Labs. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
