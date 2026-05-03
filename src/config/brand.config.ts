/**
 * White-label Configuration
 * Customize branding, colors, content, and metadata here
 */

export const brandConfig = {
  // Company branding
  company: {
    name: "AstraCore",
    tagline: "Enterprise Technology Solutions",
    description: "Enterprise IT services, digital transformation, cloud engineering, and security solutions for global organizations.",
    logo: "https://via.placeholder.com/200x50/020617/3b82f6?text=AstraCore",
  },

  // Contact information
  contact: {
    email: "hello@astracore.io",
    salesEmail: "sales@astracore.io",
    phone: "+1 (555) 123-4567",
    address: "123 Tech Street, San Francisco, CA 94105",
  },

  // Social media
  social: {
    twitter: "https://twitter.com/astracore",
    linkedin: "https://www.linkedin.com/company/astracore",
    github: "https://github.com/astracore",
  },

  // Color scheme
  theme: {
    primary: "#3b82f6", // Blue
    secondary: "#8b5cf6", // Purple
    accent: "#06b6d4", // Cyan
    background: "#020617", // Dark slate
    surface: "#0f172a", // Slate 900
    border: "rgba(255, 255, 255, 0.1)",
    text: {
      primary: "#f8fafc",
      secondary: "#cbd5e1",
      muted: "#94a3b8",
    },
  },

  // Navigation items
  navigation: {
    public: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    admin: [
      { name: "Dashboard", path: "/admin", icon: "LayoutDashboard" },
      { name: "Services", path: "/admin/services", icon: "FileText" },
      { name: "Pages", path: "/admin/pages", icon: "Layers" },
      { name: "Blog", path: "/admin/blog", icon: "BookOpen" },
    ],
  },

  // SEO and metadata
  seo: {
    title: "AstraCore - Enterprise Technology Solutions",
    description: "Enterprise IT services, digital transformation, cloud engineering, and security solutions for global organizations.",
    keywords: ["enterprise IT", "cloud infrastructure", "software engineering", "digital transformation"],
    ogImage: "https://via.placeholder.com/1200x630/020617/3b82f6?text=AstraCore",
  },

  // Customizable content sections
  content: {
    hero: {
      title: "Enterprise Technology Solutions That Scale",
      subtitle: "We architect, build, and maintain mission-critical systems for organizations ready to lead their industries.",
      cta1: "Schedule Consultation",
      cta2: "Watch Demo",
    },
    features: [
      {
        title: "Years in Business",
        value: "15+",
        description: "Serving enterprise clients since 2011",
      },
      {
        title: "Enterprise Clients",
        value: "200+",
        description: "Including 50+ Fortune 1000 companies",
      },
      {
        title: "Countries",
        value: "45+",
        description: "Global delivery with local expertise",
      },
      {
        title: "Client Retention",
        value: "99%",
        description: "Long-term partnerships built on trust",
      },
    ],
  },

  // Feature flags
  features: {
    enableBlog: true,
    enableCaseStudies: true,
    enableCareers: true,
    enableContactForm: true,
    enableNewsletterSignup: false,
  },
};

// Easy color access function
export function getThemeColor(key: string, fallback = "#3b82f6") {
  const keys = key.split(".");
  let value: any = brandConfig.theme;

  for (const k of keys) {
    value = value?.[k];
  }

  return value || fallback;
}
