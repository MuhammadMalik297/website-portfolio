import {
  BarChart3,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Globe,
  LineChart,
  ShieldCheck,
  ShoppingBag,
  Workflow,
} from "lucide-react";

export const assetPaths = {
  logo: "/assets/mm-mark.svg",
  socialPreview: "/assets/social-preview.svg",
  portrait: "/assets/muhammad-malik-portrait.jpeg",
  cv: "/assets/Muhammad-Malik-Tech-CV.pdf",
};

export const contactConfig = {
  email: "mu.malik2001@gmail.com",
  phoneLabel: "+61 432 770 270",
  phoneHref: "tel:+61432770270",
  whatsappLabel: "+92 332 8463451",
  whatsappUrl: "https://wa.me/923328463451",
  githubUrl: "https://github.com/MuhammadMalik297",
  linkedInUrl: "https://www.linkedin.com/in/muhammad-malik-b687b4223",
  location: "Sydney / Mosman, NSW",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
];

export const heroData = {
  kicker: "Portfolio / 2026",
  heading:
    "AI, data, automation, and digital systems that help products run better and businesses grow with confidence.",
  description:
    "I’m Muhammad Malik, a Sydney-based Master of Data Science student with hands-on experience across AI, machine learning, BI systems, QA automation, analytics, websites, Shopify storefronts, and custom digital tools. I build practical solutions for recruiters, founders, product teams, and businesses that want technology that actually helps.",
  badges: [
    "Based in Sydney, Australia",
    "Master of Data Science @ Macquarie University",
    "Open to recruiters, founders, and product teams",
  ],
  proofCards: [
    {
      title: "AI, data, QA, and digital systems",
      text: "A hybrid profile across machine learning, BI, automation, product quality, websites, and ecommerce.",
    },
    {
      title: "Built for both growing and established businesses",
      text: "Strong enough for serious product teams, while still practical and approachable for smaller businesses.",
    },
    {
      title: "Focused on real outcomes",
      text: "Better releases, stronger online presence, cleaner operations, clearer reporting, and more useful tools.",
    },
  ],
  visualBadge: "For recruiters, founders, and business owners",
  visualHeading: "Builder, analyst, and problem-solver",
  visualCopy:
    "I like work that makes the product sharper, the business clearer, and the process easier for the people behind it.",
};

export const audienceModes = [
  {
    key: "recruiters",
    label: "For recruiters",
    title: "A technical profile that covers more than one lane.",
    text:
      "I bring together AI and ML understanding, BI and data workflow thinking, QA automation, product quality, and client-facing delivery. That means I can contribute to teams that need someone versatile, structured, and easy to trust with real work.",
    bullets: [
      "Master of Data Science at Macquarie University",
      "QA and Automation Engineer experience at CitrusBits",
      "Machine Learning and Data internship background",
      "Open to full-time, part-time, contract, and project-based opportunities",
    ],
  },
  {
    key: "founders",
    label: "For founders",
    title: "Technology that supports growth, trust, and execution.",
    text:
      "A lot of businesses lose leads, trust, and momentum because their online presence, reporting, automation, or internal tools are not strong enough. I like helping founders fix the practical gaps that quietly slow growth.",
    bullets: [
      "Business websites and landing pages",
      "Shopify stores for brands and dropshipping",
      "Dashboards, reports, and BI systems",
      "Custom AI tools and business helpers",
    ],
  },
  {
    key: "teams",
    label: "For product teams",
    title: "Clear thinking across QA, systems, and delivery.",
    text:
      "I work well on products that need cleaner release confidence, stronger QA systems, sharper automation, and a practical mindset around data, tools, and workflow improvements.",
    bullets: [
      "Playwright automation and regression support",
      "QA workflows for web and mobile products",
      "Data pipelines and reporting logic",
      "Systems thinking that balances detail with delivery",
    ],
  },
];

export const focusModes = [
  {
    label: "AI and ML Systems",
    icon: Brain,
    blurb:
      "Custom AI projects, forecasting workflows, computer vision builds, and machine learning solutions tailored to product or business needs.",
    chips: ["Custom AI", "Forecasting", "Computer vision", "Model evaluation"],
  },
  {
    label: "Data and BI",
    icon: Database,
    blurb:
      "Reporting pipelines, dashboard-ready systems, data cleaning, and business intelligence workflows that help teams understand what matters.",
    chips: ["ETL", "Dashboards", "Reporting", "Business insight"],
  },
  {
    label: "Automation and QA",
    icon: ShieldCheck,
    blurb:
      "Structured testing, release confidence, Playwright automation, and QA coverage for products that need stability and repeatable delivery.",
    chips: ["Playwright", "Regression", "Manual QA", "CI/CD"],
  },
  {
    label: "Web and Shopify",
    icon: Globe,
    blurb:
      "Modern websites, landing pages, and Shopify storefronts that improve brand presence, credibility, and lead flow in an online-first world.",
    chips: ["Websites", "Landing pages", "Shopify", "Storefront UX"],
  },
];

export const tickerItems = [
  "AI and ML solutions",
  "BI and reporting systems",
  "Automation and QA",
  "Websites and landing pages",
  "Shopify storefronts",
  "Custom business tools",
  "Online presence that converts",
  "Product quality and release confidence",
];

export const services = [
  {
    title: "AI and ML Solutions",
    icon: Brain,
    blurb:
      "Custom AI and machine learning ideas shaped into usable systems, from forecasting and computer vision to practical tools that solve real problems.",
    points: ["Custom AI", "ML workflows", "Forecasting", "Model evaluation"],
  },
  {
    title: "Data and BI Systems",
    icon: BarChart3,
    blurb:
      "Reporting logic, dashboards, ETL workflows, and data systems that help businesses understand what is happening and what to improve next.",
    points: ["ETL", "Dashboards", "Reporting", "Business analysis"],
  },
  {
    title: "Automation and QA Systems",
    icon: ShieldCheck,
    blurb:
      "Structured QA processes and automation that strengthen release confidence across products, workflows, and platforms.",
    points: ["Playwright", "Regression", "Manual testing", "Release readiness"],
  },
  {
    title: "Websites and Landing Pages",
    icon: Globe,
    blurb:
      "Modern websites and landing pages that help businesses look more credible, communicate more clearly, and convert more visitors.",
    points: ["Business websites", "Landing pages", "Portfolio sites", "Product pages"],
  },
  {
    title: "Shopify Stores and Store Design",
    icon: ShoppingBag,
    blurb:
      "Shopify storefront work for brands and dropshipping stores, from store structure and product layout to overall customer experience.",
    points: ["Shopify setup", "Store design", "Brand stores", "Dropshipping stores"],
  },
  {
    title: "Business Tools and Internal Helpers",
    icon: Workflow,
    blurb:
      "If a business needs a custom helper tool, internal workflow improvement, or a digital system that makes operations smoother, I am open to building it.",
    points: ["Internal tools", "Ops support", "Custom workflows", "Open-ended builds"],
  },
];

export const experiences = [
  {
    role: "QA and Automation Engineer",
    company: "CitrusBits",
    period: "Jul 2025 - Jan 2026",
    summary:
      "Built automation workflows and handled structured QA across IntelliXR MDM, Rubio’s, and BlackGreeks with a strong focus on reliability, edge cases, and release quality.",
    highlights: [
      "Designed Playwright-based automation from the ground up",
      "Worked across web, iOS, and Android products",
      "Integrated testing into GitHub Actions CI/CD",
      "Turned product requirements into clear QA coverage and issue reporting",
    ],
  },
  {
    role: "Machine Learning Engineer",
    company: "AZTRA Tech",
    period: "Aug 2024 - Feb 2025",
    summary:
      "Developed supervised machine learning pipelines for predictive analysis and helped structure data workflows for experimentation and practical use cases.",
    highlights: [
      "Built predictive models on structured datasets",
      "Evaluated performance using validation metrics",
      "Refined analysis and reporting workflows",
    ],
  },
  {
    role: "Data Intern",
    company: "Mercurial Minds",
    period: "May 2024 - Aug 2024",
    summary:
      "Supported ETL optimisation, automated reporting, and data transformation work using SQL and Python in a structured operational setting.",
    highlights: [
      "Automated reporting pipelines",
      "Extracted and transformed datasets with SQL and Python",
      "Documented processes and reporting standards",
    ],
  },
  {
    role: "Founder and Store Builder",
    company: "Tishnagii Clothing Brand",
    period: "2023 - 2024",
    summary:
      "Built and managed my own Shopify-based storefront while handling product presentation, store flow, reporting, inventory, and the practical side of running a small brand.",
    highlights: [
      "Built and shaped Shopify storefronts",
      "Worked on brand presentation and product pages",
      "Handled inventory and business reporting",
      "Learned how better systems directly help online business growth",
    ],
  },
];

export const projectFilters = [
  { key: "all", label: "All work" },
  { key: "client", label: "Client products" },
  { key: "build", label: "Projects and builds" },
];

export const projects = [
  {
    title: "IntelliXR MDM",
    type: "Client product work",
    role: "QA automation and product validation",
    description:
      "Worked on a complex device management environment where structured regression, edge-case thinking, and reliable automation mattered before every release.",
    tags: ["Playwright", "TypeScript", "CI/CD", "Dashboard QA"],
    kind: "client",
    icon: Briefcase,
    accent: "#f2a84d",
  },
  {
    title: "BlackGreeks",
    type: "Client product work",
    role: "Cross-platform QA support",
    description:
      "Supported a social-style product experience with focused testing across user flows, release checks, and issue validation across platforms.",
    tags: ["Mobile QA", "Web QA", "Exploratory testing", "Jira"],
    kind: "client",
    icon: Briefcase,
    accent: "#f2a84d",
  },
  {
    title: "Rubio’s",
    type: "Client product work",
    role: "Release confidence and workflow QA",
    description:
      "Handled structured QA around ordering-style experiences and product behaviour where smooth user journeys and stable releases were critical.",
    tags: ["Regression", "User flow testing", "Release QA", "Product quality"],
    kind: "client",
    icon: Briefcase,
    accent: "#f2a84d",
  },
  {
    title: "SignFusion",
    type: "Bachelor’s FYP / Accessibility",
    role: "Speech-to-sign language browser system",
    description:
      "A real-time speech-to-sign language Chrome extension designed to overlay animated ASL support on YouTube for better accessibility.",
    tags: ["Chrome Extension", "Vosk", "MediaPipe", "Flask"],
    kind: "build",
    icon: Code2,
    accent: "#76e7dd",
    href: "https://github.com/MuhammadMalik297/SignFusion---FYP",
  },
  {
    title: "Parallel Machine Learning Pipeline Optimization",
    type: "Parallel and Distributed Computing",
    role: "Serial vs parallel CPU vs GPU optimisation",
    description:
      "Compared serial CPU, parallel CPU, and GPU-accelerated machine learning training pipelines to reduce training time while preserving model quality.",
    tags: ["Parallel ML", "GPU", "XGBoost", "Benchmarking"],
    kind: "build",
    icon: Cpu,
    accent: "#76e7dd",
    href: "https://github.com/MuhammadMalik297/parallel-ml-training-cpu-vs-gpu",
    isNew: true,
  },
  {
    title: "Multithreaded MapReduce Word Count",
    type: "Operating Systems",
    role: "Parallel word count with pthreads",
    description:
      "Implemented a multithreaded MapReduce-style word count system in C++ using POSIX threads, mutex locks, shared buffers, and a reduce stage.",
    tags: ["C++", "pthreads", "MapReduce", "Concurrency"],
    kind: "build",
    icon: Cpu,
    accent: "#76e7dd",
    href: "https://github.com/MuhammadMalik297/parallel-mapreduce-wordcount-OS",
    isNew: true,
  },
  {
    title: "Business Websites and Landing Pages",
    type: "Web builds",
    role: "Website design and frontend delivery",
    description:
      "Custom websites and landing pages built to help businesses look sharper, explain their value clearly, and make it easier for customers to reach out or convert.",
    tags: ["React", "Frontend build", "UX", "Business websites"],
    kind: "build",
    icon: Globe,
    accent: "#76e7dd",
  },
  {
    title: "Shopify Stores and Storefront Design",
    type: "Ecommerce builds",
    role: "Storefront design and ecommerce flow",
    description:
      "Shopify storefront work for brands and dropshipping stores, with attention to layout, product presentation, and the overall customer journey.",
    tags: ["Shopify", "Store design", "Brand storefronts", "Dropshipping"],
    kind: "build",
    icon: ShoppingBag,
    accent: "#76e7dd",
  },
  {
    title: "Custom AI Tools and Business Helpers",
    type: "AI and internal tools",
    role: "Problem-specific digital tooling",
    description:
      "Tailored AI and machine learning ideas shaped into practical tools that can help businesses save time, understand data better, or automate repetitive work.",
    tags: ["Custom AI", "ML workflows", "Business tools", "Automation"],
    kind: "build",
    icon: Brain,
    accent: "#76e7dd",
  },
  {
    title: "Carbon Emissions Forecasting",
    type: "Forecasting / Data Science",
    role: "Time-series modelling and evaluation",
    description:
      "A forecasting app focused on time-series modelling and visual interpretation, using structured evaluation to support real analytical decisions.",
    tags: ["Python", "ARIMA", "LSTM", "RMSE"],
    kind: "build",
    icon: LineChart,
    accent: "#76e7dd",
  },
  {
    title: "AI-Powered Billing System",
    type: "Computer Vision",
    role: "Real-time object detection workflow",
    description:
      "A computer vision billing workflow that detects products in real time and turns object recognition into a practical checkout-style system.",
    tags: ["YOLOv8", "OpenCV", "Python", "Real-time validation"],
    kind: "build",
    icon: Brain,
    accent: "#76e7dd",
  },
  {
    title: "Near-Real-Time Data Warehouse",
    type: "Data Engineering / BI",
    role: "Warehouse design and ETL logic",
    description:
      "A METRO shopping warehouse project focused on schema design, ETL processing, and supplier and revenue-oriented analytical insight.",
    tags: ["Java", "SQL", "Star schema", "ETL"],
    kind: "build",
    icon: Database,
    accent: "#76e7dd",
  },
  {
    title: "Real-Time Recommender System",
    type: "Streaming / Recommendation",
    role: "Live recommendation pipeline",
    description:
      "A collaborative filtering engine built around live data flow and scalable processing for recommendation use cases.",
    tags: ["Kafka", "Spark", "Flask", "MongoDB"],
    kind: "build",
    icon: Workflow,
    accent: "#76e7dd",
  },
  {
    title: "AWS Cloud Development and Data Engineering",
    type: "Cloud / Architecture",
    role: "Cloud systems and data pipeline work",
    description:
      "Scalable AWS-based app and pipeline work with database integration, automation, and secure data handling principles.",
    tags: ["EC2", "RDS", "Lambda", "S3"],
    kind: "build",
    icon: Cpu,
    accent: "#76e7dd",
  },
];

export const caseStudies = [
  {
    title: "SignFusion",
    subtitle: "Featured case study",
    role:
      "My role: text-to-gesture mapping, Chrome extension integration, and packaging and deployment.",
    problem:
      "Video platforms still leave deaf and hard-of-hearing users with limited ASL-first accessibility when consuming everyday content.",
    solution:
      "Built a Chrome extension that captures video audio or subtitles, maps the text into ASL gestures, and overlays the animation directly on YouTube with user controls for size and position.",
    tools: ["Vosk", "MediaPipe", "Flask", "Socket.IO", "MySQL", "Chrome Extension APIs"],
    outcome:
      "Turned the idea into a working browser-based prototype with low-latency overlay logic, modular architecture, and tested flows across transcription, gesture sync, overlay injection, and backend communication.",
  },
  {
    title: "Parallel ML Pipeline Optimization",
    subtitle: "Featured case study",
    role:
      "My role: preprocessing, benchmarking, and comparing serial, parallel CPU, and GPU training strategies.",
    problem:
      "Machine learning pipelines can become painfully slow when models are trained without considering hardware utilisation and computational strategy.",
    solution:
      "Built a benchmarking pipeline comparing serial CPU training, parallel CPU execution, and GPU acceleration across multiple machine learning models.",
    tools: ["Python", "scikit-learn", "XGBoost", "GPU acceleration", "Performance benchmarking"],
    outcome:
      "Demonstrated dramatic time reductions and showed how efficient hardware usage can materially improve training speed in practical ML workflows.",
  },
  {
    title: "Tishnagii storefront and business flow",
    subtitle: "Featured case study",
    role:
      "My role: storefront building, brand presentation, store structure, reporting, and business-side decision support.",
    problem:
      "Small brands often need more than just a storefront. They need a cleaner way to present products, run operations, and make the business feel more put together.",
    solution:
      "Built and shaped my own Shopify-based store while working through product layout, store structure, brand presentation, reporting, and the day-to-day decisions that affect how the business runs.",
    tools: ["Shopify", "Store setup", "Product pages", "Business reporting", "Inventory flow"],
    outcome:
      "Gained hands-on experience in what makes a small business easier to run online and how the right storefront and internal structure can support growth.",
  },
  {
    title: "QA systems at CitrusBits",
    subtitle: "Featured case study",
    role:
      "My role: automation design, manual testing coverage, test case thinking, and release-focused QA support.",
    problem:
      "Products with complex user flows and regular releases become risky when validation depends too heavily on repetitive manual checking.",
    solution:
      "Built structured Playwright automation, reusable test patterns, and tighter QA workflows across IntelliXR MDM, BlackGreeks, and Rubio’s to make validation more repeatable.",
    tools: ["Playwright", "TypeScript", "GitHub Actions", "Jira", "Postman", "Manual QA"],
    outcome:
      "Created a calmer release process with stronger regression confidence, better issue visibility, and cleaner repeatability when products needed to move fast.",
  },
];

export const whyWorkWithMe = {
  title: "I care about making the process easier and the result more useful.",
  paragraphs: [
    "I take time to understand what someone actually needs before I start building. I communicate clearly, stay organised, and care about details without making the process feel heavy.",
    "I enjoy working with both smaller and larger businesses because the right website, store, dashboard, automation flow, or AI tool can genuinely change how a business runs and how it is seen online.",
    "A lot of businesses quietly lose trust and leads because their online presence, systems, or internal tools are not strong enough for the way business works today. I like helping fix that.",
  ],
  bullets: [
    "I shape the work around what you actually need, not what only sounds impressive.",
    "I care about both business impact and user experience.",
    "If a project needs extra support, I can bring in trusted people from my team without making coordination harder on your side.",
  ],
};

export const skillGroups = [
  {
    label: "Programming and Development",
    items: ["Python", "TypeScript", "SQL", "Java", "JavaScript", "HTML/CSS", "React", "Flask"],
  },
  {
    label: "QA and Product Quality",
    items: [
      "Playwright",
      "E2E testing",
      "Regression",
      "Exploratory testing",
      "POM",
      "Jira",
      "Postman",
      "Agile/Scrum",
    ],
  },
  {
    label: "Data, BI, and Machine Learning",
    items: ["ETL", "Tableau", "Pandas", "NumPy", "LSTM", "Time Series", "YOLOv8", "Data cleaning"],
  },
  {
    label: "Platforms and Business Tools",
    items: [
      "Shopify",
      "GitHub Actions",
      "Git",
      "AWS foundations",
      "MongoDB",
      "Spark",
      "Hadoop",
      "Reporting workflows",
    ],
  },
];

export const educationItems = [
  {
    title: "Master of Data Science",
    org: "Macquarie University, Sydney",
    meta: "2026 - Present",
  },
  {
    title: "Bachelor of Science in Data Science",
    org: "FAST National University",
    meta: "2021 - 2025",
  },
];

export const processCards = [
  {
    step: "01",
    title: "I listen first",
    text: "I like understanding the actual requirement before rushing into tools or execution. It saves time and usually leads to better work.",
  },
  {
    step: "02",
    title: "I keep things structured",
    text: "Whether it is AI, BI, QA, a website, Shopify store, or a custom tool, I prefer clear logic and a process people can trust.",
  },
  {
    step: "03",
    title: "I care about the outcome",
    text: "I want the final result to feel polished, useful, and genuinely helpful for the people and the business behind it.",
  },
];