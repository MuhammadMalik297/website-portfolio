export const chatRoot = {
  id: "root",
  title: "Welcome",
  message:
    "Hi, I’m Muhammad’s guided portfolio concierge. Choose a path below and I’ll walk you through what he can build, how he works, and where his experience fits your needs.",
  children: ["what-build", "why-work", "experience-projects", "contact-hiring"],
};

export const chatNodes = {
  // Top-level branches
  "what-build": {
    id: "what-build",
    title: "What can Muhammad build?",
    message:
      "Muhammad focuses on building practical systems that actually help: AI and ML solutions, data and BI systems, QA and automation, websites, Shopify stores, and custom internal tools.",
    children: [
      "build-ai-ml",
      "build-data-bi",
      "build-qa-automation",
      "build-websites",
      "build-shopify",
      "build-custom-tools",
    ],
  },
  "why-work": {
    id: "why-work",
    title: "Why work with Muhammad?",
    message:
      "This path covers how Muhammad works, how he supports both small and larger teams, and how his technical depth connects back to business outcomes.",
    children: ["why-how-he-works", "why-small-large", "why-technical-depth", "why-team-support"],
  },
  "experience-projects": {
    id: "experience-projects",
    title: "Show experience and projects",
    message:
      "Here you can explore Muhammad’s current profile, experience, and featured projects in more depth.",
    children: ["xp-current-profile", "xp-work-experience", "xp-featured-projects", "xp-github"],
  },
  "contact-hiring": {
    id: "contact-hiring",
    title: "Contact and hiring",
    message: "Quick ways to reach Muhammad and move a conversation forward.",
    children: [
      "contact-email",
      "contact-phone",
      "contact-whatsapp",
      "contact-github",
      "contact-linkedin",
      "contact-cv",
    ],
  },

  // Branch 1: What can Muhammad build?
  "build-ai-ml": {
    id: "build-ai-ml",
    title: "AI and ML systems",
    message:
      "Muhammad can help build practical AI and machine learning solutions such as forecasting systems, computer vision workflows, business-facing helpers, and custom ML-driven tools. The focus is on solving real use cases rather than adding AI just for show.",
    children: [
      "build-ai-forecasting",
      "build-ai-vision",
      "build-ai-custom-tools",
      "back-to-what-build",
    ],
  },
  "build-ai-forecasting": {
    id: "build-ai-forecasting",
    title: "Forecasting and predictive systems",
    message:
      "Forecasting and predictive systems that turn historical data into forward-looking insight, using time-series models and evaluation that decision-makers can trust.",
    children: [],
  },
  "build-ai-vision": {
    id: "build-ai-vision",
    title: "Computer vision and detection",
    message:
      "Computer vision and detection workflows, including object detection and real-time validation where the output needs to plug cleanly into a business or product experience.",
    children: [],
  },
  "build-ai-custom-tools": {
    id: "build-ai-custom-tools",
    title: "Custom AI tools for businesses",
    message:
      "Custom AI helpers for businesses: internal assistants, smart scoring, or ML-powered helpers that improve speed, quality, or visibility without overcomplicating the stack.",
    children: [],
  },
  "build-data-bi": {
    id: "build-data-bi",
    title: "Data and BI systems",
    message:
      "Muhammad can build dashboards, ETL pipelines, reporting systems, and data workflows that help businesses understand what is happening, where they are losing momentum, and what to improve next.",
    children: ["build-data-dashboards", "build-data-etl", "build-data-bi-support", "back-to-what-build"],
  },
  "build-data-dashboards": {
    id: "build-data-dashboards",
    title: "Dashboards and reporting",
    message:
      "Dashboards and reporting that surface the right metrics, not just every metric, so teams can see performance, spot issues, and communicate clearly with stakeholders.",
    children: [],
  },
  "build-data-etl": {
    id: "build-data-etl",
    title: "ETL and data workflows",
    message:
      "ETL and data workflows that move data from raw sources into clean, analysis-ready structures, with an eye on stability and clear documentation.",
    children: [],
  },
  "build-data-bi-support": {
    id: "build-data-bi-support",
    title: "Business intelligence support",
    message:
      "Business intelligence support to help teams understand what is happening in the business, what is changing, and which levers are worth improving next.",
    children: [],
  },
  "build-qa-automation": {
    id: "build-qa-automation",
    title: "QA and automation systems",
    message:
      "Muhammad has hands-on QA and automation experience across real client products. He can help with Playwright automation, regression systems, release confidence, exploratory testing support, and structured QA workflows.",
    children: [
      "build-qa-playwright",
      "build-qa-regression",
      "build-qa-support",
      "back-to-what-build",
    ],
  },
  "build-qa-playwright": {
    id: "build-qa-playwright",
    title: "Playwright automation",
    message:
      "Playwright automation from the ground up, designed around maintainable patterns, CI integration, and clear test coverage for high-value flows.",
    children: [],
  },
  "build-qa-regression": {
    id: "build-qa-regression",
    title: "Release confidence and regression",
    message:
      "Release confidence and regression systems that keep critical paths covered so new work can move faster without breaking what already works.",
    children: [],
  },
  "build-qa-support": {
    id: "build-qa-support",
    title: "Product QA support",
    message:
      "Product QA support that blends structured test cases, exploratory testing, and clear issue reporting for web and mobile products.",
    children: [],
  },
  "build-websites": {
    id: "build-websites",
    title: "Websites and landing pages",
    message:
      "Muhammad can build modern websites and landing pages that help businesses look more credible, explain what they do clearly, and convert more visitors into real enquiries.",
    children: ["build-websites-business", "build-websites-landing", "build-websites-portfolio", "back-to-what-build"],
  },
  "build-websites-business": {
    id: "build-websites-business",
    title: "Business websites",
    message:
      "Business websites that make it easier for clients and customers to understand what you offer and why they should trust you.",
    children: [],
  },
  "build-websites-landing": {
    id: "build-websites-landing",
    title: "Landing pages",
    message:
      "Focused landing pages for campaigns, specific offers, or product launches where clarity and conversion matter most.",
    children: [],
  },
  "build-websites-portfolio": {
    id: "build-websites-portfolio",
    title: "Portfolio-style sites",
    message:
      "Portfolio-style sites that balance storytelling, credibility, and clear paths to contact or next steps.",
    children: [],
  },
  "build-shopify": {
    id: "build-shopify",
    title: "Shopify stores",
    message:
      "Muhammad can help design and shape Shopify stores for brands and dropshipping setups. This includes storefront structure, product presentation, customer flow, and the business logic behind a stronger ecommerce presence.",
    children: [
      "build-shopify-brand",
      "build-shopify-dropshipping",
      "build-shopify-layout",
      "back-to-what-build",
    ],
  },
  "build-shopify-brand": {
    id: "build-shopify-brand",
    title: "Brand storefronts",
    message:
      "Brand storefronts that feel coherent, trustworthy, and aligned with how the business wants to be seen online.",
    children: [],
  },
  "build-shopify-dropshipping": {
    id: "build-shopify-dropshipping",
    title: "Dropshipping stores",
    message:
      "Dropshipping stores structured around clear product presentation, smooth flows, and the constraints of running lean ecommerce operations.",
    children: [],
  },
  "build-shopify-layout": {
    id: "build-shopify-layout",
    title: "Store design and layout",
    message:
      "Store design and layout that keeps the experience simple for customers while still supporting the data and reporting the business needs.",
    children: [],
  },
  "build-custom-tools": {
    id: "build-custom-tools",
    title: "Custom business tools",
    message:
      "If a business needs an internal helper, workflow tool, reporting assistant, or a custom digital system that does not fit a standard template, Muhammad is open to building it.",
    children: [
      "build-custom-internal",
      "build-custom-workflow",
      "build-custom-systems",
      "back-to-what-build",
    ],
  },
  "build-custom-internal": {
    id: "build-custom-internal",
    title: "Internal tools",
    message:
      "Internal tools that reduce manual work, centralise information, or make it easier for teams to do their jobs every day.",
    children: [],
  },
  "build-custom-workflow": {
    id: "build-custom-workflow",
    title: "Workflow helpers",
    message:
      "Workflow helpers that connect existing tools, automate repetitive steps, or add small pieces of logic that save time across a team.",
    children: [],
  },
  "build-custom-systems": {
    id: "build-custom-systems",
    title: "Custom digital systems",
    message:
      "Custom digital systems designed around the specific way a business works, rather than forcing everything into a pre-made template.",
    children: [],
  },

  // Branch 2: Why work with Muhammad?
  "why-how-he-works": {
    id: "why-how-he-works",
    title: "How he works",
    message:
      "Muhammad likes to understand the real requirement first, keep the process structured, and make the final result feel polished, useful, and genuinely helpful for the people behind it.",
    children: [
      "why-communication-style",
      "why-attention-detail",
      "why-business-minded",
      "back-to-why-work",
    ],
  },
  "why-communication-style": {
    id: "why-communication-style",
    title: "Communication style",
    message: "Clear, structured, practical, and business-aware communication that respects people’s time.",
    children: [],
  },
  "why-attention-detail": {
    id: "why-attention-detail",
    title: "Attention to detail",
    message:
      "Muhammad cares about polish, usability, release confidence, and making work feel dependable once it is in someone else’s hands.",
    children: [],
  },
  "why-business-minded": {
    id: "why-business-minded",
    title: "Business-minded approach",
    message:
      "He cares about what actually helps the business grow, not just what looks technically impressive on paper.",
    children: [],
  },
  "why-small-large": {
    id: "why-small-large",
    title: "Small and large business support",
    message:
      "Muhammad is open to helping both growing businesses and more established teams. He cares about online presence, product quality, operational clarity, and building systems that support long-term growth.",
    children: [
      "why-small-business",
      "why-large-business",
      "why-online-presence",
      "back-to-why-work",
    ],
  },
  "why-small-business": {
    id: "why-small-business",
    title: "Small business support",
    message:
      "He enjoys helping smaller businesses because the right digital presence or internal system can quickly improve trust, leads, and day-to-day operations.",
    children: [],
  },
  "why-large-business": {
    id: "why-large-business",
    title: "Larger business and product support",
    message:
      "He is also strong for product teams and more established businesses that need QA, automation, analytics, systems support, or structured technical execution.",
    children: [],
  },
  "why-online-presence": {
    id: "why-online-presence",
    title: "Online presence and lost leads",
    message:
      "Many businesses quietly lose trust and leads because their online presence, systems, reporting, or internal tooling are not strong enough for how business works today.",
    children: [],
  },
  "why-technical-depth": {
    id: "why-technical-depth",
    title: "Technical depth",
    message:
      "Muhammad’s profile combines AI and ML, data and BI systems, QA automation, analytics, websites, Shopify, and systems thinking. That makes him useful across both technical and business-facing work.",
    children: [
      "why-ai-depth",
      "why-qa-depth",
      "why-fullstack-systems",
      "back-to-why-work",
    ],
  },
  "why-ai-depth": {
    id: "why-ai-depth",
    title: "AI and ML depth",
    message:
      "AI and ML depth across forecasting, computer vision, custom AI helpers, and performance-minded experimentation.",
    children: [],
  },
  "why-qa-depth": {
    id: "why-qa-depth",
    title: "QA and automation depth",
    message:
      "QA and automation depth including Playwright automation, regression support, release confidence, and structured QA workflows across real products.",
    children: [],
  },
  "why-fullstack-systems": {
    id: "why-fullstack-systems",
    title: "Full-stack and business systems thinking",
    message:
      "Muhammad can support websites, landing pages, Shopify stores, business systems, and custom digital helpers, not just analytics or ML work.",
    children: [],
  },
  "why-team-support": {
    id: "why-team-support",
    title: "Team support",
    message:
      "If a project needs extra support, Muhammad can bring in trusted people from his team where needed, while keeping the process clean and manageable.",
    children: ["why-collaboration", "why-project-flexibility", "back-to-why-work"],
  },
  "why-collaboration": {
    id: "why-collaboration",
    title: "Collaboration style",
    message:
      "Calm, responsive, and structured collaboration. He prefers clean communication and practical decision-making.",
    children: [],
  },
  "why-project-flexibility": {
    id: "why-project-flexibility",
    title: "Project flexibility",
    message:
      "He can work across clearly defined scopes as well as open-ended problem solving where the right shape of the solution needs to be figured out.",
    children: [],
  },

  // Branch 3: Show experience and projects
  "xp-current-profile": {
    id: "xp-current-profile",
    title: "Current profile",
    message:
      "Muhammad Malik is a Sydney-based Master of Data Science student at Macquarie University, with practical experience across AI, machine learning, BI systems, QA automation, analytics, websites, Shopify storefronts, and custom digital tools.",
    children: ["xp-education", "xp-positioning", "back-to-xp"],
  },
  "xp-education": {
    id: "xp-education",
    title: "Education",
    message:
      "Education: Master of Data Science at Macquarie University, Sydney. Bachelor of Science in Data Science from FAST National University.",
    children: [],
  },
  "xp-positioning": {
    id: "xp-positioning",
    title: "Current positioning",
    message:
      "Muhammad is positioned as a hybrid technical problem-solver working across AI, BI, automation, QA, websites, ecommerce, and business systems.",
    children: [],
  },
  "xp-work-experience": {
    id: "xp-work-experience",
    title: "Work experience",
    message:
      "Muhammad has worked across QA automation, machine learning, data internships, and ecommerce/store-building work.",
    children: ["xp-citrusbits", "xp-aztra", "xp-mercurial", "xp-tishnagii", "back-to-xp"],
  },
  "xp-citrusbits": {
    id: "xp-citrusbits",
    title: "CitrusBits",
    message:
      "QA and Automation Engineer. Built automation workflows and handled structured QA across IntelliXR MDM, Rubio’s, and BlackGreeks with a focus on reliability, edge cases, and release quality.",
    children: [],
  },
  "xp-aztra": {
    id: "xp-aztra",
    title: "AZTRA Tech",
    message:
      "Machine Learning Engineer. Worked on supervised machine learning pipelines for predictive analysis and experimentation.",
    children: [],
  },
  "xp-mercurial": {
    id: "xp-mercurial",
    title: "Mercurial Minds",
    message:
      "Data Intern. Supported ETL optimisation, automated reporting, and data transformation work using SQL and Python.",
    children: [],
  },
  "xp-tishnagii": {
    id: "xp-tishnagii",
    title: "Tishnagii",
    message:
      "Founder and Store Builder. Built and managed a Shopify-based storefront while handling product presentation, store flow, inventory, and business reporting.",
    children: [],
  },
  "xp-featured-projects": {
    id: "xp-featured-projects",
    title: "Featured projects",
    message:
      "Muhammad’s portfolio includes accessibility work, machine learning optimisation, operating systems concurrency, BI/data engineering work, computer vision, and recommendation systems.",
    children: [
      "xp-signfusion",
      "xp-parallel-ml",
      "xp-mapreduce",
      "xp-ai-billing",
      "xp-data-warehouse",
      "xp-recommender",
      "back-to-xp",
    ],
  },
  "xp-signfusion": {
    id: "xp-signfusion",
    title: "SignFusion",
    message:
      "Bachelor’s FYP focused on accessibility. A real-time speech-to-sign language Chrome extension designed to overlay animated ASL support on YouTube.",
    children: [],
  },
  "xp-parallel-ml": {
    id: "xp-parallel-ml",
    title: "Parallel ML Pipeline Optimization",
    message:
      "Compared serial CPU, parallel CPU, and GPU-accelerated machine learning training pipelines to reduce training time while preserving model quality.",
    children: [],
  },
  "xp-mapreduce": {
    id: "xp-mapreduce",
    title: "Multithreaded MapReduce Word Count",
    message:
      "Implemented a multithreaded MapReduce-style word count system in C++ using POSIX threads, mutex locks, shared buffers, and a reduce stage.",
    children: [],
  },
  "xp-ai-billing": {
    id: "xp-ai-billing",
    title: "AI-Powered Billing System",
    message:
      "A computer vision billing workflow that detects products in real time and turns object recognition into a practical checkout-style system.",
    children: [],
  },
  "xp-data-warehouse": {
    id: "xp-data-warehouse",
    title: "Near-Real-Time Data Warehouse",
    message:
      "A METRO shopping warehouse project focused on schema design, ETL processing, and supplier and revenue-oriented analytical insight.",
    children: [],
  },
  "xp-recommender": {
    id: "xp-recommender",
    title: "Real-Time Recommender System",
    message:
      "A collaborative filtering engine built around live data flow and scalable processing for recommendation use cases.",
    children: [],
  },
  "xp-github": {
    id: "xp-github",
    title: "GitHub and technical depth",
    message:
      "Muhammad’s GitHub includes project work across ML pipelines, OS-level concurrency, his FYP, and other systems-oriented builds that show technical range beyond surface-level portfolio claims.",
    children: ["xp-github-open", "back-to-xp"],
  },
  "xp-github-open": {
    id: "xp-github-open",
    title: "Open GitHub",
    message:
      "You can open Muhammad’s GitHub from the main site links to explore repositories, code, and technical depth in more detail.",
    children: [],
  },

  // Branch 4: Contact and hiring
  "contact-email": {
    id: "contact-email",
    title: "Email",
    message: "Email: mu.malik2001@gmail.com",
    children: [],
  },
  "contact-phone": {
    id: "contact-phone",
    title: "Phone",
    message: "Phone: +61 432 770 270",
    children: [],
  },
  "contact-whatsapp": {
    id: "contact-whatsapp",
    title: "WhatsApp",
    message: "WhatsApp: +92 332 8463451",
    children: [],
  },
  "contact-github": {
    id: "contact-github",
    title: "GitHub",
    message: "GitHub: https://github.com/MuhammadMalik297",
    children: [],
  },
  "contact-linkedin": {
    id: "contact-linkedin",
    title: "LinkedIn",
    message: "LinkedIn: https://www.linkedin.com/in/muhammad-malik-b687b4223",
    children: [],
  },
  "contact-cv": {
    id: "contact-cv",
    title: "Download CV",
    message: "You can download Muhammad’s CV using the existing downloadable CV link already present on this site.",
    children: [],
  },

  // Back helpers (navigate to parent groups)
  "back-to-what-build": {
    id: "back-to-what-build",
    title: "◀ Back to “What can Muhammad build?”",
    message: "",
    children: [],
    goTo: "what-build",
  },
  "back-to-why-work": {
    id: "back-to-why-work",
    title: "◀ Back to “Why work with Muhammad?”",
    message: "",
    children: [],
    goTo: "why-work",
  },
  "back-to-xp": {
    id: "back-to-xp",
    title: "◀ Back to “Show experience and projects”",
    message: "",
    children: [],
    goTo: "experience-projects",
  },
};

