import { useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { motion } from 'motion/react';

type ProjectCategory = 'All' | 'Spatial Web' | 'Product 3D' | 'Architecture';

interface GalleryProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  imagePath: string;
  imageAlt: string;
  summary: string;
  outcome: string;
  deliverables: string[];
}

const PROJECTS: GalleryProject[] = [
  {
    id: 'kinetic-torus',
    title: 'Kinetic Torus Pavilion',
    client: 'Kunsthalle Zurich Digital',
    category: 'Spatial Web',
    year: '2026',
    imagePath: '/src/assets/images/gallery_kinetic_sculpture_1796582427752.jpg',
    imageAlt: 'Suspended brushed titanium and obsidian kinetic torus sculpture inside a dark minimalist gallery',
    summary:
      'Interactive browser twin of a monumental museum installation featuring real-time reflections, anodized titanium shaders, and cursor-driven harmonic motion.',
    outcome: '+210% exhibition microsite session duration over 90 days',
    deliverables: ['Three.js PBR Pipeline', 'Custom GLSL Rim Shaders', 'Responsive Touch Orbit'],
  },
  {
    id: 'apex-hypercar',
    title: 'Eclipse EV Studio Configurator',
    client: 'Vanguard Mobility Group',
    category: 'Product 3D',
    year: '2026',
    imagePath: '/src/assets/images/gallery_automotive_studio_1796582427848.jpg',
    imageAlt: 'Matte charcoal electric hypercar inside a dark architectural studio with overhead cyan softbox strips',
    summary:
      'Photorealistic automotive showroom enabling live metallic paint finishes, wheel assembly swaps, and studio softbox lighting presets at 60 FPS.',
    outcome: '38% higher reservation deposit completion vs. static 2D gallery',
    deliverables: ['Clearcoat Car Paint Shader', 'Studio Softbox Rig', 'Draco Mesh Streaming'],
  },
  {
    id: 'parametric-pavilion',
    title: 'Parametric Glass Waterfront',
    client: 'Nordic Civic Architects',
    category: 'Architecture',
    year: '2025',
    imagePath: '/src/assets/images/gallery_spatial_architecture_1796582428188.jpg',
    imageAlt: 'Contemporary brutalist concrete pavilion at twilight with illuminated cyan and violet parametric glass facade',
    summary:
      'Walkable architectural visualization combining twilight water reflections, interior luminance controls, and structural wireframe cutaways for stakeholder reviews.',
    outcome: 'Approved municipal design review 6 weeks ahead of schedule',
    deliverables: ['Planar Water Reflections', 'Architectural Flythrough', 'Section Cutaway Controls'],
  },
  {
    id: 'spatial-optics',
    title: 'SOL-9000 Optical Instrument',
    client: 'Helios Photonics Lab',
    category: 'Product 3D',
    year: '2025',
    imagePath: '/src/assets/images/gallery_hardware_optic_1796582428777.jpg',
    imageAlt: 'Precision-machined anodized aluminum and sapphire crystal optical instrument on dark slate',
    summary:
      'Exploded-assembly hardware explorer showcasing knurled micrometer dials, sapphire lens refraction, and step-by-step calibration callouts.',
    outcome: '52% reduction in pre-sales engineering spec clarification calls',
    deliverables: ['Sapphire IOR Refraction', 'Exploded Assembly Kinematics', 'Technical Callout Pins'],
  },
];

const CATEGORIES: ProjectCategory[] = ['All', 'Spatial Web', 'Product 3D', 'Architecture'];

export default function GallerySection() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="showcase" className="py-24 sm:py-32 border-t border-slate-800/60 bg-[#06080f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-wide text-cyan-400 mb-3">
              Selected Productions · Gallery & Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Spatial experiences crafted for flagship launches
            </h2>
          </motion.div>

          {/* Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0b1020] border border-slate-800 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400 to-purple-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visibleProjects.map((project, idx) => {
            const imgBroken = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-2xl overflow-hidden bg-[#0b1020] border border-slate-800/80 hover:border-cyan-400/45 transition-colors duration-200 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080c18]">
                  {!imgBroken ? (
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.16),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(168,85,247,0.16),transparent_60%)]">
                      <Layers className="w-8 h-8 text-cyan-400 mb-3" />
                      <span className="font-display text-lg font-semibold text-white">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {/* Measured bottom contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent opacity-80"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Zero-pill metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
                      <span className="text-cyan-300 font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-purple-300 truncate">
                      {project.outcome}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      Inspect Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#0b1020] border border-slate-700/80 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#06080f]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imagePath}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#080c18]">
                  <Layers className="w-10 h-10 text-cyan-400" />
                </div>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study details"
                className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-[#06080f]/90 border border-slate-700 text-slate-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                <span className="text-cyan-300 font-medium">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{selectedProject.year}</span>
              </div>

              <h3 id="case-study-title" className="font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-5 pt-5 border-t border-slate-800">
                <div className="text-xs font-medium text-slate-400 mb-2">Delivered Architecture</div>
                <div className="text-sm text-slate-200">
                  {selectedProject.deliverables.join(' · ')}
                </div>
              </div>

              <div className="mt-5 p-4 rounded-xl bg-[#070a14] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400">Measured Business Impact</div>
                  <div className="text-sm font-semibold text-purple-300 mt-0.5">
                    {selectedProject.outcome}
                  </div>
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg whitespace-nowrap shrink-0"
                >
                  Request Similar Build
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
