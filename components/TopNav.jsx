import data from "../data/data.json";

export default function TopNav() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-stone-900/80 border-b border-stone-800">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="/" className="font-mono text-sm tracking-widest text-stone-100">
          <span className="text-amber-400">[</span>
          {data.profile.name || "Your Name"}
          <span className="text-amber-400">]</span>
        </a>
        <div className="flex items-center gap-6 sm:gap-8 font-mono text-xs tracking-wide text-stone-400">
          <a href="/#work" className="hover:text-amber-400 transition-colors">
            Work
          </a>
          <a href="/#case-studies" className="hidden sm:inline hover:text-amber-400 transition-colors">
            Case Studies
          </a>
          <a href="/search" className="hover:text-amber-400 transition-colors">
            Search Demo
          </a>
          <a href="/#contact" className="hidden sm:inline hover:text-amber-400 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
