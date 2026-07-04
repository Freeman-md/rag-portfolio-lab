export type SiteKnowledgeChunk = {
  id: string;
  title: string;
  category: "profile" | "skills" | "project" | "positioning";
  url: string;
  keywords: string[];
  content: string;
};

export const siteKnowledgeChunks: SiteKnowledgeChunk[] = [
  {
    id: "profile-overview",
    title: "Freeman profile overview",
    category: "profile",
    url: "/about",
    keywords: ["about", "profile", "background", "software engineer", "london"],
    content:
      "Freeman Chidera Madudili is a London-based software engineer focused on frontend-heavy product engineering.",
  },
  {
    id: "technical-skills",
    title: "Technical skills",
    category: "skills",
    url: "/skills",
    keywords: [
      "skills",
      "typescript",
      "react",
      "next.js",
      "vue",
      "nuxt",
      "tailwindcss",
      "node.js",
      "firebase",
      "supabase",
      "postgresql",
      "mongodb",
      "laravel",
      "aws",
    ],
    content:
      "Freeman works with TypeScript, React, Next.js, Vue, Nuxt, TailwindCSS, Node.js, Firebase, Supabase, PostgreSQL, MongoDB, Laravel, and AWS.",
  },
  {
    id: "pay4me-business-suite",
    title: "Pay4Me Business Suite",
    category: "project",
    url: "/projects/pay4me-business-suite",
    keywords: ["pay4me", "dashboard", "b2b", "frontend", "ui", "business tools"],
    content:
      "Pay4Me Business Suite is a frontend-heavy B2B dashboard/interface project. Freeman built many responsive screens using modern frontend tools. Relevant areas include dashboards, business tools, UI implementation, and product engineering.",
  },
  {
    id: "forexify",
    title: "Forexify",
    category: "project",
    url: "/projects/forexify",
    keywords: ["forexify", "aws", "data visualization", "charts", "prediction", "foreign exchange"],
    content:
      "Forexify is a foreign exchange data visualization project. It used AWS services, data collection, charts, and prediction-related workflows. Relevant areas include AWS, data visualization, frontend, and backend integration.",
  },
  {
    id: "circula",
    title: "Circula",
    category: "project",
    url: "/projects/circula",
    keywords: ["circula", "contacts", "react", "typescript", "redux", "firebase", "crud"],
    content:
      "Circula is a contact management application. It used React, TypeScript, Redux, Firebase, search, sorting, grouping, and sharing concepts. Relevant areas include React, Firebase, CRUD, and user data.",
  },
  {
    id: "viluxe",
    title: "Viluxe",
    category: "project",
    url: "/projects/viluxe",
    keywords: ["viluxe", "ecommerce", "commerce", "react", "redux", "stripe", "cart", "wishlist"],
    content:
      "Viluxe is an e-commerce-style application. It used React, TypeScript, Redux, Stripe-related checkout concepts, cart, wishlist, and product browsing. Relevant areas include commerce UI, frontend state management, and checkout flows.",
  },
  {
    id: "pinvote",
    title: "PinVote",
    category: "project",
    url: "/projects/pinvote",
    keywords: ["pinvote", "polling", "node.js", "express", "mongodb", "voting", "email"],
    content:
      "PinVote is a polling application. It used Node.js, Express, MongoDB, EJS, TailwindCSS, poll creation, voting, privacy options, and scheduled emails. Relevant areas include backend CRUD, voting systems, and email scheduling.",
  },
  {
    id: "positioning",
    title: "Current positioning",
    category: "positioning",
    url: "/about",
    keywords: ["positioning", "junior", "mid-level", "frontend", "product engineer", "not senior"],
    content:
      "Freeman is not positioning himself as a senior staff engineer. His current positioning is closer to frontend-heavy product engineer, junior to mid-level software engineer, or AI-aware builder.",
  },
];