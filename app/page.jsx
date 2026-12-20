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
const { profile, skills, projects } = data;

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    {label:"Work",href:"#work"}, {label:"Demo",href:"/search?mode=image"},
    {label:"Services",href:"#services"}, {label:"Skills",href:"#skills"},
    {label:"Resume",href:"#resume"}, {label:"Contact",href:"#contact"}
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

      <main className="max-w-5xl mx-auto px-6">
        <header id="top" className="py-20 sm:py-28">
          <DetectionFrame label="[01]" conf="LAHORE · PAKISTAN">
            <div className="p-5 sm:p-10 border border-stone-800">
              <p className="font-mono text-sm text-amber-400">{profile.role}</p>
              <h1 className="mt-4 text-5xl sm:text-7xl font-semibold tracking-tight">{profile.name}</h1>
              <p className="mt-6 text-xl sm:text-3xl text-stone-300 max-w-2xl">{profile.tagline}</p>
              <div className="flex gap-5 flex-wrap items-center mt-8">
                <a href="#work" className="bg-amber-400 text-stone-950 font-semibold py-3 px-5">Explore projects ↓</a>
                <a href="/search?mode=image" className="text-sky-300 underline">Try image search</a>
                <a href="#contact" className="underline">Discuss a project</a>
              </div>
            </div>
          </DetectionFrame>
        </header>
        <section id="work" className="scroll-mt-20">
          <h2 className="text-3xl font-semibold mb-8">Selected work</h2>
          {projects.map((p,i)=>(
            <article key={p.slug} className="grid sm:grid-cols-[3rem_1fr_auto] items-start gap-4 border-t border-stone-700 py-8">
              <span className="font-mono text-amber-400">0{i+1}</span>
              <div>
                <p className="font-mono text-xs text-sky-300">{p.status}</p>
                <h3 className="text-2xl font-medium mt-2"><a href={"/projects/"+p.slug} className="hover:text-amber-400">{p.title} ↗</a></h3>
                <p className="text-stone-300 max-w-xl my-3">{p.desc}</p>
                <p className="text-stone-400 text-sm">{p.tech.join(" · ")}</p>
                {p.sample && <details className="mt-4 max-w-xl"><summary className="cursor-pointer text-sm text-amber-300">Example scenario · sample data</summary><p className="mt-2 text-stone-300">{p.sample}</p></details>}
              </div>
              <div className="flex sm:flex-col gap-4 text-sm underline">
                {p.github && <a href={p.github}>GitHub</a>}
                {p.demo && <a href={p.demo}>Try demo</a>}
                <a href={"/projects/"+p.slug}>Details</a>
              </div>
            </article>
          ))}
        </section>
        <section id="services" className="border-t border-stone-700 py-16">
          <div id="case-studies" className="scroll-mt-24">
            <h2 className="text-3xl font-semibold mb-6">What do you need to build?</h2>
            {[["Connect an AI agent to your ordering system","yavar"],["Analyze activity in video streams","snooker-auto-analysis"],["Add visual search to a catalog","semantic-image-search"]].map(([label,slug])=>(
              <a key={slug} href={"/projects/"+slug} className="block py-3 text-sky-300 hover:underline">{label} ↗</a>
            ))}
            <a className="block py-3 text-sky-300 hover:underline" href={"mailto:"+profile.email+"?subject=Python%20API%20project"}>Build a Django or FastAPI backend ↗</a>
          </div>
          <div id="about" className="mt-12 scroll-mt-24"><h2 id="experience" className="text-xl mb-3 scroll-mt-24">Engineering background</h2><p className="max-w-2xl text-stone-300">{profile.bio}</p></div>
        </section>
      </main>
      <section id="skills" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">STACK</p>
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
      <section id="resume" className="max-w-5xl mx-auto px-6 py-20 border-t border-stone-800">
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">RESUME</p>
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
            <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">CONTACT</p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-stone-100 mb-6">
              What are you working on?
            </h2>
            <p className="text-stone-400 max-w-md mx-auto mb-8">
              Tell me what you want to improve, what you use today and what a good result looks like.</p>
            <a className="inline-block mb-6 text-amber-300 underline" href={"mailto:"+profile.email}>{profile.email}</a>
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
