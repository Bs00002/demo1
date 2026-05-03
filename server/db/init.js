import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");
const servicesFile = path.join(dataDir, "services.json");
const usersFile = path.join(dataDir, "users.json");
const pagesFile = path.join(dataDir, "pages.json");
const blogFile = path.join(dataDir, "blog.json");
const contactsFile = path.join(dataDir, "contacts.json");

export function initializeDB() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(usersFile)) {
    const defaultUsers = [
      {
        id: "1",
        email: "admin@astracore.io",
        password: "demo123", // In production, use bcrypt
        role: "admin",
      },
    ];
    fs.writeFileSync(usersFile, JSON.stringify(defaultUsers, null, 2));
  }

  if (!fs.existsSync(servicesFile)) {
    const defaultServices = [
      {
        id: "1",
        title: "Enterprise Software Engineering",
        description: "Custom applications architected for scale, security, and maintainability.",
        tags: ["Microservices", "APIs", "Cloud Native"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Cloud Infrastructure & DevOps",
        description: "AWS, Azure, and GCP solutions with automated CI/CD pipelines and platform guardrails.",
        tags: ["AWS", "Kubernetes", "Terraform"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "3",
        title: "Cybersecurity & Compliance",
        description: "Zero-trust architecture, compliance readiness, and continuous security operations.",
        tags: ["SOC 2", "Zero Trust", "Risk"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "4",
        title: "Data Platforms & AI Enablement",
        description: "Modern data foundations, analytics platforms, and AI-ready workflows for decision teams.",
        tags: ["Data Mesh", "Analytics", "AI"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "5",
        title: "Managed IT Operations",
        description: "24/7 operations, monitoring, service desk, endpoint management, and vendor governance.",
        tags: ["ITSM", "Monitoring", "Support"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "6",
        title: "Digital Workplace",
        description: "Secure collaboration environments, device strategy, and productivity platform modernization.",
        tags: ["Microsoft 365", "Identity", "Endpoint"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "7",
        title: "Enterprise Architecture Advisory",
        description: "Roadmaps, governance, and portfolio modernization for complex enterprise technology estates.",
        tags: ["Roadmaps", "Governance", "Modernization"],
        status: "published",
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(servicesFile, JSON.stringify(defaultServices, null, 2));
  }

  if (!fs.existsSync(pagesFile)) {
    const defaultPages = [
      {
        id: "home",
        title: "Enterprise Technology Solutions That Scale",
        slug: "home",
        excerpt: "Mission-critical IT, cloud, security, and engineering services for global organizations.",
        status: "published",
        updatedAt: new Date().toISOString(),
      },
      {
        id: "about",
        title: "Built for Complex Enterprise Environments",
        slug: "about",
        excerpt: "A senior delivery partner combining strategy, engineering, operations, and security.",
        status: "published",
        updatedAt: new Date().toISOString(),
      },
      {
        id: "contact",
        title: "Talk to an Enterprise Technology Advisor",
        slug: "contact",
        excerpt: "Start a conversation about modernization, cloud operations, security, or managed IT.",
        status: "published",
        updatedAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(pagesFile, JSON.stringify(defaultPages, null, 2));
  }

  if (!fs.existsSync(blogFile)) {
    const defaultPosts = [
      {
        id: "1",
        title: "How CIOs Can De-risk Cloud Modernization",
        slug: "de-risk-cloud-modernization",
        excerpt: "A practical operating model for cloud programs that need speed without losing control.",
        body: "Successful modernization programs balance platform standards, security controls, and measurable product outcomes.",
        status: "published",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "What Mature Managed IT Looks Like in 2026",
        slug: "mature-managed-it-2026",
        excerpt: "The best managed operations teams are becoming observability, automation, and governance partners.",
        body: "Enterprise operations should connect service quality to business risk, employee experience, and platform reliability.",
        status: "draft",
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(blogFile, JSON.stringify(defaultPosts, null, 2));
  }

  if (!fs.existsSync(contactsFile)) {
    fs.writeFileSync(contactsFile, JSON.stringify([], null, 2));
  }
}

function readJson(file, fallback = []) {
  if (fs.existsSync(file)) {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  }
  return fallback;
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export function readServices() {
  return readJson(servicesFile);
}

export function writeServices(data) {
  writeJson(servicesFile, data);
}

export function readUsers() {
  return readJson(usersFile);
}

export function writeUsers(data) {
  writeJson(usersFile, data);
}

export function readPages() {
  return readJson(pagesFile);
}

export function writePages(data) {
  writeJson(pagesFile, data);
}

export function readBlogPosts() {
  return readJson(blogFile);
}

export function writeBlogPosts(data) {
  writeJson(blogFile, data);
}

export function readContacts() {
  return readJson(contactsFile);
}

export function writeContacts(data) {
  writeJson(contactsFile, data);
}
