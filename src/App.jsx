import { useState, useEffect, useRef } from "react";
import {
  FiArrowUpRight,
  FiArrowDown,
  FiMenu,
  FiX,
  FiCopy,
  FiCheck,
  FiMapPin,
  FiArrowUp,
  FiCode,
  FiPlay,
  FiLayers,
  FiServer,
  FiCpu,
  FiTool,
  FiCheckCircle,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaHamburger } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiArrowLeft, FiArrowRight, FiPause, FiDownload } from "react-icons/fi";
import {
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiJavascript,
  SiTailwindcss,
  SiGit,
  SiFastapi,
  SiCplusplus,
} from "react-icons/si";
import { projects } from "./data/projects";
const email = "someshpandeycil@gmail.com";
const github = "https://github.com/somesh-pandey12";
const links = [
  ["GitHub", FaGithub, github],
  [
    "LinkedIn",
    FaLinkedinIn,
    "https://www.linkedin.com/in/somesh-pandey-536222296",
  ],
  ["LeetCode", SiLeetcode, "https://leetcode.com/u/somesh_pandey/"],
];
const stack = [
  [FiLayers, "Frontend", "React, JavaScript, HTML, CSS, Tailwind CSS"],
  [FiServer, "Backend", "Node.js, Express, MongoDB, REST APIs, Socket.IO"],
  [FiCpu, "AI & programming", "Python, Flask, FastAPI, Groq, C++, DSA"],
  [FiTool, "Developer tools", "Git, GitHub, VS Code, Postman, Vercel, Render"],
];
function Socials() {
  return (
    <div className="social">
      {links.map(([name, Icon, url]) => (
        <a
          key={name}
          title={name}
          aria-label={name}
          href={url}
          target="_blank"
          rel="noreferrer"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
function Art({ p }) {
  const [broken, setBroken] = useState(false);
  const Icon =
    { lens: FiCheckCircle, food: FaHamburger, play: FiPlay, skills: FiLayers }[
      p.art
    ] || FiCode;
  return (
    <div className={"art " + (p.art || "custom")} aria-hidden="true">
      {p.image && !broken ? (
        <img src={p.image} alt="" onError={() => setBroken(true)} />
      ) : (
        <>
          <span />
          <b>
            <Icon />
            {p.title}
          </b>
        </>
      )}
    </div>
  );
}
function Details({ p, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <article>
        <button className="close" aria-label="Close" onClick={close}>
          <FiX />
        </button>
        <Art p={p} />
        <div className="info">
          <small>{p.type}</small>
          <h2 id="title">{p.title}</h2>
          <p>{p.description}</p>
          {p.detail && <p>{p.detail}</p>}
          <div className="tags">
            {p.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="actions">
            {p.repo && (
              <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                <FaGithub /> Source code
              </a>
            )}
            {p.live && (
              <a className="btn" href={p.live} target="_blank" rel="noreferrer">
                Live demo <FiArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </article>
    </dialog>
  );
}
export default function App() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  const [project, select] = useState(null);
  const [copy, setCopy] = useState("");
  useEffect(() => {
    function track() {
      const sections = [...document.querySelectorAll("main>section")];
      setCurrent(
        sections
          .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.36)
          .pop()?.id || "home",
      );
    }
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  async function copyMail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("Copied");
    } catch {
      setCopy("Select the email to copy it manually");
    }
    setTimeout(() => setCopy(""), 3000);
  }
  const [paused, pause] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [index, change] = useState(0);
  const [hover, setHover] = useState(false);
  const slider = useRef(null);
  const touch = useRef(null);
  useEffect(() => {
    if (paused || project || hover || projects.length < 2) return;
    const timer = setInterval(() => {
      const box = slider.current.getBoundingClientRect();
      if (!document.hidden && box.top < innerHeight * 0.85 && box.bottom > 100)
        change((i) => (i + 1) % projects.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, project, hover]);
  function go(n) {
    change((n + projects.length) % projects.length);
    pause(true);
  }
  const p = projects[index];
  return (
    <div className={paused ? "paused" : ""}>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="wrap bar">
          <a
            className="brand"
            href="#home"
            aria-label="Somesh Pandey home"
            onClick={() => setOpen(false)}
          >
            SP<span>.</span>
          </a>
          <nav id="nav" className={open ? "visible" : ""}>
            {["Home", "Experience", "Projects", "Skills", "About"].map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                onClick={() => setOpen(false)}
                aria-current={
                  current === n.toLowerCase() ? "location" : undefined
                }
              >
                {n}
              </a>
            ))}
          </nav>
          <a
            className="btn talk"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <FiArrowUpRight />
          </a>
          <button
            className="menu"
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>
      <main onClick={() => setOpen(false)}>
        <section id="home" className="wrap hero">
          <div className="intro">
            <div className="greeting">
              <span /> HELLO, I’M
            </div>
            <h1>
              Somesh Pandey<span>.</span>
            </h1>
            <div
              className="roles"
              aria-label="Software Engineer, React Developer, Full-Stack Developer"
            >
              <div aria-hidden="true">
                <b>Software Engineer</b>
                <b>React Developer</b>
                <b>Full-Stack Developer</b>
                <b>Software Engineer</b>
              </div>
            </div>
            <p>
              I’m a <strong>React Developer Intern at DAMS (eMedicoz)</strong>.
              I build interfaces for medical students and full-stack apps with
              Node.js and Python.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                View projects <FiArrowDown />
              </a>
              <a className="btn" href="/Somesh Pandey Resume.pdf" download>
                Résumé <FiDownload />
              </a>
            </div>
            <div className="location">
              <Socials />
              <span>
                <FiMapPin /> New Delhi, India
              </span>
            </div>
          </div>
          <div className="visual">
            <div className="portrait">
              <img src="/somesh.png" alt="Somesh Pandey" fetchPriority="high" />
            </div>
            <div className="tile react">
              <SiReact />
            </div>
            <div className="tile code">
              <FiCode />
            </div>
            <div className="badge">
              <i />
              Open to opportunities
            </div>
          </div>
        </section>
        <div className="belt">
          <div className="wrap row">
            <div className="beltmask">
              <div className="moving">
                {[0, 1].map((k) => (
                  <div className="strip" key={k} aria-hidden={!!k}>
                    {[
                      [SiReact, "React", "#0f98c5"],
                      [SiJavascript, "JavaScript", "#ba8705"],
                      [SiNodedotjs, "Node.js", "#29884e"],
                      [SiMongodb, "MongoDB", "#228552"],
                      [SiPython, "Python", "#366ab4"],
                      [SiTailwindcss, "Tailwind CSS", "#009bbc"],
                      [SiGit, "Git", "#ee5139"],
                      [SiFastapi, "FastAPI", "#009485"],
                      [SiCplusplus, "C++", "#3553a5"],
                    ].map(([Icon, name, color]) => (
                      <span key={name}>
                        <Icon color={color} />
                        {name}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <button
              className="round"
              title={paused ? "Play motion" : "Pause motion"}
              aria-label={paused ? "Play motion" : "Pause motion"}
              onClick={() => pause(!paused)}
            >
              {paused ? <FiPlay /> : <FiPause />}
            </button>
          </div>
        </div>
        <section id="experience" className="wrap block split">
          <div>
            <small>01 / Career</small>
            <h2>
              Experience<span>.</span>
            </h2>
          </div>
          <article className="job">
            <div className="row">
              <h3>React Developer Intern</h3>
              <em>
                <i />
                Current
              </em>
            </div>
            <h4>DAMS (eMedicoz)</h4>
            <p>
              I work on the React frontend of a medical education platform. My
              focus is how students find the right course and understand their
              options.
            </p>
            <ul>
              <li>
                Reviewed the steps students take to browse courses and shared
                observations with the team.
              </li>
              <li>
                Proposed a global search and a side-by-side course comparison to
                help students explore the catalogue.
              </li>
            </ul>
            <div className="tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>UI development</span>
            </div>
          </article>
        </section>
        <section
          className="wrap block"
          id="projects"
          ref={slider}
          aria-label="Project carousel"
        >
          <small>02 / Portfolio</small>
          <div className="row">
            <h2>
              Selected projects<span>.</span>
            </h2>
            <div className="controls">
              <button
                className="round"
                aria-label="Previous project"
                onClick={() => go(index - 1)}
              >
                <FiArrowLeft />
              </button>
              <button
                className="round"
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => pause(!paused)}
              >
                {paused ? <FiPlay /> : <FiPause />}
              </button>
              <button
                className="round"
                aria-label="Next project"
                onClick={() => go(index + 1)}
              >
                <FiArrowRight />
              </button>
            </div>
          </div>
          <div
            className="show"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={() => pause(true)}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const diff = touch.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 60) go(index + Math.sign(diff));
            }}
          >
            <div key={p.title} className="slide">
              <Art p={p} />
              <div className="info">
                <small>{p.type}</small>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="actions">
                  <button className="btn talk" onClick={() => select(p)}>
                    Project details <FiArrowUpRight />
                  </button>
                  {p.repo && (
                    <a
                      className="inline"
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="tabs">
            {projects.map((x, i) => (
              <button
                key={x.title}
                aria-pressed={i === index}
                onClick={() => go(i)}
              >
                {x.title}
              </button>
            ))}
          </div>
        </section>
        <section className="wrap block split" id="skills">
          <div>
            <small>03 / Toolkit</small>
            <h2>
              Technical skills<span>.</span>
            </h2>
          </div>
          <div>
            {stack.map(([Icon, label, list]) => (
              <div className="skill" key={label}>
                <Icon />
                <div>
                  <h3>{label}</h3>
                  <p>{list}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="wrap block split" id="about">
          <div>
            <small>04 / Background</small>
            <h2>
              About me<span>.</span>
            </h2>
          </div>
          <div>
            <p>
              I’m a final-year B.Tech student studying Computer Science and
              Engineering with a specialization in AI at KCC Institute of
              Technology and Management, Greater Noida.
            </p>
            <p>
              I enjoy problems where the interface depends on what happens
              behind it. For Watch Party, I had to keep videos in sync across
              browsers. For TruthLens, I wanted readers to see the sources
              behind a credibility assessment.
            </p>
            <p>
              Outside my internship, I practice data structures and algorithms
              in C++. I’ve solved{" "}
              <a href={links[2][2]}>100+ problems on LeetCode</a> and
              participated in the 36-hour HackIndia hackathon.
            </p>
            <a
              className="inline"
              href="/Somesh Pandey Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Open résumé <FiArrowUpRight />
            </a>
          </div>
        </section>
        <section id="contact">
          <div className="wrap block">
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>
              I’m interested in frontend and full-stack roles in Delhi NCR or
              remote.
            </p>
            <div className="actions">
              <a className="mail" href={"mailto:" + email}>
                {email}
                <FiArrowUpRight />
              </a>
              <button aria-label="Copy email" onClick={copyMail}>
                {copy === "Copied" ? <FiCheck /> : <FiCopy />}
              </button>
              <span role="status">{copy}</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap row">
        <span>© {new Date().getFullYear()} Somesh Pandey</span>
        <Socials />
        <a className="inline" href="#home">
          Back to top <FiArrowUp />
        </a>
      </footer>
      {project && <Details p={project} close={() => select(null)} />}
    </div>
  );
}
