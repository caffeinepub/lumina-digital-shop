export interface Product {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "ebook" | "template";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New" | "Hot";
  fileFormat: string;
  pageCount: number;
  features: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "ebook-1",
    title: "The Creator's Business Playbook",
    description:
      "Everything you need to build, launch, and scale a thriving creative business online.",
    longDescription:
      "This comprehensive guide walks you through every stage of building a successful creative business — from finding your niche and defining your audience to monetization strategies, pricing models, and scaling systems. Packed with real-world case studies and actionable frameworks.",
    category: "ebook",
    price: 19.99,
    originalPrice: 34.99,
    rating: 4.9,
    reviewCount: 847,
    badge: "Bestseller",
    fileFormat: "PDF, EPUB",
    pageCount: 186,
    features: [
      "Complete monetization framework",
      "12 proven growth strategies",
      "Brand positioning toolkit",
      "Launch checklist included",
      "Lifetime access & updates",
    ],
    image: "/assets/generated/ebook-creators-playbook.dim_400x300.jpg",
  },
  {
    id: "ebook-2",
    title: "Mastering Digital Marketing",
    description:
      "A practical deep-dive into SEO, paid ads, email funnels, and social media growth.",
    longDescription:
      "Learn the full digital marketing stack from scratch. This ebook covers SEO fundamentals, Google & Meta ad strategies, email marketing automation, content marketing, and analytics. Step-by-step tutorials with real campaign breakdowns and proven ROI tactics.",
    category: "ebook",
    price: 24.99,
    originalPrice: 44.99,
    rating: 4.8,
    reviewCount: 613,
    badge: "Hot",
    fileFormat: "PDF, EPUB",
    pageCount: 224,
    features: [
      "SEO mastery from zero to hero",
      "Paid ads playbook (Google + Meta)",
      "Email funnel templates",
      "Analytics dashboard guide",
      "Bonus: 50+ marketing prompts",
    ],
    image: "/assets/generated/ebook-digital-marketing.dim_400x300.jpg",
  },
  {
    id: "ebook-3",
    title: "UI/UX Design Fundamentals",
    description:
      "Master user interface design principles and craft beautiful digital experiences.",
    longDescription:
      "From color theory and typography to user flows and prototyping — this ebook covers every fundamental of great UI/UX design. Includes 50+ design principles, Figma workflow tips, accessibility guidelines, and a step-by-step project to apply your skills.",
    category: "ebook",
    price: 29.99,
    rating: 4.9,
    reviewCount: 1042,
    badge: "Bestseller",
    fileFormat: "PDF, EPUB",
    pageCount: 268,
    features: [
      "50+ design principles explained",
      "Figma workflow walkthroughs",
      "Accessibility best practices",
      "Color & typography masterclass",
      "Real-world project included",
    ],
    image: "/assets/generated/ebook-uiux-design.dim_400x300.jpg",
  },
  {
    id: "ebook-4",
    title: "Passive Income Blueprint",
    description:
      "Build multiple income streams that generate revenue while you sleep.",
    longDescription:
      "Discover 15 proven passive income models you can start with minimal investment. This ebook covers digital products, affiliate marketing, course creation, licensing, and dividend strategies — with honest income projections and step-by-step setup guides for each model.",
    category: "ebook",
    price: 14.99,
    originalPrice: 24.99,
    rating: 4.7,
    reviewCount: 389,
    badge: "New",
    fileFormat: "PDF, EPUB",
    pageCount: 148,
    features: [
      "15 passive income models",
      "Honest income projections",
      "Step-by-step setup guides",
      "Tools & resource list",
      "90-day action plan",
    ],
    image: "/assets/generated/ebook-passive-income.dim_400x300.jpg",
  },
  {
    id: "template-1",
    title: "SaaS Landing Page Kit",
    description:
      "High-converting landing page components for SaaS products — ready to deploy.",
    longDescription:
      "A complete Figma + code kit for building stunning SaaS landing pages. Includes 80+ components, 12 full page layouts, pricing tables, feature sections, testimonial blocks, and CTA patterns. Built with Tailwind CSS and optimized for conversion.",
    category: "template",
    price: 39.99,
    originalPrice: 69.99,
    rating: 5.0,
    reviewCount: 524,
    badge: "Bestseller",
    fileFormat: "Figma, HTML/CSS",
    pageCount: 12,
    features: [
      "80+ Figma components",
      "12 full-page layouts",
      "Tailwind CSS source code",
      "Mobile responsive design",
      "Free updates forever",
    ],
    image: "/assets/generated/template-saas-landing.dim_400x300.jpg",
  },
  {
    id: "template-2",
    title: "Portfolio Pro Template",
    description:
      "A stunning portfolio template to showcase your work and attract premium clients.",
    longDescription:
      "Stand out from the crowd with this premium portfolio template. Designed for designers, developers, and creative professionals. Features smooth animations, project showcase layouts, testimonials section, and contact form. Available in Figma, Next.js, and Webflow.",
    category: "template",
    price: 29.99,
    rating: 4.8,
    reviewCount: 318,
    badge: "Hot",
    fileFormat: "Figma, Next.js, Webflow",
    pageCount: 8,
    features: [
      "6 unique layout variations",
      "Dark & light mode included",
      "Project showcase system",
      "Animated page transitions",
      "SEO optimized structure",
    ],
    image: "/assets/generated/template-portfolio-pro.dim_400x300.jpg",
  },
  {
    id: "template-3",
    title: "Business Proposal Deck",
    description:
      "Professional presentation slides to win clients and close deals confidently.",
    longDescription:
      "A polished 45-slide business proposal deck template that helps you present your services, pricing, and case studies with authority. Includes executive summary, problem/solution slides, pricing tables, team bios, and social proof sections. Works in PowerPoint, Keynote, and Google Slides.",
    category: "template",
    price: 19.99,
    originalPrice: 34.99,
    rating: 4.7,
    reviewCount: 276,
    badge: "New",
    fileFormat: "PPT, KEY, Google Slides",
    pageCount: 45,
    features: [
      "45 professionally designed slides",
      "3 color scheme variations",
      "Editable charts & graphs",
      "Icon library included",
      "Instant download",
    ],
    image: "/assets/generated/template-business-proposal.dim_400x300.jpg",
  },
  {
    id: "template-4",
    title: "Social Media Content Pack",
    description:
      "500+ Canva templates for Instagram, LinkedIn, Pinterest, and more.",
    longDescription:
      "Grow your social media presence with this massive content pack. Includes 500+ customizable Canva templates across posts, stories, carousels, reels covers, and highlights. Designed for coaches, brands, and content creators who want a consistent, professional aesthetic.",
    category: "template",
    price: 24.99,
    rating: 4.9,
    reviewCount: 731,
    badge: "Bestseller",
    fileFormat: "Canva Templates",
    pageCount: 500,
    features: [
      "500+ Canva templates",
      "Instagram, LinkedIn, Pinterest",
      "Stories & carousel formats",
      "3 branding presets",
      "Commercial use license",
    ],
    image: "/assets/generated/template-social-media.dim_400x300.jpg",
  },
];

export const testimonials = [
  {
    id: 1,
    quote:
      "The SaaS Landing Page Kit saved me weeks of work. The quality is incredible — my conversion rate jumped 40% after switching to these layouts. Absolutely worth every penny.",
    name: "Alex Rivera",
    role: "Founder, LaunchPad SaaS",
    avatar: "https://i.pravatar.cc/80?img=11",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "I've bought a lot of design resources, but Lumina Digital is on another level. The UI/UX Design Fundamentals ebook genuinely changed how I approach every project.",
    name: "Priya Sharma",
    role: "Senior UI Designer",
    avatar: "https://i.pravatar.cc/80?img=5",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The Creator's Business Playbook is the resource I wish I had 3 years ago. Clear, actionable, and full of real strategy. I tripled my revenue in 6 months following it.",
    name: "Marcus Chen",
    role: "Digital Creator & Coach",
    avatar: "https://i.pravatar.cc/80?img=12",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "The Social Media Content Pack is a game-changer. My engagement went through the roof and clients keep asking how I maintain such a consistent brand. Highly recommend!",
    name: "Sofia Laurent",
    role: "Brand Strategist",
    avatar: "https://i.pravatar.cc/80?img=9",
    rating: 5,
  },
];
