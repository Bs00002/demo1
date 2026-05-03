import { Github, Linkedin, Twitter } from "lucide-react";
import { brandConfig } from "../../config/brand.config";

const footerLinks = {
  Services: [
    { name: "Cloud Infrastructure", href: "#" },
    { name: "Software Engineering", href: "#" },
    { name: "Data & AI", href: "#" },
    { name: "Security & Compliance", href: "#" },
  ],
  Company: [
    { name: "About Us", href: "#about" },
    { name: "Careers", href: "#careers" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Contact", href: "#contact" },
  ],
  Resources: [
    { name: "Blog", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "White Papers", href: "#" },
    { name: "API Reference", href: "#" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Security", href: "#" },
    { name: "Compliance", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
            <div className="col-span-2">
              <div className="text-2xl text-white mb-4 font-semibold">{brandConfig.company.name}</div>
              <p className="text-gray-400 mb-6 max-w-xs leading-relaxed">
                {brandConfig.company.description}
              </p>
              <div className="flex gap-4">
                {[
                  { Icon: Twitter, href: brandConfig.social.twitter },
                  { Icon: Linkedin, href: brandConfig.social.linkedin },
                  { Icon: Github, href: brandConfig.social.github },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5 text-gray-400" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm text-white mb-4 font-medium">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} {brandConfig.company.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <span className="text-sm text-gray-500">SOC 2 Type II Certified</span>
              <span className="text-sm text-gray-500">ISO 27001 Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
