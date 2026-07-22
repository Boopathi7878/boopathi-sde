import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Terminal,
  ExternalLink,
  ChevronRight,
  FileDown,
  Database,
  Boxes,
  Layers,
  GitBranch,
  Cpu,
  Braces,
  Workflow,
  Copy,
  Check,
  Menu,
  X,
} from "lucide-react";

/* ============================================================
   EDIT ME — swap placeholder content for your real details
   ============================================================ */
const PROFILE = {
  name: "Boopathi K",
  tagline: "SDE & AI/ML Engineer",
  bio:
    "CSE student building a strong foundation in software engineering and machine learning. " +
    "Focused on writing clean, efficient code, understanding systems deeply, and shipping " +
    "projects that solve real problems — currently sharpening DSA, backend fundamentals, " +
    "and exploring the AI/ML stack.",
  contact: {
    linkedin: "https://www.linkedin.com/in/boopathi-k-3708b8288/",
    github: "https://github.com/Boopathi7878",
    email: "https://mail.google.com/mail/?view=cm&fs=1&to=mailboopathik083@gmail.com",
    resume: "https://drive.google.com/file/d/1hWMm9PHjzwIsFSFBguo0OrkYPkiZQtS7/view?usp=sharing",
  },
};

const SKILLS = [
  {
    category: "Languages & Fundamentals",
    icon: Braces,
    items: ["Python", "C", "DSA", "OOPS" , "Machine Learning" , "Deep Learning" , "NLP"],
  },
  {
    category: "Systems & Data",
    icon: Database,
    items: ["DBMS", "REST APIs" , "Algorithms" ,  "Operating Systems" , "Computer Networks" ],
  },
  {
    category: "DevOps & Tools",
    icon: Boxes,
    items: ["Docker", "Kubernetes" , "Git", "Linux" , "CI/CD" , "Render" , "Netlify" , "Postman"],
  },
  {
    category: "Practices",
    icon: Workflow,
    items: ["Agile" , "TDD" , "Clean Code" , "Code Reviews" , "Debugging" , "Performance Optimization" , "Scalability" , "Version Control" ],
  },
];

const PROJECTS = [
  {
    id: "01",
    title: "Innobits'25",
    description:
      "Website for Innobits'25, our CSE department's tech symposium — handled the frontend build and deployed it live.",
    stack: ["React", "Netlify"],
    github: "#",
    demo: "https://innobits-cse.netlify.app/",
  },
  {
    id: "02",
    title: "SIH-2k25",
    description:
      "Built as part of a team for Smart India Hackathon 2025, tackling a real-world problem statement end to end.",
    stack: [],
    github: "https://github.com/Boopathi7878/SIH-2k25",
    demo: "#",
  },
  {
    id: "03",
    title: "KSRCT-2k26",
    description:
      "An anomaly detection system — trained ML model served through a Flask backend, set up for deployment on Render.",
    stack: ["Python", "Flask", "scikit-learn"],
    github: "https://github.com/Boopathi7878/ksrct-2k26",
    demo: "#",
  },
  {
    id: "04",
    title: "Class Companion",
    description:
      "A companion app to help students keep track of class schedules and day-to-day academic tasks.",
    stack: [],
    github: "https://github.com/Boopathi7878/class-companion",
    demo: "#",
  },
  {
  id: "05",
  title: "Raspberry Pi Home Server",
  description:
    "A self-hosted Raspberry Pi home server featuring Docker container management, Portainer, OpenMediaVault (OMV), secure SSH access, real-time system monitoring, and network-attached storage for personal cloud and home lab services.",
  stack: [
    "Raspberry Pi 4",
    "Debian",
    "Docker",
    "Docker Compose",
    "OpenMediaVault",
    "Portainer",
    "SSH",
    "Tailscale",
    "Linux"
  ],
  github: "https://github.com/Boopathi7878/raspberry-pi-home-server",
  demo: "#",
}
];

const EXPERIENCE = [
  {
    period: "2nd Year",
    role: "CUDA Python Intern",
    org: "Adiwitiya Technologies, Bangalore",
    detail:
      "Worked on GPU-accelerated Python programs using CUDA, optimizing performance-critical code during my second year of college.",
  },
  {
  period: "3rd Year",
  role: "Data Science Intern",
  org: "Oasis Infobyte",
  detail:
    "Completed a one-month Data Science internship, where I worked on data preprocessing, exploratory data analysis (EDA), machine learning models, and Python-based data visualization using libraries such as Pandas, NumPy, Matplotlib, and Scikit-learn.",
}, 
{
  period: "3rd Year",
  role: "Machine Learning & AI Intern",
  org: "InfoByte",
  detail:
    "Completed a one-month internship in Machine Learning and Artificial Intelligence, developing predictive models, performing data preprocessing, feature engineering, model evaluation, and implementing AI solutions using Python, Scikit-learn, Pandas, NumPy, and Matplotlib.",
},

{}
];
/* ============================================================ */

const BOOT_LINES = [
  { prompt: "boopathi@dev", cmd: "whoami" },
  { output: PROFILE.name },
  { prompt: "boopathi@dev", cmd: "cat role.txt" },
  { output: PROFILE.tagline },
];

function useTypewriter(lines, speed = 28) {
  const [rendered, setRendered] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let li = 0;
    let ci = 0;
    let cancelled = false;
    let current = [];

    function step() {
      if (cancelled) return;
      if (li >= lines.length) {
        setDone(true);
        return;
      }
      const line = lines[li];
      const text = line.cmd ?? line.output;
      const isCmd = !!line.cmd;

      if (ci === 0) current.push({ ...line, typed: "" });

      ci++;
      current[current.length - 1].typed = text.slice(0, ci);
      setRendered([...current]);

      if (ci >= text.length) {
        li++;
        ci = 0;
        setTimeout(step, isCmd ? 260 : 180);
      } else {
        setTimeout(step, isCmd ? speed : speed / 2.2);
      }
    }
    step();
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line

  return { rendered, done };
}

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionLabel({ children }) {
  return <div className="section-label">{children}</div>;
}

function CopyLink({ href, label, disabled }) {
  const [copied, setCopied] = useState(false);
  if (disabled || href === "#") {
    return (
      <span className="pill pill-disabled" title="Add your link">
        {label}
      </span>
    );
  }
  const isMail = href.startsWith("mailto:");
  return (
    <a
      className="pill"
      href={href}
      {...(!isMail && { target: "_blank", rel: "noreferrer" })}
      onMouseDown={() => setCopied(false)}
    >
      {label}
      {!isMail && <ExternalLink size={13} strokeWidth={2} />}
    </a>
  );
}

export default function Portfolio() {
  const { rendered, done } = useTypewriter(BOOT_LINES);
  const [copiedLI, setCopiedLI] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);

  function handleNavClick(e, id) {
    scrollToId(e, id);
    setMenuOpen(false);
  }

  return (
    <div className="pf-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap');

        :root {
          --bg: #0a0e12;
          --bg-panel: #10151c;
          --bg-panel-alt: #131a22;
          --border: #212a34;
          --border-soft: #1a222b;
          --text-primary: #e7edf3;
          --text-secondary: #8b98a5;
          --text-dim: #576270;
          --accent: #4af6c3;
          --accent-dim: #2fa588;
          --accent-amber: #f5a623;
          --accent-purple: #a78bfa;
          --mono: 'JetBrains Mono', ui-monospace, monospace;
          --sans: 'Inter', system-ui, sans-serif;
        }

        .pf-root {
          background: var(--bg);
          color: var(--text-primary);
          font-family: var(--sans);
          min-height: 100%;
          width: 100%;
          background-image:
            radial-gradient(circle at 15% 0%, rgba(74,246,195,0.06), transparent 40%),
            radial-gradient(circle at 85% 20%, rgba(167,139,250,0.05), transparent 40%);
        }

        .pf-root * { box-sizing: border-box; }

        a { color: inherit; text-decoration: none; }

        .wrap {
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 32px;
          width: 100%;
        }

        /* NAV */
        .nav {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(10,14,18,0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border-soft);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 32px;
          max-width: 1160px;
          margin: 0 auto;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--mono);
          font-size: 13.5px;
          color: var(--text-primary);
          font-weight: 600;
        }
        .nav-brand .dot { color: var(--accent); }
        .nav-links {
          display: flex;
          gap: 22px;
          font-family: var(--mono);
          font-size: 12.5px;
          color: var(--text-secondary);
        }
        .nav-links a { transition: color .15s ease; white-space: nowrap; }
        .nav-links a:hover { color: var(--accent); }

        .nav-toggle {
          display: none;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 6px;
          color: var(--text-primary);
          padding: 6px;
          align-items: center;
          justify-content: center;
        }
        .nav-mobile-panel {
          display: none;
        }

        /* HERO */
        .hero {
          padding: 88px 0 64px;
        }
        .terminal {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 30px 60px -30px rgba(0,0,0,0.6), 0 0 0 1px rgba(74,246,195,0.03);
        }
        .terminal-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 14px;
          background: var(--bg-panel-alt);
          border-bottom: 1px solid var(--border-soft);
        }
        .terminal-dot { width: 10px; height: 10px; border-radius: 50%; }
        .terminal-title {
          margin-left: 8px;
          font-family: var(--mono);
          font-size: 12px;
          color: var(--text-dim);
        }
        .terminal-body {
          padding: 22px 24px 26px;
          font-family: var(--mono);
          font-size: 14.5px;
          line-height: 1.9;
          min-height: 148px;
        }
        .term-line { display: flex; gap: 8px; flex-wrap: wrap; }
        .term-prompt { color: var(--accent); white-space: nowrap; }
        .term-prompt::after { content: ' $'; color: var(--text-dim); }
        .term-cmd { color: var(--text-primary); }
        .term-output {
          color: var(--text-secondary);
          padding-left: 0;
          font-size: 22px;
          font-weight: 700;
          font-family: var(--sans);
          color: var(--text-primary);
        }
        .term-output.tagline {
          font-size: 15px;
          font-weight: 500;
          color: var(--accent);
          font-family: var(--mono);
        }
        .cursor {
          display: inline-block;
          width: 8px;
          height: 17px;
          background: var(--accent);
          margin-left: 2px;
          animation: blink 1s steps(1) infinite;
          vertical-align: -3px;
        }
        @keyframes blink { 50% { opacity: 0; } }

        .hero-cta {
          display: flex;
          gap: 12px;
          margin-top: 24px;
          flex-wrap: wrap;
        }
        .btn {
          font-family: var(--mono);
          font-size: 13px;
          font-weight: 500;
          padding: 11px 18px;
          border-radius: 7px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border: 1px solid var(--border);
          transition: all .15s ease;
        }
        .btn-primary {
          background: var(--accent);
          color: #04120e;
          border-color: var(--accent);
        }
        .btn-primary:hover { background: #3fe0b0; transform: translateY(-1px); }
        .btn-ghost {
          background: transparent;
          color: var(--text-secondary);
        }
        .btn-ghost:hover { border-color: var(--accent-dim); color: var(--accent); }

        /* SECTION LABEL */
        .section-label {
          font-family: var(--mono);
          font-size: 12.5px;
          color: var(--text-dim);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        section { padding: 56px 0; border-top: 1px solid var(--border-soft); }
        .section-heading {
          font-size: 26px;
          font-weight: 800;
          margin: 0 0 22px;
          letter-spacing: -0.01em;
        }

        /* ABOUT */
        .about-text {
          font-size: 15.5px;
          line-height: 1.85;
          color: var(--text-secondary);
          max-width: 640px;
        }
        .about-text strong { color: var(--text-primary); font-weight: 600; }

        /* SKILLS */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 14px;
        }
        .skill-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 9px;
          padding: 18px;
        }
        .skill-card-head {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 12px;
          color: var(--accent);
        }
        .skill-card-head span {
          font-family: var(--mono);
          font-size: 12.5px;
          color: var(--text-primary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
        .skill-tag {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--text-secondary);
          background: var(--bg-panel-alt);
          border: 1px solid var(--border-soft);
          padding: 5px 9px;
          border-radius: 5px;
        }

        /* PROJECTS */
        .project-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
          gap: 14px;
          align-items: start;
        }
        .project-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 20px 22px;
          transition: border-color .15s ease, transform .15s ease;
        }
        .project-card:hover { border-color: var(--accent-dim); transform: translateY(-2px); }
        .project-top {
          display: flex;
          align-items: baseline;
          gap: 12px;
          margin-bottom: 8px;
        }
        .project-id {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--text-dim);
        }
        .project-title {
          font-size: 17px;
          font-weight: 700;
        }
        .project-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.7;
          margin: 0 0 14px;
        }
        .project-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }
        .stack-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .stack-tag {
          font-family: var(--mono);
          font-size: 11px;
          color: var(--accent-purple);
          background: rgba(167,139,250,0.08);
          border: 1px solid rgba(167,139,250,0.18);
          padding: 3px 8px;
          border-radius: 4px;
        }
        .project-links { display: flex; gap: 14px; }
        .project-links a, .project-links span {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .project-links a:hover { color: var(--accent); }

        /* EXPERIENCE */
        .exp-list { position: relative; padding-left: 22px; }
        .exp-list::before {
          content: '';
          position: absolute;
          left: 5px;
          top: 6px;
          bottom: 6px;
          width: 1px;
          background: var(--border);
        }
        .exp-item { position: relative; padding-bottom: 28px; }
        .exp-item:last-child { padding-bottom: 0; }
        .exp-dot {
          position: absolute;
          left: -22px;
          top: 4px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 3px rgba(74,246,195,0.15);
        }
        .exp-period {
          font-family: var(--mono);
          font-size: 11.5px;
          color: var(--text-dim);
          margin-bottom: 4px;
        }
        .exp-role { font-size: 15.5px; font-weight: 700; }
        .exp-org { font-size: 13.5px; color: var(--accent); margin-bottom: 6px; }
        .exp-detail { font-size: 13.5px; color: var(--text-secondary); line-height: 1.7; }

        /* CONTACT */
        .contact-panel {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 30px;
        }
        .contact-line {
          font-family: var(--mono);
          font-size: 13px;
          color: var(--text-dim);
          margin-bottom: 18px;
        }
        .pill-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-family: var(--mono);
          font-size: 13px;
          color: var(--text-primary);
          background: var(--bg-panel-alt);
          border: 1px solid var(--border);
          padding: 9px 14px;
          border-radius: 7px;
          transition: all .15s ease;
        }
        .pill:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-1px); }
        .pill-disabled { opacity: 0.4; cursor: default; }
        .pill-disabled:hover { transform: none; border-color: var(--border); color: var(--text-primary); }

        footer {
          padding: 26px 0 40px;
          text-align: center;
          font-family: var(--mono);
          font-size: 11.5px;
          color: var(--text-dim);
        }

        @media (min-width: 1400px) {
          .wrap { max-width: 1280px; }
          .nav-inner { max-width: 1280px; }
          .term-output { font-size: 25px; }
          .section-heading { font-size: 29px; }
        }

        @media (max-width: 768px) {
          .wrap { padding: 0 18px; }
          .nav-inner { padding: 12px 18px; }
          .hero { padding: 56px 0 40px; }
          .terminal-body { padding: 18px 18px 22px; font-size: 13.5px; }
          .term-output { font-size: 19px; }
          section { padding: 40px 0; }
          .section-heading { font-size: 22px; }
          .contact-panel { padding: 22px; }
        }

        @media (max-width: 640px) {
          .nav-links { display: none; }
          .nav-toggle { display: flex; }
          .nav-mobile-panel {
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 6px 18px 14px;
            border-top: 1px solid var(--border-soft);
            font-family: var(--mono);
            font-size: 13.5px;
            color: var(--text-secondary);
          }
          .nav-mobile-panel a { padding: 10px 4px; }
          .nav-mobile-panel a:active { color: var(--accent); }

          .skills-grid { grid-template-columns: 1fr; }
          .term-output { font-size: 17px; }
          .hero { padding: 48px 0 36px; }
          .hero-cta { gap: 9px; }
          .btn { font-size: 12.5px; padding: 10px 14px; flex: 1 1 auto; justify-content: center; }

          .terminal-title { display: none; }
          .terminal-body { font-size: 12.5px; line-height: 1.8; min-height: 118px; }

          .project-card { padding: 16px 16px; }
          .project-title { font-size: 15.5px; }
          .project-foot { flex-direction: column; align-items: flex-start; gap: 12px; }

          .exp-list { padding-left: 18px; }
          .exp-dot { left: -18px; }

          .pill-row { gap: 8px; }
          .pill { font-size: 12.5px; padding: 8px 12px; }
        }

        @media (max-width: 400px) {
          .term-output { font-size: 15px; }
          .section-heading { font-size: 20px; }
          .btn { font-size: 12px; }
        }
      `}</style>

      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-brand">
            <Terminal size={16} />
            boopathi<span className="dot">@</span>portfolio
          </div>
          <div className="nav-links">
            <a href="#about" onClick={(e) => scrollToId(e, "about")}>about</a>
            <a href="#skills" onClick={(e) => scrollToId(e, "skills")}>skills</a>
            <a href="#projects" onClick={(e) => scrollToId(e, "projects")}>projects</a>
            <a href="#experience" onClick={(e) => scrollToId(e, "experience")}>experience</a>
            <a href="#contact" onClick={(e) => scrollToId(e, "contact")}>contact</a>
          </div>
          <button
            className="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="nav-mobile-panel">
            <a href="#about" onClick={(e) => handleNavClick(e, "about")}>about</a>
            <a href="#skills" onClick={(e) => handleNavClick(e, "skills")}>skills</a>
            <a href="#projects" onClick={(e) => handleNavClick(e, "projects")}>projects</a>
            <a href="#experience" onClick={(e) => handleNavClick(e, "experience")}>experience</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>contact</a>
          </div>
        )}
      </nav>

      <div className="wrap">
        <div className="hero" ref={heroRef}>
          <div className="terminal">
            <div className="terminal-bar">
              <span className="terminal-dot" style={{ background: "#ff5f56" }} />
              <span className="terminal-dot" style={{ background: "#ffbd2e" }} />
              <span className="terminal-dot" style={{ background: "#27c93f" }} />
              <span className="terminal-title">bash — boopathi@dev: ~</span>
            </div>
            <div className="terminal-body">
              {rendered.map((line, i) => {
                const isLast = i === rendered.length - 1;
                if (line.cmd !== undefined) {
                  return (
                    <div className="term-line" key={i}>
                      <span className="term-prompt">boopathi@dev</span>
                      <span className="term-cmd">
                        {line.typed}
                        {isLast && !done && <span className="cursor" />}
                      </span>
                    </div>
                  );
                }
                const isTagline = line.output === PROFILE.tagline;
                return (
                  <div
                    key={i}
                    className={`term-output ${isTagline ? "tagline" : ""}`}
                  >
                    {line.typed}
                    {isLast && !done && <span className="cursor" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-cta">
            <a
              className="btn btn-primary"
              href="#projects"
              onClick={(e) => scrollToId(e, "projects")}
            >
              View projects <ChevronRight size={15} />
            </a>
            {PROFILE.contact.resume === "#" ? (
              <span className="btn btn-ghost" style={{ opacity: 0.45, cursor: "default" }}>
                <FileDown size={15} /> Resume
              </span>
            ) : (
              <a className="btn btn-ghost" href={PROFILE.contact.resume} target="_blank" rel="noreferrer">
                <FileDown size={15} /> Resume
              </a>
            )}
            <a
              className="btn btn-ghost"
              href="#contact"
              onClick={(e) => scrollToId(e, "contact")}
            >
              <Mail size={15} /> Get in touch
            </a>
          </div>
        </div>

        <section id="about">
          <SectionLabel>About</SectionLabel>
          <h2 className="section-heading">About</h2>
          <p className="about-text">{PROFILE.bio}</p>
        </section>

        <section id="skills">
          <SectionLabel>Skills</SectionLabel>
          <h2 className="section-heading">Skills</h2>
          <div className="skills-grid">
            {SKILLS.map((group) => {
              const Icon = group.icon;
              return (
                <div className="skill-card" key={group.category}>
                  <div className="skill-card-head">
                    <Icon size={16} />
                    <span>{group.category}</span>
                  </div>
                  <div className="skill-tags">
                    {group.items.map((s) => (
                      <span className="skill-tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="projects">
          <SectionLabel>Projects</SectionLabel>
          <h2 className="section-heading">Projects</h2>
          <div className="project-list">
            {PROJECTS.map((p) => (
              <div className="project-card" key={p.id}>
                <div className="project-top">
                  <span className="project-id">#{p.id}</span>
                  <span className="project-title">{p.title}</span>
                </div>
                <p className="project-desc">{p.description}</p>
                <div className="project-foot">
                  <div className="stack-tags">
                    {p.stack.map((s) => (
                      <span className="stack-tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.github === "#" ? (
                      <span style={{ opacity: 0.4 }}>
                        <Github size={13} /> code
                      </span>
                    ) : (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <Github size={13} /> code
                      </a>
                    )}
                    {p.demo === "#" ? (
                      <span style={{ opacity: 0.4 }}>
                        <ExternalLink size={13} /> demo
                      </span>
                    ) : (
                      <a href={p.demo} target="_blank" rel="noreferrer">
                        <ExternalLink size={13} /> demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="section-heading">Experience</h2>
          <div className="exp-list">
            {EXPERIENCE.map((e, i) => (
              <div className="exp-item" key={i}>
                <span className="exp-dot" />
                <div className="exp-period">{e.period}</div>
                <div className="exp-role">{e.role}</div>
                <div className="exp-org">{e.org}</div>
                <div className="exp-detail">{e.detail}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <SectionLabel>Contact</SectionLabel>
          <h2 className="section-heading">Contact</h2>
          <div className="contact-panel">
            <div className="contact-line">
              Open to SDE and AI/ML opportunities — reach out.
            </div>
            <div className="pill-row">
              <CopyLink href={PROFILE.contact.linkedin} label="LinkedIn" />
              <CopyLink href={PROFILE.contact.github} label="GitHub" disabled={PROFILE.contact.github === "#"} />
              <CopyLink href={PROFILE.contact.email} label="Email" disabled={PROFILE.contact.email === "#"} />
            </div>
          </div>
        </section>

        <footer>© {new Date().getFullYear()} {PROFILE.name} — built with React</footer>
      </div>
    </div>
  );
}
