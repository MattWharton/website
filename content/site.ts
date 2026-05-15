import { SiteContent } from "@/content/types";

// Replace all placeholder values in this file with your real profile content.
export const siteContent: SiteContent = {
  name: "Alex Morgan",
  role: "DevOps Leader to AI Transformation Executive",
  location: "London, United Kingdom",
  tagline: "I lead technology organizations to scale AI-native platforms, resilient operations, and high-performing engineering cultures.",
  nav: [
    { label: "About", href: "#about" },
    { label: "Impact", href: "#impact" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "AI Lab", href: "#ai-lab" },
    { label: "Competencies", href: "#competencies" },
    { label: "Expertise", href: "#expertise" },
    { label: "Insights", href: "#insights" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    eybrow: "Transformational Technology Leadership",
    title: "From DevOps Execution to Enterprise AI Transformation",
    subtitle: "Driving platform strategy, intelligent automation, and organizational change at scale",
    description:
      "I partner with executive teams to modernize engineering organizations through AI-forward platform capabilities, measurable operating improvements, and people-first leadership.",
    ctas: [
      { label: "View Case Studies", href: "#case-studies", variant: "default" },
      { label: "Download Resume", href: "/resume.txt", variant: "outline" },
      { label: "Let's Talk", href: "#contact", variant: "ghost" }
    ]
  },
  about: {
    heading: "Leadership Philosophy",
    paragraphs: [
      "I lead transformations where technology strategy, delivery excellence, and culture reinforce each other. My focus is not only on modernizing tooling, but on creating operating models that help teams move with confidence and consistency.",
      "Across platform engineering, SRE, and DevOps programs, I align engineering priorities to business outcomes. I work with senior stakeholders to define value, sequence change, and ensure every modernization effort improves reliability, speed, and customer impact.",
      "My approach is people-first and AI-forward: build psychologically safe teams, coach leaders, and enable engineers with intelligent systems that reduce cognitive load while increasing innovation capacity."
    ],
    pillars: [
      {
        title: "Vision",
        description: "Translate business goals into a clear technology modernization roadmap."
      },
      {
        title: "Velocity",
        description: "Scale delivery performance through platform standardization and automation."
      },
      {
        title: "People",
        description: "Grow inclusive, accountable teams with strong coaching and mentorship habits."
      },
      {
        title: "AI-Native Mindset",
        description: "Adopt GenAI and agentic workflows responsibly to multiply engineering output."
      }
    ],
    quote: "Great engineering organizations are built where strategy is clear, systems are intelligent, and people are trusted.",
    quoteAttribution: "Alex Morgan, Portfolio Placeholder",
    imageAlt: "Professional headshot placeholder for Alex Morgan"
  },
  metrics: [
    { label: "Deployment Frequency Improvement", value: 240, suffix: "%" },
    { label: "MTTR Reduction", value: 62, suffix: "%" },
    { label: "Cloud Cost Savings", value: 3.4, prefix: "$", suffix: "M" },
    { label: "Platform Adoption", value: 400, suffix: "+ Engineers" },
    { label: "Leaders and Engineers Mentored", value: 120, suffix: "+" }
  ],
  caseStudies: [
    {
      title: "Enterprise GitOps Modernization",
      challenge: "Release processes were fragmented across 200+ services, with high change failure rates and long lead times.",
      approach: "Led a GitOps migration strategy using standardized pipelines, policy-as-code, and progressive delivery patterns.",
      outcome: "Reduced average deployment time by 87%, increased release confidence, and improved cross-team consistency.",
      technologies: ["Kubernetes", "ArgoCD", "GitHub Actions", "Terraform", "OpenTelemetry"]
    },
    {
      title: "AIOps Incident Response Program",
      challenge: "Operations teams were overwhelmed by alert fatigue and manual triage during high-severity incidents.",
      approach: "Introduced an AIOps operating model with event correlation, service health scoring, and incident automation playbooks.",
      outcome: "Cut triage effort by 60%, improved SLA performance, and accelerated executive incident reporting.",
      technologies: ["Datadog", "Grafana", "Python", "OpenTelemetry", "LLM-assisted runbooks"]
    },
    {
      title: "Internal Developer Platform Rollout",
      challenge: "Engineering productivity slowed due to inconsistent environments and duplicated platform effort.",
      approach: "Established a platform product team, defined golden paths, and launched self-service workflows.",
      outcome: "Enabled 400+ engineers with faster onboarding, lower toil, and stronger governance.",
      technologies: ["Backstage", "Kubernetes", "Terraform", "Azure", "Policy as Code"]
    },
    {
      title: "GenAI Engineering Enablement",
      challenge: "Teams lacked practical frameworks to assess and adopt GenAI safely at enterprise scale.",
      approach: "Built an enablement program covering Copilot governance, LLM POCs, prompt standards, and ROI tracking.",
      outcome: "Improved developer throughput, established responsible AI controls, and aligned investments to measurable value.",
      technologies: ["GitHub Copilot", "RAG", "Vector Databases", "LangChain", "MLOps"]
    }
  ],
  labels: {
    strategyBadge: "Strategic Positioning",
    caseStudiesHeading: "Case Studies and Transformations",
    approachPrefix: "Approach:",
    outcomePrefix: "Outcome:",
    primaryNavAria: "Primary",
    mobileNavAria: "Mobile",
    footerRoleSeparator: " | ",
    testimonialQuotePrefix: '"',
    testimonialQuoteSuffix: '"'
  },
  innovationLab: {
    heading: "AI and Innovation Lab",
    intro:
      "I actively prototype practical AI capabilities for engineering organizations, balancing speed with governance and long-term maintainability.",
    items: [
      {
        title: "LLM and Agentic Workflow Prototypes",
        description: "Built internal assistants for incident analysis, architecture guidance, and platform support knowledge retrieval."
      },
      {
        title: "Responsible AI in Engineering Delivery",
        description: "Defined guardrails for evaluation quality, data handling, human oversight, and model risk management."
      },
      {
        title: "AI Tooling ROI Frameworks",
        description: "Created scorecards linking AI tooling adoption to flow metrics, reliability impact, and cost-to-value outcomes."
      }
    ]
  },
  competencies: {
    heading: "Leadership Competencies",
    items: [
      {
        icon: "users",
        title: "Org Design and Scaling Teams",
        description: "Design team structures and operating rhythms that support growth, ownership, and execution clarity."
      },
      {
        icon: "message-square",
        title: "Executive Communication",
        description: "Translate technical complexity into concise decisions, trade-offs, and measurable business impact."
      },
      {
        icon: "route",
        title: "Technology Strategy and Roadmapping",
        description: "Build phased modernization plans aligned to strategic outcomes and risk posture."
      },
      {
        icon: "shuffle",
        title: "Change Management",
        description: "Lead adoption programs that shift habits, tooling, and operating models with stakeholder alignment."
      },
      {
        icon: "graduation-cap",
        title: "Coaching and Mentorship",
        description: "Develop engineering leaders through structured coaching, feedback, and growth opportunities."
      },
      {
        icon: "wallet",
        title: "Vendor and Budget Management",
        description: "Optimize technology investments with governance models tied to value realization."
      },
      {
        icon: "handshake",
        title: "Cross-Functional Partnership",
        description: "Align platform priorities with security, product, finance, and executive stakeholders."
      },
      {
        icon: "shield-check",
        title: "Psychological Safety and DEI",
        description: "Create inclusive team environments where accountability and innovation can both thrive."
      }
    ]
  },
  expertise: {
    heading: "Technical Expertise",
    categories: [
      {
        title: "Cloud and Platform",
        skills: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform"]
      },
      {
        title: "CI/CD and GitOps",
        skills: ["GitHub Actions", "ArgoCD", "Flux", "Progressive Delivery", "Platform APIs"]
      },
      {
        title: "Observability",
        skills: ["Datadog", "Grafana", "OpenTelemetry", "SLO Design", "AIOps Workflows"]
      },
      {
        title: "AI and MLOps",
        skills: ["MLflow", "Kubeflow", "LangChain", "Vector Databases", "GitHub Copilot"]
      },
      {
        title: "Security and Compliance",
        skills: ["SOC 2", "DevSecOps", "Supply Chain Security", "Policy as Code", "Risk Controls"]
      }
    ]
  },
  thoughtLeadership: {
    heading: "Speaking, Writing, and Thought Leadership",
    intro: "Placeholders below can be replaced with your real talks, articles, podcast interviews, and open-source contributions.",
    items: [
      {
        type: "Conference Talk",
        title: "From Platform Engineering to AI-Native Operations",
        description: "A practical framework for evolving DevOps organizations into AI-augmented engineering systems."
      },
      {
        type: "Article",
        title: "Measuring AI Tooling ROI in Enterprise Engineering",
        description: "A leadership playbook for moving from experimentation to accountable business value."
      },
      {
        type: "Podcast",
        title: "Scaling Psychological Safety in High-Performance Teams",
        description: "How trust, accountability, and delivery discipline coexist in modern engineering organizations."
      },
      {
        type: "Open Source",
        title: "Golden Path Templates for Platform Teams",
        description: "Reference workflows and governance patterns for self-service engineering platforms."
      }
    ]
  },
  testimonials: {
    heading: "Recommendations",
    items: [
      {
        quote: "Alex transformed our platform strategy and helped engineering leadership connect every initiative to measurable business outcomes.",
        name: "Jamie Patel",
        title: "Chief Technology Officer",
        company: "Northbridge Digital"
      },
      {
        quote: "His leadership during our modernization program improved delivery speed while strengthening reliability and team morale.",
        name: "Sofia Reynolds",
        title: "VP Engineering",
        company: "Helios Commerce"
      },
      {
        quote: "Alex combines deep technical credibility with executive communication that builds trust at every level.",
        name: "Daniel Cho",
        title: "Director, Platform Engineering",
        company: "Summit Financial Systems"
      },
      {
        quote: "He coached our leaders through meaningful change and established a culture where experimentation and accountability thrive.",
        name: "Priya Menon",
        title: "Head of Infrastructure",
        company: "Astera Health Tech"
      }
    ]
  },
  contact: {
    heading: "Contact",
    description: "I am open to conversations about senior technology leadership opportunities, advisory engagements, and conference speaking.",
    links: [
      { label: "Email", href: "mailto:alex.morgan@example.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/alexmorgan-placeholder" },
      { label: "GitHub", href: "https://github.com/alexmorgan-placeholder" }
    ],
    emailRecipient: "alex.morgan@example.com",
    calendarLabel: "Book a Leadership Conversation",
    calendarHref: "https://cal.com/your-placeholder-link",
    form: {
      heading: "Send a Message",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submitLabel: "Send Message",
      successMessage: "Thank you. Your message has been prepared for email delivery.",
      validation: {
        requiredName: "Please enter your name.",
        requiredEmail: "Please enter your email address.",
        invalidEmail: "Please enter a valid email address.",
        requiredMessage: "Please enter a message before sending."
      },
      placeholders: {
        name: "Your name",
        email: "your.email@example.com",
        message: "Share context about the role or transformation challenge."
      }
    }
  },
  ui: {
    skipToContent: "Skip to main content",
    mobileMenuLabel: "Toggle navigation menu",
    themeToggleLabel: "Toggle light and dark theme",
    headshotPlaceholderLabel: "Headshot placeholder"
  },
  seo: {
    title: "Alex Morgan | DevOps and AI Transformation Leadership",
    description:
      "Portfolio of a senior technology leader driving AI-forward platform engineering, operational excellence, and enterprise modernization.",
    siteUrl: "https://your-portfolio-domain.com",
    ogImage: "/og-image.png"
  }
};
