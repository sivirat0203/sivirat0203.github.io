export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlight: string;
  status: string;
  isCurrent?: boolean;
}

export type ProjectVisualKind =
  | "biodiesel"
  | "hackathon"
  | "flood-control"
  | "rainwater"
  | "green-crackers";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  visualKind: ProjectVisualKind;
  approachHighlights: string[];
  badge?: string;
}

export interface SkillItem {
  name: string;
  context: string;
  group: "programming" | "productivity" | "strengths";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "AI & Data" | "Safety & Certification" | "Workshop" | "Campus & Arts";
  detail: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  accent: "red" | "blue";
}

export interface NavItem {
  id: string;
  label: string;
}

export const RESUME_PDF_PATH = `${import.meta.env.BASE_URL}assets/resume/K_Siva_Ganesh_Resume.pdf`;

export const PERSONAL_INFO = {
  name: "K. Siva Ganesh",
  initials: "KSG",
  role: "Chemical Engineering Student",
  academicStatus: "First Year",
  department: "Chemical Engineering",
  college: "KPR Institute of Engineering and Technology, Coimbatore",
  collegeShort: "KPRIET, Coimbatore",
  location: "Nagapattinam, Tamil Nadu, India",
  collegeEmail: "26ch048@kpriet.ac.in",
  personalEmail: "sivirat0203@gmail.com",
  phones: [
    { label: "Primary Mobile", display: "+91 7010482764", href: "tel:+917010482764" },
    { label: "Alternate Mobile", display: "+91 9443526780", href: "tel:+919443526780" },
  ],
  linkedinUrl: "https://www.linkedin.com/in/siva-ganesh-k-227a28438",
  githubUrl: "https://github.com/sivirat0203",
  githubUsername: "sivirat0203",
  portfolioUrl: "https://sivirat0203.github.io/",
};

export const HERO_COPY = {
  eyebrow: "B.E. Chemical Engineering · First Year · KPRIET",
  tagline: "Engineering sustainable processes, resilient systems, and practical chemical solutions.",
  intro:
    "First-year Chemical Engineering undergraduate combining chemistry, calculus, and programming fundamentals to turn classroom principles into hands-on engineering concepts.",
};

export const PROFESSIONAL_SUMMARY =
  "First-year Chemical Engineering student with a foundation in chemistry, calculus and problem-solving. Interested in applying classroom knowledge to practical engineering challenges, learning through hands-on projects and contributing positively to collaborative teams. Seeking an opportunity to gain early industry exposure.";

export const ABOUT_PILLARS = [
  {
    title: "Chemistry & Calculus Foundation",
    detail:
      "Building quantitative analytical skills in core chemistry and engineering mathematics to understand process behavior and material transformations.",
  },
  {
    title: "Practical Engineering Challenges",
    detail:
      "Applying classroom fundamentals to real-world sustainability, urban safety, water conservation, and cleaner chemical formulation concepts.",
  },
  {
    title: "Collaborative Team Contribution",
    detail:
      "Thriving in multidisciplinary team environments such as national-level hackathons, technical presentations, and campus initiatives.",
  },
  {
    title: "Early Industry Exposure",
    detail:
      "Actively pursuing hands-on projects, technical coursework, and industry-aligned workshops to bridge academic learning and engineering practice.",
  },
];

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: "kpriet-chem",
    degree: "Chemical Engineering – First Year",
    institution: "KPR Institute of Engineering and Technology, Coimbatore",
    period: "2026–Present",
    highlight: "Currently Pursuing",
    status: "Undergraduate Engineering",
    isCurrent: true,
  },
  {
    id: "hsc-plus-2",
    degree: "HSC (+2)",
    institution: "Nivetha Matric Hr. Sec. School",
    period: "2025–2026",
    highlight: "85.8%",
    status: "Higher Secondary Certificate",
  },
  {
    id: "hsc-plus-1",
    degree: "HSC (+1)",
    institution: "Nivetha Matric Hr. Sec. School",
    period: "2024–2025",
    highlight: "87.2%",
    status: "Higher Secondary First Year",
  },
  {
    id: "sslc",
    degree: "SSLC",
    institution: "Nivetha Matric Hr. Sec. School",
    period: "2023–2024",
    highlight: "86.8%",
    status: "Secondary School Leaving Certificate",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "waste-to-wealth",
    title: "Waste to Wealth",
    category: "Chemical Process & Sustainable Biofuel",
    summary: "Developed a laboratory process for producing biodiesel from waste cooking oil.",
    visualKind: "biodiesel",
    badge: "Selected Presenter",
    approachHighlights: [
      "Focused on converting discarded cooking oil into usable biodiesel through a laboratory-scale process.",
      "Connects core chemistry principles with circular resource reuse and cleaner fuel alternatives.",
      "Selected for presentation in the Project Showcase based on practical sustainability focus.",
    ],
  },
  {
    id: "smart-india-hackathon",
    title: "Smart India Hackathon (SIH)",
    category: "National Hackathon & Collaborative Engineering",
    summary:
      "Participated in a national-level hackathon focused on solving real-world challenges within a team.",
    visualKind: "hackathon",
    badge: "National Level",
    approachHighlights: [
      "Collaborated inside a problem-solving team under national hackathon time constraints.",
      "Focused on translating real-world problem statements into structured engineering concepts.",
      "Strengthened teamwork, rapid ideation, and solution presentation skills.",
    ],
  },
  {
    id: "flood-control-system",
    title: "Flood Control System",
    category: "Urban Safety & Automated Drainage Concept",
    summary:
      "Designed a concept for automated flood monitoring and drainage control to support urban safety.",
    visualKind: "flood-control",
    approachHighlights: [
      "Structured around continuous water-level monitoring paired with automated drainage response.",
      "Addresses urban safety risks caused by rapid water accumulation and delayed manual intervention.",
      "Integrates sensing logic with practical civil-process flow control concepts.",
    ],
  },
  {
    id: "smart-rainwater-harvesting",
    title: "Smart Rainwater Harvesting",
    category: "Water Conservation & Filtration Concept",
    summary: "Conceptualized an intelligent rainwater collection, filtration and storage system.",
    visualKind: "rainwater",
    approachHighlights: [
      "Combines structured rainwater capture with staged filtration prior to storage.",
      "Designed to improve water conservation efficiency and reliability of stored rainwater.",
      "Applies chemical separation and fluid handling fundamentals to everyday sustainability.",
    ],
  },
  {
    id: "pollution-reduced-crackers",
    title: "Pollution-Reduced Crackers",
    category: "Green Chemistry & Emission Mitigation",
    summary:
      "Explored chemical-formulation approaches intended to reduce particulate matter and harmful gas emissions.",
    visualKind: "green-crackers",
    approachHighlights: [
      "Investigated formulation-level chemistry adjustments aimed at lowering particulate emissions.",
      "Evaluated pathways intended to limit harmful gas release during combustion.",
      "Directly aligns chemical engineering study with environmental and public-health awareness.",
    ],
  },
];

export const SKILL_GROUPS: Array<{
  id: "programming" | "productivity" | "strengths";
  label: string;
  description: string;
}> = [
  {
    id: "programming",
    label: "Programming Languages",
    description: "Structured programming foundations for engineering logic and problem-solving.",
  },
  {
    id: "productivity",
    label: "Productivity Tools",
    description: "Technical documentation, data organization, and structured engineering presentations.",
  },
  {
    id: "strengths",
    label: "Core Strengths",
    description: "Interpersonal and analytical capabilities applied across teams and projects.",
  },
];

export const SKILLS: SkillItem[] = [
  { name: "C", context: "Procedural Logic & Console Systems", group: "programming" },
  { name: "C++", context: "Structured Problem-Solving", group: "programming" },
  { name: "Python", context: "Scripting & Analytical Workflows", group: "programming" },
  { name: "MS Word", context: "Technical Reports & Documentation", group: "productivity" },
  { name: "PowerPoint", context: "Project Showcases & Pitch Decks", group: "productivity" },
  { name: "Excel", context: "Data Tabulation & Calculations", group: "productivity" },
  { name: "Communication", context: "Presentations & Technical Clarity", group: "strengths" },
  { name: "Teamwork", context: "Hackathons & Group Projects", group: "strengths" },
  { name: "Leadership", context: "Coordinating Group Initiatives", group: "strengths" },
  { name: "Time Management", context: "Balancing Academics & Athletics", group: "strengths" },
  { name: "Problem-Solving", context: "Analytical & Engineering Thinking", group: "strengths" },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "copilot-startups",
    title: "Introduction to Copilot for Startups",
    issuer: "Simplilearn course completion; Microsoft course content",
    date: "20 November 2026",
    category: "AI & Data",
    detail: "Completed course exploring modern AI productivity workflows using Microsoft course content.",
  },
  {
    id: "databricks-leaders",
    title: "Get Started with Databricks for Business Leaders",
    issuer: "Simplilearn course completion",
    date: "19 November 2026",
    category: "AI & Data",
    detail: "Course completion covering foundational data platform concepts and decision workflows.",
  },
  {
    id: "hands-only-cpr",
    title: "Hands-Only CPR",
    issuer: "American Heart Association participation certificate",
    date: "19 November 2026",
    category: "Safety & Certification",
    detail: "Completed emergency life-saving awareness training and received participation certification.",
  },
  {
    id: "copyrights-trademark",
    title: "Copyrights & Trademark Workshop",
    issuer: "E-Summit '26, PSG College of Arts & Science",
    date: "28 September 2026",
    category: "Workshop",
    detail: "Workshop focused on intellectual property protection, copyrights, and trademarks for innovators.",
  },
  {
    id: "cinerecap-4",
    title: "CINERECAP 4.0",
    issuer: "Participation, NAADAKALAYA – Drama Club, KPRIET",
    date: "26 September 2026",
    category: "Campus & Arts",
    detail: "Active co-curricular campus participation with NAADAKALAYA – Drama Club at KPRIET.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "waste-to-wealth-presenter",
    category: "Project Showcase",
    title: "Selected Presenter — Waste to Wealth",
    detail: "Selected presenter for the Waste to Wealth biodiesel-from-waste-cooking-oil laboratory project.",
    accent: "red",
  },
  {
    id: "volleyball-winner",
    category: "Sports",
    title: "Winner — Intra-School Volleyball Championship",
    detail: "Team winner at the Intra-School Volleyball Championship, demonstrating coordination and teamwork.",
    accent: "blue",
  },
  {
    id: "track-athletics",
    category: "Athletics",
    title: "1500 m & 3000 m Track Events",
    detail: "Participates in competitive 1500 m and 3000 m middle- and long-distance track athletics.",
    accent: "red",
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export interface GitHubRepoFallback {
  id: number;
  name: string;
  description: string;
  language: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

// Verified public repositories from https://api.github.com/users/sivirat0203/repos
export const VERIFIED_GITHUB_REPOS: GitHubRepoFallback[] = [
  {
    id: 1516791199,
    name: "Student-Record-Management-C",
    description: "A menu-driven Student Record Management System developed using C programming.",
    language: "C",
    html_url: "https://github.com/sivirat0203/Student-Record-Management-C",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-12-29T15:12:17Z",
    topics: ["c", "c-programming", "console-application", "menu-driven", "student-management-system"],
  },
  {
    id: 1516703908,
    name: "C-Programming-Practice",
    description: "My first-year college C programming practice programs and coding exercises.",
    language: "C",
    html_url: "https://github.com/sivirat0203/C-Programming-Practice",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-12-29T15:11:42Z",
    topics: ["beginner-projects", "c", "c-programming", "college-assignments", "programming-exercises"],
  },
];
