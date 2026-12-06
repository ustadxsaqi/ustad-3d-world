import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import ShowcaseSceneCanvas, { ShowcaseShape } from './ShowcaseSceneCanvas';

interface ShapeOption {
  id: ShowcaseShape;
  label: string;
  subtitle: string;
}

interface ColorOption {
  name: string;
  hex: string;
}

const SHAPES: ShapeOption[] = [
  { id: 'torusKnot', label: 'Torus Knot', subtitle: 'Continuous parametric ribbon with inner crystal' },
  { id: 'sphere', label: 'Sphere', subtitle: 'Geodesic orb encased in dual orbital gimbals' },
  { id: 'cube', label: 'Cube', subtitle: 'Beveled monolith with corner brackets & core' },
  { id: 'pyramid', label: 'Pyramid', subtitle: 'Stepped tetrahedron with levitating apex' },
];

const COLOR_SWATCHES: ColorOption[] = [
  { name: 'Electric Cyan', hex: '#06B6D4' },
  { name: 'Royal Violet', hex: '#8B5CF6' },
  { name: 'Aurora Emerald', hex: '#10B981' },
  { name: 'Solar Amber', hex: '#F59E0B' },
  { name: 'Crimson Rose', hex: '#F43F5E' },
  { name: 'Platinum Silver', hex: '#E2E8F0' },
];

export default function ShowcaseSection() {
  const [shape, setShape] = useState<ShowcaseShape>('torusKnot');
  const [colorHex, setColorHex] = useState<string>(COLOR_SWATCHES[0].hex);
  const [wireframeOverlay, setWireframeOverlay] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  const activeShapeMeta = SHAPES.find((s) => s.id === shape) ?? SHAPES[0];
  const activeColorMeta = COLOR_SWATCHES.find((c) => c.hex === colorHex) ?? COLOR_SWATCHES[0];

  return (
    <section id="playground" className="py-24 sm:py-32 border-t border-slate-800/60 bg-[#06080f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-cyan-400 mb-3">
              Interactive 3D Playground · Live Material Engine
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Inspect geometry and surface finishes in real time
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Select any primitive assembly below and tune its anodized clearcoat finish. Drag anywhere inside the viewport to orbit 360 degrees.
          </p>
        </motion.div>

        {/* Controls Bar above the unobstructed 3D viewport */}
        <div className="mb-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Shape Selector */}
          <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-[#0b1020] border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-xs font-medium text-slate-400">01. Select Geometry</span>
              <span className="text-xs text-cyan-300 truncate">{activeShapeMeta.subtitle}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SHAPES.map((item) => {
                const isSelected = shape === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setShape(item.id)}
                    aria-pressed={isSelected}
                    className={`px-3 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                      isSelected
                        ? 'bg-gradient-to-r from-cyan-400/20 to-purple-500/20 border-cyan-400 text-white'
                        : 'bg-[#070a14] border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Finish Selector */}
          <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-[#0b1020] border border-slate-800/80 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-xs font-medium text-slate-400">02. Select Anodized Finish</span>
              <span className="text-xs font-mono text-purple-300">{activeColorMeta.name}</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {COLOR_SWATCHES.map((swatch) => {
                const isSelected = colorHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => setColorHex(swatch.hex)}
                    aria-pressed={isSelected}
                    aria-label={swatch.name}
                    title={swatch.name}
                    className={`group flex items-center justify-center gap-2 px-2.5 py-2.5 rounded-xl border text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                      isSelected
                        ? 'border-white bg-slate-800/90 text-white'
                        : 'border-slate-800 bg-[#070a14] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/25"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{swatch.name.split(' ')[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Unobstructed 3D Viewport with Collapsible Bottom Dock */}
        <div className="relative h-[460px] sm:h-[540px] w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#080b16]">
          <ShowcaseSceneCanvas
            shape={shape}
            colorHex={colorHex}
            wireframeOverlay={wireframeOverlay}
            autoRotate={autoRotate}
            resetSignal={resetSignal}
          />

          {/* Top-left minimal specimen label (no backdrop-blur over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-6 px-3.5 py-2 rounded-lg bg-[#06080f]/85 border border-slate-800/90">
            <div className="text-xs text-slate-400">
              Specimen · <span className="text-slate-100 font-medium">{activeShapeMeta.label}</span> ·{' '}
              <span className="font-mono text-cyan-300">{activeColorMeta.name}</span>
            </div>
          </div>

          {/* Collapsible Bottom Dock (no backdrop-blur over WebGL) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-xl flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#06080f]/90 border border-slate-800 text-[11px] font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  Show Controls
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  Hide Controls
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="w-full px-3 sm:px-4 py-2.5 rounded-xl bg-[#06080f]/92 border border-slate-800 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <span className="text-xs text-slate-400 hidden sm:inline whitespace-nowrap">
                  Drag to orbit 360°
                </span>

                <div className="flex items-center gap-2 mx-auto sm:mx-0">
                  <button
                    type="button"
                    onClick={() => setWireframeOverlay((prev) => !prev)}
                    aria-pressed={wireframeOverlay}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      wireframeOverlay
                        ? 'bg-cyan-400/15 border-cyan-400/70 text-cyan-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Wireframe {wireframeOverlay ? 'On' : 'Off'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoRotate((prev) => !prev)}
                    aria-pressed={autoRotate}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      autoRotate
                        ? 'bg-purple-500/15 border-purple-400/70 text-purple-200'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    Auto-Rotate {autoRotate ? 'On' : 'Off'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setResetSignal((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset View
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
