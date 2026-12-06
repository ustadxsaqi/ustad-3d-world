export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05070d] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <a
            href="#hero"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap"
          >
            USTAD{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              3D World
            </span>
          </a>
          <p className="mt-2 text-xs text-slate-400 max-w-sm">
            Real-time WebGL engineering, interactive 3D configurators, and spatial storytelling built for the modern web.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
          <a href="#capabilities" className="hover:text-white transition-colors whitespace-nowrap">
            Capabilities
          </a>
          <a href="#playground" className="hover:text-white transition-colors whitespace-nowrap">
            Playground
          </a>
          <a href="#showcase" className="hover:text-white transition-colors whitespace-nowrap">
            Showcase
          </a>
          <a href="#reviews" className="hover:text-white transition-colors whitespace-nowrap">
            Reviews
          </a>
          <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
            Contact
          </a>
        </nav>

        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} USTAD 3D World. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
