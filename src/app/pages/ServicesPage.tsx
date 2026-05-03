import { motion } from "motion/react";
import { Services } from "../components/Services";
import { ArrowRight, ShieldCheck, Cloud, Code2, Sparkles } from "lucide-react";

const serviceHighlights = [
  {
    icon: Cloud,
    title: "Cloud-native engineering",
    description: "Automated provisioning, resilient architecture, and security-first operations across AWS, Azure, and Google Cloud.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise security",
    description: "Built-in compliance, mature identity controls, and proactive risk management for regulated environments.",
  },
  {
    icon: Code2,
    title: "Modern software delivery",
    description: "Continuous delivery pipelines, automated testing, and observability that keep releases fast and dependable.",
  },
  {
    icon: Sparkles,
    title: "Digital transformation",
    description: "Transformation programs that modernize legacy platforms and unlock new customer experiences.",
  },
];

export function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white antialiased">
      <section className="relative overflow-hidden bg-slate-950 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/50 via-slate-950 to-purple-950/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-center">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.35em] text-blue-400/80 mb-4">Services</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-6">
                Strategic technology services for enterprise-scale transformation.
              </h1>
              <p className="text-lg leading-8 text-gray-400 mb-10">
                Our services are designed to reduce risk, accelerate time to value, and support long-term growth with resilient systems and measurable outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-medium text-white transition hover:bg-blue-500"
                >
                  Talk to an expert
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#case-studies"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-medium text-gray-200 transition hover:border-blue-400/40 hover:text-white"
                >
                  Explore case studies
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {serviceHighlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.9)]"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 mb-5">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-semibold text-white mb-3">{item.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-400/80 mb-4">Core capabilities</p>
            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-semibold text-white tracking-tight">
              Services that move the business needle.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-400">
              From cloud modernization to secure data platforms, our services are tailored to help you deliver reliability, efficiency, and innovation.
            </p>
          </div>

          <Services />
        </div>
      </section>

      <section className="bg-slate-900 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-10 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.9)]">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-blue-300/80 mb-4">Ready for impact</p>
                <h3 className="text-3xl font-semibold text-white mb-4">Deliver enterprise software with certainty.</h3>
                <p className="text-lg leading-8 text-gray-400">
                  We help leaders reduce technical debt, accelerate innovation, and improve operational resilience through pragmatic digital transformation.
                </p>
              </div>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                  <p className="font-semibold text-white mb-2">Managed program delivery</p>
                  <p>Dedicated delivery leadership, transparent reporting, and executive alignment across transformation initiatives.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                  <p className="font-semibold text-white mb-2">Cross-disciplinary teams</p>
                  <p>Combined product, engineering, and security expertise to deliver digital platforms that perform in production.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
