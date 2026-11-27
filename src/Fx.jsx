import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useInView, animate, useReducedMotion } from 'framer-motion'
import { useMedia } from './hooks.js'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  )
}

/* Line-by-line masked text reveal */
export function SplitLines({ lines, className, delay = 0, stagger = 0.12, inView = false }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const show = inView ? seen : true
  return (
    <span className={className} ref={ref} style={{ display: 'block' }}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            className="line-inner"
            initial={{ y: '110%', rotate: 3 }}
            animate={show ? { y: '0%', rotate: 0 } : { y: '110%', rotate: 3 }}
            transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Magnetic({ children, strength = 0.35, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  const move = (e) => {
    if (!fine || reduce) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.span ref={ref} className={`magnetic ${className || ''}`} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.span>
  )
}

export function Counter({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [val, setVal] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView) return
    if (reduce) { setVal(to); return }
    const c = animate(0, to, { duration, ease, onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, duration, reduce])
  return <span ref={ref}>{val}{suffix}</span>
}

export function Cursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })
  const [mode, setMode] = useState('')
  const [label, setLabel] = useState('')
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (!fine || reduce) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY); setHidden(false)
      const t = e.target.closest?.('[data-cursor], a, button')
      if (!t) { setMode(''); setLabel(''); return }
      const c = t.getAttribute('data-cursor')
      if (c) { setMode('label'); setLabel(c) } else { setMode('link'); setLabel('') }
    }
    const out = () => setHidden(true)
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', out)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', out)
    }
  }, [fine, reduce, x, y])

  if (!fine || reduce) return null
  return (
    <>
      <motion.div className={`cursor-dot ${hidden ? 'is-hidden' : ''}`} style={{ x, y }} />
      <motion.div className={`cursor-ring ${mode} ${hidden ? 'is-hidden' : ''}`} style={{ x: rx, y: ry }}>
        <span>{label}</span>
      </motion.div>
    </>
  )
}

/* Pointer tilt for project media */
export function Tilt({ children, className, max = 6 }) {
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sry = useSpring(ry, { stiffness: 150, damping: 18 })
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  const move = (e) => {
    if (!fine || reduce) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * max * 2); rx.set(-py * max * 2)
  }
  const leave = () => { rx.set(0); ry.set(0) }
  return (
    <motion.div ref={ref} className={className} style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.div>
  )
}
