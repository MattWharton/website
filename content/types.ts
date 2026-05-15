export interface Cta {
  label: string;
  href: string;
  variant?: "default" | "outline" | "ghost";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroContent {
  eybrow: string;
  title: string;
  subtitle: string;
  description: string;
  ctas: Cta[];
}

export interface AboutPillar {
  title: string;
  description: string;
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  pillars: AboutPillar[];
  quote: string;
  quoteAttribution: string;
  imageAlt: string;
}

export interface Metric {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface CaseStudy {
  title: string;
  challenge: string;
  approach: string;
  outcome: string;
  technologies: string[];
}

export interface InnovationItem {
  title: string;
  description: string;
}

export interface Competency {
  icon: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ThoughtLeadershipItem {
  title: string;
  description: string;
  type: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface ContactLink {
  label: string;
  href: string;
}

export interface ContactContent {
  heading: string;
  description: string;
  links: ContactLink[];
  emailRecipient: string;
  calendarLabel: string;
  calendarHref: string;
  form: {
    heading: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submitLabel: string;
    successMessage: string;
    validation: {
      requiredName: string;
      requiredEmail: string;
      invalidEmail: string;
      requiredMessage: string;
    };
    placeholders: {
      name: string;
      email: string;
      message: string;
    };
  };
}

export interface SeoContent {
  title: string;
  description: string;
  siteUrl: string;
  ogImage: string;
}

export interface SiteContent {
  name: string;
  role: string;
  location: string;
  tagline: string;
  nav: NavItem[];
  hero: HeroContent;
  about: AboutContent;
  metrics: Metric[];
  caseStudies: CaseStudy[];
  labels: {
    strategyBadge: string;
    caseStudiesHeading: string;
    approachPrefix: string;
    outcomePrefix: string;
    primaryNavAria: string;
    mobileNavAria: string;
    footerRoleSeparator: string;
    testimonialQuotePrefix: string;
    testimonialQuoteSuffix: string;
  };
  innovationLab: {
    heading: string;
    intro: string;
    items: InnovationItem[];
  };
  competencies: {
    heading: string;
    items: Competency[];
  };
  expertise: {
    heading: string;
    categories: SkillCategory[];
  };
  thoughtLeadership: {
    heading: string;
    intro: string;
    items: ThoughtLeadershipItem[];
  };
  testimonials: {
    heading: string;
    items: Testimonial[];
  };
  contact: ContactContent;
  ui: {
    skipToContent: string;
    mobileMenuLabel: string;
    themeToggleLabel: string;
    headshotPlaceholderLabel: string;
  };
  seo: SeoContent;
}
