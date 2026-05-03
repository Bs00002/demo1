import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Code2, Cloud, Database, Shield, Smartphone, Cog } from "lucide-react";

const fallbackServices = [
  {
    icon: Code2,
    title: "Enterprise Software Engineering",
    description: "Custom applications architected for scale, security, and maintainability. From legacy modernization to greenfield development.",
    tags: ["Microservices", "APIs", "Cloud Native"],
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure & DevOps",
    description: "AWS, Azure, and GCP solutions with automated CI/CD pipelines, infrastructure as code, and 24/7 monitoring.",
    tags: ["AWS", "Kubernetes", "Terraform"],
  },
  {
    icon: Database,
    title: "Data Engineering & AI",
    description: "Build intelligent systems with machine learning, real-time analytics, and enterprise data platforms.",
    tags: ["ML/AI", "Big Data", "Analytics"],
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "SOC 2, HIPAA, and GDPR-compliant architectures with penetration testing and security audits.",
    tags: ["SOC 2", "Pentesting", "GDPR"],
  },
  {
    icon: Smartphone,
    title: "Mobile & IoT Solutions",
    description: "Native iOS/Android apps and IoT platforms for connected device ecosystems at enterprise scale.",
    tags: ["iOS", "Android", "IoT"],
  },
  {
    icon: Cog,
    title: "Digital Transformation",
    description: "Strategic consulting and execution to modernize legacy systems and adopt next-generation technologies.",
    tags: ["Strategy", "Migration", "Training"],
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [services, setServices] = useState(fallbackServices);

  useEffect(() => {
    const loadServices = () => {
      const stored = localStorage.getItem("admin_services");
      if (stored) {
        try {
          const localServices = JSON.parse(stored);
          const icons = [Code2, Cloud, Shield, Database, Cog, Smartphone];
          setServices(localServices.map((service, index) => ({ ...service, icon: icons[index % icons.length] })));
        } catch {
          setServices(fallbackServices);
        }
      }
    };

    loadServices();
    
    const handleServicesUpdated = () => loadServices();
    window.addEventListener("servicesUpdated", handleServicesUpdated);
    return () => window.removeEventListener("servicesUpdated", handleServicesUpdated);
  }, []);

  return (
    <section ref={ref} id="services" className="py-24 lg:py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
            What We Do
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Full-stack technology services for enterprises that demand excellence, security, and scalability.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group h-full"
            >
              <motion.div 
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-900/40 border border-white/5 hover:border-blue-500/30 hover:bg-gradient-to-br hover:from-slate-900/90 hover:to-blue-950/30 transition-all duration-300 h-full shadow-lg hover:shadow-xl hover:shadow-blue-500/10"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-300 pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center mb-6 group-hover:from-blue-500/30 group-hover:to-blue-500/10 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                    <service.icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>

                  <h3 className="text-xl text-white mb-3 font-semibold group-hover:text-blue-200 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed text-[15px] group-hover:text-gray-300 transition-colors">{service.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag, i) => (
                      <motion.span 
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-400 border border-white/10 group-hover:bg-blue-500/10 group-hover:text-blue-300 group-hover:border-blue-500/30 transition-all duration-300"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
