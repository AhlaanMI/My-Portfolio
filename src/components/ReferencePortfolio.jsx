import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowDownRight,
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
  SiChatbot,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { site } from "../data/site";
import { experienceData } from "../data/experience";
import { projectsData } from "../data/projects";

const publicUrl = (path) => `${process.env.PUBLIC_URL || ""}${path}`;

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
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="icon-button" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a className="resume-button" href="#contact">Resume <FiArrowUpRight /></a>
        </div>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-white">
      <div className="hero-inner page-width">
        <Reveal>
          <p className="hello"><span aria-hidden="true">👋</span> Assalamu Alaikum</p>
          <h1>I&apos;m <span>Ahlaan</span></h1>
          <div className="hero-tags">
            <span className="tag tag--cream"><FiCode /> Full-Stack Engineer</span>
            <span className="tag tag--blue"><FiZap /> Builder</span>
          </div>
          <p className="hero-lede">Full-stack software engineer based in Bahrain, turning ideas into products people can use, understand, and love.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">Explore My Work <FiArrowDownRight /></a>
            <a className="text-link" href="#contact">Let&apos;s connect <FiArrowUpRight /></a>
          </div>
        </Reveal>
        <Reveal className="hero-portrait" delay={0.12}>
          <div className="portrait-ring portrait-ring--one" />
          <div className="portrait-ring portrait-ring--two" />
          <div className="portrait-cutout"><img src={publicUrl("/HeroImage.jpg")} alt="Ahlaan Imamdeen" /></div>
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

function BehindScenes() {
  const images = [
    { src: "/HeroImage.jpg", alt: "Ahlaan at work", className: "scene scene--portrait" },
    { src: "/images/chatbot.PNG", alt: "AI project artwork", className: "scene" },
    { src: "/images/prodect.PNG", alt: "FlowStack dashboard", className: "scene scene--wide" },
    { src: "/images/parmacy.PNG", alt: "Pharmacy point of sale interface", className: "scene scene--square" },
    { src: "/images/extreme.png", alt: "Extreme Fitness responsive website", className: "scene scene--wide" },
  ];
  return (
    <Reveal className="behind-scenes">
      <div className="scene-strip">{images.map((image) => <img key={image.src} className={image.className} src={publicUrl(image.src)} alt={image.alt} loading="lazy" />)}</div>
      <p>A little behind the scenes — the products, places, and problems that shaped my journey.</p>
    </Reveal>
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
        <BehindScenes />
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
          <Reveal><div className="education-card"><span className="education-icon"><FiMonitor /></span><h3>BSc (Hons) Information Technology</h3><p>SLIIT — Sri Lanka Institute of Information Technology</p><span className="education-year">2021 — 2025</span></div></Reveal>
          <Reveal delay={0.08}><div className="education-card"><span className="education-icon education-icon--blue"><FiCode /></span><h3>Software Engineering</h3><p>Research, production systems, and a habit of learning in public.</p><span className="education-year">Focus: Full-stack development</span></div></Reveal>
          <Reveal delay={0.16}><div className="education-card"><span className="education-icon education-icon--lavender"><FiCompass /></span><h3>Continuous learning</h3><p>Cloud, AI-assisted development, product thinking, and modern web craft.</p><span className="education-year">Always in progress</span></div></Reveal>
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  { label: "Frontend", color: "blue", items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { label: "Backend", color: "cream", items: ["Node.js", "Laravel", "PHP", "REST APIs"] },
  { label: "Data & delivery", color: "green", items: ["MySQL", "MongoDB", "Git", "GitHub", "Vercel", "CI/CD"] },
];

function Capabilities() {
  const icons = [SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiMongodb, SiMysql, SiGithub];
  return (
    <section id="capabilities" className="section-muted capabilities-section">
      <div className="page-width capabilities-inner">
        <Reveal className="tool-orbit tool-orbit--left"><span>Design &amp; build</span><div>{icons.slice(0, 4).map((Icon, index) => <i key={index}><Icon /></i>)}</div></Reveal>
        <Reveal className="tool-orbit tool-orbit--right" delay={0.08}><span>Ship with confidence</span><div>{icons.slice(4).map((Icon, index) => <i key={index}><Icon /></i>)}</div></Reveal>
        <Reveal className="capabilities-main">
          <span className="section-kicker"><FiCode /> Engineering toolkit</span>
          <h2>Tools &amp; capabilities</h2>
          <p>A practical mix of tools I use to design, build, ship, and improve useful digital products.</p>
          <div className="skill-group-row">{skillGroups.map((group) => <div className={`skill-group skill-group--${group.color}`} key={group.label}><h3>{group.label}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
          <div className="ai-note"><SiChatbot /> AI-assisted development with GitHub Copilot, ChatGPT, and an engineer in the loop.</div>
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

function Projects() {
  return (
    <section id="projects" className="section-white projects-section">
      <div className="page-width">
        <Reveal><SectionIntro eyebrow="Selected work" title="Recent projects" description="A collection of products and experiences shaped from real problems." /></Reveal>
        <div className="projects-grid">{projectHighlights.map((project, index) => <Reveal key={project.id} delay={index * 0.06}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        <div className="projects-footer"><PillLink href={site.github} external>View more on GitHub</PillLink></div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { number: "01", title: "Understand the problem", description: "Start with the goal, the people, and the context before writing a line of code.", icon: FiCompass },
    { number: "02", title: "Plan the solution", description: "Turn ambiguity into a clear structure, sensible architecture, and a focused path forward.", icon: FiLayers },
    { number: "03", title: "Build & improve", description: "Ship useful work, test the details, and keep iterating until it feels right.", icon: FiZap },
  ];
  return (
    <section id="process" className="section-muted process-section">
      <div className="page-width"><Reveal><SectionIntro eyebrow="My process" title="How I work" description="A simple process from understanding to execution." /></Reveal><div className="process-grid">{steps.map((step, index) => { const Icon = step.icon; return <Reveal key={step.number} delay={index * 0.08}><article className="process-card"><div className="process-overlay" /><img src={publicUrl(index === 2 ? "/hero.jpg" : "/HeroImage.jpg")} alt="" /><div className="process-content"><span className="process-icon"><Icon /></span><span className="process-number">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></div></article></Reveal>; })}</div></div>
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
    <section id="beyond" className="section-muted beyond-section"><div className="page-width"><Reveal><SectionIntro eyebrow="Beyond the code" title="Curious by default." description="The things I care about, learn from, and carry beyond a code editor." /></Reveal><div className="beyond-grid"><Reveal className="beyond-story"><h3>Building with purpose</h3><p>I care about the space where engineering, communication, and real people meet. I like taking responsibility for the whole journey — understanding a need, shaping a useful solution, and making it easier for someone else to do their best work.</p><p>Outside day-to-day delivery, I keep learning through experiments, research, and the communities around me.</p><div className="beyond-values"><span><FiHeart /> Useful over flashy</span><span><FiCompass /> Learn in public</span><span><FiMessageCircle /> Communicate clearly</span></div></Reveal><Reveal className="beyond-collage" delay={0.1}><img className="collage-main" src={publicUrl("/HeroImage.jpg")} alt="Ahlaan Imamdeen" /><img className="collage-small collage-small--one" src={publicUrl("/images/extreme.png")} alt="A project interface" /><img className="collage-small collage-small--two" src={publicUrl("/images/prodect.PNG")} alt="A dashboard interface" /></Reveal></div></div></section>
  );
}

function Contact() {
  const socialLinks = [
    { label: "GitHub", href: site.github, icon: FiGithub },
    { label: "LinkedIn", href: site.linkedin, icon: FiLinkedin },
    { label: "Email", href: `mailto:${site.email}`, icon: FiMail },
  ];
  return (
    <section id="contact" className="contact-section"><div className="page-width"><div className="contact-card"><Reveal><span className="section-kicker section-kicker--light"><FiMessageCircle /> Open to good ideas</span><h2>Let&apos;s build something useful.</h2><p>Based in Bahrain and open to product ideas, engineering opportunities, and thoughtful collaborations. Send it my way.</p><div className="contact-actions"><a className="primary-button primary-button--light" href={`mailto:${site.email}`}>Send an email <FiSend /></a><a className="outline-button outline-button--light" href={site.github} target="_blank" rel="noreferrer">Browse GitHub <FiExternalLink /></a></div><div className="social-row">{socialLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}><Icon /></a>)}</div></Reveal><div className="contact-portrait"><img src={publicUrl("/HeroImage.jpg")} alt="Ahlaan Imamdeen" /></div></div></div></section>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="page-width"><div className="footer-top"><a className="brand brand--footer" href="#home"><span className="brand-mark">A</span><span>Ahlaan.</span></a><p>Full-Stack Software Engineer · Builder · Lifelong learner</p><a className="back-top" href="#home">Back to top <FiArrowUpRight /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ahlaan Imamdeen. All rights reserved.</span><span>Designed &amp; built with React, Tailwind CSS &amp; curiosity.</span></div></div></footer>;
}

export default function ReferencePortfolio() {
  return <div className="portfolio-page"><Navbar /><main><Hero /><Experience /><Education /><Capabilities /><Projects /><Process /><Services /><BeyondCode /><Contact /></main><Footer /></div>;
}
