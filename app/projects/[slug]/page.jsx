import { ArrowLeft, ArrowRight, Github, ExternalLink } from "lucide-react";
import data from "../../../data/data.json";
import TopNav from "../../../components/TopNav";

// Same signature element as the homepage — corner-bracket "detection
// frame" echoing an object-detection bounding box.
function DetectionFrame({ children, label, conf, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      {(label || conf) && (
        <div className="absolute -top-6 left-0 flex items-center gap-2 font-mono text-[11px] tracking-wide text-blue-700">
          {label && <span>{label}</span>}
          {conf && <span className="text-blue-700">{conf}</span>}
        </div>
      )}
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-blue-600/70" />
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-blue-600/70" />
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-blue-600/70" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-blue-600/70" />
      {children}
    </div>
  );
}

// Tells Next.js which slugs exist at build time, so every project in
// data.json gets its own static page automatically — add a project in
// the content tool, push, and a new page appears with no code changes.
export function generateStaticParams() {
  return data.projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const item = data.projects.find(p => p.slug === params.slug);
  return item ? {title: item.title + " | " + data.profile.name, description: item.desc} : {};
}

export default function ProjectDetailPage({ params }) {
  const projectIndex = data.projects.findIndex((p) => p.slug === params.slug);
  const project = data.projects[projectIndex];

  if (!project) {
    return (
      <div className="min-h-screen bg-[#faf9f5] text-slate-950">
        <TopNav />
        <div className="flex items-center justify-center py-32">
          <p className="font-mono text-slate-700">Project not found.</p>
        </div>
      </div>
    );
  }

  const prevProject = data.projects[(projectIndex - 1 + data.projects.length) % data.projects.length];
  const nextProject = data.projects[(projectIndex + 1) % data.projects.length];

  return (
    <div className="min-h-screen bg-[#faf9f5] text-slate-950 selection:bg-blue-700 selection:text-white">
      <TopNav />
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Back link */}
        <a
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-700 hover:text-blue-700 transition-colors mb-12"
        >
          <ArrowLeft size={14} /> Back to all projects
        </a>

        {/* Header */}
        <DetectionFrame label="[project]" conf={`status: ${project.status.toLowerCase()}`}>
          <div className="border border-slate-300 bg-white p-8 sm:p-10">
            <h1 className="text-3xl sm:text-4xl tracking-tight font-bold text-slate-950 mb-2">
              {project.title}
            </h1>
            <p className="text-slate-700 mb-6">{project.subtitle}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-3 py-1.5 border border-slate-300 text-blue-700"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  className="inline-flex items-center gap-2 border border-slate-300 text-slate-950 font-mono text-sm px-4 py-2.5 hover:border-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Github size={16} /> Source
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  className="inline-flex items-center gap-2 bg-blue-700 text-white font-mono text-sm px-4 py-2.5 hover:bg-blue-800 transition-colors"
                >
                  Live Demo <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </DetectionFrame>

        {/* Problem */}
        {project.problem && (
          <section className="mt-20">
            <p className="font-mono text-xs tracking-widest text-blue-700 mb-4">THE PROBLEM</p>
            <p className="text-slate-700 leading-relaxed text-lg">{project.problem}</p>
          </section>
        )}

        {project.sample && (
          <aside className="my-10 border-l-2 border-blue-600 pl-5">
            <h2 className="font-mono text-xs text-blue-700 mb-2">EXAMPLE SCENARIO · SAMPLE DATA</h2>
            <p className="text-slate-950">{project.sample}</p>
          </aside>
        )}
        <a className="inline-block underline text-blue-700 mb-10" href={"mailto:" + data.profile.email + "?subject=" + encodeURIComponent("Project inquiry: " + project.title)}>Discuss a similar project</a>
        {/* Architecture */}
        {project.architecture?.length > 0 && (
          <section className="mt-20">
            <p className="font-mono text-xs tracking-widest text-blue-700 mb-8">ARCHITECTURE</p>
            <div className="space-y-8">
              {project.architecture.map((a, i) => (
                <div key={a.title} className="flex gap-3">
                  <span className="font-mono text-sm text-blue-700 shrink-0 pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-slate-950 font-semibold mb-1">{a.title}</h3>
                    <p className="text-slate-700 text-sm leading-relaxed">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Challenges */}
        {project.challenges?.length > 0 && (
          <section className="mt-20">
            <p className="font-mono text-xs tracking-widest text-blue-700 mb-8">
              CHALLENGES &amp; SOLUTIONS
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {project.challenges.map((c) => (
                <div key={c.title} className="border border-slate-300 bg-white p-5">
                  <h3 className="text-slate-950 font-semibold mb-2 text-sm">{c.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Results */}
        {project.results?.length > 0 && (
          <section className="mt-20">
            <p className="font-mono text-xs tracking-widest text-blue-700 mb-8">SNAPSHOT</p>
            <div className="grid border border-slate-300" style={{ gridTemplateColumns: `repeat(${project.results.length}, 1fr)` }}>
              {project.results.map((r, i) => (
                <div
                  key={r.label}
                  className={`p-5 ${i !== project.results.length - 1 ? "border-r border-slate-300" : ""}`}
                >
                  <p className="font-mono text-[10px] text-slate-700 mb-1">{r.label}</p>
                  <p className="font-mono text-sm text-blue-700">{r.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next nav */}
        {data.projects.length > 1 && (
          <nav className="mt-16 gap-4 pt-8 border-t border-slate-300 flex items-center justify-between font-mono text-xs">
            <a
              href={`/projects/${prevProject.slug}`}
              className="flex items-center gap-2 text-slate-700 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft size={14} /> {prevProject.title}
            </a>
            <a
              href={`/projects/${nextProject.slug}`}
              className="flex items-center gap-2 text-slate-700 hover:text-blue-700 transition-colors text-right"
            >
              {nextProject.title} <ArrowRight size={14} />
            </a>
          </nav>
        )}
      </div>
    </div>
  );
}