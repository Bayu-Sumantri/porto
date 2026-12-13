
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Code2,
  Layers3,
  Terminal,
  Database,
  Globe2,
  Smartphone,
  Server,
  X,
  Menu,
} from "lucide-react";
import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "Tekniksi",
    categories: ["web"],
    type: "Inventory Management System",
    description:
      "Aplikasi manajemen inventaris untuk membantu pencatatan barang, riwayat aktivitas, dan alur persetujuan dengan antarmuka yang praktis.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Cloudflare"],
    href: "https://github.com/Bayu-Sumantri/tekniksi",
    preview: "tekniksi",
    tone: "project-lime",
  },
  {
    number: "02",
    name: "Network Guardian",
    categories: ["security", "python"],
    type: "Network Monitoring Tool",
    description:
      "Tool berbasis web untuk membantu pemantauan jaringan dan menyajikan informasi teknis melalui dashboard yang mudah dipahami.",
    stack: ["Python", "Flask", "Networking", "JavaScript"],
    href: "https://github.com/BlackCat-443/Network-Guardian-Cut",
    preview: "network",
    tone: "project-blue",
  },
  {
    number: "03",
    name: "WiFi Cyber Attack",
    categories: ["security", "python"],
    type: "Wi-Fi Security & Monitoring Tool",
    description:
      "Project eksperimen keamanan Wi-Fi untuk mempelajari pemindaian jaringan, pemantauan perangkat, dan visualisasi aktivitas keamanan.",
    stack: ["Python", "Flask", "Socket.IO", "ESP8266"],
    href: "https://github.com/BlackCat-443/wifi-cyber-attack",
    preview: "wifi",
    tone: "project-orange",
  },
{
  number: "04",
  name: "Shortiva",
    categories: ["web"],
  type: "URL Shortener & QR Code Generator",
  description:
    "Platform pemendek URL untuk mengubah link panjang menjadi tautan singkat dengan custom alias, QR Code, dan statistik jumlah klik. Dirancang agar praktis digunakan tanpa perlu registrasi akun.",
  stack: ["Next.js", "TypeScript", "React", "Vercel"],
  href: "https://shortiva.vercel.app/",
  preview: "shortiva",
  tone: "project-orange",
},
  {
    number: "05",
    name: "NINETY-S",
    categories: ["web", "frontend"],
    type: "E-Commerce Frontend",
    description: "Toko online bertema streetwear 90-an dengan keranjang, riwayat pesanan di localStorage, dan mode admin.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/BlackCat-443/NINETY-S",
    demo: "https://blackcat-443.github.io/NINETY-S/",
    image: "/projects/ninety-s.jpg",
    tone: "project-blue",
  },
  {
    number: "06",
    name: "PT Rasa Pulau Indah",
    categories: ["web", "frontend"],
    type: "Company Profile",
    description: "Website perusahaan craft beer: katalog produk, proses produksi, dan formulir kontak.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/BlackCat-443/web",
    demo: "https://blackcat-443.github.io/web/",
    image: "/projects/rasa-pulau-indah.jpg",
    tone: "project-blue",
  },
  {
    number: "07",
    name: "Scan Web Tool",
    categories: ["security", "python"],
    type: "Web Security Tool",
    description: "Tool pemindaian website untuk analisis keamanan, dengan visualisasi hasil.",
    stack: ["Python", "Requests", "Matplotlib"],
    href: "https://github.com/BlackCat-443/scan-web-tool",
    demo: "",
    image: "/projects/scan-web-tool.jpg",
    tone: "project-blue",
  },
  {
    number: "08",
    name: "Scan Web v2",
    categories: ["security", "frontend"],
    type: "Web Security Tool",
    description: "Versi web dari Scan Web Tool dengan antarmuka yang lebih interaktif.",
    stack: ["JavaScript", "HTML", "CSS"],
    href: "https://github.com/BlackCat-443/scan-web-v2HTML",
    demo: "",
    image: "/projects/scan-web-v2.jpg",
    tone: "project-blue",
  },
  {
    number: "09",
    name: "FileWizard",
    categories: ["web", "python"],
    type: "File Converter",
    description: "Aplikasi konversi dan manajemen file, termasuk PDF, DOCX, dan gambar.",
    stack: ["Python", "Flask", "HTML/CSS"],
    href: "https://github.com/BlackCat-443/FileWizard",
    demo: "",
    image: "/projects/filewizard.jpg",
    tone: "project-blue",
  },
  {
    number: "10",
    name: "FileFlow",
    categories: ["web", "python"],
    type: "File Management",
    description: "Sistem backup file berbasis web: unggah, pratinjau, unduh, dan hapus file.",
    stack: ["Python", "Flask", "JavaScript"],
    href: "https://github.com/BlackCat-443/FileFlow",
    demo: "",
    image: "/projects/fileflow.jpg",
    tone: "project-blue",
  },
];

const filters = [
  ["all", "Semua"],
  ["web", "Web App"],
  ["frontend", "Frontend"],
  ["security", "Security"],
  ["python", "Python"],
];

const tools = [
  ["Editor", "VS Code · PyCharm · Sublime Text"],
  ["Tools", "Git · Docker · Postman"],
  ["Database", "MySQL · PostgreSQL · SQLite"],
  ["DevOps", "GitHub Actions · Netlify · Vercel"],
];

const EMAIL = "banhcode1@gmail.com";

const skills = [
  {
    name: "Frontend",
    detail: "React · Next.js · TypeScript · JavaScript",
    icon: Code2,
  },
  {
    name: "Backend",
    detail: "PHP · Laravel · CodeIgniter · Python",
    icon: Terminal,
  },
  {
    name: "Database",
    detail: "MySQL · PostgreSQL · Prisma ORM",
    icon: Database,
  },
  {
    name: "Infrastructure",
    detail: "Linux · Docker · Cloudflare · Vercel",
    icon: Server,
  },
  {
    name: "Mobile & Systems",
    detail: "Android · System Support · Networking",
    icon: Smartphone,
  },
  {
    name: "Web Fundamentals",
    detail: "HTML · CSS · REST API · Git",
    icon: Globe2,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ProjectPreview({ type }: { type: string }) {
  return (
    <div className={`project-preview preview-${type}`}>
      <div className="preview-window-bar">
        <span className="preview-dots">
          <i />
          <i />
          <i />
        </span>

        <span className="preview-address">
          {type === "tekniksi"
            ? "tekniksi.app / dashboard"
            : type === "network"
              ? "network-guardian / router"
              : type === "shortiva"
                ? "shortiva.vercel.app"
                : "wifi-security / monitor"}
        </span>

        <span className="preview-window-icon">⌁</span>
      </div>

      {type === "tekniksi" && (
        <div className="preview-app">
          <aside className="preview-sidebar">
            <b>
              T<span>.</span>
            </b>
            <i />
            <i />
            <i />
            <i />
          </aside>

          <div className="preview-main">
            <div className="preview-topline">
              <b>Dashboard Inventaris</b>
              <small>ADMIN</small>
            </div>

            <div className="preview-stat-grid">
              <div>
                <small>Total Barang</small>
                <b>1.284</b>
                <em>+12 bulan ini</em>
              </div>

              <div>
                <small>Stok Menipis</small>
                <b>08</b>
                <em>Perlu diperiksa</em>
              </div>

              <div>
                <small>Aktivitas</small>
                <b>56</b>
                <em>Minggu ini</em>
              </div>
            </div>

            <div className="preview-table">
              <b>Riwayat Barang</b>
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      )}

      {type === "network" && (
        <div className="preview-app">
          <aside className="preview-sidebar">
            <b>
              NG<span>.</span>
            </b>
            <i />
            <i />
            <i />
            <i />
          </aside>

          <div className="preview-main">
            <div className="preview-topline">
              <b>Router Dashboard</b>
              <small className="preview-online">
                ● SYSTEM ONLINE
              </small>
            </div>

            <div className="preview-network-cards">
              <div>
                <small>Connected Devices</small>
                <b>12</b>
              </div>

              <div>
                <small>Network Status</small>
                <b>Stable</b>
              </div>
            </div>

            <div className="preview-chart">
              {Array.from({ length: 12 }).map((_, index) => (
                <div key={index} />
              ))}
            </div>

            <div className="preview-device-line">
              <i />
              Router Gateway
              <span>192.168.1.1</span>
            </div>
          </div>
        </div>
      )}

      {type === "wifi" && (
        <div className="preview-app">
          <aside className="preview-sidebar">
            <b>
              W<span>⌁</span>
            </b>
            <i />
            <i />
            <i />
            <i />
          </aside>

          <div className="preview-main">
            <div className="preview-topline">
              <b>Wireless Security Monitor</b>
              <small className="preview-concept">
                UI CONCEPT
              </small>
            </div>

            <div className="preview-network-cards">
              <div>
                <small>Access Points</small>
                <b>06</b>
              </div>

              <div>
                <small>Devices Seen</small>
                <b>18</b>
              </div>
            </div>

            <div className="preview-alert">
              <b>Network Activity</b>
              <span>Monitoring interface concept</span>
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      )}
      {type === "shortiva" && (
        <div className="preview-short">
          <b>Shortiva<span>.</span></b>
          <div className="short-form">
            <span>https://contoh.com/link-yang-sangat-panjang</span>
            <em>Pendekkan</em>
          </div>
          <div className="short-result">
            <div className="short-qr" />
            <div>
              <small>LINK PENDEK</small>
              <strong>shortiva.vercel.app/demo</strong>
              <small>Custom alias · Statistik klik</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const [filter, setFilter] = useState("all");
  const shown = projects.filter(
    (project) => filter === "all" || project.categories.includes(filter),
  );

  // Form kontak membuka aplikasi email pengunjung, tanpa server.
  const sendMail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Pesan dari ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message")));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">B.</span>
          <span>
            banhcode<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>Tentang</a>
          <a href="#work" onClick={closeMenu}>Proyek</a>
          <a href="#stack" onClick={closeMenu}>Keahlian</a>
          <a href="#contact" onClick={closeMenu}>Kontak</a>
        </nav>

        <a
          className="header-cta"
          href="https://github.com/BlackCat-443"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowUpRight size={15} />
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <motion.div
            initial="hidden"
            animate="show"
            variants={reveal}
          >
            <div className="eyebrow">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <h1>
              Membangun solusi digital
              <span className="hero-italic"> yang berarti.</span>
            </h1>

            <p className="hero-desc">
              Halo, saya <strong>Bayu Sumantri</strong> — Full-Stack Web
              Developer yang berfokus pada pengembangan aplikasi web,
              sistem digital, dan pengalaman pengguna yang fungsional.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Lihat proyek <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="#contact">
                Hubungi saya <ArrowDownRight size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial="hidden"
            animate="show"
            variants={{
              show: {
                transition: {
                  staggerChildren: 0.12,
                  delayChildren: 0.45,
                },
              },
            }}
          >
            <motion.div variants={reveal}>
              <span className="meta-label">BASED IN</span>
              <span>Jakarta, Indonesia</span>
            </motion.div>

            <motion.div variants={reveal}>
              <span className="meta-label">FOCUS</span>
              <span>Web Development</span>
            </motion.div>

            <motion.div variants={reveal}>
              <span className="meta-label">CURRENTLY</span>
              <span>Learning & Building</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <img
            className="hero-photo"
            src="/foto.jpg"
            alt="Bayu Sumantri"
          />

          <div className="floating-tag tag-top">
            <Code2 size={14} /> Clean code
          </div>

          <div className="floating-tag tag-bottom">
            <Layers3 size={14} /> Thoughtful design
          </div>

          <span className="art-index">10 PROYEK</span>
        </motion.div>

        <a className="scroll-cue" href="#about">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>

      <div className="tech-marquee" aria-label="Technologies">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div
              className="marquee-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {[
                "NEXT.JS",
                "TYPESCRIPT",
                "REACT",
                "LARAVEL",
                "POSTGRESQL",
                "PYTHON",
                "CLOUDFLARE",
                "TAILWIND CSS",
              ].map((tech) => (
                <span key={tech}>
                  {tech}<i>✳</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="about section-wrap section-pad">
        <motion.div
          className="section-kicker"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={reveal}
        >
          <span>01 / ABOUT</span>
          <span className="kicker-line" />
        </motion.div>

        <div className="about-grid">
          <motion.h2
            className="section-heading"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={reveal}
          >
            Developer dengan rasa ingin tahu
            <span className="green-dot">.</span>
          </motion.h2>

          <motion.div
            className="about-copy"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={reveal}
          >
            <p>
              Saya tertarik membangun produk digital dari sisi tampilan
              hingga infrastruktur di baliknya. Bagi saya, software yang
              baik bukan hanya terlihat menarik, tetapi juga menyelesaikan
              masalah dengan cara yang jelas, efisien, dan dapat diandalkan.
            </p>

            <p>
              Saya memiliki pengalaman praktik kerja lapangan selama
              enam bulan di lingkungan sistem informasi rumah sakit,
              mengembangkan dan memelihara aplikasi serta membantu
              kebutuhan teknis operasional.
            </p>

            <a
              className="inline-link"
              href="https://github.com/BlackCat-443"
              target="_blank"
              rel="noreferrer"
            >
              Jelajahi GitHub <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>

        <div className="code-window">
          <div className="code-title">about.py</div>
          <pre>{`class Developer:
    name = "Bayu Sumantri"
    role = "Full-Stack Web Developer"
    skills = ["TypeScript", "PHP", "Python"]
    passion = "Web, sistem, dan jaringan"`}</pre>
        </div>

        <div className="about-stats">
          <div>
            <strong>06<span>+</span></strong>
            <small>Bulan pengalaman PKL</small>
          </div>

          <div>
            <strong>03</strong>
            <small>Area utama: web, sistem, jaringan</small>
          </div>

          <div>
            <strong>∞</strong>
            <small>Rasa ingin tahu untuk belajar</small>
          </div>
        </div>
      </section>

      <section id="work" className="work section-wrap section-pad">
        <div className="section-kicker">
          <span>02 / SELECTED WORK</span>
          <span className="kicker-line" />
        </div>

        <div className="work-heading">
          <h2 className="section-heading">
            Proyek pilihan<span className="green-dot">.</span>
          </h2>

          <p>
            Beberapa hal yang saya bangun, eksplorasi, dan kembangkan.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter proyek">
          {filters.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={filter === key ? "filter-btn active" : "filter-btn"}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {shown.map((project) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <div className={`project-visual ${project.tone}`}>
                {project.preview ? (
                  <ProjectPreview type={project.preview} />
                ) : (
                  <img
                    className="project-photo"
                    src={project.image}
                    alt=""
                    loading="lazy"
                  />
                )}
                <span className="visual-caption">
                  {!project.preview
                    ? project.name === "Scan Web Tool"
                      ? "GRAFIK / DATA CONTOH"
                      : "SCREENSHOT"
                    : project.preview === "wifi" || project.preview === "shortiva"
                      ? "UI CONCEPT"
                      : "INTERFACE PREVIEW"}
                </span>
              </div>

              <div className="project-info">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tag-list">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="card-links">
                  <a href={project.href} target="_blank" rel="noreferrer" className="project-link">
                    {project.preview === "shortiva" ? "Buka website" : "Repository"}{" "}
                    <ArrowUpRight size={16} />
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
                      Live demo <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="stack" className="stack-section section-pad">
        <div className="section-wrap">
          <div className="section-kicker">
            <span>03 / TOOLKIT</span>
            <span className="kicker-line" />
          </div>

          <div className="stack-layout">
            <div>
              <h2 className="section-heading">
                Teknologi untuk
                <br />
                mewujudkan ide
                <span className="green-dot">.</span>
              </h2>

              <p className="stack-intro">
                Memilih teknologi berdasarkan kebutuhan produk —
                bukan sekadar mengikuti tren.
              </p>
            </div>

            <div className="skill-grid">
              {skills.map(({ name, detail, icon: Icon }, index) => (
                <motion.div
                  className="skill-card"
                  key={name}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={reveal}
                  transition={{ delay: index * 0.06 }}
                >
                  <div className="skill-icon">
                    <Icon size={19} strokeWidth={1.7} />
                  </div>

                  <h3>{name}</h3>
                  <p>{detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <dl className="tool-grid">
            {tools.map(([name, items]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="contact section-wrap section-pad">
        <div className="section-kicker">
          <span>04 / CONTACT</span>
          <span className="kicker-line" />
        </div>

        <div className="contact-inner">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Mari buat sesuatu
            <br />
            <span>yang berdampak.</span>
          </h2>

          <p className="contact-desc">
            Terbuka untuk kolaborasi, proyek freelance, dan kesempatan
            untuk berkembang bersama tim yang tepat.
          </p>

          <form className="contact-form" onSubmit={sendMail}>
            <input name="name" aria-label="Nama" placeholder="Nama kamu" required />
            <textarea name="message" aria-label="Pesan" placeholder="Ceritakan proyeknya" rows={4} required />
            <button type="submit" className="button button-lime">
              Tulis email <ArrowUpRight size={18} />
            </button>
          </form>

          <p className="contact-mail">
            atau kirim langsung ke <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a href="#home" className="brand">
          <span className="brand-mark">B.</span>
          <span>
            banhcode<span className="brand-dot">.</span>
          </span>
        </a>

        <span className="footer-copy">
          © {new Date().getFullYear()} Bayu Sumantri.
          Dibuat dengan perhatian pada detail.
        </span>

        <div className="socials">
          <a
            href="https://github.com/BlackCat-443"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>

          <a
            href="https://banhcode.my.id"
            target="_blank"
            rel="noreferrer"
            aria-label="Website"
          >
            <Globe2 size={18} />
          </a>
        </div>
      </footer>
      <a href="#home" className="to-top" aria-label="Kembali ke atas">↑</a>
    </main>
  );
}
