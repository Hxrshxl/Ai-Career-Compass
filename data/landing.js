// Content for the landing page (app/page.js). Everything here describes what
// the app actually does; unfinished ideas are marked as "cooking".

export const tools = [
  {
    id: "insights",
    name: "Industry insights",
    heading: 0, // compass bearing the hero needle points to, in degrees
    blurb: "Salary ranges, demand, growth and the skills employers want in your industry, refreshed every week.",
    points: ["Salary ranges by role", "Demand level and growth rate", "Top and recommended skills", "Key trends, updated weekly"],
    href: "/dashboard",
  },
  {
    id: "resume",
    name: "Resume builder",
    heading: 90,
    blurb: "Write your resume section by section, polish bullets with AI, preview it live and export a PDF.",
    points: ["Guided sections", "Improve with AI, without made-up numbers", "Live Markdown preview", "One-click PDF"],
    href: "/resume",
  },
  {
    id: "cover",
    name: "Cover letters",
    heading: 180,
    blurb: "Paste a job description and get a letter written for that role from your own profile.",
    points: ["Tailored to each job", "Uses only your real experience", "Saved so you can reuse them", "Edit before you send"],
    href: "/ai-cover-letter",
  },
  {
    id: "interview",
    name: "Mock interviews",
    heading: 270,
    blurb: "Ten multiple-choice questions for your industry and skills, with explanations and a tip on what to study next.",
    points: ["Questions for your role", "An explanation for every answer", "Score history chart", "A tip after each quiz"],
    href: "/interview",
  },
];

export const steps = [
  { title: "Tell it about you", body: "Pick your industry and specialization, then add your experience and skills." },
  { title: "Read your market", body: "Your dashboard fills with salaries, demand and the skills to learn next." },
  { title: "Build your documents", body: "Write a resume and cover letters that match the roles you want." },
  { title: "Practise and track", body: "Take mock interviews and watch your scores climb over time." },
];

export const stack = ["Next.js 15", "React 19", "Claude", "Clerk", "PostgreSQL", "Prisma", "Inngest", "Tailwind", "shadcn/ui"];

export const ready = [
  "Onboarding by industry and skills",
  "Weekly industry insights dashboard",
  "Resume builder with AI polish and PDF export",
  "Cover letter generator",
  "Mock interviews with score history",
  "Sign-in with Clerk",
];

export const cooking = [
  "Tailor a resume to a specific job description",
  "Interview practice with open-ended answers",
  "Export cover letters to PDF",
  "Track job applications in one place",
];

export const faqs = [
  {
    q: "Is it free to use?",
    a: "Yes. Sign in with Clerk and every tool is available. If you run your own copy, you pay only for your Anthropic API usage and hosting.",
  },
  {
    q: "Where do the industry insights come from?",
    a: "Claude generates them for your industry, and a background job refreshes them every week. Treat them as a starting point for research, not official salary data.",
  },
  {
    q: "Will the AI invent achievements on my resume?",
    a: "No. The resume helper keeps the numbers you give it. Where a metric would help but is missing, it writes a placeholder like [X%] for you to fill in.",
  },
  {
    q: "What do the mock interviews cover?",
    a: "Ten multiple-choice questions based on your industry and skills. Each answer comes with an explanation, and you get a tip on what to work on next.",
  },
  {
    q: "Can I edit what it writes?",
    a: "Yes. Resumes and cover letters are plain Markdown, so you can change anything before exporting or sending it.",
  },
  {
    q: "Is the code open source?",
    a: "Yes, the whole app is on GitHub. The README explains how to run it with your own keys.",
  },
];

export const REPO = "https://github.com/Hxrshxl/Ai-Career-Compass";
