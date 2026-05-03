export const PAGE_TITLES = {
  home: {
    title: "AstraCore - Enterprise Technology Solutions",
    description: "Enterprise IT services, digital transformation, cloud engineering, security solutions, and strategic consulting for Fortune 500 companies."
  },
  services: {
    title: "Services - AstraCore | Enterprise Technology Solutions",
    description: "Explore our enterprise services: Cloud Infrastructure, Software Engineering, Data Engineering, Security, Mobile, and Digital Transformation."
  },
  caseStudies: {
    title: "Case Studies - AstraCore | Real-World Enterprise Solutions",
    description: "See proven enterprise technology solutions: FinTech trading platforms, HIPAA healthcare systems, retail omnichannel, and SaaS infrastructure."
  },
  admin: {
    title: "Admin Panel - AstraCore",
    description: "Manage services, content, and website configuration from the AstraCore admin dashboard."
  },
};

export function usePageTitle(page: string) {
  const pageData = PAGE_TITLES[page as keyof typeof PAGE_TITLES] || PAGE_TITLES.home;
  
  if (typeof document !== "undefined") {
    document.title = pageData.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute("content", pageData.description);
    }
  }

  return pageData;
}
