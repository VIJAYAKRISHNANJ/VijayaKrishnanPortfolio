// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Vijaya Krishnan J",
  initials: "VKJ",
  title: "Software Developer & Aspiring Data Engineer",
  tagline:
    "I turn ideas into full-stack applications with Java, Spring Boot and React — and I'm growing into data engineering, building the pipelines that turn raw data into real insight.",
  badge: "Code. Learn. Build. Repeat",
  photo: "/profile.jpg",
  resume: "/resume.pdf",
  email: "vijayakrishnan2727@gmail.com",
  github: "https://github.com/VIJAYAKRISHNANJ",
  linkedin: "https://www.linkedin.com/in/vijaya-krishnan-j-124a842a0",
  codolio: "https://codolio.com/profile/VIJAYAKRISHNANJ",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const about = {
  story: [
    "My journey into software began with a simple curiosity about how apps work behind the screen. That curiosity turned into a B.Tech in Information Technology at Meenakshi College of Engineering, Chennai, where I built strong foundations in Java, data structures and databases.",
    "Through six internships and hands-on projects like Aakam HRMS and a Recruitment Management System, I learned to build complete applications — secure Spring Boot and Node.js APIs, React frontends, and the SQL databases that hold them together.",
    "Today I'm growing toward data engineering: designing pipelines and data systems that turn raw information into decisions. I'm looking for a role where I can keep building, keep learning, and ship work that matters.",
  ],
  education: {
    degree: "B.Tech — Information Technology",
    college: "Meenakshi College of Engineering, Chennai",
    cgpa: "7.9 / 10",
    year: "May 2026",
  },
  // Short labels shown as small cards; icon names map to lucide icons in About.jsx
  strengths: [
    { icon: "server", label: "Backend APIs", detail: "Spring Boot · Node.js" },
    { icon: "monitor", label: "Frontend", detail: "React · Tailwind CSS" },
    { icon: "database", label: "Databases", detail: "MySQL · PostgreSQL · MongoDB" },
    { icon: "shield", label: "Security", detail: "Spring Security · JWT · RBAC" },
    { icon: "brain", label: "Problem Solving", detail: "DSA · OOP" },
    { icon: "chart", label: "Data Engineering", detail: "Currently learning" },
  ],
  languages: ["English", "Tamil"],
  location: "Chennai, India",
};

// Grouped for the Skills section. Keep this in sync with the resume and LinkedIn.
export const skills = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "SQL"] },
  {
    group: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "React Router", "Axios"],
  },
  {
    group: "Backend",
    items: [
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "JWT",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Postman", "Maven", "IntelliJ IDEA", "VS Code", "Vercel"],
  },
  { group: "Core", items: ["DSA", "OOP", "RBAC", "Responsive Design"] },
];

// Newest first. Three bullets per role.
export const experience = [
  {
    role: "Java Full Stack Development",
    company: "TNS India Foundation (Powered by Capgemini)",
    type: "Internship",
    dates: "Dec 2025 – Feb 2026",
    location: "Chennai, Tamil Nadu · On-site",
    points: [
      "Designed and implemented RESTful APIs for client-server communication.",
      "Secured endpoints with Spring Security and JWT authentication.",
      "Integrated MySQL using JPA and Hibernate for persistence and CRUD.",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA", "MySQL"],
  },
  {
    role: "Essential of Internet of Things",
    company: "NSIC Technical Services Centre",
    type: "Internship",
    dates: "Oct 2025 – Dec 2025",
    location: "Chennai, Tamil Nadu",
    points: [
      "Learned IoT fundamentals: sensors, microcontrollers and device communication.",
      "Worked hands-on connecting sensors to embedded boards.",
      "Collected and monitored sensor data to understand real-time IoT systems.",
    ],
    tech: ["IoT", "Sensors", "Embedded Systems"],
  },
  {
    role: "Frontend Development Intern",
    company: "CodeAlpha",
    type: "Internship",
    dates: "Oct 2025 – Nov 2025",
    location: "Remote",
    points: [
      "Built responsive web pages using HTML5, CSS3 and JavaScript.",
      "Developed interactive UI components with DOM manipulation and event handling.",
      "Focused on clean layouts that work across screen sizes.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    role: "Java Developer",
    company: "Career Craft Academy",
    type: "Internship",
    dates: "Oct 2025",
    location: "Chennai, Tamil Nadu · On-site",
    points: [
      "Strengthened Core Java fundamentals: OOP, Collections and Exception Handling.",
      "Solved hands-on coding exercises to write clean, efficient Java code.",
      "Built small console-based Java applications applying core concepts.",
    ],
    tech: ["Java", "Core Java"],
  },
  {
    role: "Java Programming",
    company: "NPTEL",
    type: "Internship",
    dates: "Jul 2025 – Oct 2025",
    location: "Remote",
    points: [
      "Applied OOP principles to build modular Java programs.",
      "Used the Collections Framework for efficient data handling and processing.",
      "Implemented Exception Handling, File Handling and Multithreading.",
    ],
    tech: ["Java", "OOP", "Collections", "Multithreading"],
  },
  {
    role: "Web Development Intern",
    company: "InLighnX Global Pvt Ltd (InLighn Tech)",
    type: "Internship",
    dates: "Jul 2025 – Aug 2025",
    location: "Remote",
    points: [
      "Built responsive websites using HTML5, CSS3 and JavaScript.",
      "Turned design ideas into clean, mobile-friendly layouts.",
      "Debugged and refined pages for consistent behaviour across browsers.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
  },
];

// Badges that float in a circle around the profile photo
export const floatingTech = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Java",
  "Spring Boot",
  "MySQL",
  "MongoDB",
  "GitHub",
];

export const heroStats = [
  { value: "6+", label: "Internships & trainings" },
  { value: "5+", label: "Projects built" },
  { value: "2026", label: "B.Tech IT graduate" },
];
