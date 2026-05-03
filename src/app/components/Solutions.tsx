import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Building2, Rocket, ArrowRight } from "lucide-react";

const solutions = [
  {
    icon: Building2,
    category: "Enterprise",
    title: "Mission-Critical Systems",
    description: "For organizations where downtime isn't an option. We build fault-tolerant, highly available systems that power your most critical operations.",
    features: [
      "99.99% uptime SLAs with automated failover",
      "Enterprise-grade security and compliance",
      "24/7 monitoring and incident response",
      "Dedicated technical account management",
    ],
    cta: "Discuss Your Requirements",
  },
  {
    icon: Rocket,
    category: "Growth-Stage",
    title: "Scalable Product Engineering",
    description: "Purpose-built for companies scaling rapidly. From MVP to millions of users, we architect systems that grow with your business.",
    features: [
      "Cloud-native architecture from day one",
      "Continuous delivery and deployment",
      "Performance optimization and monitoring",
      "Technical due diligence support",
    ],
    cta: "Explore Solutions",
  },
];

export function Solutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-slate-900 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
            Built for Your Stage
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Whether you're an established enterprise or a fast-growing startup, we tailor our approach to your unique challenges and objectives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-10 lg:p-12 rounded-2xl bg-slate-950/50 border border-white/5 hover:border-white/10 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <solution.icon className="w-7 h-7 text-blue-400" />
                  </div>
                  <span className="text-sm text-blue-400 uppercase tracking-wider font-medium">{solution.category}</span>
                </div>

                <h3 className="text-3xl text-white mb-4 font-medium">
                  {solution.title}
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                  {solution.description}
                </p>

                <ul className="space-y-4 mb-10 flex-grow">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                      <span className="text-[15px] leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="group/btn inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
                  <span className="font-medium">{solution.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
