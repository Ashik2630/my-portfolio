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
    challenges: [
      "Handling unstructured PDF resume parsing efficiently without losing text formatting.",
      "Optimizing AI API response latency for real-time streaming feedback.",
      "Maintaining state consistency across multi-step resume analysis forms."
    ],
    futurePlans: [
      "Integrate automated mock interview audio analysis using speech-to-text APIs.",
      "Add one-click PDF resume template exporter tailored to ATS guidelines.",
      "Implement multi-language support for international job markets."
    ],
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
    challenges: [
      "Optimizing high-resolution nature images without compromising page load speeds on mobile networks.",
      "Designing an intuitive responsive layout for complex travel filters.",
      "Managing smooth scroll animations across weak GPU mobile devices."
    ],
    futurePlans: [
      "Add interactive 3D map views for hiking trails and river routes.",
      "Implement local eco-tour guide booking & homestay reservation system.",
      "Add offline PWA capabilities for remote travel areas."
    ],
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
    challenges: [
      "Building persistent local and backend synchronizations smoothly without race conditions.",
      "Ensuring clean glassmorphic aesthetic while retaining high color contrast accessibility.",
      "Implementing fast tag search and instant frontend filtering."
    ],
    futurePlans: [
      "Add collaborative real-time idea editing using WebSockets.",
      "Integrate Markdown preview and code snippet embedding within notes.",
      "Add GitHub repository sync to auto-generate project boards from ideas."
    ],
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
  },
  dragonnews: {
    id: "dragonnews",
    title: "Dragon News Web",
    subtitle: "Modern Clutter-Free News Reading Portal",
    category: "Frontend Web Application",
    timeline: "2025",
    role: "Frontend Developer",
    metrics: [
      { label: "Page Load Time", value: "< 0.8s" },
      { label: "Mobile Responsiveness", value: "100%" },
    ],
    problem: "Readers faced slow, cluttered traditional news interfaces with overwhelming ads.",
    solution: "Built a lightning-fast, minimalist news platform with category switching and instant article reading.",
    challenges: [
      "Handling dynamic news API data rendering gracefully when images are missing.",
      "Creating seamless category tab switching without layout shift."
    ],
    futurePlans: [
      "Add personalized bookmarking and article saving.",
      "Implement Dark/Light theme toggle preference."
    ],
    architecture: [
      "React.js for dynamic UI component rendering.",
      "Tailwind CSS for responsive layouts.",
      "Vercel deployment pipeline."
    ]
  },
  swiftcart: {
    id: "swiftcart",
    title: "SwiftCart E-Commerce",
    subtitle: "Seamless Shopping Cart & Product Showcase Platform",
    category: "E-Commerce Frontend",
    timeline: "2025",
    role: "Frontend Developer",
    metrics: [
      { label: "Cart Persistence", value: "100%" },
      { label: "UI Smoothness", value: "60 FPS" },
    ],
    problem: "Standard shopping demos often fail to persist cart items across browser reloads.",
    solution: "Built a fully interactive shopping cart with dynamic price calculations and persistent localStorage state.",
    challenges: [
      "Synchronizing reactive state with browser storage effortlessly.",
      "Preventing layout shifts during fast quantity increments."
    ],
    futurePlans: [
      "Integrate Stripe payment checkout integration.",
      "Add user review and rating modal system."
    ],
    architecture: [
      "React with Context API state management.",
      "Framer Motion for item add animations."
    ]
  },
  digitallifelesson: {
    id: "digitallifelesson",
    title: "Digital Life Lesson",
    subtitle: "E-Learning & Self-Improvement Content Platform",
    category: "Fullstack Application",
    timeline: "2025",
    role: "Fullstack Trainee Developer",
    metrics: [
      { label: "API Response", value: "150ms" },
      { label: "Lessons Published", value: "100+" },
    ],
    problem: "Users needed a structured, distraction-free environment to follow self-improvement courses.",
    solution: "Developed a full-stack platform featuring lesson progress tracking and authentication.",
    challenges: [
      "Securing route authorization for registered learners.",
      "Structuring relational lesson data in MongoDB schemas."
    ],
    futurePlans: [
      "Add lesson progress certificates generator.",
      "Integrate video streaming player with speed controls."
    ],
    architecture: [
      "React client, Express.js backend, MongoDB database."
    ]
  },
  bpldream11: {
    id: "bpldream11",
    title: "BPL Dream 11 Cricket Team",
    subtitle: "Fantasy Cricket Squad Builder Application",
    category: "Interactive Web App",
    timeline: "2024",
    role: "Frontend Developer",
    metrics: [
      { label: "Budget Calculation Accuracy", value: "100%" },
      { label: "Squad Limits Validation", value: "Strict" },
    ],
    problem: "Cricket fans needed a fun, interactive way to draft players within budget limits.",
    solution: "Created a dynamic fantasy team builder with coin balance deduction, player role limits, and squad lists.",
    challenges: [
      "Managing complex budget validation rules during player selection.",
      "Ensuring crisp responsiveness on small smartphone displays."
    ],
    futurePlans: [
      "Add player statistics comparison popovers.",
      "Integrate live match score API feeds."
    ],
    architecture: [
      "React, JavaScript, Tailwind CSS."
    ]
  },
  digitools: {
    id: "digitools",
    title: "DigiTools Pro",
    subtitle: "Digital Utilities & AI Content Creation Suite",
    category: "Utility Platform",
    timeline: "2024",
    role: "Frontend Developer",
    metrics: [
      { label: "Tools Integrated", value: "12+" },
      { label: "User Feedback", value: "4.8/5" },
    ],
    problem: "Content creators had to switch between multiple websites for basic writing and social tools.",
    solution: "Aggregated essential digital tools into a single, cohesive glassmorphic web dashboard.",
    challenges: [
      "Standardizing input/output states across diverse utility widgets.",
      "Integrating AOS scroll animations smoothly."
    ],
    futurePlans: [
      "Add custom tool creation wizard.",
      "Integrate client-side PDF processing capabilities."
    ],
    architecture: [
      "React, Tailwind CSS, AOS Library."
    ]
  },
  keenkeeper: {
    id: "keenkeeper",
    title: "KeenKeeper",
    subtitle: "Personal Relationship & Event Reminder Dashboard",
    category: "Dashboard Web App",
    timeline: "2024",
    role: "Frontend Developer",
    metrics: [
      { label: "Reminder Precision", value: "100%" },
      { label: "Chart Render Speed", value: "< 50ms" },
    ],
    problem: "Busy professionals often forget important personal milestones and family interaction check-ins.",
    solution: "Engineered a relationship management dashboard with dynamic charts and reminder tracking.",
    challenges: [
      "Designing intuitive visual charts with Chart.js for interaction metrics.",
      "Structuring clear event reminder queues."
    ],
    futurePlans: [
      "Integrate email notification dispatchers.",
      "Add contact import from Google Contacts API."
    ],
    architecture: [
      "React, Chart.js, Tailwind CSS."
    ]
  }
};
