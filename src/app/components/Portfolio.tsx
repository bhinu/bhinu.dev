"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";
const experience = [
  {
    company: "Holos",
    role: "Software Engineering Intern",
    date: "Sep — Dec 2026",
    location: "Madison, WI",
    details: [
      "Built a shared Python loader and versioned schema for 4,166 hand-tracking records from Apple Vision Pro captures.",
      "Integrated Gemini video analysis into a React review tool with frame-level timeline edits and review sessions that survive reloads.",
      "Separated export generation from browser downloads so JSON, CSV, and HDF5 packages could be generated independently.",
    ],
    tools: "Python / TypeScript / React / Node.js / Gemini / IndexedDB",
  },
  {
    company: "QubitSolve",
    role: "Software Engineering Intern",
    date: "Jun — Aug 2026",
    location: "Morgantown, WV · NSF-funded",
    details: [
      "Built a FastAPI cost estimator for AWS EC2 and five quantum backends that cut quote time from minutes to seconds.",
      "Replaced a spreadsheet workflow that took over two hours with a simulation settings recommender that checks stability and runs in under five seconds.",
      "Fixed IBM quotes stuck at zero by correcting the shot multiplier and deriving circuit gate counts within a 500 ms quote budget.",
    ],
    tools: "Python / FastAPI / AWS / Qiskit",
  },
  {
    company: "Methix",
    role: "Software Engineering Intern",
    date: "May — Aug 2025",
    location: "New York, NY · Microsoft for Startups",
    details: [
      "Built a LangGraph assistant for independent musicians with hybrid BM25 and FAISS retrieval. Load-tested rate limits with 5,000+ simulated queries per day.",
      "Cut p95 API latency by 30% with Redis caching and PostgreSQL query latency from 250 ms to 120 ms with composite indexes and materialized views.",
      "Deployed Dockerized FastAPI services on Azure Container Apps with autoscaling and rolling deployments.",
    ],
    tools: "LangGraph / FAISS / FastAPI / Redis / PostgreSQL / Azure",
  },
  {
    company: "GLUE Lab",
    role: "Undergraduate Researcher · UW–Madison",
    date: "Jan — May 2025",
    location: "Prof. Holly Gibbs",
    details: [
      "Cut inference time by 86% by distributing tile-level PyTorch inference with Dask on a 10 TB+ satellite imagery dataset of the Brazilian Amazon.",
      "Benchmarked YOLO against CSRNet on labeled imagery and mapped cattle density across 300 confinements using GeoPandas and QGIS.",
    ],
    tools: "PyTorch / Dask / GeoPandas / QGIS / YOLO / CSRNet",
  },
  {
    company: "Diyar United Company",
    role: "Software Engineering Intern",
    date: "Jun — Aug 2024",
    location: "Kuwait City, Kuwait",
    details: [
      "Automated four Python and SQL ETL pipelines for a star-schema warehouse, processing 500K+ records a day and saving 15+ hours of manual work per week.",
    ],
    tools: "Python / SQL / Data modeling / Power BI",
  },
];

const sections = ["about", "experience", "projects"] as const;

const projects = [
  {
    name: "minicol",
    type: "Columnar storage engine",
    href: "https://github.com/bhinu/minicol",
    description:
      "Used AI assistance to build a C++17 storage engine with adaptive encoding and batched scans. On 1M synthetic rows with a warm cache, string-equality scans ran 19.7× faster than on a naive binary row store.",
    note: "On a sorted-range workload, zone maps skipped 15 of 16 row groups and reduced requested column bytes by 93%.",
    tools: ["C++17", "Storage systems", "ASan / UBSan"],
    preview: "storage",
  },
  {
    name: "Videre",
    type: "On-device AI video editor",
    href: "https://github.com/bhinu/Videre",
    description:
      "Placed third in the Qualcomm track at MadData 2026 with an offline video editor. Whisper handled word-level transcription and SigLIP2 powered semantic search on a Snapdragon NPU.",
    note: "Built in 36 hours. Both models run on-device via ONNX Runtime QNN.",
    tools: ["Snapdragon NPU", "ONNX Runtime QNN", "Whisper", "SigLIP2"],
    preview: "videre",
  },
  {
    name: "MuscleMemory",
    type: "Browser automation agent",
    href: "https://github.com/bhinu/MuscleMemory",
    description:
      "Co-built a browser agent that records human corrections and checks page landmarks before replaying them. It needed 40% fewer manual interventions over 30 simulated days of site changes.",
    note: "Retry guards prevented duplicate orders across 10 test runs.",
    tools: ["Python", "Playwright", "FastAPI", "SQLite"],
    preview: "memory",
  },
];

export default function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setTheme(
      document.documentElement.dataset.theme === "light" ? "light" : "dark",
    );
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
  };
  const [active, setActive] = useState<string>("about");
  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.28;
      let current: string = "about";
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker)
          current = id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20
      )
        current = "projects";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        aria-pressed={theme === "light"}
      >
        <span aria-live="polite">{theme === "dark" ? "Dark" : "Light"}</span>
      </button>
      <div className="portfolio-shell">
        <header className="profile">
          <div>
            <a className="profile-home" href="#about">
              <h1>
                Bhinu Puvvala<span>.</span>
              </h1>
            </a>
            <p className="profile-role">Software Engineer</p>
            <p className="profile-description">
              Backend systems, data infrastructure,
              <br className="desktop-break" /> and applied machine learning.
            </p>
            <div className="profile-meta">
              <span>Madison, WI</span>
              <span>UW–Madison · Class of 2027</span>
            </div>
            <nav className="section-nav" aria-label="Section navigation">
              {sections.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={active === id ? "active" : ""}
                  aria-current={active === id ? "location" : undefined}
                >
                  <span className="nav-line" />
                  {id[0].toUpperCase() + id.slice(1)}
                </a>
              ))}
            </nav>
          </div>
          <div className="profile-bottom">
            <a
              className="resume-link"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={15} />
              View resume <ArrowUpRight size={14} />
            </a>
            <div className="social-links">
              <a
                href="https://github.com/bhinu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/bhinu-puvvala"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a href="mailto:bhinusantosh@gmail.com" aria-label="Email Bhinu">
                <Mail size={20} />
              </a>
            </div>
            <p className="availability">
              <span />
              Open to 2027 new grad roles
            </p>
          </div>
        </header>
        <main id="content" className="content">
          <section
            id="about"
            aria-labelledby="about-title"
            className="about-section"
          >
            <h2 id="about-title">About</h2>
            <p>
              I’m a senior at the{" "}
              <strong>University of Wisconsin–Madison</strong>, studying
              Computer Science and Data Science with a certificate in Economic
              Analytics. I work on backend services, data pipelines, and machine
              learning systems.
            </p>
            <p>
              At <strong>Holos</strong>, I built tools to review Apple Vision
              Pro captures for robot training datasets. I also built cost and
              feasibility tools for quantum simulations at{" "}
              <strong>QubitSolve</strong> and worked on retrieval and backend
              services for an AI assistant at <strong>Methix</strong>.
            </p>
            <p>
              My projects include a C++ columnar storage engine, an offline AI
              video editor, and a browser agent that learns from human
              corrections.
            </p>
            <div className="education-line">
              <span>Graduating May 2027</span>
              <span>3.76 / 4.0 GPA · Dean’s List</span>
            </div>
          </section>
          <section id="experience" aria-labelledby="experience-title">
            <h2 id="experience-title">Experience</h2>
            <div className="experience-list">
              {experience.map((item) => (
                <article key={item.company} className="experience-row">
                  <div className="entry-date">{item.date}</div>
                  <div className="entry-body">
                    <h3>{item.company}</h3>
                    <p className="entry-role">{item.role}</p>
                    <p className="entry-location">{item.location}</p>
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label="Technologies">
                      {item.tools.split(" / ").map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <a
              className="inline-link full-resume"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View full resume <ArrowUpRight size={15} />
            </a>
          </section>
          <section id="projects" aria-labelledby="projects-title">
            <div className="section-title-row">
              <h2 id="projects-title">Selected projects</h2>
              <a
                href="https://github.com/bhinu"
                target="_blank"
                rel="noopener noreferrer"
              >
                All repositories <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.name}>
                  <a
                    className={`project-preview ${project.preview}`}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.name} source code`}
                  >
                    {project.preview === "videre" ? (
                      <Image
                        src="/projects/videre.png"
                        alt="Videre video editor interface"
                        width={1920}
                        height={1440}
                        sizes="(max-width: 600px) 180px, 130px"
                      />
                    ) : project.preview === "storage" ? (
                      <div className="storage-preview" aria-hidden="true">
                        <span>minicol</span>
                        <div>
                          {Array.from({ length: 6 }, (_, i) => (
                            <i key={i} />
                          ))}
                        </div>
                        <small>C++17</small>
                      </div>
                    ) : (
                      <div className="memory-preview" aria-hidden="true">
                        <span>MuscleMemory</span>
                        <div>
                          <i />
                          <i />
                          <i />
                        </div>
                        <small>observe → recall → act</small>
                      </div>
                    )}
                  </a>
                  <div className="project-body">
                    <h3>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.name}
                        <ArrowUpRight size={17} />
                      </a>
                    </h3>
                    <p className="project-type">{project.type}</p>
                    <p className="project-description">{project.description}</p>
                    <p className="project-note">{project.note}</p>
                    <ul className="tags" aria-label="Technologies">
                      {project.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <div className="other-projects">
              <a
                href="https://github.com/bhinu/WhismurAI"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  WhismurAI
                  <small>Streaming speech translation</small>
                </span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href="https://github.com/bhinu/Gesture"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  Gesture<small>Gesture-based computer control</small>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </section>
          <footer className="page-footer">
            <p>Interested in working together?</p>
            <a className="email-link" href="mailto:bhinusantosh@gmail.com">
              bhinusantosh@gmail.com <ArrowUpRight size={16} />
            </a>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Bhinu Puvvala</span>
              <a href="#about">Back to top ↑</a>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
