import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { Reveal, SplitLines, Magnetic, Counter, Cursor, Tilt } from './Fx.jsx'
import { links, img, services, projects, timeline, skills, marquee } from './data.js'

const ease = [0.22, 1, 0.36, 1]

/* ---------- small svg icons (hand-drawn line style) ---------- */
const Arrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8.5M17 7v8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ServiceIcon = ({ i }) => {
  const p = { stroke: 'currentColor', strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (i === 0)
    return (<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path {...p} d="M17 15l-9 9 9 9M31 15l9 9-9 9M27 11l-6 26" /></svg>)
  if (i === 1)
    return (<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect {...p} x="7" y="10" width="34" height="24" rx="3" /><path {...p} d="M18 40h12M24 34v6M13 17h10M13 22h16M13 27h7" /><circle {...p} cx="34" cy="20" r="3" /></svg>)
  return (<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect {...p} x="7" y="8" width="34" height="32" rx="3" /><path {...p} d="M7 16h34M14 33v-6M21 33V22M28 33v-8M35 33V20" /></svg>)
}

/* ---------- intro loader ---------- */
function Loader({ onDone }) {
  const reduce = useReducedMotion()
  useEffect(() => {
    const t = setTimeout(onDone, reduce ? 150 : 1500)
    return () => clearTimeout(t)
  }, [onDone, reduce])
  return (
    <motion.div className="loader" initial={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <div className="loader-inner">
        <motion.span className="loader-mark" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          A<em>Q</em>
        </motion.span>
        <motion.span className="loader-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, ease, delay: 0.15 }} />
        <motion.span className="loader-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
          Amna Qasim · Portfolio
        </motion.span>
      </div>
    </motion.div>
  )
}

/* ---------- navigation ---------- */
function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const items = [['About', '#about'], ['Services', '#services'], ['Work', '#work'], ['Journey', '#journey'], ['Contact', '#contact']]
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#top" className="brand" aria-label="Amna Qasim, back to top">
        <span className="brand-mark">AQ</span>
        <span className="brand-name">Amna Qasim</span>
      </a>
      <nav className="nav-links" aria-label="Main">
        {items.map(([l, h]) => (<a key={h} href={h} className="u-link">{l}</a>))}
      </nav>
      <div className="nav-cta">
        <Magnetic><a href="#contact" className="btn btn-small">Hire me</a></Magnetic>
        <button className={`burger ${open ? 'is-open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }} transition={{ duration: 0.6, ease }}>
            {items.map(([l, h], i) => (
              <motion.a key={h} href={h} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, ease }}>
                <span>0{i + 1}</span>{l}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------- hero ---------- */
function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const blobR = useTransform(scrollYProgress, [0, 1], [0, 40])
  const d = 0.1
  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <motion.span className="blob blob-a" style={{ rotate: blobR }} />
        <span className="blob blob-b" />
        <svg className="hero-scribble" viewBox="0 0 400 120" fill="none"><motion.path d="M5 90 C 80 10, 140 10, 190 60 S 300 120, 395 30" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={ready ? { pathLength: 1 } : {}} transition={{ duration: 2.2, ease, delay: 0.6 }} /></svg>
      </div>

      <motion.div className="hero-copy" style={{ y: textY }}>
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease, delay: d }}>
          <span className="dot" /> Open to freelance projects & internships
        </motion.p>
        {ready && (
          <h1 className="hero-title">
            <SplitLines lines={['Amna']} delay={d + 0.1} />
            <SplitLines lines={[<em key="q">Qasim<span className="period">.</span></em>]} delay={d + 0.22} />
          </h1>
        )}
        {!ready && <h1 className="hero-title" style={{ visibility: 'hidden' }}>Amna Qasim.</h1>}
        <motion.div className="hero-role" initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease, delay: d + 0.5 }}>
          <span className="role-line" />
          <span>Full Stack Web Developer</span>
        </motion.div>
        <motion.p className="hero-tagline" initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease, delay: d + 0.62 }}>
          I design and build SaaS dashboards, business websites and web apps that are fast, clear and ready for real customers.
        </motion.p>
        <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease, delay: d + 0.74 }}>
          <Magnetic><a href="#work" className="btn">View work <Arrow /></a></Magnetic>
          <Magnetic><a href="#contact" className="btn btn-ghost">Hire me</a></Magnetic>
        </motion.div>
      </motion.div>

      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.3, ease, delay: d + 0.15 }}>
        <motion.div className="portrait" style={{ y: photoY }}>
          <div className="portrait-arch">
            <img src={`${import.meta.env.BASE_URL}amna.webp`} alt="Portrait of Amna Qasim" width="640" height="788" fetchpriority="high" />
          </div>
          <div className="portrait-outline" aria-hidden="true" />
          <div className="badge-spin" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <text><textPath href="#circ">full stack · web developer · charsadda · </textPath></text>
            </svg>
            <span className="badge-core">AQ</span>
          </div>
          <motion.div className="float-card fc-1" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="fc-label">Currently</span>
            <strong>Full Stack Web Developer @ Digital Zalmi</strong>
          </motion.div>
          <motion.div className="float-card fc-2" animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}>
            <span className="fc-dot" />
            <strong>3 live projects</strong>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a href="#about" className="scroll-hint" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.4 }} aria-label="Scroll to about">
        <span>Scroll</span><i />
      </motion.a>
    </section>
  )
}

function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-label="Skills">
      <div className="marquee-track">
        {row.map((s, i) => (
          <span key={i} className="marquee-item">{s}<i className="marquee-sep" aria-hidden="true" /></span>
        ))}
      </div>
    </div>
  )
}

function SectionHead({ num, kicker, title, children }) {
  return (
    <div className="section-head">
      <Reveal className="kicker"><span>{num}</span>{kicker}</Reveal>
      <h2 className="section-title"><SplitLines lines={title} inView /></h2>
      {children && <Reveal delay={0.15} className="section-sub">{children}</Reveal>}
    </div>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <SectionHead num="01" kicker="About me" title={['Building useful things', <>for the <em>web</em>, end to end.</>]} />
      <div className="about-grid">
        <Reveal className="about-text">
          <p className="lead">
            I'm Amna, a full stack web developer from Charsadda, Pakistan. I'm in my 5th semester of a BS in Computer Science and work as a Full Stack Web Developer at Digital Zalmi.
          </p>
          <p>
            I take projects from idea to launch: planning the structure, building the front end and back end, and testing every screen before it goes live. I use modern AI tools such as Cursor and Claude to move faster, while the architecture, code review and final quality checks stay in my hands.
          </p>
          <p>
            Right now I'm open to <strong>freelance projects</strong> and <strong>internships</strong>, especially business websites, dashboards and SaaS products.
          </p>
        </Reveal>
        <div className="stats">
          {[
            { n: 3, s: '', l: 'Live projects shipped' },
            { n: 5, s: 'th', l: 'Semester, BS Computer Science' },
            { n: 2026, s: '', l: 'Started my internship at Digital Zalmi', dur: 2 },
          ].map((st, i) => (
            <Reveal key={i} delay={i * 0.1} className="stat">
              <span className="stat-num"><Counter to={st.n} suffix={st.s} duration={st.dur || 1.6} /></span>
              <span className="stat-label">{st.l}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services">
      <SectionHead num="02" kicker="Services" title={['What I can', <>help you <em>build</em></>]}>
        From a first business website to a full SaaS dashboard.
      </SectionHead>
      <div className="service-grid">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12} className="service">
            <div className="service-top">
              <span className="service-icon"><ServiceIcon i={i} /></span>
              <span className="service-num">0{i + 1}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <motion.article ref={ref} className={`project tone-${p.tone} ${i % 2 ? 'is-flip' : ''}`}
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1, ease }}>
      <Tilt className="project-media-wrap">
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-media" data-cursor="Visit" aria-label={`Open ${p.name} live site`}>
          <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{p.live.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span></div>
          <div className="project-img">
            <motion.img src={img(p.image)} alt={`${p.name} screenshot`} loading="lazy" width="1200" height="750" style={{ y: imgY }} />
          </div>
        </a>
      </Tilt>
      <div className="project-info">
        <div className="project-meta"><span>0{i + 1}</span><span>{p.kind}</span><span>{p.year}</span></div>
        <h3>{p.name}</h3>
        <p>{p.text}</p>
        <ul className="chips">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="project-links">
          <Magnetic strength={0.25}><a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-small">Live site <Arrow size={16} /></a></Magnetic>
          {p.code
            ? <Magnetic strength={0.25}><a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-ghost">Code <Arrow size={16} /></a></Magnetic>
            : p.note !== '' && <span className="note">{p.note ?? 'Client project · code private'}</span>}
        </div>
      </div>
    </motion.article>
  )
}

function Work() {
  return (
    <section className="section work" id="work">
      <SectionHead num="03" kicker="Selected work" title={['Projects that are', <><em>live</em> right now</>]}>
        One client website from my internship and two open-source builds you can explore.
      </SectionHead>
      <div className="projects">
        {projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
      </div>
    </section>
  )
}

function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const h = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 })
  return (
    <section className="section journey" id="journey">
      <SectionHead num="04" kicker="Experience & education" title={['My journey', <>so <em>far</em></>]} />
      <div className="timeline" ref={ref}>
        <div className="timeline-rail" aria-hidden="true"><motion.span style={{ scaleY: h }} /></div>
        {timeline.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.1} className="tl-item">
            <span className="tl-node" aria-hidden="true" />
            <div className="tl-when"><span className="tl-type">{t.type}</span>{t.when}</div>
            <div className="tl-body">
              <h3>{t.title}</h3>
              <p className="tl-org">{t.org}</p>
              <p className="tl-place">{t.place}</p>
              <p>{t.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <SectionHead num="05" kicker="Skills & tools" title={['The toolkit', <>I <em>work</em> with</>]} />
      <div className="skill-grid">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.1} className="skill-group">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((s, i) => (
                <motion.li key={s} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease }}>
                  {s}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal className="ai-note">
        <p><strong>How I use AI:</strong> as a productivity tool. It helps me draft and refactor faster; I plan the architecture, review every change, and test before anything ships.</p>
      </Reveal>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignore */ }
  }
  return (
    <section className="section contact" id="contact">
      <div className="contact-card">
        <span className="blob blob-c" aria-hidden="true" />
        <Reveal className="kicker"><span>06</span>Contact</Reveal>
        <h2 className="contact-title">
          <SplitLines lines={["Have a project", <>in <em>mind?</em></>]} inView />
        </h2>
        <Reveal delay={0.15}><p className="contact-sub">I'm available for freelance work and internships. Tell me about your idea and I'll reply by email.</p></Reveal>
        <Reveal delay={0.25} className="contact-actions">
          <Magnetic><a className="btn btn-large" href={`mailto:${links.email}?subject=Project%20enquiry`}>Email me <Arrow /></a></Magnetic>
          <button className="copy" onClick={copy} type="button">{copied ? 'Copied ✓' : links.email}</button>
        </Reveal>
        <Reveal delay={0.35} className="socials">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="social">LinkedIn <Arrow size={15} /></a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="social">GitHub <Arrow size={15} /></a>
          <a href={`mailto:${links.email}`} className="social">Email <Arrow size={15} /></a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-big" aria-hidden="true">Amna Qasim</div>
      <div className="footer-row">
        <span>© {new Date().getFullYear()} Amna Qasim · Charsadda, Pakistan</span>
        <a href="#top" className="u-link">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }) }
    }
    document.addEventListener('click', onClick)
    return () => { cancelAnimationFrame(id); lenis.destroy(); document.removeEventListener('click', onClick) }
  }, [reduce])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="l" onDone={() => setLoading(false)} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
