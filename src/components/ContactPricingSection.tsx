import { FormEvent, useRef, useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export type EngagementTierId = 'sprint' | 'production' | 'enterprise';

interface PricingTier {
  id: EngagementTierId;
  name: string;
  price: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  highlighted?: boolean;
}

const TIERS: PricingTier[] = [
  {
    id: 'sprint',
    name: '3D Prototype Sprint',
    price: '$4,800',
    timeline: '2 weeks delivery',
    summary: 'Rapid interactive hero scene or proof-of-concept geometry viewer ready for stakeholder demos.',
    deliverables: [
      'Custom Three.js scene & lighting rig',
      'Cursor-reactive or OrbitControls camera',
      '60 FPS performance audit & mobile fallback',
    ],
  },
  {
    id: 'production',
    name: 'Production Configurator',
    price: '$12,500',
    timeline: '4–6 weeks delivery',
    summary: 'Full commercial product showcase with live material finishes, exploded views, and CMS hooks.',
    deliverables: [
      'Multi-part PBR materials & Studio IBL',
      'Variant switcher & camera preset choreography',
      'React / Next.js integration & edge asset tuning',
    ],
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Spatial Flagship Suite',
    price: 'Custom',
    timeline: '8+ weeks partnership',
    summary: 'End-to-end architectural digital twins, multi-scene storytelling, and dedicated shader engineering.',
    deliverables: [
      'Custom GLSL shaders & instanced environments',
      'Multi-viewpoint analytics & CAD pipeline tools',
      'Ongoing SLA optimization & quarterly updates',
    ],
  },
];

export default function ContactPricingSection() {
  const [selectedTier, setSelectedTier] = useState<EngagementTierId>('production');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; brief?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelectTier = (tierId: EngagementTierId) => {
    setSelectedTier(tierId);
    setSubmitted(false);
    nameInputRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; brief?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid work email address.';
    }
    if (brief.trim().length < 15) {
      nextErrors.brief = 'Share at least a brief sentence (15+ characters) about your 3D goals.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const selectedTierObj = TIERS.find((t) => t.id === selectedTier) ?? TIERS[1];

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-slate-800/60 bg-[#06080f] bg-spatial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-wide text-cyan-400 mb-3">
            Engagement Tiers & Project Inquiry
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Transparent scope from rapid prototype to flagship launch
          </h2>
        </motion.div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          {TIERS.map((tier) => {
            const isSelected = selectedTier === tier.id;
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#0e152b] border border-cyan-400/75'
                    : 'bg-[#0b1020] border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs mb-4">
                    <span className="font-mono text-slate-400">{tier.timeline}</span>
                    {tier.highlighted && (
                      <span className="text-cyan-300 font-medium">Most Selected</span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white">{tier.name}</h3>
                  <div className="mt-3 font-display text-3xl font-bold text-white tabular-nums">
                    {tier.price}
                  </div>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{tier.summary}</p>

                  <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                    {tier.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier(tier.id)}
                  className={`mt-8 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-400 to-purple-400 text-slate-950'
                      : 'bg-slate-900 border border-slate-700 text-slate-100 hover:border-cyan-400/60'
                  }`}
                >
                  {isSelected ? 'Selected in Brief Below' : `Choose ${tier.name}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Validated Contact Form */}
        <div className="rounded-2xl p-7 sm:p-10 bg-[#0b1020] border border-slate-800/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-purple-300 mb-2">Direct Studio Line</p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Start your 3D build with USTAD 3D World
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Share your product CAD files, brand direction, or spatial concept. We respond within one business day with a technical scope and interactive timeline.
            </p>
            <div className="mt-6 pt-6 border-t border-slate-800/80 space-y-2 text-sm text-slate-400">
              <div>
                Selected Scope:{' '}
                <span className="text-cyan-300 font-semibold">{selectedTierObj.name}</span>{' '}
                <span className="font-mono text-slate-300">({selectedTierObj.price})</span>
              </div>
              <div>Studio Email: hello@ustad3dworld.studio</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                className="p-6 sm:p-8 rounded-xl bg-[#070b17] border border-cyan-400/40 space-y-3"
              >
                <div className="flex items-center gap-3 text-cyan-300">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h4 className="font-display text-xl font-semibold text-white">
                    Project inquiry received
                  </h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Thank you, <span className="text-white font-medium">{name}</span>. We logged your{' '}
                  <span className="text-cyan-300 font-medium">{selectedTierObj.name}</span> brief for{' '}
                  <span className="font-mono text-slate-200">{email}</span> and will follow up within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setBrief('');
                  }}
                  className="mt-2 inline-flex items-center px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 rounded-lg hover:border-slate-500 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#06080f] border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#06080f] border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-tier" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Engagement Tier
                  </label>
                  <select
                    id="contact-tier"
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value as EngagementTierId)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#06080f] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  >
                    {TIERS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.price} · {t.timeline})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-brief" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Project Brief
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe the 3D object, configurator features, or interactive experience you want to launch..."
                    aria-invalid={Boolean(errors.brief)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#06080f] border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-y"
                  />
                  {errors.brief && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.brief}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-xl hover:brightness-110 active:scale-[0.99] transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Submit Project Brief
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
