import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiOracle,
  SiPython,
  SiReact,
  SiSpring,
  SiSpringboot,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";

export const profile = {
  name: "Adeel Shabbir",
  role: "Computer Engineer",
  photo: "/photo.avif",
  github: "https://github.com/jaatadeel14",
  linkedin: "https://www.linkedin.com/in/adeel-shabbir-0a2ba9238/",
  x: "https://x.com/AdeelJaat1",
};

export const technologies = [
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss3 },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Python", icon: SiPython },
  { name: "Java", icon: FaJava },
  { name: "Spring", icon: SiSpring },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Oracle", icon: SiOracle },
];

export const skills = [
  "Responsive web design",
  "React interfaces",
  "Node.js APIs",
  "MongoDB data models",
  "Express backends",
  "Java and Spring Boot",
  "Cross-browser layouts",
  "Problem solving",
  "Git collaboration",
  "UI implementation",
  "Full-stack MERN",
  "Cross-cultural teamwork",
];

export const stats = [
  { value: "2025", label: "Computer Engineering graduate" },
  { value: "6+", label: "languages spoken" },
  { value: "3", label: "roles and internships" },
  { value: "MERN", label: "stack I build with" },
];

export const products = [
  {
    name: "UX Service",
    tag: "Service website",
    period: "Portfolio project",
    role: "Designer and developer",
    summary:
      "A service site for a UX studio. The page explains how the team designs websites and apps, and it leads visitors toward getting in touch.",
    points: [
      "Clear sections for services, approach, and contact",
      "Layout built to read well on phones and desktops",
      "Copy and structure aimed at business visitors, not just a gallery",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    tone: "from-emerald-900/80 via-teal-950 to-slate-950",
  },
  {
    name: "Climate Monitor",
    tag: "Sensor system",
    period: "Engineering project",
    role: "Builder",
    summary:
      "A temperature and humidity measurement system for homes, industry, and smart setups. The goal is a reading people can trust at a glance.",
    points: [
      "Tracks temperature and humidity in one place",
      "Designed for straightforward environmental monitoring",
      "Built around a simple, usable reading rather than a cluttered dashboard",
    ],
    stack: ["Sensors", "Embedded", "UI"],
    tone: "from-cyan-950 via-emerald-950 to-slate-950",
  },
  {
    name: "Study Blogs",
    tag: "Web application",
    period: "Jan — Jun 2024",
    role: "Junior front-end developer",
    summary:
      "A university class project. I built and maintained the web app with React and JavaScript, and worked with the design side on the interface.",
    points: [
      "React.js screens for the study blog experience",
      "Responsive layouts worked through with the design team",
      "Debugging and fixes on the existing application",
    ],
    stack: ["React", "JavaScript", "CSS"],
    tone: "from-slate-900 via-emerald-950 to-teal-950",
  },
];

export const timeline = [
  {
    period: "Sep — Dec 2025",
    title: "Erasmus+ Internship",
    org: "Universitatea din Oradea",
    summary:
      "An international internship in Oradea, Romania, focused on professional skills and working across cultures.",
    points: [
      "Worked in an international academic environment",
      "Strengthened technical work and professional communication",
      "Adapted to a new team, city, and way of collaborating",
    ],
    tags: ["Erasmus+", "Collaboration"],
  },
  {
    period: "Jul 2024 — now",
    title: "Web Development Intern",
    org: "Hype Web Co.",
    summary:
      "Contributing to the company website with HTML, CSS, and JavaScript, including layout work that holds up across browsers.",
    points: [
      "Built parts of the main marketing site",
      "Implemented responsive design and checked it across browsers",
      "Joined code reviews and team meetings",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    period: "Jan — Jun 2024",
    title: "Junior Front-End Developer",
    org: "Example Study Blogs",
    summary:
      "University class project. I developed the web application and helped turn designs into a usable interface.",
    points: [
      "Developed features with React.js and JavaScript",
      "Collaborated with design on responsive screens",
      "Helped troubleshoot issues in the existing app",
    ],
    tags: ["React", "JavaScript"],
  },
  {
    period: "2021 — 2025",
    title: "BS Computer Engineering",
    org: "Suleyman Demirel University",
    summary: "Bachelor's degree, graduated in 2025. Earlier study:",
    points: [
      "The Spirit School — Computer Science, 2016–2018",
      "Pak Turk Maarif College — Pre-Engineering, 2018–2020",
      "Excellence High Achiever Award, Pak Turk Maarif College, 2019",
      "Turkish Language C1 Certificate, Suleyman Demirel University, 2021",
    ],
    tags: ["Graduated 2025", "Turkish C1"],
  },
];

export const services = [
  {
    number: "01",
    eyebrow: "You have an idea",
    title: "Build the website",
    body: "I turn a service or product idea into a responsive site: structure, interface, and the pages a visitor actually uses. UX Service is that kind of build.",
    link: "See it in UX Service",
    href: "Products",
    stat: "MERN",
    statLabel: "the stack I use for product work",
  },
  {
    number: "02",
    eyebrow: "You have a product",
    title: "Improve the interface",
    body: "I join an existing web app, match the design, and fix the screens people get stuck on. That is the work I did on Study Blogs and at Hype Web Co.",
    link: "See it in Study Blogs",
    href: "Products",
    stat: "2024",
    statLabel: "front-end work on a live class product",
  },
  {
    number: "03",
    eyebrow: "You need a teammate",
    title: "Join your team",
    body: "I am a Computer Engineering graduate, open to junior roles and internships. I write the interface, help on the API side, and I am used to working with people from other countries.",
    link: "Read the timeline",
    href: "About",
    stat: "6+",
    statLabel: "languages, including English, Turkish, and Urdu",
  },
];
