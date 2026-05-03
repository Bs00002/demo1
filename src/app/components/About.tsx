import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { Award, Users, Globe, TrendingUp } from "lucide-react";

function AnimatedCounter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <span ref={ref} className="text-4xl lg:text-5xl text-white font-medium">
      {prefix}{count}{suffix}
    </span>
  );
}

const stats = [
  {
    icon: Award,
    value: 15,
    suffix: "+",
    label: "Years in Business",
    description: "Serving enterprise clients since 2011",
  },
  {
    icon: Users,
    value: 200,
    suffix: "+",
    label: "Enterprise Clients",
    description: "Including 50+ Fortune 1000 companies",
  },
  {
    icon: Globe,
    value: 45,
    suffix: "+",
    label: "Countries",
    description: "Global delivery with local expertise",
  },
  {
    icon: TrendingUp,
    value: 99,
    suffix: "%",
    prefix: "",
    label: "Client Retention",
    description: "Long-term partnerships built on trust",
  },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-950/20 via-slate-950 to-slate-950"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-8 tracking-tight">
              Technology Partners You Can Trust
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p className="text-lg">
                Founded in 2011, we've grown from a boutique consultancy to a full-service technology partner for some of the world's most demanding organizations.
              </p>
              <p className="text-lg">
                Our team of 150+ engineers, architects, and consultants brings deep expertise across cloud infrastructure, enterprise software, data engineering, and security.
              </p>
              <p className="text-lg">
                We don't just build software; we become an extension of your team, sharing your goals and taking ownership of outcomes.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-6 lg:p-8 rounded-xl bg-slate-900/50 border border-white/5"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-5 h-5 text-blue-400" />
                </div>
                <div className="mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className="text-sm text-white mb-1 font-medium">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.description}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
