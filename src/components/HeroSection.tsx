import { ArrowRight, MousePointer2 } from 'lucide-react';
import { motion } from 'motion/react';
import HeroSceneCanvas from './HeroSceneCanvas';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden flex items-center pt-16 bg-[#06080f]"
    >
      {/* Full-viewport interactive Three.js 3D canvas */}
      <div className="absolute inset-0 z-0">
        <HeroSceneCanvas />
      </div>

      {/* Measured contrast scrim so left-aligned editorial copy passes WCAG AA */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#06080f]/95 via-[#06080f]/68 to-transparent lg:via-[#06080f]/52"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 z-[1] pointer-events-none bg-gradient-to-t from-[#06080f] to-transparent"
      />

      {/* Semantic DOM Hero Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28 pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-medium tracking-wide text-cyan-300 mb-5"
          >
            USTAD 3D World · Real-Time WebGL Studio · Interactive Spatial Engineering
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold tracking-tight text-white leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
          >
            Sculpting{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Interactive 3D Worlds
            </span>{' '}
            for the Modern Web
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
          >
            We engineer custom Three.js product configurators, physically-based shaders, and responsive spatial storytelling that run at 60 frames per second directly in the browser.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#playground"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-xl hover:brightness-110 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Launch 3D Playground
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#showcase"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-100 bg-[#0d1222]/90 border border-slate-700/80 rounded-xl hover:border-cyan-400/60 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Explore Client Work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-12 flex items-center gap-2.5 text-xs text-slate-400"
          >
            <MousePointer2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
            <span>Move your cursor across the canvas to steer the sculpture and particle field</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
