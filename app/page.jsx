"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, Menu, X, ExternalLink, Download, FileText } from "lucide-react";
import data from "../data/data.json";

// Corner-bracket "detection frame" — the signature element, echoing an
// object-detection bounding box. Wrap any block in this to give it the
// annotated, inspected feel that runs through the whole page.
function DetectionFrame({ children, label, conf, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      {(label || conf) && (
        <div className="absolute -top-6 left-0 flex items-center gap-2 font-mono text-[11px] tracking-wide text-amber-400/80">
          {label && <span>{label}</span>}
          {conf && <span className="text-sky-400/70">{conf}</span>}
        </div>
      )}
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-amber-400/70" />
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-amber-400/70" />
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-amber-400/70" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-amber-400/70" />
      {children}
    </div>
  );
}

// Everything below comes straight from /data/data.json — the same file
// your content tool's dashboard reads and writes. Edit content there,
// never here.
const { profile, skills, projects, case_studies: caseStudies } = data;

const statusColor = {
  Deployed: "text-amber-400 border-amber-400/40",
  "In Development": "text-sky-400 border-sky-400/40",
  "Built & Integrated": "text-amber-400 border-amber-400/40",
  Working: "text-stone-300 border-stone-500/40",
  Planned: "text-stone-500 border-stone-600/40",
};

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Experience", href: "#experience" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-900">
      {/* Nav */}
      <nav className="sticky top-0 z-50 backdrop-blur bg-stone-900/80 border-b border-stone-800">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#top" className="font-mono text-sm tracking-widest text-stone-100">
            <span className="text-amber-400">[</span>{profile.name || "Your Name"}<span className="text-amber-400">]</span>
          </a>
          <div className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wide text-stone-400">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-amber-400 transition-colors">
                {l.label}
              </a>
            ))}
          </div>
          <button
            className="md:hidden text-stone-300"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-stone-800 px-6 py-4 flex flex-col gap-4 font-mono text-sm text-stone-300">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <header id="top" className="max-w-5xl mx-auto px-6 pt-28 pb-24">
        <DetectionFrame label="[x:04 y:12]" conf="SYSTEM · ONLINE">
          <div className="border border-stone-800 bg-stone-800/40 p-8 sm:p-12">
            <p className="font-mono text-xs tracking-widest text-sky-400 mb-4">
              {(profile.role || "AI ENGINEER").toUpperCase()}
            </p>
            <h1 className="font-mono text-4xl sm:text-6xl font-bold leading-tight text-stone-100">
              {profile.name || "Your Name"}
            </h1>
            <p className="mt-6 max-w-xl text-stone-400 text-base sm:text-lg leading-relaxed">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-amber-400 text-stone-900 font-mono text-sm px-5 py-3 hover:bg-amber-300 transition-colors"
              >
                View Work <ArrowUpRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-stone-600 text-stone-200 font-mono text-sm px-5 py-3 hover:border-amber-400 hover:text-amber-400 transition-colors"
              >
                Get in Touch
              </a>
              <a
                href={profile.resume_url || "/resume.pdf"}
                download
                className="inline-flex items-center gap-2 text-stone-400 font-mono text-sm px-5 py-3 hover:text-amber-400 transition-colors"
              >
                Resume <Download size={16} />
              </a>
            </div>
          </div>
        </DetectionFrame>
      </header>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">01 · ABOUT</p>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-stone-100">
              Building AI systems that see, understand, and act.
            </h2>
            <p className="text-stone-400 leading-relaxed">
              {profile.bio}
            </p>
          </div>
          <div className="border border-stone-800 bg-stone-800/30 p-6 font-mono text-xs space-y-3 h-fit">
            <div className="flex justify-between text-stone-500">
              <span>role</span>
              <span className="text-stone-300">{profile.role}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>focus</span>
              <span className="text-stone-300">CV · ML/DL · LLMs</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>mode</span>
              <span className="text-stone-300">Remote</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>status</span>
              <span className="text-sky-400">Open to Work</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">02 · STACK</p>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-10 text-stone-100">
          Tools &amp; Technologies
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="font-mono text-sm text-sky-400 mb-3">{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1.5 border border-stone-700 text-stone-300 hover:border-amber-400 hover:text-amber-400 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">03 · WORK</p>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-12 text-stone-100">
          Featured Projects
        </h2>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((p) => (
            <DetectionFrame key={p.slug} label={p.title} conf={`status: ${p.status.toLowerCase()}`}>
              <div className="border border-stone-800 bg-stone-800/30 p-6 h-full flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-stone-100">{p.title}</h3>
                  <span
                    className={`shrink-0 text-[10px] font-mono px-2 py-1 border ${statusColor[p.status]}`}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="text-xs font-mono text-stone-500 mb-4">{p.subtitle}</p>
                <p className="text-sm text-stone-400 leading-relaxed flex-1">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono text-sky-400/80">
                      #{t.replace(/\s+/g, "")}
                    </span>
                  ))}
                </div>
                <a
                  href={`/projects/${p.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300 w-fit"
                >
                  View Details <ExternalLink size={12} />
                </a>
              </div>
            </DetectionFrame>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">04 · CASE STUDIES</p>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3 text-stone-100">
          Implementation Deep Dives
        </h2>
        <p className="text-stone-400 mb-12 max-w-xl">
          Architecture-focused write-ups on how AI fits into real-world
          industry systems — not research papers, but implementation
          breakdowns.
        </p>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
          {caseStudies.map((c) => (
            <DetectionFrame key={c.title} label={c.title} conf={`status: ${c.status.toLowerCase()}`}>
              <div className="border border-dashed border-stone-700 bg-stone-800/20 p-6 h-full flex flex-col">
                <h3 className="text-lg font-semibold text-stone-100 mb-2">{c.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed flex-1">{c.desc}</p>
                <span className="mt-5 w-fit text-[10px] font-mono px-2 py-1 border text-stone-500 border-stone-600/40">
                  {c.status}
                </span>
              </div>
            </DetectionFrame>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">05 · EXPERIENCE</p>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-10 text-stone-100">Timeline</h2>
        <div className="border-l border-stone-800 pl-6 space-y-10">
          <div>
            <p className="font-mono text-xs text-sky-400 mb-1">PRESENT</p>
            <h3 className="text-lg font-semibold text-stone-100">AI Engineer</h3>
            <p className="text-sm text-stone-400 mt-1">
              Building and training AI/ML models across computer vision and
              LLM-driven systems, deploying to production — including a live
              vision system running in a real venue.
            </p>
          </div>
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">06 · RESUME</p>
        <div className="border border-stone-800 bg-stone-800/30 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <FileText className="text-sky-400 shrink-0 mt-1" size={28} />
            <div>
              <h2 className="text-xl font-semibold text-stone-100 mb-1">Full Resume</h2>
              <p className="text-sm text-stone-400 max-w-md">
                A complete breakdown of experience, projects, and technical
                skills — available as a PDF.
              </p>
            </div>
          </div>
          <a
            href={profile.resume_url || "/resume.pdf"}
            download
            className="shrink-0 inline-flex items-center gap-2 bg-amber-400 text-stone-900 font-mono text-sm px-5 py-3 hover:bg-amber-300 transition-colors"
          >
            Download PDF <Download size={16} />
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24 border-t border-stone-800">
        <DetectionFrame label="[end_of_frame]" conf="reach out">
          <div className="border border-stone-800 bg-stone-800/40 p-8 sm:p-12 text-center">
            <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">07 · CONTACT</p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-stone-100 mb-6">
              Let's build something worth detecting.
            </h2>
            <p className="text-stone-400 max-w-md mx-auto mb-8">
              Open to opportunities, collaborations, and conversations about
              computer vision, ML systems, or research.
            </p>
            <div className="flex items-center justify-center gap-6">
              <a href={`mailto:${profile.email}`} aria-label="Email" className="text-stone-400 hover:text-amber-400 transition-colors">
                <Mail size={22} />
              </a>
              <a href={profile.github} aria-label="GitHub" className="text-stone-400 hover:text-amber-400 transition-colors">
                <Github size={22} />
              </a>
              <a href={profile.linkedin} aria-label="LinkedIn" className="text-stone-400 hover:text-amber-400 transition-colors">
                <Linkedin size={22} />
              </a>
            </div>
          </div>
        </DetectionFrame>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-stone-500">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="text-stone-600">built with detection frames · v1.0</span>
        </div>
      </footer>
    </div>
  );
}
