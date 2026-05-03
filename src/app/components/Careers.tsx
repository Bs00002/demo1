import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Globe2, GraduationCap, Heart } from "lucide-react";

const benefits = [
  {
    icon: Code2,
    title: "Cutting-Edge Projects",
    description: "Work on complex, meaningful problems with modern tech stacks and best practices.",
  },
  {
    icon: Globe2,
    title: "Remote-First Culture",
    description: "Flexible work arrangements with teams distributed across 15+ countries.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "$5K annual learning budget, conference attendance, and dedicated growth time.",
  },
  {
    icon: Heart,
    title: "Comprehensive Benefits",
    description: "Health, dental, vision insurance, 401(k) matching, and unlimited PTO.",
  },
];

const openRoles = [
  { title: "Senior Cloud Architect", location: "Remote (US)", department: "Engineering" },
  { title: "Principal Software Engineer", location: "Remote (Global)", department: "Engineering" },
  { title: "Security Engineer", location: "Remote (US/EU)", department: "Security" },
  { title: "DevOps Engineering Lead", location: "Remote (Global)", department: "Infrastructure" },
];

export function Careers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-slate-950 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/10 via-slate-950 to-purple-950/10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
            Join Our Team
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            We're building the future of enterprise technology. If you're passionate about solving hard problems and making an impact, we'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 rounded-xl bg-slate-900/50 border border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                <benefit.icon className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg text-white mb-2 font-medium">{benefit.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-8">
            <h3 className="text-2xl text-white mb-2">Open Positions</h3>
            <p className="text-gray-400">Join us in one of these current openings</p>
          </div>

          <div className="space-y-4">
            {openRoles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                className="group p-6 rounded-xl bg-slate-900/30 border border-white/5 hover:border-white/10 hover:bg-slate-900/50 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-grow">
                    <h4 className="text-lg text-white mb-2 font-medium group-hover:text-blue-400 transition-colors">
                      {role.title}
                    </h4>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{role.department}</span>
                      <span aria-hidden="true">/</span>
                      <span>{role.location}</span>
                    </div>
                  </div>
                  <div className="text-gray-600 group-hover:text-blue-400 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-6">Don't see the right role? We're always looking for exceptional talent.</p>
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors text-white font-medium">
              Send General Application
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}
