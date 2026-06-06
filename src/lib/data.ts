export const siteConfig = {
  displayName: "Dharshana",
  fullName: "Dharshana Ananth",
  title: "Dharshana | Lead Backend Developer & Innovations",
  description:
    "Lead Backend Developer & Innovations building scalable backend systems with a focus on architecture, performance, and product-driven innovation.",
  url: "https://dharshana.dev",
  email: "dharshanaananth35@gmail.com",
  phone: "+91 0000000000",
  linkedin: "https://www.linkedin.com/in/dharshana-ananth",
  github: "https://github.com/Dharshanaananth",
  location: "Vadavalli, Coimbatore — 641041",
  locationShort: "Coimbatore, Tamil Nadu",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Dharshana-Ananth-Resume.pdf",
  primaryRole: "Lead Backend Developer & Innovations",
  heroRoleLine: "Lead Backend Developer & Innovations  |  Product Developer",
  heroSummary:
    "Transforming complex ideas into robust backend solutions through scalable architecture, optimized performance, and product-focused innovation.",
  tagline:
    "Lead Backend Developer • Product Engineer • Innovation Leader",
};

export const heroRotatingTitles = [
  "Lead Backend Developer",
  "Product Developer",
  "API Design",
  "FastAPI",
  "System Innovator",
] as const;

export const aboutParagraphs = [
  "Lead Backend Developer with expertise in backend engineering, product development, and technology innovation. Experienced in building scalable SaaS and ERP platforms using Python, FastAPI, PostgreSQL, and Linux, with a strong focus on backend architecture, API design, system integration, and performance optimization.",
  "Beyond enterprise applications, I have contributed to innovative product initiatives including Smart Mirror development, gaining practical experience in product workflows, system implementation, and cross-functional problem solving. My ability to combine product thinking with technical execution enables me to deliver reliable, scalable, and business-focused solutions.",
  "Passionate about building high-performance systems, driving innovation, and transforming ideas into impactful technology products.",
] as const;

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export const careerProgression = [
  {
    role: "Product Developer",
    company: "Icity Technologies",
    summary:
      "Built Smart Mirror product workflows, integrated MagicMirror and YouTube features, and strengthened backend implementation foundations.",
  },
  {
    role: "Backend Developer",
    company: "Icity Technologies",
    summary:
      "Advanced into API-driven backend development with Python, FastAPI, and PostgreSQL—focusing on integrations, debugging, and system optimization.",
  },
  {
    role: "Lead Backend Developer & Innovations",
    company: "Icity Technologies",
    summary:
      "Leading scalable SaaS and ERP backend architecture, performance engineering, workflow automation, and innovation-led product engineering.",
    current: true as const,
  },
] as const;

export type SkillIconKey =
  | "python"
  | "fastapi"
  | "postgresql"
  | "git"
  | "linux"
  | "postman"
  | "api"
  | "backend"
  | "product"
  | "system-design"
  | "debugging"
  | "prompt";

export type Skill = {
  name: string;
  icon: SkillIconKey;
};

export type SkillCategory = {
  category: string;
  items: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend Technologies",
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Git", icon: "git" },
    ],
  },
  {
    category: "Core Engineering",
    items: [
      { name: "API Development", icon: "api" },
      { name: "Backend Development", icon: "backend" },
      { name: "Product Development", icon: "product" },
      { name: "System Design", icon: "system-design" },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Postman", icon: "postman" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    category: "Engineering Concepts",
    items: [
      { name: "Debugging & Testing", icon: "debugging" },
      { name: "Prompt Engineering", icon: "prompt" },
    ],
  },
];

export const projects = [
  {
    id: "smart-mirror",
    title: "Smart Mirror System",
    description:
      "Worked on the backend and core functionality of an AI-powered Smart Mirror product system. Assisted in integrating MagicMirror modules and YouTube functionality while supporting backend workflows, feature implementation, testing, debugging, and system optimization. Contributed to improving workflow efficiency and product performance during the development phase.",
    features: [
      "MagicMirror module integration",
      "YouTube functionality support",
      "Backend workflow implementation",
      "Testing, debugging & optimization",
    ],
    tags: ["Python", "Linux Ubuntu", "MagicMirror", "Product Systems"],
    featured: true,
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    id: "posture-detector",
    title: "Wrong Posture Muscle Strain Detector",
    description:
      "Developed a posture monitoring system capable of detecting incorrect sitting posture using sensor-based detection and alert mechanisms. The system was designed to reduce muscle strain caused by prolonged incorrect posture and improve posture awareness for users.",
    features: [
      "Sensor-based posture detection",
      "Real-time alert mechanisms",
      "Muscle strain risk reduction",
      "User posture awareness",
    ],
    tags: ["Sensors", "Detection Systems", "Health Tech", "Alerts"],
    featured: true,
    span: "lg:col-span-2",
  },
  {
    id: "backend-projects",
    title: "Backend Development Projects",
    description:
      "Worked on backend development concepts involving API integration, workflow implementation, debugging, and system optimization using Python, FastAPI, and PostgreSQL. Currently exploring scalable backend architecture and product-oriented development workflows.",
    features: [
      "API integration & workflows",
      "FastAPI & PostgreSQL stack",
      "Debugging & system optimization",
      "Scalable architecture exploration",
    ],
    tags: ["FastAPI", "PostgreSQL", "Python", "API Integration"],
    featured: false,
    span: "lg:col-span-2",
  },
] as const;

export const experience = [
  {
    role: "Lead Backend Developer & Innovations",
    company: "Icity Technologies",
    location: "Coimbatore, Tamil Nadu",
    period: "Present",
    current: true,
    responsibilities: [
      "Designing and maintaining scalable backend systems for SaaS and ERP-based platforms",
      "Developing and testing using Python, FastAPI, and Postman",
      "Working on backend architecture, workflow optimization, and system reliability",
      "Improving application performance, debugging backend issues, and enhancing scalability",
      "Contributing to innovative product-based backend solutions and modern technology implementations",
    ],
  },
  {
    role: "Product Developer",
    company: "Icity Technologies",
    location: "Coimbatore, Tamil Nadu",
    period: "5 Months",
    current: false,
    responsibilities: [
      "Contributed to the development of Smart Mirror product system",
      "Successfully completed the first phase of Smart Mirror backend and workflow implementation",
      "Integrated core features including MagicMirror modules and YouTube functionality",
      "Worked on backend integration, feature testing, debugging, and system optimization",
      "Collaborated with the development team to improve product functionality and workflow efficiency",
      "Worked extensively in Linux Ubuntu and Windows environments for development and deployment",
    ],
  },
] as const;

export const education = {
  institution: "Kongunadu Arts and Science College",
  degree: "Bachelor's Degree in Computer Science",
  period: "2022 – 2025",
  cgpa: "83.3",
} as const;

export const certifications = [
  "Python with MySQL Intern Certificate",
  "International Conference on Innovative Digital Technologies",
  "Artificial Intelligence",
  "OOPs in Python",
  "Prompt Engineering for ChatGPT",
  "Soft Skills for IT",
  "Awareness Program on Digital Literacy using MS Office",
] as const;

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Tamil", level: "Native" },
  { name: "Hindi", level: "Read & Write" },
  {
    name: "German",
    level: "Read, Write, Listening & Speaking (B1 Proficiency | A2 Certified)",
  },
] as const;

export const aboutHighlights = [
  {
    title: "Backend Development",
    text: "Hands-on experience designing and maintaining scalable backends for SaaS and ERP platforms using Python, FastAPI, PostgreSQL, and Postman.",
  },
  {
    title: "Product Development",
    text: "Led Smart Mirror backend workflows, MagicMirror and YouTube integrations, feature testing, debugging, and cross-platform deployment on Linux Ubuntu and Windows.",
  },
  {
    title: "Innovation Contributions",
    text: "Driving workflow optimization, system reliability, and modern technology implementations that support innovative, product-oriented engineering at Icity Technologies.",
  },
] as const;

export const aboutTimeline = [
  {
    year: "2022",
    title: "Computer Science — Undergraduate",
    org: education.institution,
    description: `Started Bachelor's in Computer Science (${education.period}). Building foundations in programming, OOP, and software engineering.`,
  },
  {
    year: "2023–2024",
    title: "Backend & Product Foundations",
    org: "Academic & Project Work",
    description:
      "Developed Smart Mirror, posture monitoring, and backend projects with Python, FastAPI, PostgreSQL, and Linux environments.",
  },
  {
    year: "2024",
    title: "Product Developer",
    org: "Icity Technologies",
    description:
      "5-month role delivering Smart Mirror phase-one backend, MagicMirror/YouTube integration, testing, and deployment workflows.",
  },
  {
    year: "Present",
    title: "Lead Backend Developer & Innovations",
    org: "Icity Technologies",
    description:
      "Leading scalable SaaS/ERP backend systems, architecture, performance optimization, and innovation-driven product engineering.",
  },
  {
    year: "2025",
    title: "B.Sc Computer Science — Completed",
    org: education.institution,
    description: `Graduated with CGPA ${education.cgpa}. Certified in AI, Prompt Engineering, Python/MySQL, and digital technologies.`,
  },
] as const;
