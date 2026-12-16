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
  role: "Cyber Security undergraduate",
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
  intro:
    "is a cyber security student at Manchester Met who finished first year with an 80% average. Now looking for a placement in a security team.",
  profile:
    "Cyber Security undergraduate at Manchester Metropolitan University seeking a placement to apply my academic knowledge and project experience in a professional security team. Achieved an 80% first-year average and developed an educational phishing-awareness prototype through a university team project. Keen to contribute to practical security work while developing my technical and problem-solving skills.",
  education: [
    {
      institution: "Manchester Metropolitan University",
      logo: "/logos/manchester-met.png",
      period: "Sep 2025 – Present",
      description: "BSc (Hons) Cyber Security | First-year average: 80%",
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
      logo: "/logos/new-college-pontefract.png",
      period: "Sep 2023 – Jul 2025",
      description:
        "Information Technology: D*D*; Accounting: C. Distinctions in all IT units.",
      modules: [],
    },
    {
      institution: "Crofton Academy",
      logo: "/logos/crofton-academy.png",
      period: "2018–2023",
      description: "GCSE Maths 7; English 5; Science 7, 7.",
      modules: [],
    },
  ],
  projects: [
    {
      name: "LinkLens",
      context: "University team project",
      summary:
        "A phishing-awareness tool I built with my team at university. It takes a link apart and explains what looks wrong with it. This is a small version, so paste something in. It never leaves your browser.",
      stack: ["Next.js", "React", "TypeScript"],
      url: "https://linklens-one.vercel.app/",
      bullets: [
        "Developed an educational URL-analysis prototype in Next.js, React and TypeScript to help users recognise potential phishing indicators.",
        "Implemented checks for HTTP links, IP-address hosts, flagged domain suffixes, long URLs and suspicious wording, with a score and explanations.",
        "Created a visual URL breakdown and guidance; analysis runs in the browser without storing submitted links.",
      ],
    },
    {
      name: "Personal website",
      context: "dann.my",
      summary:
        "My corner of the internet, with a blog, a travel map and whatever I’m listening to. It opens on the Manchester skyline, drawn in code, with the sun where it really is. Drag the slider to move through the day.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      url: "https://dann.my/",
      bullets: [
        "Built a website with Next.js, React, TypeScript and Tailwind CSS, including a blog, interactive travel map and API integrations for music and live activity.",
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
      logo: "/logos/eden-menswear.jpg",
      period: "Aug 2023 – Present",
      location: "Castleford, West Yorkshire",
      description: "",
      bullets: [
        "Assist customers, explain product information and work with colleagues towards sales targets while handling transactions safely.",
      ],
    },
    {
      role: "IT work experience",
      company: "Amico IT",
      logo: "/logos/amico-it.jpg",
      period: "2024 (two days)",
      location: "Castleford, West Yorkshire",
      description:
        "Shadowed IT staff and helped clients over the phone during a two-day placement.",
      bullets: [],
    },
  ],
  achievements: [
    {
      title: "Cyber Switch-Up",
      description: "National finalist — top 60 of 5,000 participants.",
    },
    { title: "MMU Hackathon", description: "HM — “Most impactful idea”." },
  ],
} as const;
