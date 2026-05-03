import { motion } from "motion/react";
import { CaseStudies } from "../components/CaseStudies";
import { ArrowRight, BarChart3, ShieldCheck, Globe2 } from "lucide-react";

const proofPoints = [
  {
    icon: BarChart3,
    title: "Measurable outcomes",
    description: "Delivering performance gains, cost savings, and reliability improvements for enterprise portfolios.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted security",
    description: "Compliance-first delivery for regulated industries including finance, healthcare, and SaaS.",
  },
  {
    icon: Globe2,
    title: "Global delivery",
    description: "Worldwide coverage with local delivery teams and aligned engineering practices.",
  },
];

export function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white antialiased">
      <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/50 via-slate-950 to-blue-950/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.35em] text-blue-400/80 mb-4">Case studies</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-6">
                Proven delivery for the world's most demanding organizations.
              </h1>
              <p className="text-lg leading-8 text-gray-400 mb-10">
                Read how we helped finance, healthcare, retail, and SaaS leaders modernize systems, reduce risk, and accelerate customer value.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-medium text-white transition hover:bg-blue-500"
              >
                Start your story
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid gap-4">
              {proofPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.9)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 mb-5">
                    <point.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-semibold text-white mb-3">{point.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{point.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <CaseStudies />
        </div>
      </section>

      <section className="bg-slate-950 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-10 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.9)]">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-blue-300/80 mb-4">Impact</p>
                <h3 className="text-3xl font-semibold text-white mb-4">From pilot to production with confidence.</h3>
                <p className="text-lg leading-8 text-gray-400">
                  Our clients trust us to launch critical systems quickly without sacrificing performance, security, or governance.
                </p>
              </div>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                  <p className="font-semibold text-white mb-2">Rapid adoption</p>
                  <p>Clear rollout plans, training, and support to make complex digital initiatives stick.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                  <p className="font-semibold text-white mb-2">Business alignment</p>
                  <p>Strategy, metrics, and delivery aligned to the outcomes that matter most.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
