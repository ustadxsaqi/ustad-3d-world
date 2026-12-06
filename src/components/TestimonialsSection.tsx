import { motion } from 'motion/react';

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Our previous static product gallery forced engineering teams onto live calls just to explain lens tolerances. USTAD 3D World shipped an interactive optical explorer that cut pre-sales technical inquiries in half within six weeks.',
    author: 'Dr. Henrik Lindqvist',
    role: 'VP of Product Engineering',
    company: 'Helios Photonics Lab',
    outcome: '52% fewer spec clarification calls',
  },
  {
    quote:
      'Most WebGL agencies build heavy demos that stutter on mobile Safari. USTAD delivered our clearcoat vehicle configurator under 4 MB total payload, holding steady 60 FPS while lifting reservation deposits by 38%.',
    author: 'Nadia Al-Mansoor',
    role: 'Head of Digital Flagship',
    company: 'Vanguard Mobility Group',
    outcome: '+38% configurator deposit rate',
  },
  {
    quote:
      'Having real-time twilight reflections and structural cutaways directly inside a browser link replaced bulky desktop CAD viewers during civic approvals and helped us sign off six weeks ahead of schedule.',
    author: 'Tomasz Kowalczyk',
    role: 'Principal Partner',
    company: 'Nordic Civic Architects',
    outcome: '6 weeks faster client approval',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="py-24 sm:py-32 border-t border-slate-800/60 bg-[#080c18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-wide text-cyan-400 mb-3">
            Client Outcomes · Verified Partners
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Trusted by engineering and creative teams worldwide
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="rounded-2xl p-7 sm:p-8 bg-[#0b1020] border border-slate-800/80 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono text-purple-300 mb-4">{item.outcome}</div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-8 pt-5 border-t border-slate-800/80">
                <div className="font-display text-sm font-semibold text-white">{item.author}</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {item.role} · {item.company}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
