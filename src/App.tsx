import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Howl } from 'howler'
import { ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Github, Linkedin, Mail, MapPin, Menu, Music2, Pause, Route, Volume2, VolumeX, X } from 'lucide-react'
import StationScene from './StationScene'

const profile = {
  name: 'Bikash Sah',
  role: 'Java Backend Developer',
  email: 'bikashcod@gmail.com',
  github: 'https://github.com/bikashcode-dev',
  linkedin: 'https://www.linkedin.com/in/-bikash/',
  resume: '/Bikash_Sah_Resume.pdf'
}
const stations = [
  { id:'arrival', number:'00', name:'Arrival', short:'Welcome aboard', title:'Every journey starts somewhere.', kicker:'PLATFORM 01 · THE NEXT STOP IS YOURS' },
  { id:'identity', number:'01', name:'The Developer', short:'Meet the engineer', title:'I build backend systems that move ideas forward.', kicker:'PASSENGER PROFILE' },
  { id:'skills', number:'02', name:'Tech Depot', short:'Tools & technologies', title:'The tools behind the journey.', kicker:'TECHNICAL SKILLS' },
  { id:'projects', number:'03', name:'Project Yard', short:'Selected engineering work', title:'Built, tested and improved through projects.', kicker:'PROJECT SHOWCASE' },
  { id:'landscape', number:'04', name:'The Route', short:'How I think & build', title:'Good engineering is a journey of continuous improvement.', kicker:'ENGINEERING MINDSET' },
  { id:'resume', number:'05', name:'Career Terminal', short:'Resume & profiles', title:'Everything a recruiter needs, one stop away.', kicker:'CAREER DOCUMENTS' },
  { id:'contact', number:'06', name:'Destination', short:'Let’s connect', title:'Let’s build something useful together.', kicker:'FINAL DESTINATION' }
]
const skillGroups = [
  { title:'Backend engineering', items:['Java','Java 8','Spring Boot','Spring MVC','Spring Security','REST APIs','JDBC','JPA / Hibernate'] },
  { title:'Data & messaging', items:['MySQL','PostgreSQL','MongoDB','Kafka','SQL'] },
  { title:'Tools & quality', items:['Git','GitHub','Maven','Postman','JUnit','SonarQube','IntelliJ IDEA'] },
  { title:'Frontend integration', items:['HTML','CSS','JavaScript','React','API integration'] }
]
const projects = [
  { code:'P-01', name:'InsightIQ', type:'Universal CSV Analytics Platform', status:'IN DEVELOPMENT', summary:'A data analysis product designed to accept different CSV datasets, process data through a Python analytics layer and turn results into interactive insights.', stack:['Spring Boot','Python','Pandas','Plotly','Streamlit','MySQL'], links:[['Backend','https://github.com/bikashcode-dev/InsightIq-Application-Backend'],['Python analytics','https://github.com/bikashcode-dev/InsightIq-Application-Python']] },
  { code:'P-02', name:'Home Energy Tracking', type:'IoT & Event-Driven Monitoring', status:'IN DEVELOPMENT', summary:'An event-driven architecture concept for ingesting energy usage from connected devices, processing events through Kafka and powering usage insights and alerts.', stack:['Java','Spring Boot','Kafka','TimescaleDB','InfluxDB','Redis'], links:[['GitHub repository','https://github.com/bikashcode-dev/home-energy-tracker-iot']] },
  { code:'P-03', name:'QuickMail AI', type:'AI Email Assistant', status:'PROJECT', summary:'An email assistant with OTP-based sign-in, a Spring Boot backend, MongoDB persistence and multiple AI-provider fallback support for drafting and rewriting email responses.', stack:['Spring Boot','Spring Security','MongoDB','REST APIs','React','Chrome Extension'], links:[['Backend','https://github.com/bikashcode-dev/quickmail-AI-backend'],['Frontend','https://github.com/bikashcode-dev/quickmail-AI-frontend'],['Backend demo','https://quickmail-8wpj.onrender.com']] },
  { code:'P-04', name:'ResumeFit AI', type:'Resume & Job Description Matching', status:'PROJECT', summary:'A resume analysis workflow that compares a resume with a job description, identifies matching and missing skills, and suggests improvements with document processing.', stack:['React','Vite','Spring Boot','REST APIs','DOCX','PDF'], links:[['Backend','https://github.com/bikashcode-dev/ResumeFit-Backend'],['Frontend','https://github.com/bikashcode-dev/ResumeFit-fronted'],['Live app','https://ai-resume-builder-cv-match.netlify.app/']] },
  { code:'P-05', name:'Acadify LMS', type:'Learning Management System', status:'PROJECT', summary:'A learning platform project with separate backend and frontend repositories.', stack:['Backend development','Frontend integration'], links:[['Backend','https://github.com/bikashcode-dev/Acadify-lms-backend'],['Frontend','https://github.com/bikashcode-dev/Acadify-lms-frotend']] },
  { code:'P-06', name:'Railway Ticket Booking', type:'Java Console Application', status:'PROJECT', summary:'A Java-based console application exploring the core flow of a railway ticket booking system.', stack:['Java','OOP','Console application'], links:[['GitHub repository','https://github.com/bikashcode-dev/Railway-Ticket-Booking-conasol-application']] }
]

export default function App() {
  const [started,setStarted] = useState(false)
  const [stationIndex,setStationIndex] = useState(0)
  const [menuOpen,setMenuOpen] = useState(false)
  const [musicOn,setMusicOn] = useState(false)
  const [volume,setVolume] = useState(0.28)
  const [toast,setToast] = useState('')
  const audioRef = useRef<Howl|null>(null)
  const wheelLock = useRef(false)
  const current = stations[stationIndex]
  const progress = stationIndex / (stations.length - 1)

  useEffect(() => {
    const sound = new Howl({ src:['/audio/railway-ambience.mp3'], html5:true, loop:true, volume })
    audioRef.current = sound
    return () => { sound.unload(); audioRef.current = null }
  }, [])
  useEffect(() => { audioRef.current?.volume(volume) }, [volume])

  const goTo = useCallback((index:number) => {
    const nextIndex = Math.max(0,Math.min(stations.length - 1,index))
    setStationIndex(nextIndex)
    if (nextIndex > 0) setStarted(true)
    setMenuOpen(false)
  }, [])
  const next = useCallback(() => goTo(stationIndex + 1),[goTo,stationIndex])
  const previous = useCallback(() => goTo(stationIndex - 1),[goTo,stationIndex])

  useEffect(() => {
    if (!started) return
    let resetTimer:number|undefined
    const onWheel = (event:WheelEvent) => {
      event.preventDefault()
      if (wheelLock.current || Math.abs(event.deltaY) < 8) return
      wheelLock.current = true
      if (event.deltaY > 0) next(); else previous()
      resetTimer = window.setTimeout(() => { wheelLock.current = false },950)
    }
    const onKey = (event:KeyboardEvent) => {
      if (['ArrowDown','PageDown',' '].includes(event.key)) { event.preventDefault(); next() }
      if (['ArrowUp','PageUp'].includes(event.key)) { event.preventDefault(); previous() }
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('wheel',onWheel,{passive:false})
    window.addEventListener('keydown',onKey)
    return () => { window.removeEventListener('wheel',onWheel); window.removeEventListener('keydown',onKey); if(resetTimer) window.clearTimeout(resetTimer) }
  },[started,next,previous])

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (musicOn) { audioRef.current.pause(); setMusicOn(false); return }
    audioRef.current.play(); setMusicOn(true)
    setToast('Add your own MP3 at public/audio/railway-ambience.mp3 to enable the soundtrack.')
  }
  const begin = () => { setStarted(true); setStationIndex(1) }
  const stationDots = useMemo(() => stations.map((station,i) => ({...station,active:i===stationIndex})),[stationIndex])

  return <main className="experience-shell">
    <div className="scene-layer"><StationScene progress={progress}/></div><div className="scene-vignette"/>
    <header className="topbar">
      <a className="wordmark" href="#arrival" onClick={e=>{e.preventDefault();setStarted(false);setStationIndex(0)}}><span className="wordmark-mark">BX</span><span>BIKASH <b>EXPRESS</b></span></a>
      <div className="topbar-center"><span className="live-dot"/> INTERACTIVE DEVELOPER PORTFOLIO <span className="topbar-divider">/</span> INDIA</div>
      <div className="topbar-actions"><button className="icon-button" onClick={toggleMusic} aria-label="Toggle music">{musicOn?<Pause size={16}/>:<Music2 size={16}/>}</button><button className="icon-button" onClick={()=>setMenuOpen(true)} aria-label="Open station directory"><Menu size={18}/></button></div>
    </header>
    <div className="scene-hud"><div className="hud-line"><span>ROUTE 001</span><span>DELHI · INDIA</span></div><div className="hud-coordinates"><span>BX / 0{stationIndex+1}</span><span>{String(Math.round(progress*100)).padStart(2,'0')}% JOURNEY</span></div><div className="hud-progress"><span style={{width:(progress*100)+'%'}}/></div></div>

    {!started ? <section className="arrival-screen">
      <motion.div className="arrival-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:1}}>
        <p className="eyebrow"><span className="eyebrow-rule"/> PLATFORM 01 · THE NEXT STOP IS YOURS</p>
        <h1>Every journey<br/><em>starts somewhere.</em></h1>
        <p className="arrival-description">Step into my world of backend engineering, products and ideas. Take a seat — I’ll show you what I’ve been building.</p>
        <button className="board-button" onClick={begin}><span>ENTER THE JOURNEY</span><ArrowRight size={18}/></button>
        <div className="arrival-foot"><span><MapPin size={13}/> NEW DELHI · INDIA</span><span>TRAIN NO. BX-001</span></div>
      </motion.div>
      <div className="arrival-side-note"><span>01</span><i/> SCROLL TO TRAVEL</div><div className="arrival-ticket"><span>ONE WAY</span><b>BIKASH<br/>EXPRESS</b><small>CAREER JOURNEY / 2026</small></div>
    </section> : <AnimatePresence mode="wait"><motion.section key={current.id} className="station-content" initial={{opacity:0,y:24,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-16,filter:'blur(5px)'}} transition={{duration:.65,ease:[.22,1,.36,1]}}>
      <div className="station-heading"><p className="eyebrow"><span className="eyebrow-rule"/>{current.kicker}</p><div className="station-number">{current.number} <span>/ 06</span></div><h1>{current.title}</h1></div>
      {current.id==='identity' && <div className="identity-panel glass-panel"><div className="identity-monogram">BS<span>•</span></div><div><p className="eyebrow">PASSENGER / SOFTWARE ENGINEER</p><h2>{profile.name}</h2><p className="identity-role">{profile.role}</p><p className="panel-copy">I build Java and Spring Boot applications, design REST APIs, work with databases and connect backend services to real product experiences. I enjoy understanding how systems work end to end.</p><div className="identity-meta"><span><MapPin size={14}/> India</span><span>Open to opportunities</span></div></div></div>}
      {current.id==='skills' && <div className="skills-manifest">{skillGroups.map((group,i)=><article className="glass-panel skill-manifest-card" key={group.title}><div className="manifest-index">0{i+1}</div><h3>{group.title}</h3><div className="manifest-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>)}<p className="skills-note">Skills are presented by practical project use and current learning focus — not self-assigned percentage scores.</p></div>}
      {current.id==='projects' && <div className="project-manifest">{projects.map(project=><article className="glass-panel project-manifest-card" key={project.code}><div className="project-card-top"><span>{project.code} / {project.type}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.summary}</p><div className="manifest-tags">{project.stack.map(item=><span key={item}>{item}</span>)}</div><div className="project-links">{project.links.map(link=><a href={link[1]} key={link[1]} target="_blank" rel="noreferrer">{link[0]} <ArrowUpRight size={13}/></a>)}</div></article>)}</div>}
      {current.id==='landscape' && <div className="landscape-panel glass-panel"><div className="landscape-orbit"><Route size={38}/><span>BUILD → TEST → LEARN → IMPROVE</span></div><div><h2>Engineering is more than writing code.</h2><p>I focus on understanding the problem, designing a clear API and data flow, testing edge cases, and making the system easier to maintain. I prefer explaining trade-offs honestly over listing tools I haven’t used in production.</p><div className="landscape-pill-row"><span>Problem solving</span><span>API design</span><span>Debugging</span><span>Continuous learning</span></div></div></div>}
      {current.id==='resume' && <div className="resume-panel glass-panel"><div className="resume-stamp">CV<br/><span>2026</span></div><div><p className="eyebrow">DIGITAL CAREER FILE</p><h2>Bikash Sah — Java Backend Developer</h2><p className="panel-copy">A concise overview of my education, technical skills, projects and contact details.</p><div className="resume-actions"><a className="board-button" href={profile.resume} target="_blank" rel="noreferrer">OPEN RESUME <ArrowUpRight size={16}/></a><a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a></div><small className="resume-hint">Place your latest PDF at public/Bikash_Sah_Resume.pdf before publishing.</small></div></div>}
      {current.id==='contact' && <div className="contact-panel glass-panel"><div><p className="eyebrow">NOW BOARDING / COLLABORATION</p><h2>Have a role or a problem worth solving?</h2><p className="panel-copy">I’m interested in Java Backend, Spring Boot and entry-level full-stack opportunities.</p><a className="board-button" href={'mailto:'+profile.email}>LET’S TALK <Mail size={16}/></a></div><div className="contact-links"><a href={'mailto:'+profile.email}><Mail size={17}/> {profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn profile</a></div></div>}
    </motion.section></AnimatePresence>}

    <aside className="station-rail" aria-label="Journey stations">{stationDots.map((station,i)=><button key={station.id} className={station.active?'station-dot active':'station-dot'} onClick={()=>goTo(i)} title={station.name} aria-label={'Go to '+station.name}><span>{station.number}</span></button>)}</aside>
    <footer className="journey-footer"><div className="footer-station"><span className="footer-overline">CURRENT STATION</span><b>{started?current.name:'Platform 01'}</b><small>{started?current.short:'Welcome aboard'}</small></div><div className="journey-controls"><button className="control-button" onClick={previous} disabled={!started||stationIndex===0}><ArrowLeft size={17}/></button><div className="control-hint"><span>SCROLL / MOUSE WHEEL</span><small>OR USE ARROW KEYS TO TRAVEL</small></div><button className="control-button control-next" onClick={started?next:begin}><ArrowRight size={17}/></button></div><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><button onClick={toggleMusic} aria-label="Toggle soundtrack">{musicOn?<Volume2 size={17}/>:<VolumeX size={17}/>}</button></div></footer>
    <AnimatePresence>{menuOpen&&<motion.div className="directory-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setMenuOpen(false)}><motion.aside className="directory-panel" initial={{x:40,opacity:0}} animate={{x:0,opacity:1}} exit={{x:40,opacity:0}} onClick={e=>e.stopPropagation()}><div className="directory-head"><div><p className="eyebrow">BIKASH EXPRESS / ROUTE MAP</p><h2>Choose your stop.</h2></div><button className="icon-button" onClick={()=>setMenuOpen(false)}><X size={18}/></button></div>{stations.map((station,i)=><button key={station.id} className="directory-stop" onClick={()=>goTo(i)}><span>{station.number}</span><div><b>{station.name}</b><small>{station.short}</small></div><ArrowUpRight size={16}/></button>)}</motion.aside></motion.div>}</AnimatePresence>
    <div className="sound-control"><AudioLines size={14}/><span>{musicOn?'ONBOARD AUDIO':'SOUND OFF'}</span><input aria-label="Music volume" type="range" min="0" max="1" step=".01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></div>
    <AnimatePresence>{toast&&<motion.div className="toast-message" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}}>{toast}<button onClick={()=>setToast('')}><X size={14}/></button></motion.div>}</AnimatePresence>
    <div className="mobile-hint">↑ Swipe up to travel</div>
  </main>
}