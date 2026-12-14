// Single source of truth for site content. Every fact here traces to the
// 2026 résumé or the project sources documented in PRODUCT.md.

export const person = {
  name: "Archan Dhrangadharia",
  discipline: "Software engineer · Full-stack & AI",
  place: "Vadodara, Gujarat, India",
  summary:
    "I build and ship full-stack platforms and AI products, including shopping assistants, product search, and operations software.",
  email: "hello@archan.dev",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/ArchanRD" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/archan-dhrangadharia/" },
  { label: "X", href: "https://x.com/archan_rd" },
];

export const workLog: {
  period: string;
  org: string;
  href?: string;
  role: string;
  remarks: string[];
}[] = [
  {
    period: "Jan 2026 – Present",
    org: "Mission Sustainability",
    href: "https://missionsustainability.org/about-us",
    role: "Software Engineer",
    remarks: [
      "Built the Made for Planet product search engine with Meilisearch and Node.js, bringing search response times down to milliseconds.",
      "Rebuilt the Made for Planet shopping assistant as a TypeScript agent with hybrid search, web search, product comparison, and photo and voice input.",
      "Built an LLM-as-judge evaluation harness to score the assistant’s answers consistently.",
      "Shipped recommendations and affiliate integrations with Next.js, Node.js and MongoDB, and set up automatic deployments on AWS.",
      "Built Nimble’s ERP from quote to invoice, including order management, kitchen scheduling, batch stock, label printing, and Moneybird invoicing.",
      "Delivered a CATCH Foundation operations platform and websites for Nimble, SaXcell and Sensiblue using Next.js, NestJS, Strapi, Docker and AWS.",
    ],
  },
];

export const sideProjects = [
  {
    name: "Dogfight Challenge",
    href: "https://www.paradigm.xyz/puzzles/dogfight",
    area: "Reinforcement learning",
    description: "I’m training and evaluating reinforcement learning agents in a 2D game simulator, comparing candidate policies against built-in opponents.",
    stack: "Python, PPO, ONNX",
  },
  {
    name: "One Roof",
    area: "Voice commerce",
    description: "I built a prototype that lets shoppers find products by talking to an assistant. I cut the wait after a shopper stops speaking from 3.0 to 1.2 seconds.",
    stack: "Python, FastAPI, DSPy, Pipecat, WebRTC, Whisper",
  },
  {
    name: "F1 RL Racing",
    replay: true,
    area: "Reinforcement learning",
    description: "I built a 2D simulator that trains a car to find faster lines on Formula 1 circuit layouts. A browser viewer replays laps from different training iterations side by side.",
    stack: "Python, NumPy, PyTorch, PPO",
  },
];

export const education = [
  { course: "B.Tech, Computer Science and Engineering", school: "Parul University", period: "Sep 2023 – May 2026" },
  { course: "Diploma, Computer Engineering", school: "The Maharaja Sayajirao University of Baroda", period: "Nov 2020 – May 2023" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C", "PHP"] },
  { group: "AI", items: ["AI agents", "RAG", "LLM-as-judge evaluation", "DSPy", "Pipecat", "WebRTC", "Whisper"] },
  { group: "Backend", items: ["Node.js", "NestJS", "FastAPI", "Laravel", "REST", "GraphQL", "Strapi", "Sanity"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "Data and search", items: ["MongoDB", "PostgreSQL", "MySQL", "Supabase", "Drizzle ORM", "Meilisearch"] },
  { group: "Cloud and DevOps", items: ["AWS", "Docker", "CI/CD", "Git", "Linux"] },
];
