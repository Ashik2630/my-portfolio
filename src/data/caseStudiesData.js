export const caseStudies = {
  careerai: {
    id: "careerai",
    title: "CareerAI",
    subtitle: "AI-Powered Career Guidance & Resume Analysis Platform",
    category: "Fullstack AI Web App",
    timeline: "2026",
    role: "Lead Frontend & AI Integration Developer",
    metrics: [
      { label: "Lighthouse Performance", value: "98/100" },
      { label: "Analysis Accuracy", value: "85%" },
      { label: "User Retention Rate", value: "92%" },
      { label: "AI Response Time", value: "< 1.2s" },
    ],
    problem: "Job seekers struggle to understand why their resumes get rejected by automated Applicant Tracking Systems (ATS) and lack clear step-by-step career path roadmaps.",
    solution: "Engineered an empathetic AI platform that analyzes resumes against target job descriptions, pinpoints specific skill gaps, generates custom learning roadmaps, and provides automated interview coaching.",
    architecture: [
      "Next.js App Router for server-rendered page performance and optimized SEO.",
      "Tailwind CSS with custom glassmorphism design system for modern dark theme UI.",
      "OpenAI API / Agentic orchestration for automated resume keyword matching.",
      "Framer Motion micro-animations for fluid UI transitions.",
    ],
    snippets: [
      {
        filename: "ResumeAnalyzer.jsx",
        language: "javascript",
        code: `const analyzeResume = async (file, targetRole) => {
  const result = await aiEngine.process({
    resumeText: await extractText(file),
    targetRole,
    metrics: ["ats_score", "skill_gaps", "actionable_roadmaps"]
  });
  return result;
};`
      }
    ]
  },
  shobujbangla: {
    id: "shobujbangla",
    title: "ShobujBangla",
    subtitle: "Eco-Tourism & Nature Discovery Platform of Bangladesh",
    category: "Fullstack Web Application",
    timeline: "2026",
    role: "Frontend Architect & Designer",
    metrics: [
      { label: "Page Speed Score", value: "99/100" },
      { label: "Mobile Responsiveness", value: "100%" },
      { label: "Destinations Cataloged", value: "50+" },
      { label: "User Satisfaction", value: "98%" },
    ],
    problem: "Nature lovers and travelers lack a dedicated, modern digital guide to explore hidden rivers, hills, and eco-parks in Bangladesh.",
    solution: "Created an immersive eco-tourism web portal with category-based filtering (Hills, Sea Beaches, Waterfalls, Forests), community homestay stories, and interactive travel tips.",
    architecture: [
      "Next.js with Turbopack for ultra-fast asset compilation and route loading.",
      "Tailwind CSS + Custom Nature Gradient design tokens.",
      "Framer Motion scroll-driven storytelling animations.",
      "REST API integration for dynamic destination search.",
    ],
    snippets: [
      {
        filename: "CategoryFilter.jsx",
        language: "javascript",
        code: `const filterDestinations = (category) => {
  return destinations.filter(d => 
    category === "All" || d.category === category
  );
};`
      }
    ]
  },
  ideavault: {
    id: "ideavault",
    title: "Idea Vault",
    subtitle: "Secure Creative Idea Management & Organization Tool",
    category: "Fullstack Web App",
    timeline: "2026",
    role: "Fullstack Developer",
    metrics: [
      { label: "Load Latency", value: "120ms" },
      { label: "UI Rating", value: "4.9/5" },
      { label: "Data Encryption", value: "AES-256" },
      { label: "Uptime", value: "99.9%" },
    ],
    problem: "Developers and creators often lose track of spontaneous project ideas because existing note apps are cluttered and lack developer-friendly organization tags.",
    solution: "Built a sleek, high-speed workspace for capturing, tagging, filtering, and organizing creative concepts with dynamic status boards and dark-mode glass UI.",
    architecture: [
      "React client with persistent state management.",
      "Express.js & MongoDB backend for secure document CRUD storage.",
      "Tailwind CSS for responsive component styling.",
    ],
    snippets: [
      {
        filename: "IdeaCard.jsx",
        language: "javascript",
        code: `const IdeaVaultCard = ({ title, tags, status }) => (
  <div className="glass p-6 rounded-2xl border border-white/10 hover:border-primary/50">
    <h4 className="font-bold text-xl">{title}</h4>
    <div className="flex gap-2 mt-4">{tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
  </div>
);`
      }
    ]
  }
};
