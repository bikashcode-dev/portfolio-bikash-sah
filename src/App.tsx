import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Database, Layers3, Sparkles, Terminal, Cpu,
  Braces, ExternalLink
} from "lucide-react";

const profile = {
  name: "Bikash Sah",
  role: "Java Backend Developer",
  email: "bikashcod@gmail.com",
  github: "https://github.com/bikashcode-dev",
  linkedin: "https://www.linkedin.com/in/-bikash/",
  resume: "/Bikash_Sah_Resume.pdf"
};

const projects = [
  {
    id: "insightiq", number: "01", name: "InsightIQ",
    category: "Data", kind: "Universal CSV analytics platform",
    description: "An analytics workspace designed to accept different CSV datasets, process them through a Python data layer, and turn raw rows into useful visual insights.",
    stack: ["Spring Boot", "Python", "Pandas", "Plotly", "Streamlit"],
    status: "IN DEVELOPMENT", art: "insight",
    links: [
      { label: "Backend", url: "https://github.com/bikashcode-dev/InsightIq-Application-Backend" },
      { label: "Analytics", url: "https://github.com/bikashcode-dev/InsightIq-Application-Python" }
    ]
  },
  {
    id: "energy", number: "02", name: "Home Energy Tracker",
    category: "Backend", kind: "IoT · Event-driven architecture",
    description: "A backend architecture exploration for ingesting device usage events, processing streams with Kafka, and powering monitoring and alert workflows.",
    stack: ["Java", "Spring Boot", "Kafka", "TimescaleDB", "InfluxDB"],
    status: "IN DEVELOPMENT", art: "energy",
    links: [{ label: "GitHub repository", url: "https://github.com/bikashcode-dev/home-energy-tracker-iot" }]
  },
  {
    id: "quickmail", number: "03", name: "QuickMail AI",
    category: "AI", kind: "AI-powered email assistant",
    description: "A Chrome extension backed by Spring Boot, OTP sign-in, MongoDB, and multiple AI-provider fallbacks to help draft and rewrite email replies.",
    stack: ["Spring Boot", "Spring Security", "MongoDB", "REST API", "Chrome Extension"],
    status: "BUILT", art: "mail",
    links: [
      { label: "Backend", url: "https://github.com/bikashcode-dev/quickmail-AI-backend" },
      { label: "Frontend", url: "https://github.com/bikashcode-dev/quickmail-AI-frontend" },
      { label: "Live backend", url: "https://quickmail-8wpj.onrender.com" }
    ]
  },
  {
    id: "resumefit", number: "04", name: "ResumeFit AI",
    category: "AI", kind: "Resume · Job description matching",
    description: "A resume analysis workflow that compares a resume with a job description, highlights matching and missing skills, and suggests focused improvements.",
    stack: ["React", "Vite", "Spring Boot", "REST API", "DOCX", "PDF"],
    status: "BUILT", art: "resume",
    links: [
      { label: "Backend", url: "https://github.com/bikashcode-dev/ResumeFit-Backend" },
      { label: "Frontend", url: "https://github.com/bikashcode-dev/ResumeFit-fronted" },
      { label: "Live app", url: "https://ai-resume-builder-cv-match.netlify.app/" }
    ]
  },
  {
    id: "acadify", number: "05", name: "Acadify LMS",
    category: "Backend", kind: "Learning management system",
    description: "A learning-platform project with separate backend and frontend codebases.",
    stack: ["Java", "Backend development", "Frontend integration"],
    status: "PROJECT", art: "acadify",
    links: [
      { label: "Backend", url: "https://github.com/bikashcode-dev/Acadify-lms-backend" },
      { label: "Frontend", url: "https://github.com/bikashcode-dev/Acadify-lms-frotend" }
    ]
  },
  {
    id: "railway", number: "06", name: "Railway Ticket Booking",
    category: "Backend", kind: "Java console application",
    description: "A Java console project exploring the core flow of a railway ticket booking system and object-oriented programming.",
    stack: ["Java", "OOP", "Console application"],
    status: "PROJECT", art: "railway",
    links: [{ label: "GitHub repository", url: "https://github.com/bikashcode-dev/Railway-Ticket-Booking-conasol-application" }]
  }
];

const filters = ["All", "Backend", "AI", "Data"];

const skillGroups = [
  {
    icon: Code2, title: "Backend foundations", note: "Core focus",
    skills: ["Java", "Java 8", "Spring Boot", "Spring MVC", "REST APIs", "JDBC"]
  },
  {
    icon: Database, title: "Data & persistence", note: "Building with data",
    skills: ["SQL", "MySQL", "MongoDB", "JPA / Hibernate"]
  },
  {
    icon: Layers3, title: "Security & quality", note: "Application essentials",
    skills: ["Spring Security", "JUnit", "Maven", "Postman", "Git", "GitHub"]
  },
  {
    icon: Cpu, title: "Currently exploring", note: "Learning in progress",
    skills: ["Kafka", "Microservices", "Advanced system design"]
  }
];

function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-label="Illustration of a developer's creative workspace" role="img">
      <div className="art-sun" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-star star-one">✳</div>
      <div className="art-star star-two">✦</div>
      <div className="art-label label-top">IDEAS IN / PRODUCTS OUT</div>
      <div className="art-window">
        <div className="window-bar"><i /><i /><i /><span>backend.java</span></div>
        <div className="code-lines">
          <span className="code-muted">01</span><b>public class</b> <em>Builder</em> {"{"}
          <span className="code-muted">02</span><strong>  String</strong> focus = <i>"backend"</i>;
          <span className="code-muted">03</span><strong>  void</strong> build() {"{"}
          <span className="code-muted">04</span>    shipUsefulThings();
          <span className="code-muted">05</span>  {"}"}
          <span className="code-muted">06</span>{"}"}
        </div>
      </div>
      <div className="art-server">
        <div className="server-top" />
        <div className="server-face"><span /><span /><span /></div>
        <div className="server-face lower"><span /><span /><span /></div>
      </div>
      <div className="art-plant"><i /><i /><i /><b /></div>
      <div className="art-capsule"><span>BS</span><small>BUILD / SHIP</small></div>
      <div className="art-ground" />
      <div className="art-label label-bottom">A LITTLE CURIOSITY GOES A LONG WAY ↗</div>
    </div>
  );
}

function ProjectArtwork({ art }: { art: string }) {
  return (
    <div className={"project-art project-art-" + art}>
      <div className="art-grid" />
      {art === "insight" && <><div className="chart-bars"><i /><i /><i /><i /><i /><i /></div><div className="chart-card"><span>DATA / 001</span><b>↗ 24.8%</b><small>INSIGHT FOUND</small></div><div className="art-orb" /></>}
      {art === "energy" && <><div className="energy-ring ring-a" /><div className="energy-ring ring-b" /><div className="energy-core"><Cpu size={34} /></div><div className="energy-node node-a" /><div className="energy-node node-b" /><div className="energy-node node-c" /></>}
      {art === "mail" && <><div className="mail-paper"><span /><span /><span /><b>↗</b></div><div className="mail-bubble"><Sparkles size={20} /></div></>}
      {art === "resume" && <><div className="resume-sheet"><b>CV.</b><i /><i /><i /><i /><span>AI MATCH</span></div><div className="resume-check">✓</div></>}
      {art === "acadify" && <><div className="book book-back" /><div className="book book-front"><span>LEARN</span><b>01</b></div><div className="acad-star">✳</div></>}
      {art === "railway" && <><div className="rail-track"><i /><i /><i /><i /><i /></div><div className="rail-train"><span /><span /><span /></div><div className="rail-signal">GO</div></>}
      <span className="project-art-index">B / {art.toUpperCase()}</span>
    </div>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [surprise, setSurprise] = useState<string | null>(null);

  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "All" || project.category === activeFilter),
    [activeFilter]
  );
  const surpriseProject = projects.find((project) => project.id === surprise);

  const pickSurprise = () => {
    const currentIndex = projects.findIndex((project) => project.id === surprise);
    const nextProject = projects[(currentIndex + 2) % projects.length];
    setSurprise(nextProject.id);
    setActiveFilter("All");
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Bikash Sah home">
          <span className="brand-mark">b.</span><span>BIKASH SAH<span className="brand-dot">®</span></span>
        </a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Projects <span>06</span></a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href={"mailto:" + profile.email}>Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
            <span className="availability-dot" /> OPEN TO OPPORTUNITIES <span className="availability-divider">/</span> DELHI NCR · REMOTE
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .08 }}>
            I build the<br /><span>systems</span> behind<br />the screen<span className="hero-period">.</span>
          </motion.h1>
          <motion.p className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .2 }}>
            Hey, I'm <strong>Bikash</strong> — a Java Backend Developer turning ideas into useful products with clean APIs, thoughtful data flows and a little curiosity.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .3 }}>
            <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
            <a className="text-action" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub profile <ArrowUpRight size={14} /></a>
          </motion.div>
          <div className="hero-footnote"><span>JAVA</span><i /> <span>SPRING BOOT</span><i /> <span>REST API</span><i /> <span>SQL</span></div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, rotate: 1 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }}>
          <HeroArtwork />
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        <div className="hero-index">PORTFOLIO / 2026</div>
      </section>

      <div className="ticker" aria-label="Technologies">
        <div className="ticker-track">
          {["JAVA", "SPRING BOOT", "REST APIS", "SQL", "MONGODB", "SPRING SECURITY", "GIT & GITHUB", "JAVA", "SPRING BOOT", "REST APIS", "SQL", "MONGODB", "SPRING SECURITY", "GIT & GITHUB"].map((item, index) => <span key={item + index}>{item}<b>✳</b></span>)}
        </div>
      </div>

      <section className="about section-wrap section-space" id="about">
        <div className="section-kicker"><span>01 / A LITTLE ABOUT ME</span><i /></div>
        <div className="about-layout">
          <h2>Curious by nature.<br /><em>Backend by choice.</em></h2>
          <div className="about-copy">
            <p className="about-lead">I enjoy understanding what happens behind the interface — how requests move, how data is stored, and how separate parts become one useful product.</p>
            <p>My focus is Java and the Spring ecosystem. I build REST APIs, connect databases, work through authentication flows and learn by turning ideas into working projects. I care about readable code, practical problem-solving and understanding the trade-offs behind a design.</p>
            <div className="about-signoff"><span>BASED IN INDIA</span><span>BUILDING WITH PURPOSE ↗</span></div>
          </div>
        </div>
        <div className="about-stamp"><span>BS</span><small>BUILD<br />SOMETHING</small></div>
      </section>

      <section className="stack-section section-wrap section-space" id="stack">
        <div className="section-kicker"><span>02 / THE TOOLBOX</span><i /></div>
        <div className="section-heading-row">
          <h2>The tools I use<br /><em>to make things work.</em></h2>
          <p>Honest about what I know, what I use in projects, and what I'm learning next.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .5, delay: index * .06 }}>
                <div className="skill-card-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.5} /></div>
                <h3>{group.title}</h3><p>{group.note}</p>
                <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="work-section section-wrap section-space" id="work">
        <div className="section-kicker"><span>03 / SELECTED BUILDS</span><i /></div>
        <div className="section-heading-row work-heading">
          <h2>Things I've<br /><em>put into the world.</em></h2>
          <div className="work-tools">
            <p>Small experiments, practical builds and products in progress.</p>
            <button className="surprise-button" onClick={pickSurprise}><Sparkles size={15} /> Pick one for me</button>
          </div>
        </div>
        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}<span>{filter === "All" ? projects.length : projects.filter((project) => project.category === filter).length}</span></button>)}
          </div>
          <span className="project-count">SHOWING {String(visibleProjects.length).padStart(2, "0")} / 06</span>
        </div>
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article className={surprise === project.id ? "project-card project-highlight" : "project-card"} key={project.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: .35 }}>
                <ProjectArtwork art={project.art} />
                <div className="project-card-body">
                  <div className="project-meta"><span>{project.number} / {project.category.toUpperCase()}</span><span className="project-status">{project.status}</span></div>
                  <h3>{project.name}</h3><p className="project-kind">{project.kind}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-card-links">
                    {project.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={14} /></a>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {surpriseProject && <p className="surprise-note">THE MACHINE PICKED: <strong>{surpriseProject.name}</strong> — explore the build above.</p>}
        <div className="work-footnote"><span>MORE BUILDS WILL FIND THEIR WAY HERE.</span><span>MADE WITH JAVA, CURIOSITY & COFFEE ✳</span></div>
      </section>

      <section className="contact-section section-wrap section-space" id="contact">
        <div className="contact-topline"><span>04 / YOUR TURN</span><span>INDEPENDENTLY BUILT · ALWAYS LEARNING</span></div>
        <div className="contact-main">
          <div><p className="contact-eyebrow">HAVE SOMETHING INTERESTING IN MIND?</p><h2>Let's make<br /><em>it work.</em></h2></div>
          <div className="contact-side"><p>Looking for a junior Java Backend / Full Stack opportunity, a good engineering problem, or a chance to build something useful together?</p><a className="button button-light" href={"mailto:" + profile.email}>Say hello <ArrowUpRight size={17} /></a></div>
        </div>
        <div className="contact-bottom">
          <a className="contact-email" href={"mailto:" + profile.email}>{profile.email} <ArrowUpRight size={17} /></a>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={profile.resume} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Resume PDF</a>
          </div>
        </div>
        <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">b.</span><span>BIKASH SAH<span className="brand-dot">®</span></span></a><span>DESIGNED TO FEEL LIKE ME. BUILT TO WORK.</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 BIKASH SAH</span></footer>
      </section>
    </main>
  );
}
