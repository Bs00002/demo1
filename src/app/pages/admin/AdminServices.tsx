import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "motion/react";
import { Trash2, Edit2, Plus, X, ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: "draft" | "published";
}

const DEFAULT_SERVICES: Service[] = [
  {
    id: "1",
    title: "Enterprise Software Engineering",
    description: "Custom applications architected for scale, security, and maintainability. From legacy modernization to greenfield development.",
    tags: ["Microservices", "APIs", "Cloud Native"],
    status: "published",
  },
  {
    id: "2",
    title: "Cloud Infrastructure & DevOps",
    description: "AWS, Azure, and GCP solutions with automated CI/CD pipelines, infrastructure as code, and 24/7 monitoring.",
    tags: ["AWS", "Kubernetes", "Terraform"],
    status: "published",
  },
  {
    id: "3",
    title: "Data Engineering & AI",
    description: "Build intelligent systems with machine learning, real-time analytics, and enterprise data platforms.",
    tags: ["ML/AI", "Big Data", "Analytics"],
    status: "published",
  },
  {
    id: "4",
    title: "Security & Compliance",
    description: "SOC 2, HIPAA, and GDPR-compliant architectures with penetration testing and security audits.",
    tags: ["SOC 2", "Pentesting", "GDPR"],
    status: "published",
  },
  {
    id: "5",
    title: "Mobile & IoT Solutions",
    description: "Native iOS/Android apps and IoT platforms for connected device ecosystems at enterprise scale.",
    tags: ["iOS", "Android", "IoT"],
    status: "published",
  },
  {
    id: "6",
    title: "Digital Transformation",
    description: "Strategic consulting and execution to modernize legacy systems and adopt next-generation technologies.",
    tags: ["Strategy", "Migration", "Training"],
    status: "published",
  },
];

export function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
    status: "published" as const,
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    const stored = localStorage.getItem("admin_services");
    if (stored) {
      try {
        setServices(JSON.parse(stored));
      } catch {
        setServices(DEFAULT_SERVICES);
        localStorage.setItem("admin_services", JSON.stringify(DEFAULT_SERVICES));
      }
    } else {
      setServices(DEFAULT_SERVICES);
      localStorage.setItem("admin_services", JSON.stringify(DEFAULT_SERVICES));
    }
  };

  const saveServices = (updatedServices: Service[]) => {
    setServices(updatedServices);
    localStorage.setItem("admin_services", JSON.stringify(updatedServices));
    window.dispatchEvent(new CustomEvent("servicesUpdated"));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const tags = formData.tags.split(",").map((t) => t.trim()).filter(Boolean);
      
      if (editingId) {
        const updated = services.map(s =>
          s.id === editingId
            ? { ...s, ...formData, tags }
            : s
        );
        saveServices(updated);
      } else {
        const newService: Service = {
          id: Date.now().toString(),
          title: formData.title,
          description: formData.description,
          tags,
          status: formData.status,
        };
        saveServices([...services, newService]);
      }

      setFormData({ title: "", description: "", tags: "", status: "published" });
      setEditingId(null);
      setShowForm(false);
      setLoading(false);
    }, 300);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    saveServices(services.filter(s => s.id !== id));
  };

  const handleEdit = (service: Service) => {
    setFormData({
      title: service.title,
      description: service.description,
      tags: service.tags.join(", "),
      status: service.status,
    });
    setEditingId(service.id);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Admin Header */}
      <header className="border-b border-white/5 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Website</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5 text-blue-400" />
            <span className="text-lg font-semibold">Admin Panel</span>
          </div>
        </div>
      </header>

      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Services Management</h2>
              <p className="text-gray-400">Add, edit, and delete service offerings - changes auto-saved to localStorage</p>
            </div>
            <button
              onClick={() => {
                setShowForm(true);
                setEditingId(null);
                setFormData({ title: "", description: "", tags: "", status: "published" });
              }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-lg font-medium transition-all shadow-lg hover:shadow-blue-500/25"
            >
              <Plus className="w-5 h-5" />
              Add Service
            </button>
          </div>

          {/* Form Modal */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-slate-900 rounded-2xl border border-white/10 p-8 w-full max-w-2xl shadow-2xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">
                    {editingId ? "Edit Service" : "Add New Service"}
                  </h3>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                    }}
                    className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Service Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                      placeholder="Enter service title"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all resize-none"
                      placeholder="Enter service description"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tags (comma separated)</label>
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="e.g., Cloud, Security, DevOps, Kubernetes"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "draft" | "published" })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Saving..." : "Save Service"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 py-3 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl font-medium transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}

          {/* Services List */}
          <div className="space-y-4">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-900/50 p-6 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{service.description}</p>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                    service.status === "published"
                      ? "bg-green-500/15 text-green-400 border border-green-500/20"
                      : "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20"
                  }`}>
                    {service.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {service.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-full text-xs bg-white/5 text-gray-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(service)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 text-gray-300 hover:text-blue-400 transition-all text-sm font-medium"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 text-gray-300 hover:text-red-400 transition-all text-sm font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {services.length === 0 && !showForm && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10">
                <Plus className="w-10 h-10 text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No services yet</h3>
              <p className="text-gray-400 mb-6">Get started by adding your first service</p>
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium transition-all"
              >
                Create First Service
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
