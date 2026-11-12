/**
 * EDIT YOUR CV HERE
 * The website follows the content and section order of your original PDF.
 * Add/remove entries in the arrays, or edit the text below. No layout changes needed.
 * Replace public/Daniel_Keenan_CV.pdf separately to update the download.
 * Use full https:// URLs. Set phone to "" if you want to hide it.
 */
export const cv = {
  name: "Daniel Keenan",
  firstName: "Daniel",
  lastName: "Keenan",
  initials: "DK",
  domain: "daniels.cv",
  url: "https://daniels.cv",
  role: "BSc Cyber Security student",
  availability: "Open to placements & internships",
  email: "keenan.dan@outlook.com",
  phone: "+44 7487 230880",
  cvFile: "/Daniel_Keenan_CV.pdf",
  links: {
    personal: { label: "dann.my", url: "https://dann.my/" },
    linkedin: {
      label: "linkedin.com/in/--dan",
      url: "https://linkedin.com/in/--dan",
    },
  },
  profile:
    "BSc Cyber Security student at Manchester Metropolitan University, seeking a placement or internship to apply my academic learning in a professional environment. I have a strong interest in protecting systems and information, and I am keen to develop my technical skills through practical experience. I want to learn from experienced professionals, contribute to team projects and build a solid foundation for a career in cyber security.",
  education: [
    {
      institution: "Manchester Metropolitan University",
      period: "September 2025 – Present",
      description:
        "BSc (Hons) Cyber Security — First class marks in first year modules, averaging 80% overall.",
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
      period: "September 2023 – July 2025",
      description:
        "Information Technology: D*D*; Accounting: C. Distinctions in all IT units.",
      modules: [],
    },
    {
      institution: "Crofton Academy",
      period: "September 2018 – July 2023",
      description: "GCSEs: Maths 7; Science 7, 7; English 5, 4.",
      modules: [],
    },
  ],
  projects: [
    {
      name: "LinkLens",
      context: "University Team Project",
      url: "https://linklens-one.vercel.app/",
      bullets: [
        "Developed an educational URL-analysis prototype using Next.js, React and TypeScript to help users recognise potential phishing indicators.",
        "Implemented checks for HTTP links, IP-address hosts, flagged domain suffixes, long URLs and suspicious wording, with a score and explanations.",
        "Created a visual URL breakdown and educational guidance; analysis runs locally in the browser without storing submitted links.",
      ],
    },
    {
      name: "Personal Website",
      context: "dann.my",
      url: "https://dann.my/",
      bullets: [
        "Built a personal website using Next.js, React, TypeScript and Tailwind CSS.",
        "Implemented a blog, interactive travel map and API integrations for music and live activity information.",
      ],
    },
  ],
  skills: [
    {
      category: "Programming",
      items: ["JavaScript", "TypeScript", "Python", "Java"],
    },
    {
      category: "Web",
      items: ["React", "Next.js", "Tailwind CSS", "REST APIs"],
    },
  ],
  experience: [
    {
      role: "Sales Assistant",
      company: "Eden Menswear",
      period: "August 2023 – Present",
      location: "Castleford, West Yorkshire",
      description: "",
      bullets: [
        "Communicate information clearly to customers and engage confidently with new people.",
        "Work with colleagues towards sales targets, handle transactions safely and maintain reliability and punctuality.",
      ],
    },
    {
      role: "Work Experience",
      company: "Amico IT",
      period: "2024",
      location: "Castleford, West Yorkshire",
      description:
        "Shadowed IT staff during a two-day placement and helped clients over the phone, developing industry insight and client communication skills.",
      bullets: [],
    },
  ],
  achievements: [
    { title: "MMU Hackathon", description: "HM — “Most impactful idea”" },
    {
      title: "Cyber Switch-Up",
      description: "National finalist — top 60 of 5,000 participants.",
    },
    { title: "Code Institute", description: "5-Day Coding Challenge." },
  ],
} as const;
