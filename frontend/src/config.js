export const PROFILE = {
  firstName: "PIYUSH",
  lastName: "AGAR",
  rolesLine: "AI/ML DEVELOPER · DATA ANALYST · FULL-STACK DEVELOPER",
  eyebrow: "WELCOME TO MY PORTFOLIO",
  aboutLead: "I'm Piyush Agar —",
  aboutBody:
    "a developer working at the intersection of AI, data and software engineering. I build intelligent applications, analyze data to uncover insights, and turn ideas into practical digital products.",
  github: "https://github.com/PiyushAgar104",
  email: "agarpiyush22@gmail.com",
  linkedin: "",
  portrait: "/portrait.jpg",
  aboutImage: "/portrait-about.jpg",
  resume: "/Piyush_Agar_Resume.pdf",
};

export const NAV_LINKS = [
  { label: "Projects", href: "#projects", testid: "nav-link-projects" },
  { label: "About", href: "#about", testid: "nav-link-about" },
  { label: "Resume", href: "#resume", testid: "nav-link-resume" },
  { label: "Contact", href: "#contact", testid: "nav-link-contact" },
];

export const SERVICES = [
  {
    num: "01",
    title: "AI / MACHINE LEARNING",
    desc: "Predictive modelling, machine learning prototypes, data preprocessing, model integration and practical AI features.",
    price: "₹5,000",
  },
  {
    num: "02",
    title: "DATA ANALYTICS",
    desc: "Data cleaning, exploratory data analysis, Python analytics, SQL queries, dashboards and visualization.",
    price: "₹2,000",
  },
  {
    num: "03",
    title: "FULL-STACK WEB DEVELOPMENT",
    desc: "Responsive websites, React interfaces, API integration, backend features and database-connected applications.",
    price: "₹5,000",
  },
  {
    num: "04",
    title: "COMPUTER VISION",
    desc: "OpenCV prototypes, image/video processing, object detection and computer vision integrations.",
    price: "₹3,000",
  },
];

export const SERVICE_NOTE =
  "Starting prices are indicative. Final pricing depends on scope, complexity, integrations and delivery requirements.";

export const PROJECTS = [
  {
    num: "01",
    title: "SOCIAL MEDIA ANALYSIS AI",
    desc: "A social-media intelligence platform that aggregates live feeds across X, Reddit, YouTube and news sources, detects rumours and high-risk content, and surfaces trend momentum, sentiment and topic insights in a real-time analytics dashboard.",
    stack: ["React", "TypeScript", "AI Analytics", "Live Data Feeds"],
    live: "https://social-media-analysis-ai.vercel.app/",
    github: "https://github.com/PiyushAgar104/Social-Media-Analysis",
    image: "/projects/social-media-analysis.png",
    alt: "Social Media Analysis AI — live intelligence dashboard",
  },
  {
    num: "02",
    title: "DATALENS AI",
    desc: "An AI-powered analytics platform that ingests CSV, Excel, JSON, SQL databases, MongoDB and API data, then automatically cleans, analyzes and visualizes it — producing dashboards, forecasts and narrative business insights in seconds.",
    stack: ["React", "JavaScript", "AI Insights", "Forecasting"],
    live: "https://data-lens-ai-project.vercel.app/",
    github: "https://github.com/PiyushAgar104/DataLensAI-Project",
    image: "/projects/datalens-ai.png",
    alt: "DataLens AI — intelligent data analysis interface",
  },
  {
    num: "03",
    title: "GOD'S EYE — AI CRIME DETECTION",
    desc: "A surveillance and security system performing real-time image and video analysis across connected cameras — monitoring live feeds, scoring risk, and triggering alerts for suspicious activity with quick-response actions.",
    stack: ["React", "Computer Vision", "Real-time Monitoring", "Alerts"],
    live: "https://godseye-system.vercel.app/",
    github: "",
    image: "/projects/gods-eye.png",
    alt: "God's Eye — AI surveillance and crime detection system",
  },
];

export const SKILLS = [
  { group: "LANGUAGES", items: ["Java", "Python", "SQL", "R", "HTML", "CSS"] },
  { group: "AI / DATA", items: ["Machine Learning", "Pandas", "NumPy", "OpenCV", "YOLO Workflows"] },
  { group: "WEB", items: ["React", "JavaScript"] },
  { group: "TOOLS", items: ["Git", "GitHub", "Linux", "Vercel"] },
];

export const TIMELINE = [
  {
    label: "EDUCATION",
    title: "B.Tech — Artificial Intelligence & Data Science",
    org: "Poornima University",
    note: "Core foundation in AI, data science and software engineering.",
  },
  {
    label: "CAMPUS AMBASSADOR",
    title: "IIT Roorkee E-Cell",
    org: "Campus Ambassador",
    note: "Representing the entrepreneurship cell of IIT Roorkee on campus.",
  },
  {
    label: "OPEN SOURCE",
    title: "Open-Source Contributions",
    org: "Community Projects",
    note: "Contributions to open-source projects and public repositories.",
  },
  {
    label: "HACKATHONS",
    title: "Hackathons & Verified Achievements",
    org: "Competitions",
    note: "Participations and verified achievements in hackathons.",
  },
  {
    label: "PROGRAMS",
    title: "Internships, Technical Programs & Certifications",
    org: "Continuous Learning",
    note: "Hands-on technical programs and certifications beyond the classroom.",
  },
];
