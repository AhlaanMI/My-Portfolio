import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiCompass,
  FiExternalLink,
  FiGithub,
  FiGlobe,
  FiHeart,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMessageCircle,
  FiMonitor,
  FiSend,
  FiServer,
  FiX,
  FiZap,
} from "react-icons/fi";
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPhp,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVisualstudiocode,
} from "react-icons/si";
import { site } from "../data/site";
import { experienceData } from "../data/experience";
import { projectsData } from "../data/projects";

const publicUrl = (path) => /^https?:\/\//.test(path) ? path : `${process.env.PUBLIC_URL || ""}${path}`;
const bookingUrl = "https://calendar.app.google/Wnz4SCiTsKBWWmFV6";

function playPopSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(260, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(620, context.currentTime + 0.08);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.06, context.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.1);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.1);
  oscillator.addEventListener("ended", () => context.close());
}

function GoogleMeetIcon() {
  return (
    <svg className="google-meet-icon" viewBox="0 0 32 24" aria-hidden="true">
      <rect x="1" y="1" width="21" height="22" rx="5" fill="#00AC47" />
      <path d="M22 8.2 30 4v16l-8-4.2V8.2Z" fill="#00832D" />
      <path d="M1 6c0-2.76 2.24-5 5-5h10l-6 7H1V6Z" fill="#2684FC" />
      <path d="M1 18h9l6 5H6a5 5 0 0 1-5-5Z" fill="#FFBA00" />
      <path d="M22 8.2 30 4v7l-8 4.2V8.2Z" fill="#EA4335" />
    </svg>
  );
}

const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Beyond Code", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-70px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({ eyebrow, title, description }) {
  return (
    <div className="section-intro">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PillLink({ children, href, dark = false, external = false }) {
  return (
    <a className={`pill-link${dark ? " pill-link--dark" : ""}`} href={href} target={external ? "_blank" : undefined} rel="noreferrer">
      {children}
      <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">A</span>
          <span>Ahlaan.</span>
        </a>
        <div className={`nav-links${open ? " nav-links--open" : ""}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => { playPopSound(); setOpen(false); }}>{item.label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="icon-button" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" onClick={playPopSound}><FiGithub /></a>
          <a className="resume-button" href="#contact" onClick={playPopSound}>Resume <FiArrowUpRight /></a>
        </div>
        <button className="menu-button" type="button" onClick={() => { playPopSound(); setOpen(!open); }} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  const roles = [
    { label: "AI-Assisted Builder", icon: FiCode, tone: "cream", description: <>Building thoughtful products with <strong>AI-assisted workflows</strong> from idea to launch.</> },
    { label: "Product Designer", icon: FiCompass, tone: "blue", description: <>Shaping <strong>clear interfaces</strong> and useful experiences around real people.</> },
    { label: "Content Creator", icon: FiMessageCircle, tone: "lavender", description: <>Sharing <strong>ideas and experiments</strong>, plus lessons from the work behind the screen.</> },
  ];
  const [activeRole, setActiveRole] = useState(0);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      setEyePosition({ x: Math.max(-13, Math.min(13, x * 13)), y: Math.max(-9, Math.min(9, y * 9)) });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useEffect(() => {
    const roleTimer = window.setInterval(() => {
      setActiveRole((currentRole) => (currentRole + 1) % roles.length);
    }, 3500);
    return () => window.clearInterval(roleTimer);
  }, [roles.length]);

  const visibleRoles = [-1, 0, 1].map((offset) => roles[(activeRole + offset + roles.length) % roles.length]);
  return (
    <section id="home" className="hero section-white">
      <div className="hero-inner page-width">
        <Reveal className="hero-copy">
          <p className="hello"><span aria-hidden="true">👋</span> Hello</p>
          <h1>I&apos;m <span>Ahlaan</span></h1>
          <div className="hero-role-picker" aria-label="Choose a role">
            {visibleRoles.map((role, index) => {
              const Icon = role.icon;
              const isActive = index === 1;
              return (
                <button
                  key={role.label}
                  type="button"
                  className={`role-option role-option--${role.tone}${isActive ? " is-active" : ""}`}
                  onClick={() => { playPopSound(); setActiveRole(roles.findIndex((item) => item.label === role.label)); }}
                  aria-label={role.label}
                  aria-pressed={isActive}
                >
                  <Icon />
                  {isActive && <span>{role.label}</span>}
                </button>
              );
            })}
          </div>
          <p className="hero-lede">{roles[activeRole].description}<span className="hero-description-icon" aria-hidden="true"><FiZap /></span></p>
          <div className="hero-actions">
            <a className="primary-button" href={bookingUrl} target="_blank" rel="noreferrer"><GoogleMeetIcon /> Book a Free Meeting <FiArrowUpRight /></a>
          </div>
        </Reveal>
        <Reveal className="hero-portrait" delay={0.12}>
          <div className="hero-eye hero-eye--left"><div className="hero-eye-ball" style={{ transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)` }}><span /></div></div>
          <div className="hero-eye hero-eye--right"><div className="hero-eye-ball" style={{ transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)` }}><span /></div></div>
        </Reveal>
      </div>
    </section>
  );
}

const experienceFilters = ["All", "Engineering", "Product", "Marketing"];

function ExperienceCard({ item, filter }) {
  const filterMap = { Engineering: ["IT Starter (Pvt) Ltd.", "Gamage Recruiters"], Product: ["Flowstack"], Marketing: ["Flowstack"] };
  if (filter !== "All" && !filterMap[filter]?.includes(item.company)) return null;
  const role = item.roles[0];
  const isFlowstack = item.company === "Flowstack";
  return (
    <article className="experience-card">
      <div className="card-topline">
        <div className="company-lockup">
          <span className={`company-logo company-logo--${item.id}`}><FiBriefcase /></span>
          <div><h3>{item.company}</h3><p>{item.location}</p></div>
        </div>
        <span className="card-period">{item.overall}</span>
      </div>
      <h4>{role.title}{isFlowstack && <span className="role-badge">Current</span>}</h4>
      <p className="card-meta"><FiGlobe /> {item.type} <span>•</span> <FiLayers /> {role.period}</p>
      <p className="card-summary">{role.summary}</p>
      <div className="card-bottomline">
        <span>Focus: {item.focus.slice(0, 2).join(" · ")}</span>
        <div className="mini-techs">{item.stack.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div>
      </div>
    </article>
  );
}

function Experience() {
  const [filter, setFilter] = useState("All");
  const visibleItems = useMemo(() => experienceData, []);
  return (
    <section id="experience" className="section-muted experience-section">
      <div className="page-width">
        <Reveal><SectionIntro eyebrow="My journey" title="Experience that shaped how I build." description="A few chapters from my work in engineering, product delivery, and digital growth." /></Reveal>
        <div className="filter-row" role="tablist" aria-label="Filter experience">
          {experienceFilters.map((item) => <button key={item} type="button" className={filter === item ? "filter-button is-active" : "filter-button"} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <div className="experience-grid">{visibleItems.map((item, index) => <Reveal key={item.id} delay={index * 0.06}><ExperienceCard item={item} filter={filter} /></Reveal>)}</div>
        <a className="outline-button centered-button" href="#projects">See the work behind the roles <FiArrowUpRight /></a>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section-white education-section">
      <div className="page-width">
        <Reveal><SectionIntro eyebrow="The foundation" title="Academic journey" description="The ideas and discipline behind how I learn and think." /></Reveal>
        <div className="education-grid">
          <Reveal><div className="education-card"><span className="education-icon education-icon--blue"><FiCode /></span><h3>Software Engineering</h3><p>Research, production systems, and a habit of learning in public.</p><span className="education-year">Focus: Full-stack development</span></div></Reveal>
          <Reveal delay={0.08}><div className="education-card"><span className="education-icon education-icon--sliit"><img src="https://innovate.sliit.lk/assets/img/SLIIT-logo.png" alt="SLIIT logo" /></span><h3>BSc (Hons) Information Technology</h3><p>SLIIT — Sri Lanka Institute of Information Technology</p><span className="education-year">2021 — 2025</span></div></Reveal>
          <Reveal delay={0.16}><div className="education-card"><span className="education-icon education-icon--lavender"><FiCompass /></span><h3>Continuous learning</h3><p>Cloud, AI-assisted development, product thinking, and modern web craft.</p><span className="education-year">Always in progress</span></div></Reveal>
        </div>
      </div>
    </section>
  );
}

const toolGroups = [
  { label: "Research & Development", tone: "blue", icon: FiCompass, tools: [["ChatGPT", SiOpenai], ["VS Code", SiVisualstudiocode], ["GitHub", SiGithub], ["CI/CD", SiGithubactions]] },
  { label: "Design & Inspiration", tone: "lavender", icon: FiZap, tools: [["Figma", SiFigma], ["React", SiReact], ["Tailwind CSS", SiTailwindcss], ["Next.js", SiNextdotjs]] },
  { label: "Backend & Data", tone: "cream", icon: FiCode, tools: [["Node.js", SiNodedotjs], ["Laravel", SiLaravel], ["PHP", SiPhp], ["MySQL", SiMysql]] },
  { label: "Delivery & Collaboration", tone: "green", icon: FiMessageCircle, tools: [["Git", SiGit], ["GitHub", SiGithub], ["Vercel", SiVercel], ["REST APIs", SiPostman]] },
];

const skillGroups = [
  { label: "Frontend", color: "blue", items: [["React.js", SiReact], ["Next.js", SiNextdotjs], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Tailwind CSS", SiTailwindcss]] },
  { label: "Backend", color: "cream", items: [["Node.js", SiNodedotjs], ["Laravel", SiLaravel], ["PHP", SiPhp], ["REST APIs", SiPostman]] },
  { label: "Data & delivery", color: "green", items: [["MySQL", SiMysql], ["MongoDB", SiMongodb], ["Git", SiGit], ["GitHub", SiGithub], ["Vercel", SiVercel], ["CI/CD", SiGithubactions]] },
];

function ToolCluster({ group, className }) {
  const GroupIcon = group.icon;
  return (
    <Reveal className={`tool-cluster ${className}`}>
      <span className={`tool-cluster-label tool-cluster-label--${group.tone}`}><GroupIcon /> {group.label}</span>
      <div className="tool-cluster-icons">
        {group.tools.map(([name, Icon]) => <span className={`tool-icon tool-icon--${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={name} title={name} aria-label={name}><Icon /></span>)}
      </div>
    </Reveal>
  );
}

function Capabilities() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="capabilities" className={`section-muted capabilities-section${isVisible ? " is-visible" : ""}`}>
      <div className="page-width capabilities-inner">
        <ToolCluster group={toolGroups[0]} className="tool-cluster--left" />
        <ToolCluster group={toolGroups[2]} className="tool-cluster--right" />
        <ToolCluster group={toolGroups[1]} className="tool-cluster--bottom-left" />
        <ToolCluster group={toolGroups[3]} className="tool-cluster--bottom-right" />
        <Reveal className="capabilities-main">
          <h2>Tools &amp; capabilities</h2>
          <p>A practical mix of tools I use to design, build, ship, and improve useful digital products.</p>
          <div className="skill-group-row">
            {skillGroups.map((group) => <div className={`skill-group skill-group--${group.color}`} key={group.label}><h3>{group.label}</h3><div>{group.items.map(([name, Icon]) => <span className={`skill-chip skill-chip--${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={name} title={name}><Icon /> {name}</span>)}</div></div>)}
          </div>
          <div className="ai-note"><SiOpenai /> AI-assisted development with GitHub Copilot, ChatGPT, and an engineer in the loop.</div>
        </Reveal>
      </div>
    </section>
  );
}

const projectHighlights = [
  projectsData.find((project) => project.id === "flowstack-agency-os"),
  projectsData.find((project) => project.id === "extreme-fitness"),
  projectsData.find((project) => project.id === "automile"),
  projectsData.find((project) => project.id === "pharmacy-pos"),
  {
    id: "urban-innovation-website",
    title: "Urban Innovation Services",
    subtitle: "Company website",
    year: "2026",
    tags: ["Website", "Frontend", "Odoo"],
    image: "/images/urban.png",
    liveUrl: "https://www.urbaninnovation.qa/",
  },
  {
    id: "bridal-senses-website",
    title: "Bridal Senses",
    subtitle: "Bridal services website",
    year: "2026",
    tags: ["Website", "Responsive", "Brand experience"],
    image: "/images/bridalseses.png",
    liveUrl: "https://www.bridalsenses.site/",
  },
].filter(Boolean);

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-card--${index}`}>
      <a className="project-image" href={project.liveUrl || "#contact"} target={project.liveUrl ? "_blank" : undefined} rel="noreferrer">
        <img src={publicUrl(project.image)} alt={`${project.title} project preview`} loading="lazy" />
        <span className="project-arrow"><FiArrowUpRight /></span>
      </a>
      <div className="project-copy"><span className="project-year">{project.year}</span><h3>{project.title}</h3><p>{project.subtitle}</p><div className="project-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
    </article>
  );
}

const contentImages = [
  "4.png",
  "6.png",
  "ad1.png",
  "Black White and Red Typographic Productivity Quote Instagram Post.png",
  "dd1.png",
  "go1.png",
  "go2.png",
  "go3.png",
  "go4.png",
  "Lime Green and Beige Modern Brand Visuals Instagram Post.png",
  "salon2.png",
];

function ContentGallery() {
  const renderSlides = (isDuplicate = false) => contentImages.map((file, index) => (
    <div className="content-slide" key={`${isDuplicate ? "duplicate-" : ""}${file}`} aria-hidden={isDuplicate}>
      <img src={publicUrl(`/images/content/${file}`)} alt={isDuplicate ? "" : `Content piece ${index + 1}`} loading="lazy" />
    </div>
  ));

  return (
    <div className="content-gallery" aria-label="Content gallery">
      <div className="content-gallery-intro">
        <span className="eyebrow">Content &amp; ideas</span>
        <h3>A collection of things I&apos;ve made.</h3>
        <p>A continuously moving shelf of visual experiments, campaigns, and creative work.</p>
      </div>
      <div className="content-marquee">
        <div className="content-track">{renderSlides()}{renderSlides(true)}</div>
      </div>
    </div>
  );
}

function RecentProjectsSlider() {
  const renderProjects = (isDuplicate = false) => projectHighlights.map((project, index) => (
    <Reveal key={`${isDuplicate ? "duplicate-" : ""}${project.id}`} delay={isDuplicate ? 0 : index * 0.04} className="project-slide">
      <ProjectCard project={project} index={index} />
    </Reveal>
  ));

  return (
    <div className="projects-marquee" aria-label="Recent projects carousel">
      <div className="projects-track">{renderProjects()}{renderProjects(true)}</div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-white projects-section">
      <div className="page-width">
        <Reveal><SectionIntro eyebrow="Selected work" title="Recent projects" description="A collection of products and experiences shaped from real problems." /></Reveal>
        <RecentProjectsSlider />
        <div className="projects-footer"><PillLink href={site.github} external>View more on GitHub</PillLink></div>
        <ContentGallery />
      </div>
    </section>
  );
}

function Process() {
  const processImages = ["/images/chatbot.PNG", "/images/prodect.PNG", "/images/extreme.png"];
  const steps = [
    { number: "01", title: "Understand the problem", description: "Start with the goal, the people, and the context before writing a line of code.", icon: FiCompass },
    { number: "02", title: "Plan the solution", description: "Turn ambiguity into a clear structure, sensible architecture, and a focused path forward.", icon: FiLayers },
    { number: "03", title: "Build & improve", description: "Ship useful work, test the details, and keep iterating until it feels right.", icon: FiZap },
  ];
  return (
    <section id="process" className="section-muted process-section">
       <div className="page-width"><Reveal><SectionIntro eyebrow="My process" title="How I work" description="A simple process from understanding to execution." /></Reveal><div className="process-grid">{steps.map((step, index) => { const Icon = step.icon; return <Reveal key={step.number} delay={index * 0.08}><article className="process-card"><div className="process-overlay" /><img src={publicUrl(processImages[index])} alt="" /><div className="process-content"><span className="process-icon"><Icon /></span><span className="process-number">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></div></article></Reveal>; })}</div></div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Full-stack applications", text: "Production-ready web applications that connect thoughtful interfaces to reliable APIs and data.", icon: FiMonitor },
    { title: "Business websites", text: "Fast, responsive websites designed around business goals, clear messaging, and conversion.", icon: FiGlobe },
    { title: "Digital systems", text: "Dashboards, internal tools, automation, and integrations that make everyday work simpler.", icon: FiServer },
  ];
  return (
    <section id="services" className="section-white services-section"><div className="page-width"><Reveal><SectionIntro eyebrow="What I build" title="Ways to work together" description="Different needs. One thoughtful engineering partner to bring them together." /></Reveal><div className="services-grid">{services.map((service, index) => { const Icon = service.icon; return <Reveal key={service.title} delay={index * 0.06}><article className="service-card"><span className="service-icon"><Icon /></span><h3>{service.title}</h3><p>{service.text}</p><a href="#contact">Let&apos;s talk <FiArrowUpRight /></a></article></Reveal>; })}</div></div></section>
  );
}

function BeyondCode() {
  return (
    <section id="beyond" className="section-muted beyond-section">
      <div className="page-width">
        <Reveal>
          <SectionIntro eyebrow="Beyond the code" title="Curious by default." description="The things I care about, learn from, and carry beyond a code editor." />
        </Reveal>
        <Reveal className="beyond-panel">
          <div className="beyond-panel-copy">
            <span className="beyond-story-kicker"><FiCompass /> How I think</span>
            <h3>Building with purpose</h3>
            <p className="beyond-lead">Good engineering is more than shipping features. It is understanding people, communicating clearly, and taking responsibility for the whole journey.</p>
            <p>I keep learning through experiments, research, and the communities around me — then bring those lessons back into the work.</p>
          </div>
          <div className="beyond-values">
            <div className="beyond-value beyond-value--blue"><FiHeart /><strong>Useful over flashy</strong><span>Make things that solve a real problem.</span></div>
            <div className="beyond-value beyond-value--cream"><FiCompass /><strong>Learn in public</strong><span>Stay curious, share the process.</span></div>
            <div className="beyond-value beyond-value--green"><FiMessageCircle /><strong>Communicate clearly</strong><span>Keep people aligned from idea to launch.</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const socialLinks = [
    { label: "GitHub", href: site.github, icon: FiGithub },
    { label: "LinkedIn", href: site.linkedin, icon: FiLinkedin },
    { label: "Email", href: `mailto:${site.email}`, icon: FiMail },
  ];
  return (
    <section id="contact" className="contact-section"><div className="page-width"><div className="contact-card"><Reveal><span className="section-kicker section-kicker--light"><FiMessageCircle /> Open to good ideas</span><h2>Let&apos;s build something useful.</h2><p>Based in Bahrain and open to product ideas, engineering opportunities, and thoughtful collaborations. Send it my way.</p><div className="contact-actions"><a className="primary-button primary-button--light" href={`mailto:${site.email}`}>Send an email <FiSend /></a><a className="outline-button outline-button--light" href={site.github} target="_blank" rel="noreferrer">Browse GitHub <FiExternalLink /></a><a className="outline-button outline-button--light" href="https://wa.me/97337566154" target="_blank" rel="noreferrer"><FiMessageCircle /> WhatsApp +973 37566154</a></div><div className="social-row">{socialLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}><Icon /></a>)}</div></Reveal><div className="contact-portrait"><img src={publicUrl("/images/developer-footer-transparent (2).webp")} alt="Ahlaan Imamdeen at his desk" /></div></div></div></section>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="page-width"><div className="footer-top"><a className="brand brand--footer" href="#home"><span className="brand-mark">A</span><span>Ahlaan.</span></a><p>Full-Stack Software Engineer · Builder · Lifelong learner</p><a className="back-top" href="#home">Back to top <FiArrowUpRight /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ahlaan Imamdeen. All rights reserved.</span><span>Designed &amp; built with React, Tailwind CSS &amp; curiosity.</span></div></div></footer>;
}

export default function ReferencePortfolio() {
  return <div className="portfolio-page"><Navbar /><main><Hero /><Experience /><Education /><Capabilities /><Projects /><Process /><Services /><BeyondCode /><Contact /></main><Footer /></div>;
}
