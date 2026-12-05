/**
 * Portfolio Data Configuration for Viyas
 * --------------------------------------
 * Add as many projects, achievements, skills, and milestones (N items) as you like.
 * The UI automatically generates category filters, search indexing, counters,
 * and pagination ("Load More") based on the arrays below.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Viyas",
    fullName: "Viyas",
    monogram: "V.",
    role: "Full-Stack Developer & Tech Builder",
    headline: "Crafting fast, thoughtful software & scalable web products.",
    tagline:
      "Computer Science & Engineering student at Nandha College of Technology, focused on full-stack web applications, practical AI tools, and clean user interfaces.",
    availability: "Open to Internships & Collaborative Projects",
    location: "Tamil Nadu, India",
    college: {
      name: "Nandha College of Technology",
      degree: "B.E. / B.Tech — Engineering & Technology",
      period: "2023 — 2027 (Expected)",
      highlights: [
        "Active builder in campus coding, hackathon, and innovation initiatives",
        "Core focus on Data Structures, Web Architecture, DBMS, and Applied AI",
        "Collaborating on real-world student tools and open-source utilities"
      ]
    },
    aboutParagraphs: [
      "I'm Viyas, an engineering student at Nandha College of Technology who loves turning complex ideas into clean, reliable, and responsive digital products.",
      "Whether it's architecting a scalable backend API, designing an intuitive light-first interface, or prototyping an AI workflow, I care deeply about performance, readability, and real-world impact."
    ],
    focusAreas: [
      {
        title: "Full-Stack Web Apps",
        description: "End-to-end responsive applications with clean APIs and modern UI architecture."
      },
      {
        title: "Applied AI & Automation",
        description: "Practical LLM integrations, smart search tools, and workflow enhancers."
      },
      {
        title: "UI / UX Craft",
        description: "Accessible, fast-loading light-theme interfaces built for every screen size."
      },
      {
        title: "Problem Solving & Systems",
        description: "Strong algorithmic foundations and modular code designed to scale."
      }
    ],
    contact: {
      email: "viyas.dev@example.com",
      github: "https://github.com/viyas",
      linkedin: "https://linkedin.com/in/viyas",
      twitter: "https://x.com/viyas",
      leetcode: "https://leetcode.com/viyas"
    }
  },

  /**
   * Projects (Supports N items — add as many objects as needed)
   * Categories are generated dynamically from the `category` field.
   */
  projects: [
    {
      id: "campus-sync",
      title: "CampusSync — NCT Student Hub",
      category: "Web App",
      year: "2026",
      featured: true,
      summary:
        "A unified academic portal for college students to track timetables, lab schedules, exam countdowns, and shared study notes.",
      description:
        "Designed for fast daily use on mobile and desktop, CampusSync streamlines attendance tracking, assignment deadlines, and peer-shared lecture notes into a clean dashboard with offline caching.",
      tech: ["TypeScript", "React", "Node.js", "PostgreSQL", "Tailwind CSS"],
      highlights: [
        "Instant search across 400+ categorized semester notes and question banks",
        "Responsive calendar & exam countdown widgets with zero-latency filtering",
        "Role-based access for class representatives and faculty announcements"
      ],
      metrics: "1.2k+ active student sessions",
      liveUrl: "https://example.com/campussync",
      repoUrl: "https://github.com/viyas/campussync",
      accent: "#2563EB"
    },
    {
      id: "documind-ai",
      title: "DocuMind AI Study Assistant",
      category: "AI / ML",
      year: "2026",
      featured: true,
      summary:
        "Semantic PDF and lecture-slide analyzer that generates concise summaries, flashcards, and practice quizzes.",
      description:
        "Built to help engineering students revise dense technical manuals rapidly. DocuMind chunks uploaded PDFs, indexes embeddings locally, and produces citation-backed Q&A and spaced-repetition flashcards.",
      tech: ["Python", "FastAPI", "Vector Search", "JavaScript", "HTML/CSS"],
      highlights: [
        "Citation-linked answers pointing directly to exact slide and page numbers",
        "One-click export of generated flashcards to Markdown and Anki-compatible CSV",
        "Streaming responses with clean side-by-side document reader"
      ],
      metrics: "40% faster exam revision workflow",
      liveUrl: "https://example.com/documind",
      repoUrl: "https://github.com/viyas/documind-ai",
      accent: "#0EA5E9"
    },
    {
      id: "pulse-api-monitor",
      title: "PulseWatch Uptime & Latency Monitor",
      category: "Systems",
      year: "2025",
      featured: true,
      summary:
        "Lightweight self-hosted service health dashboard tracking HTTP response times, SSL expiry, and webhook alerts.",
      description:
        "A low-footprint telemetry engine that polls microservices on configurable intervals, logs p95 latency trends, and triggers Discord or email alerts when thresholds breach.",
      tech: ["Node.js", "Express", "SQLite", "Chart.js", "Docker"],
      highlights: [
        "Monitors 50+ endpoints concurrently under 45MB RAM footprint",
        "Clean light-mode status page shareable with stakeholders",
        "Automated incident timeline and downtime duration reports"
      ],
      metrics: "99.95% alert delivery reliability",
      liveUrl: "https://example.com/pulsewatch",
      repoUrl: "https://github.com/viyas/pulsewatch",
      accent: "#059669"
    },
    {
      id: "smart-grid-iot",
      title: "EcoSense Lab Energy Tracker",
      category: "IoT & Hardware",
      year: "2025",
      featured: false,
      summary:
        "ESP32-powered classroom energy telemetry system visualizing real-time power draw and idle appliance alerts.",
      description:
        "Combines microcontroller current sensors with an MQTT broker and web dashboard to identify wasted lab standby power across campus blocks.",
      tech: ["C++", "ESP32", "MQTT", "WebSockets", "REST API"],
      highlights: [
        "Real-time WebSocket wattage stream updated every 2 seconds",
        "Automated daily power-consumption digest for facility leads",
        "Threshold-based relay cutoff prototype for idle lab benches"
      ],
      metrics: "18% simulated energy savings",
      liveUrl: "https://example.com/ecosense",
      repoUrl: "https://github.com/viyas/ecosense-iot",
      accent: "#D97706"
    },
    {
      id: "codeflow-visualizer",
      title: "AlgoLens DSA Visualizer",
      category: "Web App",
      year: "2025",
      featured: false,
      summary:
        "Interactive step-by-step playground for graph traversals, dynamic programming tables, and sorting algorithms.",
      description:
        "Created to make core data structures intuitive. Users can step forward/backward through BFS, DFS, Dijkstra, and DP state transitions with live complexity counters.",
      tech: ["JavaScript", "SVG", "CSS Grid", "Algorithms"],
      highlights: [
        "Custom interactive graph builder with drag-and-drop weighted nodes",
        "Play, pause, step-back, and speed controls up to 4x",
        "Side-by-side pseudocode line highlighting"
      ],
      metrics: "15+ algorithms visualized",
      liveUrl: "https://example.com/algolens",
      repoUrl: "https://github.com/viyas/algolens",
      accent: "#4F46E5"
    },
    {
      id: "devfolio-cli",
      title: "SnapSchema JSON-to-UI Kit",
      category: "Open Source",
      year: "2024",
      featured: false,
      summary:
        "Zero-dependency utility library that turns structured JSON schemas into accessible, responsive HTML form controls.",
      description:
        "Eliminates boilerplate when building admin panels and rapid hackathon prototypes by generating validated, keyboard-navigable forms directly from JSON schema definitions.",
      tech: ["JavaScript", "JSON Schema", "A11y", "NPM"],
      highlights: [
        "Under 6KB minified and gzipped with zero runtime dependencies",
        "Built-in ARIA labels, error announcements, and custom theme tokens",
        "Clean TypeScript type definitions included"
      ],
      metrics: "< 6KB bundle footprint",
      liveUrl: "https://example.com/snapschema",
      repoUrl: "https://github.com/viyas/snapschema",
      accent: "#0D9488"
    },
    {
      id: "placement-prep-tracker",
      title: "PrepDeck Interview Tracker",
      category: "Web App",
      year: "2024",
      featured: false,
      summary:
        "Focused placement preparation tracker for logging coding problems, mock interview feedback, and company checklists.",
      description:
        "Helps final- and pre-final-year students organize topic-wise problem streaks, spaced review reminders, and tailored resume notes per company drive.",
      tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
      highlights: [
        "Topic mastery breakdown across Arrays, Trees, Graphs, and SQL",
        "Instant JSON backup and restore for portable progress",
        "Distraction-free light editorial layout"
      ],
      metrics: "300+ curated problem tags",
      liveUrl: "https://example.com/prepdeck",
      repoUrl: "https://github.com/viyas/prepdeck",
      accent: "#2563EB"
    },
    {
      id: "vision-sign-bridge",
      title: "SignBridge Gesture Translator",
      category: "AI / ML",
      year: "2024",
      featured: false,
      summary:
        "Real-time webcam hand-landmark classifier translating common sign gestures into readable text and speech output.",
      description:
        "Uses lightweight landmark extraction in the browser and a custom classification pipeline to translate common everyday phrases with low latency.",
      tech: ["Python", "OpenCV", "MediaPipe", "Web Speech API"],
      highlights: [
        "30 FPS landmark tracking on standard laptop webcams",
        "Text-to-speech synthesis for instant audio output",
        "Custom dataset collection script for regional gesture expansion"
      ],
      metrics: "94% validation accuracy",
      liveUrl: "https://example.com/signbridge",
      repoUrl: "https://github.com/viyas/signbridge",
      accent: "#7C3AED"
    }
  ],

  /**
   * Achievements, Hackathons, Awards & Certifications (Supports N items)
   */
  achievements: [
    {
      id: "ach-1",
      title: "1st Place — Inter-Collegiate Smart Campus Hackathon",
      category: "Hackathons",
      year: "2026",
      issuer: "Regional Tech Innovation Conclave",
      description:
        "Led a 3-member team from Nandha College of Technology to build CampusSync within 24 hours, winning top honors for UI clarity and real-world student usability.",
      badge: "Winner"
    },
    {
      id: "ach-2",
      title: "Top 10 Finalist — National AI Builders Sprint",
      category: "Hackathons",
      year: "2026",
      issuer: "National Engineering Consortium",
      description:
        "Shortlisted among 350+ student teams for DocuMind AI, recognized for citation-grounded study workflows and low-latency document chunking.",
      badge: "Finalist"
    },
    {
      id: "ach-3",
      title: "Best Technical Paper Presentation — IoT & Sustainable Systems",
      category: "Awards",
      year: "2025",
      issuer: "Nandha College of Technology Symposium",
      description:
        "Presented architecture and telemetry benchmarks for EcoSense Lab Energy Tracker, demonstrating measurable classroom power optimization.",
      badge: "Best Paper"
    },
    {
      id: "ach-4",
      title: "300+ Algorithmic Problems Solved",
      category: "Milestones",
      year: "2025",
      issuer: "LeetCode & Competitive Coding Platforms",
      description:
        "Consistent problem-solving track across Data Structures, Dynamic Programming, Graphs, and SQL query optimization.",
      badge: "300+ Solved"
    },
    {
      id: "ach-5",
      title: "Full-Stack Web Engineering Certification",
      category: "Certifications",
      year: "2025",
      issuer: "Verified Developer Track",
      description:
        "Completed comprehensive project-based assessments covering RESTful APIs, relational databases, responsive accessibility, and cloud deployment.",
      badge: "Certified"
    },
    {
      id: "ach-6",
      title: "Student Tech Club Coordinator & Workshop Mentor",
      category: "Leadership",
      year: "2024",
      issuer: "Nandha College of Technology",
      description:
        "Organized hands-on Git, Web Development, and API workshops for 120+ first- and second-year engineering peers.",
      badge: "Mentor"
    },
    {
      id: "ach-7",
      title: "Open Source Contributor — Hacktoberfest Finisher",
      category: "Milestones",
      year: "2024",
      issuer: "Global Open Source Community",
      description:
        "Merged pull requests across documentation, accessibility fixes, and lightweight UI utility libraries.",
      badge: "Contributor"
    }
  ],

  skills: [
    {
      group: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "Python", "C / C++", "Java", "SQL", "HTML5 & CSS3"]
    },
    {
      group: "Frontend & Design",
      items: ["React", "Responsive CSS Grid/Flex", "Tailwind CSS", "Design Systems", "Web Accessibility (A11y)", "SVG & Canvas"]
    },
    {
      group: "Backend & Data",
      items: ["Node.js", "Express", "FastAPI", "RESTful APIs", "PostgreSQL", "MongoDB", "SQLite"]
    },
    {
      group: "AI, Cloud & Tooling",
      items: ["Git & GitHub", "Docker", "Linux", "LLM Workflows", "Vector Search", "Postman", "Figma"]
    }
  ],

  journey: [
    {
      period: "2023 — Present",
      title: "Engineering Undergraduate",
      organization: "Nandha College of Technology",
      description:
        "Pursuing undergraduate engineering studies with hands-on focus on software architecture, full-stack development, AI prototyping, and campus tech leadership."
    },
    {
      period: "2025 — Present",
      title: "Peer Mentor & Technical Workshop Lead",
      organization: "Campus Developer Community · NCT",
      description:
        "Conducting practical sessions on Git workflows, responsive web design, and problem-solving strategies for fellow students."
    },
    {
      period: "2024 — 2026",
      title: "Independent Builder & Hackathon Competitor",
      organization: "Open Source & Inter-Collegiate Events",
      description:
        "Shipped multiple end-to-end projects spanning student productivity platforms, AI study assistants, IoT telemetry, and developer utilities."
    }
  ]
};
