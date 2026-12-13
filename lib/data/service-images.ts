export type ServiceImagePlacement = "hero" | "supporting";

export interface ServiceImageConfig {
  src: string;
  alt: string;
  position: string;
  placement: ServiceImagePlacement;
}

export const serviceImageMap: Record<string, ServiceImageConfig> = {
  "software-systems": {
    src: "/pexels-cottonbro-7439135.jpg",
    alt: "Developer working with a software system at a desk",
    position: "center 55%",
    placement: "hero",
  },
  "ai-automation": {
    src: "/pexels-rdne-7947661.jpg",
    alt: "Smartphone displaying an AI chatbot interface",
    position: "center 48%",
    placement: "hero",
  },
  "web-ecommerce": {
    src: "/pexels-divinetechygirl-1181537.jpg",
    alt: "Website wireframes and layout planning materials",
    position: "center 48%",
    placement: "hero",
  },
  "digital-marketing": {
    src: "/pexels-karola-g2-6231.jpg",
    alt: "Digital marketing and social media planning visuals",
    position: "center 52%",
    placement: "hero",
  },
  "it-infrastructure": {
    src: "/pexels-cookiecutter-17489155.jpg",
    alt: "Server room and network infrastructure",
    position: "center 52%",
    placement: "hero",
  },
  "content-creative": {
    src: "/pexels-hans-eiskonen-3333610-15261012.jpg",
    alt: "Creative posters and visual content layouts",
    position: "center 45%",
    placement: "hero",
  },
  "cloud-servers-devops": {
    src: "/pexels-mikael-blomkvist-6476808.jpg",
    alt: "Developer monitor showing source code",
    position: "center 48%",
    placement: "hero",
  },
  "cybersecurity": {
    src: "/pexels-nemuel-6424583.jpg",
    alt: "Source code and illuminated cybersecurity workspace",
    position: "center 50%",
    placement: "hero",
  },
  "managed-it-hardware": {
    src: "/pexels-pavel-danilyuk-7658191.jpg",
    alt: "Planning desk with laptop and hardware support materials",
    position: "center 48%",
    placement: "hero",
  },
  "cctv-voip": {
    src: "/pexels-edgarcolomba-28288097.jpg",
    alt: "Commercial area at night for security monitoring",
    position: "center 55%",
    placement: "hero",
  },
  "paid-advertising": {
    src: "/pexels-jakubzerdzicki-35638668.jpg",
    alt: "Marketing analytics dashboard for paid advertising",
    position: "center 48%",
    placement: "hero",
  },
  "seo-aeo-geo": {
    src: "/pexels-tobias-dziuba-319638-942331.jpg",
    alt: "SEO, search, social, and backlink planning notes",
    position: "center 48%",
    placement: "hero",
  },
  "creative-branding": {
    src: "/pexels-eva-bronzini-7661627.jpg",
    alt: "Laptop displaying brand personality and visual identity planning",
    position: "center 48%",
    placement: "hero",
  },
  "custom-software": {
    src: "/pexels-cottonbro-7439135.jpg",
    alt: "Developer working with a software system at a desk",
    position: "center 55%",
    placement: "hero",
  },
  "ai-workflow": {
    src: "/pexels-rdne-7947661.jpg",
    alt: "Smartphone displaying an AI chatbot interface",
    position: "center 48%",
    placement: "hero",
  },
  "web-ecommerce-detail": {
    src: "/pexels-divinetechygirl-1181537.jpg",
    alt: "Website wireframes and layout planning materials",
    position: "center 48%",
    placement: "hero",
  },
  "seo-growth-detail": {
    src: "/pexels-tobias-dziuba-319638-942331.jpg",
    alt: "SEO, search, social, and backlink planning notes",
    position: "center 48%",
    placement: "hero",
  },
  "it-infra-detail": {
    src: "/pexels-cookiecutter-17489155.jpg",
    alt: "Server room and network infrastructure",
    position: "center 52%",
    placement: "hero",
  },
  "content-creative-detail": {
    src: "/pexels-hans-eiskonen-3333610-15261012.jpg",
    alt: "Creative posters and visual content layouts",
    position: "center 45%",
    placement: "hero",
  },
  "social-media": {
    src: "/pexels-karola-g2-6231.jpg",
    alt: "Digital marketing and social media planning visuals",
    position: "center 52%",
    placement: "hero",
  },
  "content-writing-publishing": {
    src: "/pexels-hans-eiskonen-3333610-15261012.jpg",
    alt: "Creative posters and visual content layouts",
    position: "center 45%",
    placement: "hero",
  },
  "graphic-video-branding": {
    src: "/pexels-eva-bronzini-7661627.jpg",
    alt: "Laptop displaying brand personality and visual identity planning",
    position: "center 48%",
    placement: "hero",
  },
  "ecommerce-marketplaces": {
    src: "/pexels-divinetechygirl-1181537.jpg",
    alt: "Website wireframes and layout planning materials",
    position: "center 48%",
    placement: "hero",
  },
};

export const serviceSupportingImages: Record<string, ServiceImageConfig> = {
  "software-systems": {
    src: "/pexels-canvastudio-3194519.jpg",
    alt: "Team collaborating across laptops with planning documents",
    position: "center 50%",
    placement: "supporting",
  },
  "web-ecommerce": {
    src: "/pexels-leeloothefirst-7818100.jpg",
    alt: "Website and user-experience planning workspace",
    position: "center 50%",
    placement: "supporting",
  },
  "digital-marketing": {
    src: "/pexels-mikhail-nilov-8284722.jpg",
    alt: "Digital marketing strategy planning desk",
    position: "center 50%",
    placement: "supporting",
  },
  "seo-aeo-geo": {
    src: "/pexels-tobias-dziuba-319638-907610.jpg",
    alt: "SEO keyword and search strategy planning session",
    position: "center 48%",
    placement: "supporting",
  },
  "cloud-servers-devops": {
    src: "/pexels-kevin-ku-92347-577585.jpg",
    alt: "Multi-monitor software development environment",
    position: "center 48%",
    placement: "supporting",
  },
  "ai-automation": {
    src: "/pexels-sanketgraphy-16380906.jpg",
    alt: "Artificial intelligence book beside a mobile device",
    position: "center 52%",
    placement: "supporting",
  },
  "creative-branding": {
    src: "/pexels-eva-bronzini-7661590.jpg",
    alt: "Hand-drawn branding and marketing strategy board",
    position: "center 48%",
    placement: "supporting",
  },
  "content-creative": {
    src: "/pexels-pavel-danilyuk-7658191.jpg",
    alt: "Notebook and planning desk for content production",
    position: "center 48%",
    placement: "supporting",
  },
  "digital-marketing-growth": {
    src: "/pexels-mikael-blomkvist-6476576.jpg",
    alt: "Desktop display showing an upward marketing chart",
    position: "center 50%",
    placement: "supporting",
  },
};
