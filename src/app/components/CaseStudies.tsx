import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    client: "Global Financial Services",
    title: "Real-Time Trading Platform Migration",
    industry: "FinTech",
    description: "Migrated legacy trading infrastructure to cloud-native architecture, reducing latency by 80% and achieving 99.99% uptime.",
    results: ["$2M annual cost savings", "80% latency reduction", "Zero-downtime migration"],
    color: "from-blue-500/10 to-cyan-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    client: "Healthcare Technology Leader",
    title: "HIPAA-Compliant Data Platform",
    industry: "Healthcare",
    description: "Built secure data lake processing 50M+ patient records daily with full HIPAA compliance and advanced analytics.",
    results: ["50M+ records/day", "HIPAA certified", "40% faster insights"],
    color: "from-purple-500/10 to-pink-500/10",
    borderColor: "border-purple-500/20",
  },
  {
    client: "Retail E-Commerce Giant",
    title: "Omnichannel Commerce Platform",
    industry: "Retail",
    description: "Unified online and in-store systems to deliver seamless customer experiences across 500+ locations.",
    results: ["45% conversion lift", "500+ stores connected", "Real-time inventory"],
    color: "from-green-500/10 to-emerald-500/10",
    borderColor: "border-green-500/20",
  },
  {
    client: "Enterprise SaaS Provider",
    title: "Multi-Tenant Infrastructure Rebuild",
    industry: "SaaS",
    description: "Redesigned core platform for 10,000+ enterprise clients with enhanced security, compliance, and scalability.",
    results: ["10K+ clients onboarded", "99.98% uptime", "SOC 2 Type II certified"],
    color: "from-orange-500/10 to-red-500/10",
    borderColor: "border-orange-500/20",
  },
];

export function CaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-slate-900 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/50 to-slate-900"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
            Client Success Stories
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Real projects, measurable results. See how we've helped organizations transform their technology and achieve their business objectives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className={`relative p-8 lg:p-10 rounded-2xl bg-gradient-to-br ${study.color} border ${study.borderColor} hover:border-white/10 transition-all duration-300 h-full flex flex-col`}>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">{study.industry}</span>
                  <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>

                <h3 className="text-2xl lg:text-3xl text-white mb-3 font-medium">
                  {study.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{study.client}</p>
                <p className="text-gray-400 mb-8 leading-relaxed flex-grow">
                  {study.description}
                </p>

                <div className="space-y-2 pt-6 border-t border-white/5">
                  {study.results.map((result, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1 h-1 rounded-full bg-blue-400"></div>
                      <span>{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
