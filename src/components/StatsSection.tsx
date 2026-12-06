import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface StatMetric {
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  context: string;
}

const STATS: StatMetric[] = [
  {
    target: 60,
    suffix: ' FPS',
    label: 'Target Frame Pacing',
    context: 'Hardware-accelerated rendering across desktop & mobile WebGL2',
  },
  {
    target: 142,
    suffix: '+',
    label: '3D Worlds Shipped',
    context: 'Interactive product stages, configurators, and spatial sites since 2021',
  },
  {
    target: 1.8,
    decimals: 1,
    suffix: 's',
    label: 'Median First Render',
    context: 'Compressed geometry pipelines streamed over global edge CDNs',
  },
  {
    target: 38,
    suffix: '%',
    label: 'Conversion Lift',
    context: 'Measured buyer engagement increase on client 3D product showcases',
  },
];

function AnimatedCounter({
  target,
  decimals = 0,
  suffix,
  active,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="font-mono tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio performance metrics"
      className="py-20 border-t border-slate-800/60 bg-[#080c18]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="p-6 rounded-2xl bg-[#0b1020]/70 border border-slate-800/80"
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                <AnimatedCounter
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  active={inView}
                />
              </div>
              <div className="mt-2 text-sm font-semibold text-white">{stat.label}</div>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{stat.context}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
