import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { apiRequest } from "../lib/api";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
  });

  const submitContact = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("Sending...");
    try {
      await apiRequest("/contact", { method: "POST", body: JSON.stringify(form) });
      setStatus("Thanks. Your message was received.");
      setForm({ firstName: "", lastName: "", email: "", company: "", message: "" });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send message.");
    }
  };

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-slate-900 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
            Let's Talk
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Whether you have a specific project in mind or you're exploring options, we'd love to hear from you. Schedule a consultation to discuss how we can help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: MessageSquare,
              title: "Sales Inquiries",
              details: "sales@astracore.io",
              description: "New projects and strategic partnerships",
            },
            {
              icon: Mail,
              title: "General Questions",
              details: "hello@astracore.io",
              description: "General information and support",
            },
            {
              icon: Phone,
              title: "Phone",
              details: "+1 (555) 123-4567",
              description: "Mon-Fri, 9am-6pm EST",
            },
          ].map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 rounded-xl bg-slate-950/50 border border-white/5 hover:border-white/10 transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6">
                <contact.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg text-white mb-2 font-medium">{contact.title}</h3>
              <p className="text-blue-400 mb-2">{contact.details}</p>
              <p className="text-sm text-gray-500">{contact.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-10 lg:p-12 rounded-2xl bg-slate-950/50 border border-white/5">
            <h3 className="text-2xl text-white mb-8">Send Us a Message</h3>
            <form onSubmit={submitContact} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">First Name</label>
                  <input
                  type="text"
                  value={form.firstName}
                  onChange={(event) => setForm({ ...form, firstName: event.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-white/5 focus:border-blue-500/50 outline-none text-white placeholder-gray-600 transition-all"
                  placeholder="John"
                  required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Last Name</label>
                  <input
                  type="text"
                  value={form.lastName}
                  onChange={(event) => setForm({ ...form, lastName: event.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-white/5 focus:border-blue-500/50 outline-none text-white placeholder-gray-600 transition-all"
                  placeholder="Doe"
                  required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Work Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-white/5 focus:border-blue-500/50 outline-none text-white placeholder-gray-600 transition-all"
                  placeholder="john@company.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Company</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(event) => setForm({ ...form, company: event.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-white/5 focus:border-blue-500/50 outline-none text-white placeholder-gray-600 transition-all"
                  placeholder="Your Company Inc."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Project Details</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-white/5 focus:border-blue-500/50 outline-none text-white placeholder-gray-600 transition-all resize-none"
                  placeholder="Tell us about your project, timeline, and requirements..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors text-white font-medium"
              >
                Send Message
              </button>

              <p className="text-xs text-gray-500 text-center">
                {status || "We typically respond within 24 hours during business days"}
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
