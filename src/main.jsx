import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Play,
  Server,
  ShieldCheck,
  TerminalSquare,
  Wrench,
  X
} from 'lucide-react'
import './styles.css'

const profile = {
  email: 'bikashsah.dev@gmail.com',
  phone: '9771966891',
  github: 'https://github.com/bikashcode-dev',
  linkedin: 'https://www.linkedin.com/in/-bikash/',
  resumeFit: 'https://astounding-stardust-efd692.netlify.app/'
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
]

const skillGroups = [
  { title: 'Java & Programming', icon: Braces, value: 84, items: ['Java', 'Core Java', 'Java 8', 'JDBC', 'SQL', 'JavaScript', 'C++'] },
  { title: 'Spring Backend', icon: Server, value: 86, items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'REST APIs', 'JWT Auth', 'OTP Flow'] },
  { title: 'Web UI', icon: Code2, value: 70, items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'API Integration'] },
  { title: 'Databases', icon: Database, value: 76, items: ['MySQL', 'MongoDB', 'Schema Design', 'Query Basics'] },
  { title: 'Tools & Testing', icon: Wrench, value: 78, items: ['Git', 'GitHub', 'Maven', 'Postman', 'JUnit', 'SonarQube', 'VS Code', 'Render', 'Netlify'] }
]

const projects = [
  {
    name: 'QuickMail AI',
    type: 'Email Automation Extension',
    summary:
      'Backend service for an email automation workflow: OTP based login, JWT secured APIs, compose/reply endpoints, fallback handling for AI calls, and API testing through Postman.',
    features: ['OTP login flow', 'JWT secured routes', 'Compose/reply APIs', 'AI response fallback', 'MongoDB integration', 'Render deployment prep', 'Postman debugging'],
    stack: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT', 'MongoDB', 'Render'],
    liveUrl: '',
    githubUrl: profile.github,
    videoId: ''
  },
  {
    name: 'ResumeFit AI',
    type: 'Resume Review Platform',
    summary:
      'Resume analysis app built around job-description keywords, document parsing workflows, and a React interface connected to Spring Boot APIs.',
    features: ['ATS style checks', 'PDF/DOCX workflow', 'Keyword comparison', 'React screens', 'Backend API integration', 'Deployment workflow'],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'React.js', 'MongoDB', 'Netlify'],
    liveUrl: profile.resumeFit,
    githubUrl: profile.github,
    videoId: ''
  }
]

const techNotes = ['Java', 'Spring Boot', 'JWT', 'MongoDB', 'REST', 'React']
const profileImages = ['/profile-1.jpg', '/profile-2.jpg', '/profile-3.jpg']

function useActiveSection() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
    )

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return active
}

function Header() {
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <header className="site-header">
        <nav className="site-nav">
          <a href="#home" className="brand">
            Bikash Sah
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={`nav-link ${active === item.id ? 'nav-link-active' : ''}`}>
                {item.label}
              </a>
            ))}
          </div>
          <a className="btn btn-small header-mail" href={`mailto:${profile.email}`}>
            <Mail size={16} /> Email
          </a>
        </nav>
      </header>
    </>
  )
}

function TypingLine() {
  const lines = useMemo(() => ['Spring Boot APIs', 'JWT and OTP auth', 'MongoDB integration', 'React API integration'], [])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % lines.length), 2200)
    return () => window.clearInterval(timer)
  }, [lines.length])

  return (
    <div className="typing-shell">
      <TerminalSquare size={17} />
      <span className="text-muted">Current focus</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={lines[index]}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="typing-text"
        >
          {lines[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function ProfileCarousel() {
  const [active, setActive] = useState(0)
  const [failedImages, setFailedImages] = useState([])
  const visibleImages = profileImages.filter((image) => !failedImages.includes(image))

  useEffect(() => {
    if (visibleImages.length < 2) return undefined
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % visibleImages.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [visibleImages.length])

  function markFailed(image) {
    setFailedImages((current) => (current.includes(image) ? current : [...current, image]))
    setActive(0)
  }

  return (
    <div className="profile-card">
      <div className="profile-image-frame">
        {visibleImages.length > 0 ? (
          <AnimatePresence mode="wait">
            <motion.img
              key={visibleImages[active] || visibleImages[0]}
              src={visibleImages[active] || visibleImages[0]}
              alt="Bikash Sah"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55 }}
              onError={() => markFailed(visibleImages[active])}
            />
          </AnimatePresence>
        ) : (
          <div className="profile-fallback">
            <span>BS</span>
          </div>
        )}
      </div>
      <div className="profile-meta">
        <div>
          <strong>Bikash Sah</strong>
          <span>Java Backend Developer</span>
        </div>
        <div className="profile-dots" aria-hidden="true">
          {(visibleImages.length > 0 ? visibleImages : profileImages).map((image, index) => (
            <button
              key={image}
              className={index === active ? 'active' : ''}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show profile image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="section hero-section">
      <div className="hero-grid">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="hero-copy">
          <p className="eyebrow">Java backend developer</p>
          <h1>Bikash Sah</h1>
          <h2>Spring Boot APIs, authentication flows, and React-connected products.</h2>
          <p className="hero-summary">
            I build project-backed backend systems with clear API structure, database work, login/security flows, and deployment practice. My portfolio is focused on what I can explain, test, and improve.
          </p>
          <TypingLine />
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects <ArrowUpRight size={17} />
            </a>
            <a className="btn" href="/Bikash_Sah_Resume.pdf" download>
              Download Resume
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.12 }} className="hero-side">
          <ProfileCarousel />
          <div className="code-panel compact-code">
            <div className="window-dots"><span /><span /><span /></div>
            <pre>{`@RestController
@RequestMapping("/api/projects")
class ProjectController {

  @GetMapping("/bikash")
  DeveloperProfile profile() {
    return DeveloperProfile.of(
      "Java",
      "Spring Boot",
      "MongoDB",
      "JWT",
      "REST APIs"
    );
  }
}`}</pre>
          </div>
        </motion.div>
      </div>

      <div className="floating-tech" aria-hidden="true">
        {techNotes.map((item, index) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 0.66, y: [0, -10, 0] }}
            transition={{ duration: 4 + index * 0.25, repeat: Infinity, delay: index * 0.2 }}
            style={{ left: `${8 + index * 14}%`, top: `${24 + (index % 3) * 17}%` }}
          >
            {item}
          </motion.span>
        ))}
      </div>
    </section>
  )
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <motion.div className="section-title" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </motion.div>
  )
}

function About() {
  const points = ['Spring Boot APIs', 'JWT security', 'OTP login', 'JDBC + SQL', 'MongoDB basics', 'React integration', 'Render/Netlify deploy']

  return (
    <section id="about" className="section section-band">
      <SectionTitle eyebrow="About" title="Focused on backend work that can be tested and explained">
        BCA, Tula's Institute Dehradun, 2023-2026. Current CGPA: 7.1/10.
      </SectionTitle>
      <div className="about-layout">
        <motion.div className="content-card" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p>
            My work is centered on Java and Spring Boot: REST controllers, service layers, authentication, database operations, and API testing. I have also connected React screens with backend endpoints, which helps me understand how API decisions affect the user interface.
          </p>
          <p>
            I am looking for roles where I can keep building reliable backend features, write cleaner code, and learn from real engineering review.
          </p>
        </motion.div>
        <motion.div className="points-grid" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          {points.map((point) => <span key={point}><ShieldCheck size={16} />{point}</span>)}
        </motion.div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle eyebrow="Skills" title="Tools I use in project work">
        A practical view of the stack I have used while building APIs, auth flows, database features, and deployed web apps.
      </SectionTitle>
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon
          return (
            <motion.article
              key={group.title}
              className="skill-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <div className="skill-head">
                <span><Icon size={18} /></span>
                <h3>{group.title}</h3>
                <strong>{group.value}%</strong>
              </div>
              <div className="progress"><span style={{ width: `${group.value}%` }} /></div>
              <div className="tag-wrap">
                {group.items.map((item) => <span key={item} className="tag">{item}</span>)}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function VideoModal({ project, onClose }) {
  if (!project) return null
  const embedUrl = project.videoId ? `https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0` : ''

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="video-modal" initial={{ scale: 0.96, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 16 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close video">
          <X size={20} />
        </button>
        <div className="video-frame">
          {embedUrl ? (
            <iframe title={`${project.name} demo video`} src={embedUrl} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <div className="video-empty">
              <Play size={42} />
              <h3>{project.name} demo video</h3>
              <p>Add the YouTube video ID in `src/main.jsx` to play the demo here.</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ project, index, onVideo }) {
  return (
    <motion.article className="project-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
      <div className="project-visual">
        <div className="project-window">
          <div className="project-topbar"><span /><span /><span /></div>
          <div className="project-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <strong>{project.type}</strong>
        </div>
      </div>
      <div className="project-body">
        <p className="eyebrow">Project 0{index + 1}</p>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="feature-list">
          {project.features.map((feature) => <span key={feature}>{feature}</span>)}
        </div>
        <div className="tag-wrap">
          {project.stack.map((item) => <span key={item} className="tag tag-blue">{item}</span>)}
        </div>
        <div className="project-actions">
          {project.liveUrl ? (
            <a className="btn btn-small btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live Demo <ArrowUpRight size={15} />
            </a>
          ) : (
            <a className="btn btn-small btn-primary" href="#contact">
              Request Demo
            </a>
          )}
          <button className="btn btn-small youtube-btn" type="button" onClick={() => onVideo(project)}>
            <Play size={15} /> Demo Video
          </button>
          <a className="btn btn-small" href={project.githubUrl} target="_blank" rel="noreferrer">
            <Code2 size={15} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  )
}

function Projects() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section id="projects" className="section section-band">
      <SectionTitle eyebrow="Projects" title="Backend project work">
        Project cards focus on what was built: auth, APIs, data flow, testing, deployment steps, and frontend integration.
      </SectionTitle>
      <div className="projects-grid">
        {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} onVideo={setActiveVideo} />)}
      </div>
      <AnimatePresence>
        {activeVideo && <VideoModal project={activeVideo} onClose={() => setActiveVideo(null)} />}
      </AnimatePresence>
    </section>
  )
}

function ExperienceEducation() {
  const experience = [
    'Built Spring Boot APIs with controller, service, repository, and DTO structure',
    'Worked with JWT and OTP based login flows',
    'Worked with MongoDB in project data flow and kept SQL/JDBC as separate core Java practice',
    'Connected React pages with backend endpoints and tested request/response flow',
    'Used GitHub, Postman, JUnit, Render, and Netlify during project delivery'
  ]

  return (
    <section className="section two-column-section">
      <motion.div className="content-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow">Work Style</p>
        <h2>How I build</h2>
        <ul className="clean-list">
          {experience.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </motion.div>
      <motion.div className="content-card education-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>
        <p className="eyebrow">Education</p>
        <h2>BCA</h2>
        <div className="education-box">
          <strong>Tula's Institute, Dehradun</strong>
          <span><GraduationCap size={16} /> 2023 - 2026</span>
          <span><MapPin size={16} /> Dehradun</span>
          <span>CGPA: 7.1/10</span>
        </div>
      </motion.div>
    </section>
  )
}

function GithubSection() {
  const cards = [
    ['Repository profile', 'Project code, practice work, and ongoing updates.'],
    ['Main focus', 'Java, Spring Boot, REST APIs, React integration.'],
    ['Project habit', 'Small improvements, testing, deployment, and documentation.']
  ]

  return (
    <section className="section github-section">
      <SectionTitle eyebrow="GitHub" title="Code and project updates">
        Visit the profile for repositories and recent work.
      </SectionTitle>
      <div className="github-layout">
        <a className="github-feature" href={profile.github} target="_blank" rel="noreferrer">
          <Code2 size={26} />
          <div>
            <strong>github.com/bikashcode-dev</strong>
            <span>Open GitHub profile <ArrowUpRight size={15} /></span>
          </div>
        </a>
        <div className="stats-grid">
          {cards.map(([title, text]) => (
            <motion.div key={title} className="stat-card" whileHover={{ y: -4 }}>
              <strong>{title}</strong>
              <span>{text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [toast, setToast] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setToast('Message noted. For real delivery, connect this form with EmailJS, Formspree, or a Spring Boot mail API.')
    event.currentTarget.reset()
    window.setTimeout(() => setToast(''), 4200)
  }

  return (
    <section id="contact" className="section section-band">
      <SectionTitle eyebrow="Contact" title="Let’s talk about Java backend work">
        Direct contact details are included so a recruiter can reach out without searching.
      </SectionTitle>
      <div className="contact-layout">
        <motion.form className="contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <label>Name<input required name="name" placeholder="Your name" /></label>
          <label>Email<input required type="email" name="email" placeholder="you@example.com" /></label>
          <label>Message<textarea required name="message" rows="5" placeholder="Write your message" /></label>
          <button className="btn btn-primary" type="submit">Send Message</button>
        </motion.form>
        <motion.div className="content-card contact-card" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h3>Contact Details</h3>
          <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
          <a href={`tel:${profile.phone}`}><Phone size={17} /> {profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={17} /> LinkedIn</a>
          <p>Available for Java backend, Spring Boot, and full stack project roles.</p>
        </motion.div>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>Bikash Sah - Java Backend Developer</span>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceEducation />
        <GithubSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
