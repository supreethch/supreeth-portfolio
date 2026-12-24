const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const sitePath = (path: string) => `${basePath}${path}`;

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Life", href: "#life" }
];

export const experiences = [
  {
    role: "AI Product and Engineering Intern",
    company: "OneStream Software",
    period: "Summer 2026",
    summary: "Forecast signal selection"
  },
  {
    role: "Software Engineering Intern",
    company: "HCL Global Systems",
    period: "Summer 2025",
    summary: "Recruiting search platform"
  },
  {
    role: "Software Engineer Team Lead",
    company: "Michigan Data Science Team",
    period: "2024 – Present",
    summary: "Air travel demand forecasting"
  },
  {
    role: "Autonomy Subteam",
    company: "Michigan Mars Rover",
    period: "2024 – Present",
    summary: "Rover navigation and perception in C++, Python and ROS 2"
  }
];

type Project = {
  title: string;
  summary: string;
  stack: string;
  live?: string;
  github?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "a2transit",
    summary: "Ann Arbor bus trip planner",
    stack: "Python, FastAPI, PostGIS, Redis, React",
    live: "https://a2transit.vercel.app",
    github: "https://github.com/supreethch/a2transit"
  },
  {
    title: "CommonGround",
    summary: "Group playlist recommender",
    stack: "Python, FastAPI, scikit-learn, PostgreSQL, React",
    live: "https://commonground-alpha.vercel.app",
    github: "https://github.com/supreethch/commonground"
  },
  {
    title: "Pulse",
    summary: "Stock chatter alerts",
    stack: "TypeScript, Node.js, PostgreSQL, React",
    live: "https://pulse-b8zd.onrender.com",
    github: "https://github.com/supreethch/pulse"
  },
  {
    title: "Undrift",
    summary: "GitHub skill tracker",
    stack: "Python, FastAPI, PostgreSQL, React",
    github: "https://github.com/supreethch/undrift"
  },
  {
    title: "MiniRedis",
    summary: "Redis-style server in C++",
    stack: "C++20, TCP/IP, Multithreading, CMake",
    status: "Coming soon"
  }
];

export const education = [
  { code: "EECS 281", title: "Data Structures and Algorithms" },
  { code: "EECS 482", title: "Introduction to Operating Systems" },
  { code: "EECS 491", title: "Introduction to Distributed Systems" },
  { code: "EECS 484", title: "Database Management Systems" },
  { code: "EECS 485", title: "Web Systems" },
  { code: "EECS 498", title: "Applied Agentic Software Engineering" },
  { code: "EECS 370", title: "Introduction to Computer Organization" },
  { code: "EECS 376", title: "Foundations of Computer Science" },
  { code: "EECS 497", title: "Human Centered Software Design" },
  { code: "EECS 493", title: "User Interface Development" },
  { code: "EECS 280", title: "Programming and Introductory Data Structures" },
  { code: "EECS 201", title: "Computer Science Pragmatics" },
  { code: "EECS 203", title: "Discrete Mathematics" },
  { code: "ROB 102", title: "Introduction to AI Programming" },
  { code: "MATH 214", title: "Applied Linear Algebra" },
  { code: "MATH 215", title: "Multivariable and Vector Calculus" }
];

export const aboutStories = [
  { id: "friends", files: ["friends-1.webp", "friends-2.webp"], alts: ["Supreeth at an amusement park with friends", "Supreeth and friends together in the city at night"], caption: "Always love hanging out with my friends" },
  { id: "pizza", files: ["pizza.webp"], alts: ["Pizza at L’Industrie Pizzeria in New York City"], caption: "Always chasing the next great meal, this one’s at L’Industrie Pizzeria in NYC" },
  { id: "basketball", files: ["basketball.webp"], alts: ["An outdoor basketball hoop under the evening sky"], caption: "Play basketball often" },
  { id: "travel", files: ["la-sunset-1.webp", "la-sunset-2.webp"], alts: ["An orange sunset over the Pacific Ocean in Los Angeles", "A sunset over the hills of Los Angeles"], caption: "Love traveling, these are some sunsets from LA, California" },
  { id: "big-house", files: ["big-house.webp"], alts: ["Michigan football from the front row at the Big House"], caption: "Love catching games at the Big House" },
  { id: "concert", files: ["concert.webp"], alts: ["A concert arena filled with orange lights"], caption: "Big fan of live music" },
  { id: "movies", files: ["movies.webp"], alts: ["The Spider-Man: Brand New Day title on a movie theater screen"], caption: "Always down for a good movie" }
];
