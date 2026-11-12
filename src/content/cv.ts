/**
 * YOUR CV CONTENT
 * Edit this file to update the whole website. No component changes needed.
 * Replace public/Daniel_Keenan_CV.pdf separately when your downloadable CV changes.
 * Keep URLs complete (https://...). To hide your phone number, set phone to "".
 */
export const cv = {
  name: "Daniel Keenan",
  firstName: "Daniel",
  lastName: "Keenan",
  initials: "DK",
  domain: "daniels.cv",
  url: "https://daniels.cv",
  role: "Cyber security student & developer",
  location: "Manchester / West Yorkshire, UK",
  email: "keenan.dan@outlook.com",
  phone: "+44 7487 230880",
  availability: "Open to placements & internships",
  headline: ["Curious by nature.", "Security by design."],
  introduction:
    "I’m Daniel, a BSc Cyber Security student at Manchester Metropolitan University. I build for the web, explore how systems work, and care about keeping them secure.",
  about:
    "I’m looking for a placement or internship where I can put my learning into practice. I’d love to learn from experienced people, contribute to real projects, and build a solid foundation for a career in cyber security.",
  cvFile: "/Daniel_Keenan_CV.pdf",
  links: {
    linkedin: "https://linkedin.com/in/--dan",
    personal: "https://dann.my/",
  },
  focus: ["Cyber security", "Web development", "Always learning"],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  projects: [
    {
      name: "LinkLens",
      category: "University team project",
      shortDescription: "A closer look at the links we trust.",
      description:
        "An educational URL-analysis prototype that helps people recognise potential phishing indicators and understand what makes a link suspicious.",
      details: [
        "Checks HTTP links, IP-address hosts, flagged domain suffixes, long URLs, and suspicious wording, with a score and explanations.",
        "Includes a visual URL breakdown and practical guidance. Analysis runs locally in the browser without storing submitted links.",
      ],
      tags: ["Next.js", "React", "TypeScript", "Cyber security"],
      url: "https://linklens-one.vercel.app/",
      linkLabel: "Explore LinkLens",
      visual: "linklens",
    },
    {
      name: "dann.my",
      category: "Personal website",
      shortDescription: "A little corner of the internet, built by me.",
      description:
        "My personal website: a home for my blog, an interactive travel map, and the things I’m interested in.",
      details: [
        "Built with Next.js, React, TypeScript, and Tailwind CSS.",
        "Connects to APIs to bring in music and live activity information.",
      ],
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
      url: "https://dann.my/",
      linkLabel: "Visit dann.my",
      visual: "personal",
    },
  ],
  education: [
    {
      institution: "Manchester Metropolitan University",
      qualification: "BSc (Hons) Cyber Security",
      period: "Sep 2025 — Present",
      highlight: "80% first-year average",
      description: "First class marks in first year modules.",
      modules: [
        "Programming",
        "Security Fundamentals",
        "Graduate Skills",
        "Maths",
        "Databases",
        "Forensic Fundamentals",
        "Team Project",
      ],
    },
    {
      institution: "New College Pontefract",
      qualification: "Information Technology & Accounting",
      period: "Sep 2023 — Jul 2025",
      highlight: "D*D* in IT · C in Accounting",
      description: "Distinctions in all IT units.",
      modules: [],
    },
    {
      institution: "Crofton Academy",
      qualification: "GCSEs",
      period: "Sep 2018 — Jul 2023",
      highlight: "Maths 7 · Science 7, 7",
      description: "English 5, 4.",
      modules: [],
    },
  ],
  experience: [
    {
      company: "Eden Menswear",
      role: "Sales Assistant",
      period: "Aug 2023 — Present",
      location: "Castleford, West Yorkshire",
      description:
        "Communicating clearly, building confidence with new people, and working as part of a dependable team.",
      details: [
        "Help customers with clear, friendly advice and engage confidently with new people.",
        "Work with colleagues towards sales targets, handle transactions safely, and maintain reliability and punctuality.",
      ],
    },
    {
      company: "Amico IT",
      role: "Work Experience",
      period: "2024 · Two-day placement",
      location: "Castleford, West Yorkshire",
      description:
        "An introduction to professional IT support and working directly with clients.",
      details: [
        "Shadowed IT staff to gain insight into day-to-day work in the industry.",
        "Helped clients over the phone, developing client communication skills.",
      ],
    },
  ],
  skills: [
    {
      category: "Programming",
      items: ["JavaScript", "TypeScript", "Python", "Java"],
    },
    {
      category: "Web & tools",
      items: ["React", "Next.js", "Tailwind CSS", "REST APIs"],
    },
  ],
  achievements: [
    {
      title: "Cyber Switch-Up",
      result: "National finalist",
      detail: "Top 60 of 5,000 participants.",
      icon: "award",
    },
    {
      title: "MMU Hackathon",
      result: "Honourable mention",
      detail: "“Most impactful idea”",
      icon: "trophy",
    },
    {
      title: "Code Institute",
      result: "5-Day Coding Challenge",
      detail: "Completed the coding challenge.",
      icon: "code",
    },
  ],
  contact: {
    heading: "Let’s build something worthwhile.",
    description:
      "Have a placement, internship, or an interesting opportunity in mind? I’d love to hear from you.",
  },
} as const;
