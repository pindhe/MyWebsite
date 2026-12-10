export const siteConfig = {
  name: "Eng Nour H. pindhe",
  shortName: "Eng pindhe",
  title: "Software Engineer · Full Stack Developer · Mobile Developer",
  roles: [
    "Software Engineer",
    "Full Stack Developer",
    "Mobile Developer",
    "UI/UX Designer",
    "AI Specialist",
  ],
  email: "kharash420@gmail.com",
  phone: "+252 63 6249555",
  location: "Hargeisa, Somaliland",
  url: "https://engpindhe.vercel.app",
  github: "https://github.com/pindhe",
  linkedin: "https://www.linkedin.com/in/nour-pindhe-44b711312",
  whatsapp: "https://wa.me/252636249555",
  facebook: "",
  twitter: "",
  instagram: "",
  bio: "Full Stack Developer, Software Engineer, and Mobile Developer with a background in Biotechnology and Artificial Intelligence. Passionate about building smart, scalable, and high-performance web, mobile, and software solutions that deliver exceptional user experiences.",
  heroImage: "/soltelco-hackathon.jpeg",
  heroImages: [
    {
      src: "/gallery/siz-presentation.jpg",
      label: "SIZ presentation",
      object: "object-[78%_30%] sm:object-[70%_34%] lg:object-[58%_42%]",
      motion: "hero-photo-1",
    },
    {
      src: "/hero-laptop-hackathon.jpeg",
      label: "Building in the lab",
      object: "object-[36%_32%] sm:object-[42%_28%] lg:object-[48%_26%]",
      motion: "hero-photo-2",
    },
    {
      src: "/soltelco-hackathon.jpeg",
      label: "SOLTELCO hackathon",
      object: "object-[40%_40%] sm:object-[42%_36%] lg:object-[46%_30%]",
      motion: "hero-photo-3",
    },
  ],
  profileImage: "/Sawir Madow iyo Caddaan oo Casri ah.png",
  logo: "/logo.jpg",
  cvPath: "/resumepindhe.pdf",
  hero: {
    greeting: "Hello, I'm",
    displayName: "Nour H. Pindhe",
    availability: "Available for hire",
    focus: "Web · Mobile · AI",
    stack: ["Next.js", "React", "TypeScript", "Flutter", "FastAPI", "Python", "Spring Boot", "C#"],
  },
  stats: [
    { label: "Years Experience", value: 4, suffix: "+" },
    { label: "GitHub Repositories", value: 43, suffix: "" },
    { label: "GitHub Stars", value: 658, suffix: "+" },
    { label: "Fast Response", value: 24, suffix: "h" },
  ],
  about: {
    headline: "Turning Ideas Into Digital Reality",
    subtitle:
      "Software Engineer & AI — building smart, scalable, and impactful products for education, healthcare, business, and public services.",
    story: [
      "Full Stack Developer | Software Engineer | Mobile Developer with a background in Biotechnology and Artificial Intelligence. Passionate about building smart, scalable, and high-performance web, mobile, and software solutions that deliver exceptional user experiences.",
      "I work across software engineering, UI/UX & multimedia design, network administration, CCTV & biometric security systems, and IT support — collaborating with Hargeisa Web Hosting & Domain, Soltelco, Abaarso Tech University, Hage Reading Club, and Somaliland Innovation Zone.",
    ],
    domains: ["AI", "Full Stack", "Mobile", "UI/UX", "IT & Security Systems"],
    languages: ["English", "Somali"],
    mission:
      "My mission is to use my knowledge, creativity, and technical skills in Artificial Intelligence, Software Engineering, and Technology to develop innovative solutions that solve real-world problems — committed to continuous learning, professional growth, and impactful digital products that empower individuals and support businesses in Somaliland and beyond.",
    vision:
      "To become a highly skilled Software Engineer, AI Specialist, and Technology Innovator recognized for intelligent, scalable, and impactful solutions — helping make Somaliland a center of technological innovation by empowering young people, advancing digital transformation, and creating opportunities for future generations.",
    journey: [
      { year: "2021", title: "Diploma of Computer", place: "Iqra College" },
      { year: "2022–23", title: "Diploma of Information Technology", place: "Tanaad College" },
      { year: "2023–26", title: "Bachelor of Software Engineering", place: "Abaarso Tech University" },
      { year: "2025", title: "AI Diploma & Employee Portal", place: "SIZ · Soltelco & ATU" },
      { year: "2026", title: "Full Stack (C2), Google AI & Meta", place: "Telesom Academy · SIZ · Coursera" },
    ],
  },
};

export const skills = {
  engineering: [
    "Artificial Intelligence (AI)",
    "Full Stack Development",
    "Software Engineering",
    "Web Development",
    "API Development",
    "Cybersecurity Fundamentals",
  ],
  frontend: [
    "Frontend Development",
    "UI/UX Design",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "HTML5 & CSS3",
  ],
  backend: [
    "Backend Development",
    "Database Management",
    "Python",
    "FastAPI",
    "Django",
    "Node.js",
    "PHP & Laravel",
    "Java Spring Boot & C#",
  ],
  mobile: [
    "Mobile App Development",
    "Flutter",
    "Dart",
    "Kotlin (Android)",
    "React Native",
  ],
  design: [
    "Content Creation",
    "Multimedia & Graphic Design",
    "Digital Marketing",
    "Social Media Management",
    "Media Management",
    "Video Editing",
  ],
  systems: [
    "Git & GitHub",
    "Network Administration",
    "CCTV Camera Systems",
    "Fingerprint & Biometric Systems",
    "IT Support & Troubleshooting",
    "Microsoft Office & Excel",
  ],
  soft: [
    "Communication Skills",
    "Teamwork & Collaboration",
    "Leadership & Interpersonal Skills",
    "Critical Thinking & Problem Solving",
    "Time Management & Organization",
    "Project Management",
    "Economics & Management",
    "Business Administration",
    "Report Writing & Technical Documentation",
  ],
};

export const githubProfile = "https://github.com/pindhe";
export const githubReposUrl = "https://github.com/pindhe?tab=repositories";

export type ProjectCategory =
  | "all"
  | "webapp"
  | "website"
  | "web"
  | "mobile"
  | "ai"
  | "ui"
  | "desktop"
  | "backend";
export type ProjectItemCategory = Exclude<ProjectCategory, "all">;

export type Project = {
  title: string;
  repo: string;
  category: ProjectItemCategory;
  groupLabel: string;
  role: string;
  tech: string[];
  language: string;
  description: string;
  architecture: string;
  features: string[];
  github: string;
  liveUrl?: string;
  stars: number;
  updated: string;
  image?: string;
};

const ghShot = (repo: string, file: string) =>
  `https://raw.githubusercontent.com/pindhe/${repo}/HEAD/${file.replace(/ /g, "%20")}`;

export const projects: Project[] = [
  // ── 3 Mobile Applications ──
  {
    title: "Duco Wanaag",
    repo: "Duco_Wanag",
    category: "mobile",
    groupLabel: "Mobile App",
    role: "Android & Kotlin Developer",
    language: "Kotlin",
    tech: ["Kotlin", "Android", "Material 3", "Gradle"],
    description:
      "Duco — Personal Duco & Tasbih Counter. A peaceful, modern Android application built to help Muslims organize personal supplications (Duco), recite them consistently, and track daily counts with an intuitive digital Tasbih counter.",
    architecture:
      "Native Kotlin Android architecture with Material 3 components, responsive Light & Dark themes, and persistent local counter state.",
    features: [
      "Personal Duco supplications organizer",
      "Interactive digital Tasbih recitation counter",
      "Peaceful Light & Dark theme support",
      "Fast offline-first Android experience",
    ],
    github: "https://github.com/pindhe/Duco_Wanag",
    stars: 1,
    updated: "Nov 2026",
  },
  {
    title: "ATU Events",
    repo: "ATU-EVENTS",
    category: "mobile",
    groupLabel: "Mobile App",
    role: "Mobile & Backend Engineer",
    language: "Dart",
    tech: ["Flutter", "FastAPI", "Python", "PostgreSQL"],
    description:
      "Official campus event management mobile application for Abaarso Tech University — connecting students, teachers, and administrators with real-time schedules, announcements, and role-based workflows.",
    architecture:
      "Cross-platform Flutter mobile client paired with an asynchronous Python FastAPI REST API, JWT authentication, and PostgreSQL storage.",
    features: [
      "Student, teacher, and admin role portals",
      "Campus & class event schedules",
      "JWT-secured FastAPI backend",
      "Cross-platform Android & iOS Flutter UI",
    ],
    github: "https://github.com/pindhe/ATU-EVENTS",
    stars: 23,
    updated: "Sep 2026",
    image: ghShot("ATU-EVENTS", "Screenshot 2026-05-07 205752.png"),
  },
  {
    title: "Fitness App",
    repo: "Fitness",
    category: "mobile",
    groupLabel: "Mobile App",
    role: "Flutter & Firebase Developer",
    language: "Dart",
    tech: ["Flutter", "Firebase", "Dart", "Tailwind CSS"],
    description:
      "Cross-platform fitness and daily wellness companion app enabling users to log workouts, monitor routines, and stay motivated with real-time cloud synchronization.",
    architecture:
      "Flutter mobile frontend backed by Firebase Authentication and real-time cloud data sync for seamless cross-device tracking.",
    features: [
      "Workout routines & activity tracking",
      "Firebase real-time cloud sync",
      "Clean, responsive mobile dashboard",
      "Goal progress & daily streaks",
    ],
    github: "https://github.com/pindhe/Fitness",
    stars: 23,
    updated: "Sep 2026",
    image: ghShot("Fitness", "Screenshot 2026-05-16 143346.png"),
  },

  // ── 3 Web Applications & AI Systems ──
  {
    title: "Pindhe SMS",
    repo: "Pindhe-SMS",
    category: "webapp",
    groupLabel: "Web Application",
    role: "Full-Stack Developer",
    language: "JavaScript",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "MongoDB"],
    description:
      "Complete modern School Management System engineered with React, Node.js, Express, and MongoDB — providing role-based access control, interactive analytics charts, and complete student & academic administration.",
    architecture:
      "Decoupled Vite React SPA client connected to an Express.js REST API and MongoDB database with role-guarded routes.",
    features: [
      "Role-based authentication & access control",
      "Live statistics dashboard & charts",
      "Student, teacher & attendance workflows",
      "Responsive Tailwind CSS interface",
    ],
    github: "https://github.com/pindhe/Pindhe-SMS",
    stars: 0,
    updated: "Nov 2026",
    image: ghShot("Pindhe-SMS", "photo.png"),
  },
  {
    title: "Hargeisa Opportunity Hub (HOH)",
    repo: "Hargeisa-Opportunity-Hub",
    category: "webapp",
    groupLabel: "Web Application",
    role: "Full-Stack Architect",
    language: "TypeScript",
    tech: ["Next.js", "FastAPI", "TypeScript", "Docker"],
    description:
      "Curated opportunities portal aggregating scholarships, jobs, internships, courses, and hackathons for students and young professionals in Hargeisa and across Somaliland.",
    architecture:
      "Next.js TypeScript frontend paired with a FastAPI Python service, SQLite/PostgreSQL persistence, and Docker Compose orchestration.",
    features: [
      "Scholarships, jobs & internships directory",
      "FastAPI backend with clean REST endpoints",
      "Category filtering & opportunity search",
      "Containerized Docker deployment setup",
    ],
    github: "https://github.com/pindhe/Hargeisa-Opportunity-Hub",
    stars: 1,
    updated: "Sep 2026",
    image: ghShot("Hargeisa-Opportunity-Hub", "HOH.png"),
  },
  {
    title: "Garaad AI (MacallinAI)",
    repo: "Garaad-AI",
    category: "ai",
    groupLabel: "AI & Web App",
    role: "AI & Full-Stack Engineer",
    language: "Dart",
    tech: ["Next.js", "Node.js", "MySQL", "Flutter", "OpenAI"],
    description:
      "Autonomous AI teacher and learning platform combining a Next.js administrative analytics dashboard, a Node.js/MySQL REST backend, and a Flutter student app powered by AI tutoring.",
    architecture:
      "Multi-surface architecture: Next.js Admin Dashboard + Express/MySQL JWT API + OpenAI tutoring engine + Flutter student client.",
    features: [
      "Autonomous AI tutor & course guidance",
      "Next.js admin analytics & AI controls",
      "Node.js + MySQL REST API with JWT",
      "Companion Flutter mobile student app",
    ],
    github: "https://github.com/pindhe/Garaad-AI",
    stars: 1,
    updated: "Nov 2026",
    image: ghShot("Garaad-AI", "images/admin.png"),
  },

  // ── Live Web Application & Websites ──
  {
    title: "ilmaCader",
    repo: "ilmaCader",
    category: "webapp",
    groupLabel: "Web Application",
    role: "Lead Full-Stack Developer",
    language: "TypeScript",
    tech: ["React", "Vite", "Django", "PostgreSQL"],
    description:
      "One Family. One Platform. One Future. A private full-stack family data center managing members, an interactive relationship tree, shared documents, events, tasks, and family finance.",
    architecture:
      "React + TypeScript SPA frontend deployed on Vercel, powered by a Django REST backend with PostgreSQL and JWT role permissions.",
    features: [
      "Interactive family relationship tree",
      "Shared documents, events & tasks",
      "Family finance & contributions tracking",
      "JWT role-based member security",
    ],
    github: "https://github.com/pindhe/ilmaCader",
    liveUrl: "https://ilmacader.vercel.app/",
    stars: 6,
    updated: "Sep 2026",
    image: ghShot("ilmaCader", "frontend/public/images/login-bg.jpg"),
  },
  {
    title: "Tanaad College",
    repo: "Tanaad-College",
    category: "website",
    groupLabel: "Website",
    role: "Full-Stack Web Engineer",
    language: "TypeScript",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Auth.js"],
    description:
      "Official web platform for Tanaad College in Hargeisa — showcasing ICT diplomas and professional courses, online admissions, campus gallery, and a full multilingual admin CMS.",
    architecture:
      "Next.js App Router with Prisma ORM, PostgreSQL database, Auth.js admin authentication, and EN / SO / AR localization.",
    features: [
      "Online student admissions & applications",
      "Full admin CMS for courses & gallery",
      "Multilingual EN / SO / AR experience",
      "Live production deployment on Vercel",
    ],
    github: "https://github.com/pindhe/Tanaad-College",
    liveUrl: "https://tanaadcollege.vercel.app",
    stars: 6,
    updated: "Sep 2026",
    image: ghShot("Tanaad-College", "public/images/imgs/1.jpg"),
  },
  {
    title: "Hage Reading Club",
    repo: "HRC-management",
    category: "website",
    groupLabel: "Website",
    role: "Designer & Web Developer",
    language: "TypeScript",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description:
      "Somali-first digital community platform for Hage Reading Club — built to help members read, learn, share ideas, and grow together with live member sign-in and event showcases.",
    architecture:
      "Next.js & TypeScript frontend crafted with Tailwind CSS and Framer Motion for responsive animations and seamless member onboarding.",
    features: [
      "Live member sign-in & club portal",
      "Somali-first editorial typography & UX",
      "Club programs, events & visual branding",
      "Fast static/SSR deployment on Vercel",
    ],
    github: "https://github.com/pindhe/HRC-management",
    liveUrl: "https://hagerc.vercel.app",
    stars: 6,
    updated: "Sep 2026",
    image: ghShot("HRC-management", "public/club-bg.jpg"),
  },
];

export type ServiceCategory = "all" | "engineering" | "ai-design" | "infrastructure";

export type ServiceEntry = {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "all">;
  categoryLabel: string;
  icon: string;
  timeline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  idealFor: string;
  contactTopic: string;
  exampleWork?: string;
};

export const services: ServiceEntry[] = [
  {
    id: "web-dev",
    title: "Website & Web App Development",
    category: "engineering",
    categoryLabel: "Engineering",
    icon: "Globe",
    timeline: "1 – 3 weeks",
    description:
      "Fast, responsive, SEO-ready web platforms and management portals built from scratch with modern full-stack frameworks.",
    deliverables: [
      "Custom Next.js / React responsive UI",
      "Admin dashboard & role-based auth",
      "Database integration & SEO metadata",
      "Production deployment & domain setup",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    idealFor: "Colleges, clinics, businesses, NGOs, and SaaS startups",
    contactTopic: "Web Application",
    exampleWork: "Tanaad College · ilmaCader · Pindhe SMS",
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    category: "engineering",
    categoryLabel: "Engineering",
    icon: "Smartphone",
    timeline: "2 – 4 weeks",
    description:
      "Cross-platform Flutter apps and native Kotlin Android applications engineered for smooth offline and cloud-synced experiences.",
    deliverables: [
      "Cross-platform Android & iOS builds",
      "Real-time Firebase or FastAPI sync",
      "Clean Material 3 / custom mobile UI",
      "Push notifications & role workflows",
    ],
    stack: ["Flutter", "Dart", "Kotlin", "Firebase", "FastAPI"],
    idealFor: "Universities, fitness/wellness brands, and community apps",
    contactTopic: "Mobile App",
    exampleWork: "Duco Wanaag · ATU Events · Fitness App",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions & Automation",
    category: "ai-design",
    categoryLabel: "AI & Design",
    icon: "Brain",
    timeline: "1 – 3 weeks",
    description:
      "Intelligent AI tutors, Gemini/OpenAI-powered workflows, smart classification, and custom automation tools tailored to your users.",
    deliverables: [
      "Gemini & OpenAI API integration",
      "AI tutoring, quiz, or assistant flows",
      "Structured prompt engineering & guardrails",
      "Admin usage & analytics controls",
    ],
    stack: ["Gemini API", "OpenAI", "Python", "Next.js", "Node.js"],
    idealFor: "EdTech platforms, customer support, and productivity apps",
    contactTopic: "AI Solution",
    exampleWork: "Garaad AI (MacallinAI)",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Multimedia Design",
    category: "ai-design",
    categoryLabel: "AI & Design",
    icon: "Palette",
    timeline: "5 – 10 days",
    description:
      "User-centered interfaces, Figma design systems, brand graphics, and engaging video/media assets with strong visual hierarchy.",
    deliverables: [
      "Interactive Figma wireframes & prototypes",
      "Consistent Dark & Light design tokens",
      "Brand identity, posters & social media kits",
      "Video editing & promotional reels",
    ],
    stack: ["Figma", "Tailwind CSS", "Graphic Design", "Video Editing"],
    idealFor: "New products, rebrands, reading clubs, and media campaigns",
    contactTopic: "UI/UX & Design",
    exampleWork: "Hage Reading Club",
  },
  {
    id: "backend-dev",
    title: "Backend & REST API Engineering",
    category: "engineering",
    categoryLabel: "Engineering",
    icon: "Server",
    timeline: "1 – 2 weeks",
    description:
      "Secure, scalable server architectures and documented REST APIs built with Python FastAPI, Django, Node.js, Spring Boot, or PHP.",
    deliverables: [
      "JWT / OAuth authentication & RBAC",
      "Clean, validated REST API endpoints",
      "Rate limiting & error-safe architecture",
      "Automated testing & API documentation",
    ],
    stack: ["FastAPI", "Django", "Node.js", "Spring Boot", "PHP"],
    idealFor: "Web portals, mobile backends, and enterprise systems",
    contactTopic: "Web Application",
    exampleWork: "Hargeisa Opportunity Hub (HOH)",
  },
  {
    id: "database-design",
    title: "Database Architecture",
    category: "engineering",
    categoryLabel: "Engineering",
    icon: "Database",
    timeline: "3 – 7 days",
    description:
      "Normalized schemas, query tuning, and reliable data persistence across PostgreSQL, MySQL, MongoDB, and Firebase.",
    deliverables: [
      "Entity-relationship schema modeling",
      "Prisma / SQLAlchemy / ORM migrations",
      "Query indexing & performance tuning",
      "Backup & data integrity validation",
    ],
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Firebase"],
    idealFor: "Data-heavy school, clinic, finance, and inventory apps",
    contactTopic: "Web Application",
    exampleWork: "ilmaCader · Pindhe SMS",
  },
  {
    id: "api-integration",
    title: "Third-Party & Payment Integration",
    category: "infrastructure",
    categoryLabel: "Cloud & IT",
    icon: "Plug",
    timeline: "3 – 7 days",
    description:
      "Connect external services, authentication providers, email delivery, webhooks, and payment gateways seamlessly.",
    deliverables: [
      "OAuth 2.0 & social sign-in flows",
      "Payment gateway & webhook handlers",
      "Transactional email & notification hooks",
      "GitHub, Maps & external REST sync",
    ],
    stack: ["REST", "Webhooks", "OAuth", "Stripe", "Resend"],
    idealFor: "E-commerce, crowdfunding, and automated SaaS apps",
    contactTopic: "Web Application",
  },
  {
    id: "cloud-deploy",
    title: "Cloud Hosting, Domains & Deployment",
    category: "infrastructure",
    categoryLabel: "Cloud & IT",
    icon: "Cloud",
    timeline: "2 – 5 days",
    description:
      "End-to-end hosting setup, domain & DNS management, Docker containerization, and CI/CD pipelines across Vercel, Render, and VPS.",
    deliverables: [
      "Domain registration & SSL configuration",
      "Vercel, Render & Docker deployments",
      "Environment & secret management",
      "Uptime, logs & performance monitoring",
    ],
    stack: ["Vercel", "Docker", "Render", "cPanel / Hosting", "GitHub Actions"],
    idealFor: "Businesses launching new websites or migrating servers",
    contactTopic: "Web Application",
  },
  {
    id: "it-security",
    title: "IT Support, CCTV & Biometrics",
    category: "infrastructure",
    categoryLabel: "Cloud & IT",
    icon: "ShieldCheck",
    timeline: "On-site / Ongoing",
    description:
      "Practical IT troubleshooting, network administration, CCTV camera setup, biometric fingerprint systems, and technical consultation.",
    deliverables: [
      "CCTV camera & NVR installation",
      "Fingerprint & biometric access control",
      "Office network & hardware troubleshooting",
      "Software architecture consultation",
    ],
    stack: ["Networking", "CCTV Systems", "Biometrics", "IT Support"],
    idealFor: "Offices, schools, clinics, and local organizations",
    contactTopic: "Hire / Full-Time",
  },
];

export const blogPosts = [
  {
    title: "Building Scalable APIs with FastAPI",
    category: "Programming",
    excerpt: "Learn how to structure FastAPI projects for production with async patterns and clean architecture.",
    date: "Jun 2026",
    readTime: "6 min read",
  },
  {
    title: "UI/UX Principles for Developers",
    category: "UI/UX",
    excerpt: "Essential design principles every developer should know to create interfaces users love.",
    date: "May 2026",
    readTime: "5 min read",
  },
  {
    title: "Getting Started with AI Integration",
    category: "AI",
    excerpt: "A practical guide to adding AI features to your web applications using modern APIs.",
    date: "Apr 2026",
    readTime: "8 min read",
  },
  {
    title: "Career Tips for Junior Developers",
    category: "Career",
    excerpt: "Actionable advice for breaking into software engineering and growing your skills fast.",
    date: "Mar 2026",
    readTime: "4 min read",
  },
];

export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: "work" | "internship" | "training";
  description: string;
  achievements: string[];
  link?: string;
};

export const experience: ExperienceEntry[] = [
  {
    id: "code-the-care",
    company: "ICDF & MoHD",
    role: "Code the Care Competition",
    period: "Dec 2026",
    location: "Hargeisa, Somaliland",
    type: "training",
    description:
      "Represented software engineering talent in the ICDF & Ministry of Health Development (MoHD) competitive programming challenge.",
    achievements: [
      "Participated in a competitive C# programming challenge",
      "Applied algorithmic problem-solving and logical thinking skills",
    ],
  },
  {
    id: "hwhd",
    company: "Hargeisa Web Hosting & Domain",
    role: "Software Development",
    period: "Jan — Mar 2026",
    location: "Hargeisa, Somaliland",
    type: "work",
    description:
      "Developed production client websites and web applications while managing hosting infrastructure and domain operations.",
    achievements: [
      "Developed and maintained websites and web applications",
      "Managed domain registration and web hosting services",
      "Assisted clients with website deployment and configuration",
    ],
  },
  {
    id: "codealpha",
    company: "CodeAlpha",
    role: "Software Engineering Intern",
    period: "2026",
    location: "Remote",
    type: "internship",
    description: "Remote engineering internship focused on full-stack web systems and mobile app delivery.",
    achievements: [
      "Full-stack web application development",
      "Mobile app architecture and UI delivery",
    ],
    link: "https://github.com/pindhe/CodeAlphan_1-3Test",
  },
  {
    id: "employee-portal",
    company: "Soltelco & Abaarso Tech University",
    role: "Developer — Employee Portal",
    period: "Nov — Dec 2025",
    location: "Hargeisa, Somaliland",
    type: "work",
    description:
      "Engineered a full-stack Employee Portal system in collaboration with Soltelco and Abaarso Tech University.",
    achievements: [
      "Successfully developed an Employee Portal system",
      "Improved employee information management through digital solutions",
      "Cross-team collaboration and rapid problem solving",
    ],
  },
  {
    id: "hrc",
    company: "Hage Reading Club",
    role: "Designer, Video Editor & Developer",
    period: "Apr 2025 — Present",
    location: "Hargeisa, Somaliland",
    type: "work",
    description:
      "Member, designer, video editor, and web developer for Hage Reading Club — building its official digital platform and media presence.",
    achievements: [
      "Built and shipped the HRC Management web platform",
      "Graphic design, video editing, and content creation",
    ],
    link: "https://hagerc.vercel.app",
  },
  {
    id: "iqra",
    company: "Iqra College",
    role: "Assistant Secretary & Office Manager",
    period: "Sep 2023",
    location: "Hargeisa, Somaliland",
    type: "work",
    description:
      "Supported daily administrative and office operations while organizing student academic records, files, and official documentation.",
    achievements: [
      "Daily administrative and office operations management",
      "Maintained student records, files, and official documentation",
    ],
  },
];

export type ReferenceEntry = {
  id: string;
  name: string;
  title: string;
  organization: string;
  phone: string;
  relationship: string;
};

export const references: ReferenceEntry[] = [
  {
    id: "maxfuud",
    name: "Maxfuud Ahmed Yuusuf",
    title: "Chairman",
    organization: "Somaliland Universities Student Association (SUSA)",
    phone: "063 7465657",
    relationship: "Former SUSA Member",
  },
  {
    id: "cabdishakuur",
    name: "Cabdishakuur Muxumed Ducaale",
    title: "Chairman",
    organization: "Hargeisa Web Hosting",
    phone: "063 4019220",
    relationship: "Team Member",
  },
  {
    id: "sadaam",
    name: "Sadaam Muxumed Shabeel",
    title: "Chairman",
    organization: "Hage Reading Club",
    phone: "063 4801575",
    relationship: "Club Member",
  },
  {
    id: "hibo",
    name: "Hibo Ahmed Ismail Nuux",
    title: "Chairman",
    organization: "Talmoon Energy",
    phone: "063 4471026",
    relationship: "Member",
  },
];

export type EducationKind = "degree" | "diploma" | "certificate";

export type EducationEntry = {
  id: string;
  degree: string;
  school: string;
  location: string;
  period: string;
  status: "Completed" | "In Progress";
  kind: EducationKind;
  field: string;
  description: string;
  highlights: string[];
  projectLink?: string;
};

export const education: EducationEntry[] = [
  {
    id: "atu-bse",
    degree: "Bachelor of Software Engineering",
    school: "Abaarso Tech University",
    location: "Abaarso, Somaliland",
    period: "2023 — 2026",
    status: "In Progress",
    kind: "degree",
    field: "Software Engineering",
    description:
      "Undergraduate degree in Software Engineering covering algorithms, databases, web & mobile architecture, and software systems.",
    highlights: ["Core software engineering", "Full-stack & mobile capstone projects"],
    projectLink: "https://github.com/pindhe/ATU-EVENTS",
  },
  {
    id: "telesom-fs-c2",
    degree: "Diploma of Full Stack Developer (C2)",
    school: "Telesom Academy",
    location: "Hargeisa, Somaliland",
    period: "Aug 2026 — Present",
    status: "In Progress",
    kind: "diploma",
    field: "Full Stack",
    description:
      "Advanced Cohort 2 Full Stack Developer diploma covering modern JavaScript, backend APIs, and production deployment.",
    highlights: ["Modern frontend & backend", "Production web architecture"],
  },
  {
    id: "siz-fs",
    degree: "Diploma of Full Stack Development",
    school: "Somaliland Innovation Zone",
    location: "Hargeisa, Somaliland",
    period: "Mar — Jun 2026",
    status: "Completed",
    kind: "diploma",
    field: "Full Stack",
    description:
      "Intensive full-stack engineering diploma building real-world web systems from database schema to user interface.",
    highlights: ["End-to-end web delivery", "Built SIZ student portal"],
    projectLink: "https://github.com/pindhe/Somaliland-Innovation-Zone",
  },
  {
    id: "siz-ai",
    degree: "Diploma of Artificial Intelligence",
    school: "Somaliland Innovation Zone",
    location: "Hargeisa, Somaliland",
    period: "Dec 2025",
    status: "Completed",
    kind: "diploma",
    field: "Artificial Intelligence",
    description:
      "Applied Artificial Intelligence diploma focused on intelligent applications, prompt engineering, and modern AI workflows.",
    highlights: ["Applied AI workflows", "AI integration in software"],
  },
  {
    id: "siz-multimedia",
    degree: "Diploma of Multimedia & Graphic Design",
    school: "Somaliland Innovation Zone",
    location: "Hargeisa, Somaliland",
    period: "Jan 2026",
    status: "Completed",
    kind: "diploma",
    field: "Multimedia & Design",
    description:
      "Visual communication, graphic design, digital branding, and multimedia production training.",
    highlights: ["Visual branding", "Digital media production"],
  },
  {
    id: "siz-cctv",
    degree: "Diploma of CCTV & Fingerprint Systems",
    school: "Somaliland Innovation Zone",
    location: "Hargeisa, Somaliland",
    period: "Jan — Feb 2026",
    status: "Completed",
    kind: "diploma",
    field: "Security Systems",
    description:
      "Hands-on technical diploma in CCTV surveillance installation, networking, and biometric fingerprint access control.",
    highlights: ["CCTV camera systems", "Biometric access control"],
  },
  {
    id: "siz-troubleshooting",
    degree: "Diploma of Troubleshooting",
    school: "Somaliland Innovation Zone",
    location: "Hargeisa, Somaliland",
    period: "Training · 2026",
    status: "Completed",
    kind: "diploma",
    field: "IT Support",
    description:
      "Practical hardware, operating system, and network diagnostics and troubleshooting training.",
    highlights: ["Hardware & OS diagnostics", "IT support operations"],
  },
  {
    id: "tanaad-ict",
    degree: "Diploma of Information Technology",
    school: "Tanaad College",
    location: "Hargeisa, Somaliland",
    period: "2022 — 2023",
    status: "Completed",
    kind: "diploma",
    field: "Information Technology",
    description:
      "Comprehensive IT diploma covering computing fundamentals, networking, office systems, and software foundations.",
    highlights: ["IT infrastructure", "Built official Tanaad College site"],
    projectLink: "https://github.com/pindhe/Tanaad-College",
  },
  {
    id: "irshaad-highschool",
    degree: "High Secondary School",
    school: "Irshaad Secondary School",
    location: "Hargeisa, Somaliland",
    period: "2023 — 2024",
    status: "Completed",
    kind: "degree",
    field: "Secondary Education",
    description: "Completed secondary school education at Irshaad Secondary School.",
    highlights: [],
    projectLink: "https://github.com/pindhe/Irshaad_school",
  },
  {
    id: "iqra-computer",
    degree: "Diploma of Computer",
    school: "Iqra College",
    location: "Hargeisa, Somaliland",
    period: "2021",
    status: "Completed",
    kind: "diploma",
    field: "Computer Studies",
    description: "Foundational computer science, productivity tools, and desktop administration diploma.",
    highlights: ["Computing foundations", "Microsoft Office & Excel"],
    projectLink: "https://github.com/pindhe/Iqra-College",
  },
  {
    id: "google-ai-essentials",
    degree: "Google AI Essentials Specialization",
    school: "Google Certificate",
    location: "Online",
    period: "Dec 2026",
    status: "Completed",
    kind: "certificate",
    field: "Artificial Intelligence",
    description: "Google specialization on practical AI productivity, prompting, and real-world workflows.",
    highlights: [],
  },
  {
    id: "google-ai-responsibly",
    degree: "Certificate of Use AI Responsibly",
    school: "Google & Coursera",
    location: "Online",
    period: "Dec 2026",
    status: "Completed",
    kind: "certificate",
    field: "AI Ethics",
    description: "Certificate covering ethical, safe, and responsible deployment of Artificial Intelligence.",
    highlights: [],
  },
  {
    id: "meta-fullstack",
    degree: "Meta Full Stack Developer (Front & Back-End)",
    school: "Coursera",
    location: "Online",
    period: "Nov 2026",
    status: "Completed",
    kind: "certificate",
    field: "Full Stack",
    description: "Meta-certified full-stack curriculum spanning frontend engineering and backend APIs.",
    highlights: [],
  },
  {
    id: "alison-pm",
    degree: "Successful Project Management: Planning & Team Effectiveness",
    school: "Alison Platform",
    location: "Online",
    period: "Jun 2026",
    status: "Completed",
    kind: "certificate",
    field: "Project Management",
    description: "Structured project planning, execution milestones, and cross-functional team leadership.",
    highlights: [],
  },
  {
    id: "alison-flutter",
    degree: "Certificate of Flutter Fundamentals",
    school: "Alison Platform",
    location: "Online",
    period: "Feb 2026",
    status: "Completed",
    kind: "certificate",
    field: "Mobile Development",
    description: "Cross-platform mobile UI architecture, widgets, and state management with Flutter.",
    highlights: [],
  },
  {
    id: "telesom-digital-marketing",
    degree: "Digital Marketing",
    school: "Telesom Academy Online",
    location: "Online",
    period: "Course",
    status: "Completed",
    kind: "certificate",
    field: "Digital Marketing",
    description: "Digital strategy, social media growth, and online brand positioning.",
    highlights: [],
  },
  {
    id: "telesom-security",
    degree: "Certificate of Security Self Defense",
    school: "Telesom Academy",
    location: "Online",
    period: "Online",
    status: "Completed",
    kind: "certificate",
    field: "Cybersecurity",
    description: "Personal and digital security hygiene, threat awareness, and defensive practices.",
    highlights: [],
  },
  {
    id: "telesom-job-readiness",
    degree: "Certificate of Job Readiness Skills",
    school: "Telesom Academy",
    location: "Online",
    period: "Online",
    status: "Completed",
    kind: "certificate",
    field: "Career Skills",
    description: "Workplace professionalism, communication, and career readiness training.",
    highlights: [],
  },
  {
    id: "ardaykaab-system-design",
    degree: "Certificate of System Design",
    school: "Arday Kaab",
    location: "Online · Google Meet",
    period: "Training",
    status: "Completed",
    kind: "certificate",
    field: "System Architecture",
    description: "Scalable software system design, API modeling, and architectural trade-offs.",
    highlights: [],
  },
  {
    id: "atu-interpersonal",
    degree: "Certificate of Interpersonal Skills",
    school: "Abaarso Tech University",
    location: "Hargeisa, Somaliland",
    period: "Training",
    status: "Completed",
    kind: "certificate",
    field: "Soft Skills",
    description: "Effective communication, teamwork, and leadership training.",
    highlights: [],
  },
];

export const navLinks = [
  { href: "#home", label: "Home", icon: "Home" },
  { href: "#about", label: "About", icon: "UserRound" },
  { href: "#skills", label: "Skills", icon: "CodeXml" },
  { href: "#projects", label: "Projects", icon: "FolderKanban" },
  { href: "#services", label: "Services", icon: "Sparkles" },
  { href: "#experience", label: "Experience", icon: "Briefcase" },
  { href: "#gallery", label: "Gallery", icon: "Images" },
  { href: "#contact", label: "Contact", icon: "Send" },
];

export const projectFilters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "webapp", label: "Web Applications" },
  { id: "website", label: "Websites" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ai", label: "AI Platform" },
];

export type GalleryCategory = "all" | "events" | "meetings" | "stage" | "portraits";

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  caption: string;
  place: string;
  year: string;
  date: string;
  tags: string[];
  category: Exclude<GalleryCategory, "all">;
  featured?: boolean;
  portrait?: boolean;
};

export const galleryFilters: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "events", label: "Events" },
  { id: "meetings", label: "Meetings" },
  { id: "stage", label: "Stage" },
  { id: "portraits", label: "Portraits" },
];

export const gallery: GalleryItem[] = [
  {
    id: "official-meeting",
    src: "/gallery/official-meeting.png",
    title: "Official visit",
    caption: "A formal sitting with Somaliland leadership.",
    place: "Hargeisa, Somaliland",
    year: "2026",
    date: "February 2026",
    tags: ["Leadership", "Government", "Meeting"],
    category: "meetings",
    featured: true,
  },
  {
    id: "siz-presentation",
    src: "/gallery/siz-presentation.jpg",
    title: "SIZ presentation",
    caption: "Presenting the AI Recruitment Platform at Somaliland Innovation Zone.",
    place: "Somaliland Innovation Zone",
    year: "2026",
    date: "March 2026",
    tags: ["AI", "Recruitment", "Speaking"],
    category: "stage",
    featured: true,
  },
  {
    id: "hackathon-certificate",
    src: "/gallery/hackathon-certificate.jpg",
    title: "Hackathon 2025",
    caption: "Certificate of Appreciation — Abaarso Tech University × SOLTELCO.",
    place: "Abaarso Tech University",
    year: "2025",
    date: "December 2025",
    tags: ["Hackathon", "Award", "SOLTELCO"],
    category: "events",
    featured: true,
  },
  {
    id: "hackathon-stage",
    src: "/gallery/hackathon-stage.jpg",
    title: "Closing ceremony",
    caption: "Speaking at the SOLTELCO Hackathon 2025 closing ceremony.",
    place: "Abaarso Tech University",
    year: "2025",
    date: "December 2025",
    tags: ["Hackathon", "Speaking", "SOLTELCO"],
    category: "stage",
  },
  {
    id: "hackathon-team",
    src: "/gallery/hackathon-team.jpg",
    title: "Hackathon team",
    caption: "Building with the Abaarso Tech University Hackathon 2025 team.",
    place: "Abaarso Tech University",
    year: "2025",
    date: "December 2025",
    tags: ["Teamwork", "Hackathon", "ATU"],
    category: "events",
  },
  {
    id: "book-launch",
    src: "/gallery/book-launch.jpg",
    title: "Book launch",
    caption: "Maaraynta Dhaqaalaha launch with Dr. Xamse Xabiib Xuseen.",
    place: "Hargeisa, Somaliland",
    year: "2026",
    date: "January 2026",
    tags: ["Books", "Launch", "Authors"],
    category: "events",
  },
  {
    id: "meeting-table",
    src: "/gallery/meeting-table.jpg",
    title: "Leadership meeting",
    caption: "A working session with senior partners in Hargeisa.",
    place: "Hargeisa, Somaliland",
    year: "2026",
    date: "April 2026",
    tags: ["Leadership", "Strategy", "Partners"],
    category: "meetings",
  },
  {
    id: "colleagues",
    src: "/gallery/colleagues.jpg",
    title: "Professional meetup",
    caption: "With colleagues and partners after a working visit.",
    place: "Hargeisa, Somaliland",
    year: "2026",
    date: "May 2026",
    tags: ["Networking", "Colleagues", "Community"],
    category: "meetings",
    portrait: true,
  },
  {
    id: "kf-media",
    src: "/gallery/kf-media.jpg",
    title: "KF Media",
    caption: "Event coverage and a moment from the program.",
    place: "Hargeisa, Somaliland",
    year: "2026",
    date: "June 2026",
    tags: ["Media", "Coverage", "KF Media"],
    category: "events",
    portrait: true,
  },
  {
    id: "portrait-suit",
    src: "/gallery/portrait-suit.jpg",
    title: "Formal portrait",
    caption: "Hargeisa — ready for professional work.",
    place: "Hargeisa, Somaliland",
    year: "2026",
    date: "July 2026",
    tags: ["Portrait", "Professional", "Hargeisa"],
    category: "portraits",
    portrait: true,
  },
  {
    id: "portrait-bw",
    src: "/gallery/portrait-bw.jpg",
    title: "Black & white portrait",
    caption: "A quieter frame from the journey.",
    place: "Somaliland",
    year: "2026",
    date: "August 2026",
    tags: ["Portrait", "Studio", "Journey"],
    category: "portraits",
    portrait: true,
  },
];
