"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  ArrowRightIcon,
  CodeBracketIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  Squares2X2Icon,
  SparklesIcon,
  XMarkIcon,
  Bars3Icon,
  CheckIcon,
} from "@heroicons/react/24/outline";

const projects = [
  {
    title: "Portfolio Experience",
    category: "Web",
    type: "DEVELOPMENT · PERSONAL WEBSITE",
    image: "/images/projects/1.png",
    description:
      "เว็บไซต์พอร์ตโฟลิโอที่นำเสนอผลงานและตัวตน พร้อมโครงสร้างที่ปรับเนื้อหาและต่อยอดได้ง่าย",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    title: "Photography Portfolio",
    category: "Web",
    type: "DESIGN · VISUAL STORYTELLING",
    image: "/images/projects/2.png",
    description:
      "พื้นที่เล่าเรื่องผ่านภาพถ่าย จัดวางผลงานให้โดดเด่น และมอบประสบการณ์ที่เรียบง่ายในทุกหน้าจอ",
    tags: ["React", "Responsive", "UI Design"],
  },
  {
    title: "E-commerce Platform",
    category: "Web",
    type: "DEVELOPMENT · ONLINE STORE",
    image: "/images/projects/3.png",
    description:
      "หน้าร้านออนไลน์ที่จัดหมวดหมู่สินค้าอย่างชัดเจน ออกแบบการเลือกซื้อให้เข้าใจง่ายตั้งแต่หน้าแรก",
    tags: ["JavaScript", "React", "CSS"],
  },
  {
    title: "Food Ordering App",
    category: "Mobile",
    type: "APPLICATION · FOOD & LIFESTYLE",
    image: "/images/projects/4.png",
    description:
      "แนวคิดแอปสั่งอาหารที่ให้ความสำคัญกับการค้นหาเมนู และลำดับขั้นตอนที่เหมาะกับการใช้งานบนมือถือ",
    tags: ["Mobile UI", "React", "UX Design"],
  },
  {
    title: "Firebase Starter",
    category: "Web",
    type: "DEVELOPMENT · STARTER TEMPLATE",
    image: "/images/projects/5.png",
    description:
      "เทมเพลตสำหรับเริ่มต้นเว็บแอป มีระบบยืนยันตัวตนและการจัดการข้อมูลพื้นฐานด้วย Firebase",
    tags: ["Firebase", "React", "Authentication"],
  },
  {
    title: "Full-stack Roadmap",
    category: "Web",
    type: "RESOURCE · LEARNING EXPERIENCE",
    image: "/images/projects/6.png",
    description:
      "รวบรวมเส้นทางการเรียนรู้การพัฒนาเว็บไซต์ ตั้งแต่พื้นฐานหน้าเว็บจนถึงการทำงานของระบบหลังบ้าน",
    tags: ["Full-stack", "Learning", "Web"],
  },
];
const steps = [
  { icon: SparklesIcon, title: "Discover", text: "เข้าใจโจทย์และเป้าหมาย" },
  { icon: CursorArrowRaysIcon, title: "Design", text: "ออกแบบประสบการณ์" },
  { icon: CodeBracketIcon, title: "Develop", text: "เปลี่ยนไอเดียเป็นโค้ด" },
  { icon: GlobeAltIcon, title: "Deliver", text: "พร้อมใช้งานจริง" },
];
const skillGroups = {
  Development: [
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Firebase",
    "Git",
  ],
  Design: [
    "UI Design",
    "UX Thinking",
    "Responsive Design",
    "Design Systems",
    "Prototyping",
    "Accessibility",
  ],
  Approach: [
    "Understand the problem",
    "Keep it simple",
    "Build together",
    "Test & improve",
    "Attention to detail",
  ],
};

export default function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  const [skill, setSkill] = useState("Development");
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const dialog = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (selected) {
      previousFocus.current = document.activeElement;
      dialog.current.showModal();
    } else if (dialog.current?.open) {
      dialog.current.close();
    }
  }, [selected]);

  async function sendMessage(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้ง");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        ข้ามไปยังเนื้อหา
      </a>
      <header className="site-header">
        <nav className="wrap nav" aria-label="เมนูหลัก">
          <a href="#" className="wordmark" aria-label="Easyfastsite หน้าแรก">
            Easyfastsite<span className="logo-dot">.</span>
          </a>
          <div className={`nav-links ${menu ? "is-open" : ""}`}>
            {[
              ["#about", "เกี่ยวกับผม"],
              ["#projects", "ผลงาน"],
              ["#process", "วิธีทำงาน"],
            ].map(([href, text]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>
                {text}
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-contact"
              onClick={() => setMenu(false)}
            >
              คุยเรื่องโปรเจกต์ <ArrowUpRightIcon />
            </a>
          </div>
          <div className="nav-right">
            <span className="nav-note">DEVELOPER & CREATOR</span>
            <a href="#contact" className="button button-small">
              มาสร้างงานด้วยกัน <ArrowUpRightIcon />
            </a>
          </div>
          <button
            className="menu-toggle"
            aria-label={menu ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <XMarkIcon /> : <Bars3Icon />}
          </button>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <div className="hero-glow" />
          <div className="wrap hero-content">
            <div className="availability">
              <span className="status-dot" /> เปิดรับไอเดียและโอกาสใหม่ ๆ{" "}
              <span className="pill-divider" /> Let’s build something.
            </div>
            <h1>
              จากไอเดียที่คุณมี
              <br />
              สู่<span className="gradient-text">ประสบการณ์ดิจิทัล</span>ที่ใช่
            </h1>
            <p className="hero-description">
              สวัสดีครับ ผม Easyfastsite — Developer & Digital Creator
              <br className="desktop-break" /> ผสานการออกแบบและเทคโนโลยี
              เพื่อสร้างเว็บไซต์ที่สวย ใช้งานง่าย และตอบโจทย์จริง
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button">
                สำรวจผลงานของผม <ArrowDown />
              </a>
              <a className="text-button" href="#contact">
                เล่าไอเดียของคุณ <ArrowUpRightIcon />
              </a>
            </div>
            <div className="journey" aria-label="ขั้นตอนการทำงาน">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <div className="journey-step" key={title}>
                  <div className={`journey-icon journey-icon-${i}`}>
                    <Icon />
                  </div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              ))}
            </div>
            <div className="browser-preview">
              <div className="browser-bar">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="browser-address">
                  <span>⌘</span> Easyfastsite / workspace
                </span>
                <span className="preview-live">
                  <span className="status-dot" /> Always creating
                </span>
              </div>
              <div className="workspace">
                <aside className="workspace-sidebar">
                  <span className="workspace-logo">
                    e<span>.</span>
                  </span>
                  <div className="workspace-nav active">
                    <Squares2X2Icon /> Overview
                  </div>
                  <a className="workspace-nav" href="#projects">
                    <CodeBracketIcon /> Projects <span>06</span>
                  </a>
                  <a className="workspace-nav" href="#about">
                    <CursorArrowRaysIcon /> My toolkit
                  </a>
                  <a className="workspace-nav" href="#contact">
                    <SparklesIcon /> Let’s connect
                  </a>
                  <div className="sidebar-bottom">
                    <span className="small-avatar">E</span>
                    <div>
                      Easyfastsite<small>Developer & Creator</small>
                    </div>
                    <span className="status-dot" />
                  </div>
                </aside>
                <div className="workspace-main">
                  <div className="workspace-heading">
                    <div>
                      <span className="micro-label">
                        A LITTLE BIT OF WHAT I DO
                      </span>
                      <h2>
                        Ideas. Code. Experiences
                        <span className="gradient-text">.</span>
                      </h2>
                    </div>
                    <span className="workspace-badge">
                      <CheckIcon /> Made with care
                    </span>
                  </div>
                  <div className="capability-grid">
                    {[
                      [
                        CodeBracketIcon,
                        "Development",
                        "โค้ดที่ดี เพื่อการใช้งานที่ลื่นไหล",
                      ],
                      [
                        CursorArrowRaysIcon,
                        "UI / UX Design",
                        "ใส่ใจทุกรายละเอียดของผู้ใช้",
                      ],
                      [
                        DevicePhoneMobileIcon,
                        "Responsive",
                        "ลงตัวในทุกขนาดหน้าจอ",
                      ],
                    ].map(([Icon, title, description], i) => (
                      <div className={`capability capability-${i}`} key={title}>
                        <Icon />
                        <strong>{title}</strong>
                        <p>{description}</p>
                      </div>
                    ))}
                  </div>
                  <div className="workspace-bottom">
                    <div className="code-preview">
                      <div className="code-tab">
                        <span className="code-file">JS</span>{" "}
                        create-something.js <span>•••</span>
                      </div>
                      <pre>
                        <span className="code-line">01</span>{" "}
                        <span className="code-purple">const</span> developer ={" "}
                        {"{"}
                        {"\n"}
                        <span className="code-line">02</span> name:{" "}
                        <span className="code-blue">'Easyfastsite'</span>,{"\n"}
                        <span className="code-line">03</span> focus:{" "}
                        <span className="code-blue">
                          'Meaningful experiences'
                        </span>
                        ,{"\n"}
                        <span className="code-line">04</span> mindset:{" "}
                        <span className="code-blue">'Always learning'</span>
                        {"\n"}
                        <span className="code-line">05</span> {"}"};
                        <span className="code-cursor" />
                      </pre>
                    </div>
                    <div className="workspace-callout">
                      <span className="orbit-mark">✳</span>
                      <strong>
                        Good things start
                        <br />
                        with an idea.
                      </strong>
                      <a href="#contact">
                        เริ่มต้นโปรเจกต์ด้วยกัน <ArrowUpRightIcon />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="toolkit-strip wrap">
          <span>BUILT WITH MY FAVORITE TOOLS</span>
          <div>
            React <i>✳</i> Next.js <i>✳</i> JavaScript <i>✳</i> Tailwind CSS{" "}
            <i>✳</i> Node.js
          </div>
        </div>

        <section id="projects" className="section wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SELECTED WORK</span>
              <h2>
                ทุกผลงาน เริ่มจาก<span className="gradient-text">ความตั้งใจ</span>
              </h2>
              <p>ส่วนหนึ่งของงานที่ได้ลองคิด ออกแบบ และลงมือสร้าง</p>
            </div>
            <span className="section-index">01 / WORK</span>
          </div>
          <div className="project-toolbar">
            <div className="filter-group" role="group" aria-label="ประเภทผลงาน">
              {[
                ["All", "ทั้งหมด"],
                ["Web", "เว็บไซต์"],
                ["Mobile", "แอปพลิเคชัน"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  aria-pressed={filter === value}
                  className={filter === value ? "selected" : ""}
                  onClick={() => setFilter(value)}
                >
                  {label}
                  <span>
                    {value === "All" ? "06" : value === "Web" ? "05" : "01"}
                  </span>
                </button>
              ))}
            </div>
            <span className="project-count">
              {String(
                projects.filter(
                  (p) => filter === "All" || p.category === filter,
                ).length,
              ).padStart(2, "0")}{" "}
              projects, made with purpose.
            </span>
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => filter === "All" || p.category === filter)
              .map((project) => (
                <button
                  className="project-card"
                  key={project.title}
                  onClick={() => setSelected(project)}
                >
                  <div className="project-image">
                    <Image
                      src={project.image}
                      alt={`ตัวอย่างผลงาน ${project.title}`}
                      width={1280}
                      height={720}
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                    <span className="project-open">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                  <div className="project-info">
                    <span className="micro-label">{project.type}</span>
                    <h3>{project.title}</h3>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
          </div>
          <p className="work-note">
            A collection of experiments, learning, and things I love to build.
          </p>
        </section>

        <section id="about" className="about-section">
          <div className="wrap about-grid">
            <div className="about-art">
              <div className="art-grid" />
              <span className="art-label">THE PERSON BEHIND THE PIXELS</span>
              <div className="monogram">
                e<span>.</span>
              </div>
              <div className="floating-tag tag-design">
                <CursorArrowRaysIcon /> Design with empathy
              </div>
              <div className="floating-tag tag-code">
                <CodeBracketIcon /> Build with purpose
              </div>
              <span className="art-footer">
                <span className="status-dot" /> Curious mind. Creative heart.
              </span>
            </div>
            <div className="about-copy">
              <span className="eyebrow">A LITTLE ABOUT ME</span>
              <h2>
                ชอบคิด ชอบสร้าง
                <br />
                และ<span className="gradient-text">ไม่หยุดเรียนรู้</span>
              </h2>
              <p>
                ผม Easyfastsite นักพัฒนาที่สนุกกับการเปลี่ยนโจทย์ให้เป็นประสบการณ์ดิจิทัลที่ใช้งานได้จริง
                สนใจทั้งสิ่งที่ผู้ใช้มองเห็น และระบบที่ทำงานอยู่เบื้องหลัง
              </p>
              <p>
                เชื่อว่างานที่ดีเริ่มจากการเข้าใจปัญหา ใส่ใจรายละเอียด และค่อย ๆ
                พัฒนาให้ดีขึ้นไปด้วยกัน
              </p>
              <div
                className="skill-tabs"
                role="group"
                aria-label="ทักษะและแนวทาง"
              >
                {Object.keys(skillGroups).map((tab) => (
                  <button
                    key={tab}
                    aria-pressed={skill === tab}
                    className={skill === tab ? "active" : ""}
                    onClick={() => setSkill(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="skill-tags">
                {skillGroups[skill].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="section wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HOW I WORK</span>
              <h2>
                ร่วมคิด ลงมือทำ{" "}
                <span className="gradient-text">ไปให้ถึงเป้าหมาย</span>
              </h2>
              <p>กระบวนการเรียบง่าย ที่ให้ความสำคัญกับคุณในทุกขั้นตอน</p>
            </div>
            <span className="section-index">02 / PROCESS</span>
          </div>
          <div className="process-grid">
            {steps.map(({ icon: Icon, title }, i) => (
              <article key={title}>
                <div className="process-top">
                  <span className="gradient-text">0{i + 1}</span>
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>
                  {
                    [
                      "เริ่มจากพูดคุย รับฟังไอเดีย และทำความเข้าใจเป้าหมายของโปรเจกต์",
                      "วางโครงสร้างและออกแบบหน้าตา ให้สวยงามพร้อมตอบโจทย์การใช้งาน",
                      "พัฒนาด้วยเทคโนโลยีที่เหมาะสม ใส่ใจประสิทธิภาพในทุกอุปกรณ์",
                      "ตรวจสอบรายละเอียด ทดสอบการใช้งาน และส่งมอบพร้อมเดินหน้าต่อ",
                    ][i]
                  }
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">LET’S MAKE IT HAPPEN</span>
              <h2>
                ไอเดียต่อไปของคุณ
                <br />
                อาจเริ่มต้น<span className="gradient-text">ตรงนี้</span>
              </h2>
              <p>
                มีโปรเจกต์ในใจ อยากร่วมงาน หรือแค่อยากทักทาย
                <br />
                ฝากข้อความไว้ แล้วมาเริ่มบทสนทนาดี ๆ ด้วยกันครับ
              </p>
              <div className="contact-decoration" aria-hidden="true">
                hello<span>↗</span>
              </div>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <div className="form-heading">
                <span>เล่าให้ผมฟังหน่อย</span>
                <ArrowUpRightIcon />
              </div>
              <label htmlFor="email">
                อีเมลของคุณ
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </label>
              <label htmlFor="subject">
                อยากคุยเรื่องอะไร
                <input
                  id="subject"
                  name="subject"
                  placeholder="เว็บไซต์ใหม่ / ร่วมงาน / ทักทาย"
                  required
                  maxLength={200}
                />
              </label>
              <label htmlFor="message">
                รายละเอียดเพิ่มเติม
                <textarea
                  id="message"
                  name="message"
                  placeholder="เล่าไอเดียหรือสิ่งที่คุณกำลังมองหา..."
                  rows={3}
                  required
                  maxLength={5000}
                />
              </label>
              <button
                className="button"
                disabled={status === "sending"}
                type="submit"
              >
                {status === "sending" ? "กำลังส่งข้อความ..." : "ส่งข้อความ"}
                <ArrowUpRightIcon />
              </button>
              <div className="form-status" aria-live="polite">
                {status === "sent" && (
                  <p className="success-message">
                    ได้รับข้อความแล้ว ขอบคุณที่ติดต่อมาครับ
                  </p>
                )}
                {status === "error" && (
                  <p className="error-message" role="alert">
                    {error}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <div>
          <a className="wordmark" href="#">
            Easyfastsite<span className="logo-dot">.</span>
          </a>
          <p>Thoughtfully designed. Purposefully built.</p>
        </div>
        <span>© {new Date().getFullYear()} Easyfastsite</span>
        <a href="#" className="back-top">
          กลับด้านบน <ArrowUpRightIcon />
        </a>
      </footer>
      <dialog
        ref={dialog}
        className="project-dialog"
        onClick={(event) => {
          if (event.target === dialog.current) setSelected(null);
        }}
        onClose={() => {
          setSelected(null);
          previousFocus.current?.focus();
        }}
        aria-labelledby="project-title"
      >
        {selected && (
          <div className="dialog-inner">
            <button
              className="dialog-close"
              onClick={() => setSelected(null)}
              aria-label="ปิดรายละเอียดผลงาน"
              autoFocus
            >
              <XMarkIcon />
            </button>
            <Image
              src={selected.image}
              width={1280}
              height={720}
              alt={`ตัวอย่าง ${selected.title}`}
            />
            <div className="dialog-copy">
              <span className="eyebrow">{selected.type}</span>
              <h2 id="project-title">{selected.title}</h2>
              <p>{selected.description}</p>
              <div className="project-tags">
                {selected.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href="#contact"
                className="text-button"
                onClick={() => setSelected(null)}
              >
                สนใจสร้างโปรเจกต์แบบนี้ <ArrowRightIcon />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function ArrowDown() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M12 4v16m-6-6 6 6 6-6" />
    </svg>
  );
}
