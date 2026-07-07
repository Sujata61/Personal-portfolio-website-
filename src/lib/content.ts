export const site = {
  name: "Sujata Shrestha",
  role: "AI Marketing Consultant",
  email: "growsujata@gmail.com",
  phone: "9817417378",
  location: "Kirtipur, Kathmandu, Nepal",
  url: "https://sujatashrestha.com.np",
  tagline: "AI-driven growth systems for ambitious brands.",
  description:
    "Sujata Shrestha helps service businesses and growing teams turn AI, automation, content, and performance marketing into measurable growth.",
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  audience: string;
  benefits: string[];
  process: string[];
};

export const services: Service[] = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    tagline: "A clear AI roadmap for smarter campaigns, content, and growth.",
    description:
      "Build a practical AI marketing plan that connects business goals, customer journeys, tools, prompts, data, and execution rhythms into one focused system.",
    icon: "sparkles",
    audience:
      "Best for founders, consultants, agencies, and growing teams that want to adopt AI without scattered tools or unclear priorities.",
    benefits: [
      "Prioritized AI opportunities across acquisition, conversion, and retention.",
      "A lean implementation roadmap your team can execute.",
      "Prompt, workflow, and measurement guidance tailored to your brand.",
    ],
    process: [
      "Audit current marketing channels, offers, and workflows.",
      "Map high-impact AI use cases to business goals.",
      "Design the operating system, tools, and prompt libraries.",
      "Launch first experiments with success metrics.",
      "Review results and refine the growth roadmap.",
    ],
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    tagline: "Automated journeys that nurture leads and save your team time.",
    description:
      "Create automated email, CRM, lead capture, follow-up, and reporting flows that move prospects forward while reducing manual marketing work.",
    icon: "workflow",
    audience:
      "Best for businesses that receive leads but need a more consistent follow-up and nurture system.",
    benefits: [
      "Faster response times and more consistent lead handling.",
      "Automated nurture flows that support sales conversations.",
      "Cleaner handoffs between forms, CRM, email, and reporting.",
    ],
    process: [
      "Identify lead sources and follow-up gaps.",
      "Design journey logic and messaging.",
      "Connect forms, CRM, email, and notifications.",
      "Test automations and tracking.",
      "Optimize based on engagement and conversion data.",
    ],
  },
  {
    slug: "ai-content-creation",
    title: "AI Content Creation",
    tagline: "On-brand content systems powered by strategy, not guesswork.",
    description:
      "Develop AI-assisted content workflows for social media, blogs, landing pages, ads, email, and repurposing while keeping your brand voice sharp.",
    icon: "pen",
    audience:
      "Best for brands that need more consistent content output without losing quality or strategic direction.",
    benefits: [
      "Reusable content pillars, prompts, and editorial workflows.",
      "More efficient production for blogs, captions, ads, and emails.",
      "Brand-aligned messaging that supports clear offers.",
    ],
    process: [
      "Clarify audience, positioning, and content goals.",
      "Build content pillars and AI prompt frameworks.",
      "Create sample assets and approval standards.",
      "Set up a repeatable production calendar.",
      "Measure reach, engagement, and conversion signals.",
    ],
  },
  {
    slug: "digital-growth-consulting",
    title: "Digital Growth Consulting",
    tagline: "Practical guidance for sharper offers, channels, and growth loops.",
    description:
      "Get strategic support across positioning, funnels, content, analytics, ads, and customer journeys so your digital marketing works as a system.",
    icon: "trending",
    audience:
      "Best for entrepreneurs and teams that want expert direction before investing more into campaigns or tools.",
    benefits: [
      "Clearer priorities across your marketing channels.",
      "Better alignment between offers, audience, and messaging.",
      "Actionable growth experiments with measurable outcomes.",
    ],
    process: [
      "Review current assets, analytics, and customer journey.",
      "Identify conversion leaks and growth opportunities.",
      "Define experiments by impact and effort.",
      "Support implementation decisions.",
      "Track learning and update priorities.",
    ],
  },
  {
    slug: "meta-ads-performance-marketing",
    title: "Meta Ads & Performance Marketing",
    tagline: "Conversion-focused campaigns for Facebook and Instagram.",
    description:
      "Plan, launch, and optimize performance campaigns with strong creative angles, landing page alignment, and a measurement-first approach.",
    icon: "target",
    audience:
      "Best for brands ready to use paid traffic to validate offers, generate leads, or scale demand.",
    benefits: [
      "Campaign structure designed around clear business goals.",
      "Creative testing frameworks for stronger ad learning.",
      "Performance reviews that turn data into decisions.",
    ],
    process: [
      "Define goals, audience, and conversion events.",
      "Build campaign structure and creative testing plan.",
      "Launch ads with tracking checks.",
      "Monitor performance and optimize budget allocation.",
      "Report insights and next testing priorities.",
    ],
  },
  {
    slug: "website-funnel-strategy",
    title: "Website & Funnel Strategy",
    tagline: "High-conversion pages that turn attention into qualified leads.",
    description:
      "Improve your website, landing pages, offers, and lead capture journey so visitors understand your value and take the next step.",
    icon: "layout",
    audience:
      "Best for consultants, service providers, and businesses whose websites need clearer messaging and stronger conversion paths.",
    benefits: [
      "Sharper page structure and conversion-focused messaging.",
      "Better alignment between traffic sources and landing pages.",
      "Lead capture flows built around buyer intent.",
    ],
    process: [
      "Audit website pages, offers, and user journeys.",
      "Map conversion goals and friction points.",
      "Rewrite key messaging and page structure.",
      "Recommend funnel tools and integrations.",
      "Review performance and improve the next step.",
    ],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  sections: { heading: string; body: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-ai-changes-marketing-strategy",
    title: "How AI Changes Marketing Strategy for Service Businesses",
    description:
      "AI is most powerful when it improves decisions, speed, and consistency across the entire customer journey.",
    date: "2026-06-18",
    readTime: "5 min read",
    sections: [
      {
        heading: "Strategy Comes Before Tools",
        body: "The strongest AI adoption starts with a simple question: where can intelligence, speed, or personalization create a better customer experience? Once that is clear, tools become easier to choose.",
      },
      {
        heading: "Content Becomes a System",
        body: "AI can help teams turn one idea into many formats, but the real advantage comes from strong positioning, reusable prompts, quality checks, and a clear publishing rhythm.",
      },
      {
        heading: "Measurement Still Matters",
        body: "AI should make marketing more measurable, not more chaotic. Define what success looks like before launching new workflows or campaigns.",
      },
    ],
  },
  {
    slug: "automation-for-better-lead-follow-up",
    title: "Automation Ideas for Better Lead Follow-Up",
    description:
      "Simple automations can improve response speed, nurture quality, and sales confidence without making your brand feel robotic.",
    date: "2026-05-29",
    readTime: "4 min read",
    sections: [
      {
        heading: "Respond Quickly",
        body: "A fast, helpful response builds trust. Automations can confirm inquiries, route details, and notify the right person while the lead is still warm.",
      },
      {
        heading: "Segment by Intent",
        body: "Not every lead needs the same journey. Use service interest, budget, business type, or source to personalize follow-up content.",
      },
      {
        heading: "Make Handoffs Clean",
        body: "Your CRM, forms, and inbox should work together so conversations feel organized and no opportunity disappears.",
      },
    ],
  },
  {
    slug: "building-a-conversion-focused-funnel",
    title: "Building a Conversion-Focused Marketing Funnel",
    description:
      "A high-performing funnel makes the next step obvious, valuable, and easy for the right customer.",
    date: "2026-05-08",
    readTime: "6 min read",
    sections: [
      {
        heading: "Match Message to Intent",
        body: "A visitor from an ad, a referral, and a blog post may need different context. Strong funnels respect where the buyer is in their decision process.",
      },
      {
        heading: "Reduce Friction",
        body: "Every page should make the value, proof, and next action easy to understand. Remove vague claims and unnecessary form fields.",
      },
      {
        heading: "Improve With Data",
        body: "Track the points where visitors hesitate or drop off, then test focused improvements instead of redesigning everything at once.",
      },
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Sujata helped us turn scattered marketing ideas into a clear AI-powered growth plan.",
    name: "Aarav K.",
    role: "Founder, SaaS Startup",
  },
  {
    quote:
      "The automation workflow saved hours each week and made our lead follow-up feel far more professional.",
    name: "Mina R.",
    role: "Managing Director",
  },
  {
    quote:
      "Our content finally sounds consistent, strategic, and aligned with our offer.",
    name: "Priya S.",
    role: "Consultant",
  },
];
