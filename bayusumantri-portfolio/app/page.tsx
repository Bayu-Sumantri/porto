"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, Code2,
  Layers3, Terminal, Database, Globe2, Smartphone, Server, X
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "Tekniksi",
    type: "Inventory Management System",
    description:
      "Aplikasi manajemen inventaris untuk membantu pencatatan barang, riwayat aktivitas, dan alur persetujuan dengan antarmuka yang praktis.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Cloudflare"],
    href: "https://github.com/Bayu-Sumantri/tekniksi",
    mark: "T",
    tone: "project-lime",
  },
  {
    number: "02",
    name: "Network Guardian",
    type: "Network Monitoring Tool",
    description:
      "Tool berbasis web untuk membantu pemantauan jaringan dan menyajikan informasi teknis melalui dashboard yang mudah dipahami.",
    stack: ["Python", "Flask", "Networking", "JavaScript"],
    href: "https://github.com/BlackCat-443/Network-Guardian-Cut",
    mark: "N",
    tone: "project-blue",
  },
  {
    number: "03",
    name: "FileFlow",
    type: "Web Application",
    description:
      "Eksplorasi aplikasi web untuk pengelolaan dan alur kerja file dengan fokus pada pengalaman penggunaan yang sederhana.",
    stack: ["Python", "Flask", "HTML", "CSS"],
    href: "https://github.com/BlackCat-443",
    mark: "F",
    tone: "project-orange",
  },
];

const skills = [
  { name: "Frontend", detail: "React · Next.js · TypeScript · JavaScript", icon: Code2 },
  { name: "Backend", detail: "PHP · Laravel · CodeIgniter · Python", icon: Terminal },
  { name: "Database", detail: "MySQL · PostgreSQL · Prisma ORM", icon: Database },
  { name: "Infrastructure", detail: "Linux · Docker · Cloudflare · Vercel", icon: Server },
  { name: "Mobile & Systems", detail: "Android · System Support · Networking", icon: Smartphone },
  { name: "Web Fundamentals", detail: "HTML · CSS · REST API · Git", icon: Globe2 },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">B.</span>
          <span>banhcode<span className="brand-dot">.</span></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>Tentang</a>
          <a href="#work" onClick={closeMenu}>Proyek</a>
          <a href="#stack" onClick={closeMenu}>Keahlian</a>
          <a href="#contact" onClick={closeMenu}>Kontak</a>
        </nav>
        <a className="header-cta" href="https://github.com/BlackCat-443" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={reveal}>
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Membangun solusi digital<span className="hero-italic"> yang berarti.</span></h1>
            <p className="hero-desc">
              Halo, saya <strong>Bayu Sumantri</strong> — Full-Stack Web Developer yang
              berfokus pada pengembangan aplikasi web, sistem digital, dan pengalaman
              pengguna yang fungsional.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Lihat proyek <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#contact">Hubungi saya <ArrowDownRight size={17} /></a>
            </div>
          </motion.div>
          <div className="hero-meta">
            <div><span className="meta-label">BASED IN</span><span>Jakarta, Indonesia</span></div>
            <div><span className="meta-label">FOCUS</span><span>Web Development</span></div>
            <div><span className="meta-label">CURRENTLY</span><span>Learning & Building</span></div>
          </div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9 }}>
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-center">
            <span className="art-symbol">B<span>.</span></span>
            <span className="art-caption">DEVELOPER / BUILDER</span>
          </div>
          <div className="floating-tag tag-top"><Code2 size={14} /> Clean code</div>
          <div className="floating-tag tag-bottom"><Layers3 size={14} /> Thoughtful design</div>
          <span className="art-index">01 — 04</span>
        </motion.div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="about section-wrap section-pad">
        <motion.div className="section-kicker" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
          <span>01 / ABOUT</span><span className="kicker-line" />
        </motion.div>
        <div className="about-grid">
          <motion.h2 className="section-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
            Developer dengan rasa ingin tahu<span className="green-dot">.</span>
          </motion.h2>
          <motion.div className="about-copy" initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal}>
            <p>
              Saya tertarik membangun produk digital dari sisi tampilan hingga
              infrastruktur di baliknya. Bagi saya, software yang baik bukan hanya
              terlihat menarik, tetapi juga menyelesaikan masalah dengan cara yang
              jelas, efisien, dan dapat diandalkan.
            </p>
            <p>
              Saya memiliki pengalaman praktik kerja lapangan selama enam bulan
              di lingkungan sistem informasi rumah sakit, mengembangkan dan
              memelihara aplikasi serta membantu kebutuhan teknis operasional.
            </p>
            <a className="inline-link" href="https://github.com/BlackCat-443" target="_blank" rel="noreferrer">
              Jelajahi GitHub <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
        <div className="about-stats">
          <div><strong>06<span>+</span></strong><small>Bulan pengalaman PKL</small></div>
          <div><strong>03</strong><small>Area utama: web, sistem, jaringan</small></div>
          <div><strong>∞</strong><small>Rasa ingin tahu untuk belajar</small></div>
        </div>
      </section>

      <section id="work" className="work section-wrap section-pad">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span className="kicker-line" /></div>
        <div className="work-heading">
          <h2 className="section-heading">Proyek pilihan<span className="green-dot">.</span></h2>
          <p>Beberapa hal yang saya bangun, eksplorasi, dan kembangkan.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <motion.article className="project-row" key={project.number} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={reveal}>
              <span className="project-number">{project.number}</span>
              <div className={`project-visual ${project.tone}`}>
                <span className="project-letter">{project.mark}</span>
                <span className="visual-cross">↗</span>
                <span className="visual-caption">SELECTED PROJECT / {project.number}</span>
              </div>
              <div className="project-info">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href={project.href} target="_blank" rel="noreferrer" className="project-link">Lihat repository <ArrowUpRight size={16} /></a>
              </div>
              <a className="project-arrow" href={project.href} target="_blank" rel="noreferrer" aria-label={`Buka ${project.name}`}><ArrowUpRight /></a>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="stack" className="stack-section section-pad">
        <div className="section-wrap">
          <div className="section-kicker"><span>03 / TOOLKIT</span><span className="kicker-line" /></div>
          <div className="stack-layout">
            <div>
              <h2 className="section-heading">Teknologi untuk<br />mewujudkan ide<span className="green-dot">.</span></h2>
              <p className="stack-intro">Memilih teknologi berdasarkan kebutuhan produk — bukan sekadar mengikuti tren.</p>
            </div>
            <div className="skill-grid">
              {skills.map(({ name, detail, icon: Icon }, index) => (
                <motion.div className="skill-card" key={name} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: index * .06 }}>
                  <div className="skill-icon"><Icon size={19} strokeWidth={1.7} /></div>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact section-wrap section-pad">
        <div className="section-kicker"><span>04 / CONTACT</span><span className="kicker-line" /></div>
        <div className="contact-inner">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Mari buat sesuatu<br /><span>yang berdampak.</span></h2>
          <p className="contact-desc">Terbuka untuk kolaborasi, proyek freelance, dan kesempatan untuk berkembang bersama tim yang tepat.</p>
          <a className="button button-lime" href="https://github.com/BlackCat-443" target="_blank" rel="noreferrer">
            Mulai percakapan <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a href="#home" className="brand"><span className="brand-mark">B.</span><span>banhcode<span className="brand-dot">.</span></span></a>
        <span className="footer-copy">© {new Date().getFullYear()} Bayu Sumantri. Dibuat dengan perhatian pada detail.</span>
        <div className="socials">
          <a href="https://github.com/BlackCat-443" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://banhcode.my.id" target="_blank" rel="noreferrer" aria-label="Website"><Globe2 size={18} /></a>
        </div>
      </footer>
    </main>
  );
}
