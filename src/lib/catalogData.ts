export interface ILessonItem {
  id: string;
  title: string;
  type: "video" | "article" | "problem";
  difficulty?: "Easy" | "Medium" | "Hard";
  duration?: string;
  videoUrl?: string;
  notes?: string;
  codeSnippet?: string;
}

export interface IModule {
  id: string;
  title: string;
  items: ILessonItem[];
}

export interface SeedCourse {
  slug: string;
  title: string;
  subtitle: string;
  kind: "core-subject" | "course" | "sheet";
  category: string;
  level: string;
  price: number;
  originalPrice?: number;
  isFree: boolean;
  badge?: string;
  instructor: string;
  order: number;
  modules: IModule[];
}

export interface InternshipProgram {
  id: string;
  title: string;
  duration: string;
  price: number;
  originalPrice: number;
  badge?: string;
  highlights: string[];
}

export const INTERNSHIPS: InternshipProgram[] = [
  {
    id: "ai-web-intern-1m",
    title: "1 Month AI Web Development Internship",
    duration: "1 Month",
    price: 999,
    originalPrice: 1999,
    badge: "STARTER",
    highlights: [
      "1 Live Production AI Web Project",
      "Next.js + Tailwind CSS + Prompt Engineering",
      "Verified Internship Certificate & LOR",
      "GitHub Portfolio Review by Rohit",
    ],
  },
  {
    id: "ai-web-intern-2m",
    title: "2 Months AI Web Development Internship",
    duration: "2 Months",
    price: 1999,
    originalPrice: 3999,
    badge: "POPULAR",
    highlights: [
      "2 Full-Stack AI Projects (Next.js + MongoDB)",
      "REST APIs, JWT Auth & Streaming AI Chat",
      "Weekly Code Reviews & Deployment",
      "Verified Internship Certificate + Resume Prep",
    ],
  },
  {
    id: "ai-web-intern-3m",
    title: "3 Months AI Web Development Internship",
    duration: "3 Months",
    price: 2999,
    originalPrice: 5999,
    badge: "PRO TRACK",
    highlights: [
      "3 Production SaaS & AI Agent Applications",
      "RAG Pipelines, Vector Search & System Design",
      "1:1 Mock Interviews & Placement Support",
      "Verified Internship Certificate + PPO Guidance",
    ],
  },
];

export const SEED_COURSES: SeedCourse[] = [
  {
    slug: "3-months-ai-web-development",
    title: "3 Months AI Web Development",
    subtitle:
      "Master Modern Frontend, Next.js 15 Full-Stack, MongoDB Backend & Production AI Engineering in 12 structured weeks.",
    kind: "course",
    category: "AI Web Development",
    level: "Beginner to Production",
    price: 2999,
    originalPrice: 5999,
    isFree: false,
    badge: "FLAGSHIP COHORT",
    instructor: "Rohit (rohittrv7)",
    order: 1,
    modules: [
      {
        id: "month-1-foundations",
        title: "Month 1: Web Foundations, Tailwind v4 & React 19",
        items: [
          {
            id: "aiweb-1",
            title: "Internet, HTTP/HTTPS, DNS & Modern Developer Setup",
            type: "video",
            difficulty: "Easy",
            duration: "28:00",
            videoUrl: "https://www.youtube.com/embed/Vi9bxu-M-ag",
            notes:
              "Client-server architecture, DNS lookup, HTTP methods (GET/POST/PUT/DELETE), status codes, Git & GitHub workflow.",
            codeSnippet: `// Inspecting a REST API response\nconst res = await fetch("/api/health");\nconst data = await res.json();\nconsole.log(data);`,
          },
          {
            id: "aiweb-2",
            title: "Semantic HTML5, Responsive CSS Grid, Flexbox & Tailwind v4",
            type: "video",
            difficulty: "Easy",
            duration: "45:00",
            notes:
              "Mobile-first responsive breakpoints, CSS variables, Tailwind v4 utility tokens, and accessible UI patterns.",
            codeSnippet: `<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">\n  <div className="rounded-2xl border p-6">Responsive Card</div>\n</div>`,
          },
          {
            id: "aiweb-3",
            title: "TypeScript & Async JavaScript (Closures, Promises, Event Loop)",
            type: "problem",
            difficulty: "Medium",
            duration: "52:00",
            notes:
              "Strict typing, interfaces, generics, async/await error boundaries, and debouncing/throttling.",
            codeSnippet: `async function fetchWithRetry<T>(url: string, retries = 3): Promise<T> {\n  for (let i = 0; i < retries; i++) {\n    const res = await fetch(url);\n    if (res.ok) return res.json();\n  }\n  throw new Error("Request failed");\n}`,
          },
          {
            id: "aiweb-4",
            title: "React 19 Hooks, Context, Anime.js & Interactive Motion",
            type: "video",
            difficulty: "Medium",
            duration: "58:00",
            notes:
              "useState, useEffect, useRef, custom hooks, and hardware-accelerated developer animations with Anime.js.",
            codeSnippet: `import { animate, stagger } from "animejs";\nanimate(".dev-card", {\n  translateY: [24, 0],\n  opacity: [0, 1],\n  delay: stagger(90),\n});`,
          },
        ],
      },
      {
        id: "month-2-fullstack",
        title: "Month 2: Next.js 15 App Router, Auth & MongoDB",
        items: [
          {
            id: "aiweb-5",
            title: "Next.js 15 App Router, Server vs Client Components & Layouts",
            type: "video",
            difficulty: "Medium",
            duration: "48:00",
            notes:
              "File-based routing, nested layouts, loading boundaries, dynamic routes, and SEO metadata.",
            codeSnippet: `export default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return <section className="min-h-screen">{children}</section>;\n}`,
          },
          {
            id: "aiweb-6",
            title: "MongoDB & Mongoose: Connection Caching, Schemas & Indexes",
            type: "video",
            difficulty: "Medium",
            duration: "55:00",
            notes:
              "Designing User, Course, and Progress schemas, compound unique indexes, and global connection caching for Next.js.",
            codeSnippet: `ProgressSchema.index({ userId: 1, courseSlug: 1 }, { unique: true });`,
          },
          {
            id: "aiweb-7",
            title: "Persistent Cookie Authentication (JWT + httpOnly Cookies + Middleware)",
            type: "problem",
            difficulty: "Hard",
            duration: "1:05:00",
            notes:
              "Hashing passwords with bcryptjs, signing JWTs with jose, storing tokens in httpOnly cookies, and Next.js middleware route guards.",
            codeSnippet: `response.cookies.set("goforcode_token", token, {\n  httpOnly: true,\n  sameSite: "lax",\n  maxAge: 60 * 60 * 24 * 7,\n});`,
          },
        ],
      },
      {
        id: "month-3-ai-engineering",
        title: "Month 3: AI Web Engineering, RAG & Deployment",
        items: [
          {
            id: "aiweb-8",
            title: "LLM APIs, Structured JSON Outputs & Streaming Chat UI",
            type: "video",
            difficulty: "Medium",
            duration: "50:00",
            notes:
              "Building real-time streaming AI assistants in Next.js Route Handlers using ReadableStream.",
            codeSnippet: `return new Response(stream, {\n  headers: { "Content-Type": "text/event-stream" },\n});`,
          },
          {
            id: "aiweb-9",
            title: "RAG Pipeline with MongoDB Atlas Vector Search & Embeddings",
            type: "problem",
            difficulty: "Hard",
            duration: "1:12:00",
            notes:
              "Chunking documents, generating vector embeddings, and querying MongoDB Atlas $vectorSearch for grounded AI answers.",
          },
          {
            id: "aiweb-10",
            title: "AI Code Reviewer & SaaS Capstone Deployment (Vercel + Docker)",
            type: "article",
            difficulty: "Hard",
            duration: "40:00",
            notes:
              "Environment variables, rate limiting, production error monitoring, and shipping your AI SaaS to production.",
          },
        ],
      },
    ],
  },
];

export interface MockQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MockTest {
  id: string;
  title: string;
  category: string;
  durationMinutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  questions: MockQuestion[];
}

export const MOCK_TESTS: MockTest[] = [
  {
    id: "ai-web-nextjs-sprint",
    title: "Next.js 15 & MongoDB Full-Stack Sprint",
    category: "AI Web Dev",
    durationMinutes: 15,
    difficulty: "Medium",
    questions: [
      {
        id: "q1",
        question: "Why should authentication JWTs be stored in httpOnly cookies instead of localStorage?",
        options: [
          "httpOnly cookies cannot be read by client-side JavaScript, protecting against XSS",
          "localStorage only stores numbers",
          "httpOnly cookies automatically hash passwords",
          "Cookies have unlimited 1GB storage",
        ],
        correctIndex: 0,
        explanation:
          "httpOnly cookies are inaccessible to document.cookie / JavaScript, preventing XSS scripts from stealing session tokens.",
      },
      {
        id: "q2",
        question: "In Next.js App Router, where do backend API Route Handlers live?",
        options: [
          "src/pages/api/*.ts",
          "src/app/api/**/route.ts",
          "src/models/*.ts",
          "public/api/*.json",
        ],
        correctIndex: 1,
        explanation:
          "App Router uses route.ts files inside src/app/api/ exporting HTTP methods like GET and POST.",
      },
      {
        id: "q3",
        question: "Why do we cache the Mongoose connection on `global` in Next.js?",
        options: [
          "To disable MongoDB indexes",
          "To reuse the DB connection across hot reloads and serverless invocations",
          "To convert MongoDB to SQL",
          "To run Anime.js on the server",
        ],
        correctIndex: 1,
        explanation:
          "Caching prevents opening redundant MongoDB connections on every HMR reload or API call.",
      },
    ],
  },
  {
    id: "ai-engineering-quiz",
    title: "AI Engineering & RAG Fundamentals",
    category: "AI Engineering",
    durationMinutes: 12,
    difficulty: "Hard",
    questions: [
      {
        id: "aq1",
        question: "What is the primary purpose of RAG (Retrieval-Augmented Generation)?",
        options: [
          "To train a new LLM from scratch",
          "To ground LLM responses in retrieved domain-specific documents",
          "To compress CSS files",
          "To replace HTTP with FTP",
        ],
        correctIndex: 1,
        explanation:
          "RAG retrieves relevant context from a vector store (like MongoDB Atlas Vector Search) and injects it into the prompt.",
      },
      {
        id: "aq2",
        question: "Which HTTP header is standard for streaming token-by-token AI responses?",
        options: [
          "Content-Type: text/event-stream",
          "Content-Type: image/png",
          "Content-Type: application/zip",
          "Accept-Encoding: gzip",
        ],
        correctIndex: 0,
        explanation:
          "Server-Sent Events (text/event-stream) allow streaming partial AI tokens in real time.",
      },
    ],
  },
];

export interface ContestItem {
  id: string;
  title: string;
  status: "Live" | "Upcoming" | "Ended";
  date: string;
  duration: string;
  participants: number;
  difficulty: string;
  prizes: string;
}

export const CONTESTS: ContestItem[] = [
  {
    id: "goforcode-ai-hackathon-1",
    title: "GoForCode AI Web Buildathon #1",
    status: "Live",
    date: "Ends in 06h 15m",
    duration: "120 mins",
    participants: 1420,
    difficulty: "Intermediate",
    prizes: "Top 5 get Free 3 Months AI Web Internship",
  },
  {
    id: "goforcode-nextjs-sprint-2",
    title: "Rohit's Next.js & MongoDB Sprint #2",
    status: "Upcoming",
    date: "Sunday, 8:00 PM IST",
    duration: "90 mins",
    participants: 980,
    difficulty: "Easy - Hard",
    prizes: "1:1 Portfolio Review + Internship Discount",
  },
  {
    id: "goforcode-frontend-arena",
    title: "GoForCode UI & Anime.js Challenge",
    status: "Ended",
    date: "Last Week",
    duration: "90 mins",
    participants: 1850,
    difficulty: "Easy - Medium",
    prizes: "Winner Showcase & Source Code Released",
  },
];
