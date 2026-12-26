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
  FiMail,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaHamburger } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Knot from "./components/Knot";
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
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="wrap bar">
          <a href="#home" className="brand" onClick={() => setOpen(false)}>
            <img width="35" src="/mark.svg" alt="" />
            Somesh Pandey
          </a>
          <nav id="nav" className={open ? "visible" : ""}>
            {["Home", "Projects", "Skills", "About"].map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                aria-current={
                  current === n.toLowerCase() ? "location" : undefined
                }
                onClick={() => setOpen(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <a className="talk" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <FiArrowUpRight />
          </a>
          <button
            className="toggle"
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
        <section className="wrap hero" id="home">
          <div className="intro">
            <div className="status">
              <i />
              Open to work
            </div>
            <h1>
              Somesh Pandey<span>.</span>
            </h1>
            <div className="role">Software Engineer</div>
            <p>
              I build full-stack web apps with React, Node.js and Python, from
              real-time video rooms to AI tools for checking news claims.
            </p>
            <div className="actions">
              <a href="#projects" className="btn primary">
                View projects <FiArrowDown />
              </a>
              <a href="#contact" className="btn">
                <FiMail /> Get in touch
              </a>
            </div>
            <div className="location">
              <Socials />
              <span>
                <FiMapPin />
                New Delhi, India
              </span>
            </div>
          </div>
          <div className="visual" aria-hidden="true">
            <Knot />
          </div>
        </section>
        <section className="wrap block" id="projects">
          <div className="heading">
            <h2>
              Selected projects<span>.</span>
            </h2>
            <a href={github} target="_blank" rel="noreferrer">
              View GitHub <FiArrowUpRight />
            </a>
          </div>
          <div className="grid">
            {projects.map((p) => (
              <button
                className="card"
                key={p.title}
                onClick={() => select(p)}
                aria-label={"View " + p.title + " details"}
              >
                <Art p={p} />
                <div className="info">
                  <small>{p.type}</small>
                  <h3>
                    {p.title}
                    <FiArrowUpRight />
                  </h3>
                  <p>{p.description}</p>
                  <div className="tags">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
        <section className="wrap block split" id="skills">
          <h2>
            Technical skills<span>.</span>
          </h2>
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
          <h2>
            About me<span>.</span>
          </h2>
          <div>
            <p>
              I’m a final-year B.Tech student in Computer Science and
              Engineering (AI) at KCC Institute of Technology and Management,
              Greater Noida.
            </p>
            <p>
              I like working across the stack. For TruthLens, that meant
              connecting a React interface to a Python text analysis service.
              For Watch Party, it meant keeping video players in sync across
              browsers.
            </p>
            <p>
              I practice data structures and algorithms in C++ and have solved{" "}
              <a href={links[2][2]}>100+ problems on LeetCode ↗</a>.
            </p>
          </div>
        </section>
        <section className="wrap block" id="contact">
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>
            I’m open to software engineering roles and internships in Delhi NCR
            or remote.
          </p>
          <div className="actions">
            <a href={"mailto:" + email} className="mail">
              {email} <FiArrowUpRight />
            </a>
            <button aria-label="Copy email" onClick={copyMail}>
              {copy === "Copied" ? <FiCheck /> : <FiCopy />}
            </button>
            <span role="status">{copy}</span>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Somesh Pandey</span>
        <Socials />
        <a href="#home">
          Back to top <FiArrowUp />
        </a>
      </footer>
      {project && <Details p={project} close={() => select(null)} />}
    </>
  );
}
