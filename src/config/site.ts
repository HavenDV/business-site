export const siteConfig = {
  businessName: "Konstantin Stukov",
  legalStatus: "Sole Professional",
  licenseNumber: "102311",
  businessActivity:
    "ICT Freelancer — Web, Mobile, Software Development and Architecture",
  address: {
    line1: "Building 16, Ground Floor",
    line2: "Dubai Internet City",
    city: "Dubai",
    country: "United Arab Emirates",
  },
  email: "konstantin@stukov.dev",
  vatNote: "Not VAT registered in the UAE",
  url: "https://business-site-neon.vercel.app",
  github: "https://github.com/HavenDV",
  tagline: "Software Development Services",
  description:
    "Professional freelance software development and consulting services based in Dubai, UAE. Specializing in web, mobile, and backend development.",
  services: [
    {
      title: "Custom Software Development",
      description:
        "End-to-end development of tailored software solutions to meet specific business requirements.",
    },
    {
      title: "Web Application Development",
      description:
        "Modern, responsive web applications built with cutting-edge frameworks and best practices.",
    },
    {
      title: "Mobile Application Development",
      description:
        "Cross-platform and native mobile applications for iOS and Android.",
    },
    {
      title: "Backend & API Development",
      description:
        "Scalable server-side systems, RESTful APIs, and cloud infrastructure.",
    },
    {
      title: "Software Architecture & Technical Consulting",
      description:
        "Technical strategy, architecture review, and consulting for software projects of any scale.",
    },
  ],
  billing:
    "Projects are billed hourly or at a fixed price, as agreed per engagement.",
  effectiveDate: "2026-04-04",
  lastUpdated: "2026-04-04",
  jurisdiction: "United Arab Emirates",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
