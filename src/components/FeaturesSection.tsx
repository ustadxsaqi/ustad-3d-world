import { motion } from 'motion/react';
import TiltCard from './TiltCard';

interface CapabilityItem {
  index: string;
  title: string;
  discipline: string;
  description: string;
  metric: string;
  spanClass: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Physically-Based Shaders & Reflections',
    discipline: 'WebGL2 · GLSL · Studio IBL',
    description:
      'Custom metallic, clearcoat, and iridescent material pipelines calibrated against procedural studio environment maps so products read with crisp depth on any display.',
    metric: '1.1ms average shader frame budget',
    spanClass: 'lg:col-span-2',
  },
  {
    index: '02',
    title: 'Real-Time Product Configurators',
    discipline: 'Interactive Commerce · Orbit Controls',
    description:
      'Instant material swaps, component exploded views, and damped camera presets engineered to turn complex hardware into tactile browser experiences.',
    metric: '+38% buyer session dwell time',
    spanClass: 'lg:col-span-1',
  },
  {
    index: '03',
    title: 'Procedural Geometry & Particle Systems',
    discipline: 'InstancedMesh · BufferGeometry',
    description:
      'Mathematically driven splines, parametric surfaces, and GPU-friendly instanced particle fields that react seamlessly to pointer kinematics.',
    metric: 'Up to 50k instanced nodes at 60 FPS',
    spanClass: 'lg:col-span-1',
  },
  {
    index: '04',
    title: 'Adaptive Performance & Fallbacks',
    discipline: 'Hardware Detection · Asset Streaming',
    description:
      'Automatic GPU capability probing scales pixel ratios, shadow resolution, and frame pacing cleanly across flagship desktops, mobile phones, and virtualized workstations.',
    metric: '99.4% cross-browser WebGL resilience',
    spanClass: 'lg:col-span-2',
  },
];

export default function FeaturesSection() {
  return (
    <section id="capabilities" className="relative py-24 sm:py-32 border-t border-slate-800/60 bg-[#06080f] bg-spatial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-wide text-cyan-400 mb-3">
            Studio Capabilities · Engineering Architecture
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Precision 3D craft built for speed, clarity, and conversion
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Every scene in USTAD 3D World pairs tactile physical materials with strict runtime budgets—no bloated downloads or stalled viewports.
          </p>
        </motion.div>

        {/* Asymmetric 3-column Bento Grid with 3D-tilt glassmorphism cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={cap.spanClass}
            >
              <TiltCard className="h-full p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-400 mb-5">
                    <span className="font-mono text-cyan-300 tabular-nums">{cap.index}.</span>
                    <span>{cap.discipline}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    {cap.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Benchmark</span>
                  <span className="font-mono text-purple-300 tabular-nums">{cap.metric}</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
