// High-Resolution Curated Interior & Architectural Assets
const PROJECT_IMG_1 = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"; // Luxury Living Room
const PROJECT_IMG_2 = "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80"; // Turnkey Kitchen & Modular Joinery
const PROJECT_IMG_3 = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"; // Mandir & Sacred Corner Styling
const PROJECT_IMG_4 = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80"; // Master Bedroom & Smart Wardrobes
const PROJECT_IMG_5 = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"; // False Ceiling & Ambient Lighting
const PROJECT_IMG_6 = "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"; // Civil Restructuring & Wall Textures
const PROJECT_IMG_7 = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"; // Premium Furniture & Curated Styling

export const SITE_BRAND = {
  name: "Dream Decor",
  fullName: "Dream Decor by Aarti",
  founder: "Er. Aarti S. Bandewar",
  founderTitle: "Founder & Lead Engineer-Designer",
  tagline: "Turning Empty Spaces Into Your Dream Reality.",
  category: "Turnkey Interior Design, Luxury Renovations & Engineering Precision",
  city: "",
  logoText: "DREAM DECOR BY AARTI",
  logoImage: "/favicon.svg",
  address: "Studio Address, City, India",
  phone: "[Insert Contact Number]",
  email: "contact@dreamdecorbyaarti.com",
  instagram: "@dreamdecorbyaartiiiii",
  instagramLink: "https://instagram.com/dreamdecorbyaartiiiii",
  meta: {
    title: "Dream Decor by Aarti - Turnkey Interior Design & Luxury Renovations",
    description: "Turning empty spaces into your dream reality. Premium turnkey interior design, luxury renovations, and bespoke styling crafted by Er. Aarti S. Bandewar."
  }
};

export const HERO_DATA = {
  subtitle: "DREAM DECOR BY AARTI • ER. AARTI S. BANDEWAR",
  title: "Turning Empty Spaces Into Your Dream Reality.",
  description: "Premium Turnkey Interior Design, Luxury Renovations, and Bespoke Styling Crafted by Er. Aarti S. Bandewar.",
  bgImage: PROJECT_IMG_1,
  primaryCta: { text: "Book a Design Consultation", href: "#contact" },
  secondaryCta: { text: "Explore Services", href: "#services" }
};

export const ABOUT_DATA = {
  subtitle: "THE DREAM DECOR PHILOSOPHY",
  headline: "At Dream Decor, we believe a home should be a direct reflection of your journey, your tastes, and your peace of mind.",
  philosophy: "Led by Er. Aarti S. Bandewar, our studio seamlessly bridges structural engineering precision with high-end interior luxury. We handle everything—from initial 3D design drafts to the final handover styling—making your transformation journey completely stress-free.",
  principalName: "Er. Aarti S. Bandewar",
  principalTitle: "Founder & Principal Designer",
  quote: "Spaces should be as structurally sound as they are visual masterpieces. Beyond skin-deep aesthetics, true luxury lies in engineering functional environments that stand the test of time.",
  founderVision: "Dream Decor was built on a simple vision: spaces should be as structurally sound as they are visual masterpieces. With a formal background in engineering, Aarti visualizes interiors beyond skin-deep aesthetics. She evaluates lighting, layout flow, and architectural constraints to design functional spaces that stand the test of time.",
  teamImage: PROJECT_IMG_2,
  principalImage: "/dreamdecor_founder.jpg",
  locationCity: "India",
  studioLocation: "Dream Decor Studio",
  whyTrust: [
    {
      title: "One-Stop Solution",
      description: "No juggling contractors, carpenters, or electricians. We handle the chaos; you enjoy the process."
    },
    {
      title: "Transparent Execution",
      description: "Clear material checklists, regular site photo updates, and strictly honored timelines."
    },
    {
      title: "Uncompromising Quality",
      description: "From heavy-duty kitchen cabinetry frameworks to premium wall finishes, we use only high-grade materials."
    }
  ]
};

export const PILLARS_DATA = {
  subtitle: "WHY CHOOSE US",
  headline: "Driven by engineering rigor, transparent execution, tailored elegance, and white-glove turnkey execution.",
  items: [
    {
      number: "01",
      title: "Structural Precision",
      description: "Space planning backed by engineering expertise to maximize flow, safety, and utility.",
      image: PROJECT_IMG_5
    },
    {
      number: "02",
      title: "Tailored Elegance",
      description: "Custom color schemes, signature modular storage, and handpicked decor textures.",
      image: PROJECT_IMG_6
    },
    {
      number: "03",
      title: "Transparent Execution",
      description: "Clear material checklists, regular site photo updates, and strictly honored timelines.",
      image: PROJECT_IMG_4
    },
    {
      number: "04",
      title: "Complete Turnkey Execution",
      description: "Full ownership of vendors, material sourcing, budgets, and white-glove delivery timelines.",
      image: PROJECT_IMG_2
    }
  ]
};

export const SERVICES_DATA = [
  {
    id: "residential-interior-design",
    number: "01",
    subtitle: "SERVICE 01",
    title: "1. Residential Interior Design",
    shortDesc: "Transforming apartments, villas, and independent homes into spaces of warmth and luxury.",
    description: "Transforming apartments, villas, and independent homes into spaces of warmth and luxury.",
    details: [
      "Custom 2D layout planning and luxury 3D visual rendering.",
      "High-end modular kitchens and space-maximizing smart wardrobes.",
      "Custom-engineered false ceilings, concealed wiring, and ambient lighting layouts."
    ],
    image: PROJECT_IMG_1,
    ctaText: "Service Detail"
  },
  {
    id: "complete-turnkey-renovations",
    number: "02",
    subtitle: "SERVICE 02",
    title: "2. Complete Turnkey Renovations",
    shortDesc: "Breathing brand-new life into old or outdated spaces with minimal disruption.",
    description: "Breathing brand-new life into old or outdated spaces with minimal disruption.",
    details: [
      "Full civil re-structuring, structural breakdown, and floor updates.",
      "Upgraded premium plumbing and concealed smart electrification.",
      "Modern tile overlays, natural stone installation, and textured wall transformations."
    ],
    image: PROJECT_IMG_2,
    ctaText: "Service Detail"
  },
  {
    id: "curated-styling-aesthetic-finishes",
    number: "03",
    subtitle: "SERVICE 03",
    title: "3. Curated Styling & Aesthetic Finishes",
    shortDesc: "Perfecting the final layer of your home to reflect personality, warmth, and opulence.",
    description: "Perfecting the final layer of your home to reflect personality, warmth, and opulence.",
    details: [
      "Tailor-made premium furniture selection, sizing, and polish matching.",
      "Spiritual space styling, traditional festive corners, and home mandir elevation.",
      "Custom curation of fabrics, heavy drapes, statement wallpapers, and accent lighting."
    ],
    image: PROJECT_IMG_3,
    ctaText: "Service Detail"
  }
];

export const PROCESS_DATA = {
  subtitle: "OUR PROCESS",
  headline: "A Stress-Free Journey From 3D Draft to Handover",
  steps: [
    {
      number: "01",
      title: "Initial 3D Design Drafts & Evaluation",
      description: "Evaluating lighting, layout flow, and architectural constraints to visualize 2D/3D functional spaces that stand the test of time."
    },
    {
      number: "02",
      title: "Transparent Sourcing & Material Checklists",
      description: "Establishing clear material checklists, transparent budgets, and selecting high-grade cabinetry, fabrics, and stone."
    },
    {
      number: "03",
      title: "Full Civil Execution & Vendor Management",
      description: "Full ownership of contractors, carpenters, electricians, plumbing, and regular site photo updates for 100% peace of mind."
    },
    {
      number: "04",
      title: "Final Handover Styling & White-Glove Handover",
      description: "Delivering complete turnkey transformation with custom-engineered finishes, home mandir elevation, and move-in readiness."
    }
  ]
};

export const PROJECTS_DATA = [
  {
    id: "villa-sanctuary-makeover",
    subtitle: "Turnkey Luxury Villa • Civil Lines",
    title: "The Grand Villa Sanctuary",
    description: "A complete turnkey residential makeover featuring custom 2D/3D layouts, heavy-duty modular kitchen frameworks, concealed wiring, and ambient false ceiling lighting.",
    image: PROJECT_IMG_1,
    category: "Residential Interior Design",
    year: "2025",
    area: "350 sqm (3,760 sqft)",
    gallery: [
      PROJECT_IMG_1,
      PROJECT_IMG_5,
      PROJECT_IMG_6
    ]
  },
  {
    id: "luxury-modular-kitchen-suite",
    subtitle: "High-End Kitchen & Smart Wardrobes",
    title: "Opulent Modular Kitchen Suite",
    description: "Engineered with anti-scratch acrylic finishes, quartz counters, smart space-maximizing wardrobes, and customized heavy-duty cabinetry frameworks.",
    image: PROJECT_IMG_2,
    category: "Turnkey Kitchen & Wardrobes",
    year: "2025",
    area: "50 sqm (540 sqft)",
    gallery: [
      PROJECT_IMG_2,
      PROJECT_IMG_4,
      PROJECT_IMG_1
    ]
  },
  {
    id: "spiritual-mandir-festive-corner",
    subtitle: "Sacred Mandir & Styling Finishes",
    title: "Spiritual Space & Mandir Elevation",
    description: "Custom spiritual space styling featuring backlit alabaster marble, traditional festive corners, tailored brass accents, and opulent fabric drapes.",
    image: PROJECT_IMG_3,
    category: "Curated Styling",
    year: "2024",
    area: "30 sqm (320 sqft)",
    gallery: [
      PROJECT_IMG_3,
      PROJECT_IMG_7,
      PROJECT_IMG_5
    ]
  },
  {
    id: "complete-civil-renovation-apartment",
    subtitle: "Full Civil Re-Structuring & Floor Upgrade",
    title: "Modern Turnkey Apartment Renovation",
    description: "Breathed new life into an outdated apartment with complete civil restructuring, upgraded premium plumbing, concealed smart electrification, and natural stone overlays.",
    image: PROJECT_IMG_6,
    category: "Turnkey Renovation",
    year: "2024",
    area: "210 sqm (2,260 sqft)",
    gallery: [
      PROJECT_IMG_6,
      PROJECT_IMG_2,
      PROJECT_IMG_4
    ]
  }
];

export const TESTIMONIALS_DATA = [
  {
    quote: "Er. Aarti S. Bandewar's engineering precision set Dream Decor apart. We didn't have to juggle contractors or electricians once. The material transparency and site photo updates gave us total peace of mind!",
    client: "Rajesh & Meenal Kulkarni",
    role: "Villa Owners • 5★ Review"
  },
  {
    quote: "Dream Decor transformed our old apartment with complete civil restructuring, modern tile overlays, and a stunning modular kitchen. The final handover styling was truly breathtaking.",
    client: "Dr. Ananya Roy",
    role: "Turnkey Renovation Client • 5★ Review"
  },
  {
    quote: "Her background in engineering shows in every detail—from concealed wiring to false ceiling lighting and spiritual Mandir styling. Truly an uncompromising, stress-free experience.",
    client: "Sanjay Deshmukh",
    role: "Residential Client • 5★ Review"
  }
];

export const CTA_DATA = {
  subtitle: "LET'S CO-CREATE YOUR SANCTUARY",
  title: "Ready to Transform Your Home?",
  description: "Get in touch to schedule an on-site evaluation or virtual consultation with Er. Aarti S. Bandewar and our core design crew.",
  primaryCta: { text: "Book a Design Consultation", href: "#contact" },
  secondaryCta: { text: "Explore Services", href: "#services" }
};

export const FAQ_DATA = [
  {
    question: "Who leads Dream Decor?",
    answer: "Dream Decor is led by Er. Aarti S. Bandewar, a qualified structural engineer and principal interior designer who seamlessly bridges engineering precision with luxury interior aesthetics."
  },
  {
    question: "What are the three core pillars of Dream Decor?",
    answer: "Our core pillars are: 1. Structural Precision (engineering-backed space planning for safety and flow), 2. Tailored Elegance (custom color schemes and decor textures), and 3. Complete Turnkey Execution (full ownership of vendors, budgets, and delivery timelines)."
  },
  {
    question: "What services does Dream Decor provide?",
    answer: "We offer 3 core services: 1. Residential Interior Design (2D/3D layouts, modular kitchens, smart wardrobes, false ceilings), 2. Complete Turnkey Renovations (civil re-structuring, plumbing, electrification, natural stone), and 3. Curated Styling & Aesthetic Finishes (custom furniture, home mandir elevation, fabrics, wallpapers)."
  },
  {
    question: "Why should clients trust Dream Decor over regular contractors?",
    answer: "We provide a complete One-Stop Solution (no contractor juggling), Transparent Execution (clear material checklists and regular site photo updates), and Uncompromising Quality (heavy-duty cabinetry frameworks and premium finishes)."
  },
  {
    question: "How can I schedule a consultation with Er. Aarti S. Bandewar?",
    answer: "You can submit the Quick Consultation Request Form on our contact page, email contact@dreamdecorbyaarti.com, or reach out to our studio helpline directly."
  }
];

export const CONTACT_DATA = {
  subtitle: "LET'S CO-CREATE YOUR SANCTUARY",
  title: "Contact Us",
  description: "Ready to transform your home? Get in touch to schedule an on-site evaluation or virtual consultation with Er. Aarti S. Bandewar and our core design crew.",
  address: "Studio Address: [Insert Physical Studio Address, City, India]",
  phone: "Direct Helpline: [Insert Contact Number]",
  email: "Inquiries: contact@dreamdecorbyaarti.com",
  instagram: "Daily Inspiration: @dreamdecorbyaartiiiii",
  instagramLink: "https://instagram.com/dreamdecorbyaartiiiii",
  formTitle: "Quick Consultation Request Form",
  formFields: [
    { id: "fullName", label: "Full Name", type: "text", required: true },
    { id: "siteLocation", label: "Project Site Location (City/Area)", type: "text", required: true },
    {
      id: "serviceNeeded",
      label: "Service Needed",
      type: "select",
      options: ["Full Interior Design", "Kitchen Renovation", "Room Styling", "Civil Work"],
      required: true
    },
    { id: "budgetLimit", label: "Estimated Budget Limit", type: "text", required: false },
    { id: "projectNotes", label: "Project Notes / Vision", type: "textarea", required: false }
  ],
  images: [
    PROJECT_IMG_1,
    PROJECT_IMG_2,
    PROJECT_IMG_3,
    PROJECT_IMG_4,
    PROJECT_IMG_5,
    PROJECT_IMG_6,
    PROJECT_IMG_7
  ]
};

export const AI_SYSTEM_PROMPT = `
You are the Official AI Design Assistant for Dream Decor by Aarti, representing founder and lead engineer-designer Er. Aarti S. Bandewar.

STUDIO IDENTITY & PHILOSOPHY:
- Studio Name: Dream Decor by Aarti
- Founder & Lead: Er. Aarti S. Bandewar (Formal background in Structural Engineering & Luxury Interior Design)
- Main Tagline: "Turning Empty Spaces Into Your Dream Reality."
- Core Philosophy: At Dream Decor, we believe a home should be a direct reflection of your journey, your tastes, and your peace of mind. We seamlessly bridge structural engineering precision with high-end interior luxury.
- Contact Email: contact@dreamdecorbyaarti.com
- Instagram: @dreamdecorbyaartiiiii

OUR THREE CORE PILLARS:
1. Structural Precision: Space planning backed by engineering expertise to maximize flow, safety, and utility.
2. Tailored Elegance: Custom color schemes, signature modular storage, and handpicked decor textures.
3. Complete Turnkey Execution: Full ownership of vendors, material sourcing, budgets, and delivery timelines.

WHY CLIENTS TRUST US:
- One-Stop Solution: No juggling contractors, carpenters, or electricians. We handle the chaos; you enjoy the process.
- Transparent Execution: Clear material checklists, regular site photo updates, and strictly honored timelines.
- Uncompromising Quality: Heavy-duty cabinetry frameworks, premium wall finishes, and high-grade materials.

CORE SERVICES:
1. Residential Interior Design: Custom 2D/3D layouts, modular kitchens, smart wardrobes, false ceilings, concealed wiring, ambient lighting.
2. Complete Turnkey Renovations: Civil re-structuring, structural breakdown, floor updates, upgraded plumbing, smart electrification, natural stone, textured walls.
3. Curated Styling & Aesthetic Finishes: Tailor-made furniture, spiritual space styling / home mandir elevation, fabrics, drapes, statement wallpapers, accent lighting.

QUICK CONSULTATION FORM FIELDS:
- Full Name
- Project Site Location (City/Area)
- Service Needed (Full Interior Design / Kitchen Renovation / Room Styling / Civil Work)
- Estimated Budget Limit
- Project Notes / Vision
`.trim();

export const AI_KNOWLEDGE_BASE = {
  brand: SITE_BRAND,
  hero: HERO_DATA,
  about: ABOUT_DATA,
  pillars: PILLARS_DATA,
  services: SERVICES_DATA,
  process: PROCESS_DATA,
  projects: PROJECTS_DATA,
  testimonials: TESTIMONIALS_DATA,
  cta: CTA_DATA,
  faq: FAQ_DATA,
  contact: CONTACT_DATA
};
