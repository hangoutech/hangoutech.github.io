import coducer from "../assets/logos/coducer_logo.png";
import findicus from "../assets/logos/findicus_logo.png";
import proppify from "../assets/logos/proppify_logo.png";
import pitchiton from "../assets/logos/pitchiton_logo.png";
import vigno from "../assets/logos/vigno_inc_logo.png";
import broadridge from "../assets/logos/broadridge_logo.png";
import indiesprit from "../assets/logos/indiesprit_logo.jpeg";
import oramil from "../assets/logos/oramil_logo.png";
import eagleCctv from "../assets/logos/eagle_cctv_logo.png";

export const CONTACT = {
  phone: "+91 96983 38807",
  phoneHref: "tel:+919698338807",
  email: "info@hangoutech.com",
  careersEmail: "work.hangoutech@gmail.com",
  linkedin: "https://www.linkedin.com/company/hangoutech/",
  instagram: "https://www.instagram.com/hangoutech/",
  address: ["No: 26, Madeena Nagar, Vannivedu,", "Walajapet – 632513, Tamil Nadu, India"],
};

export const CLIENTS = [
  { name: "Coducer", logo: coducer },
  { name: "Findicus", logo: findicus },
  { name: "Proppify", logo: proppify },
  { name: "Pitchiton", logo: pitchiton },
  { name: "Vigno Inc", logo: vigno },
  { name: "Broadridge", logo: broadridge },
  { name: "Indiesprit", logo: indiesprit },
  { name: "Oramil Foods", logo: oramil },
  { name: "Eagle CCTV", logo: eagleCctv },
];

export const STATS = [
  { value: "20+", label: "products shipped for clients" },
  { value: "5", label: "countries we've delivered to" },
  { value: "5", label: "industries we know well" },
  { value: "90", label: "days of support after every launch" },
];

export const INDUSTRIES = [
  {
    key: "healthcare",
    title: "Healthcare",
    color: "var(--red)",
    path: "/industries/healthcare",
    tagline: "Hospital management, patient portals and telemedicine",
    desc: "OPD queues, lab reports, pharmacy stock and billing that finally talk to each other. Built for clinics, hospitals, diagnostic labs and health-tech startups.",
    apps: ["Hospital Management", "Patient Portal", "Telemedicine", "Lab Software", "Pharmacy"],
    markets: ["Clinics", "Hospitals", "Diagnostic Centres", "Health-Tech Startups"],
  },
  {
    key: "edtech",
    title: "EdTech",
    color: "var(--yellow)",
    path: "/industries/edtech",
    tagline: "LMS, live classes, student dashboards and online exams",
    desc: "Learning platforms that hold up when 500 students join the same live class. For schools, coaching centres and online learning brands.",
    apps: ["LMS", "Live Classes", "Online Exams", "Parent App", "Course Marketplace"],
    markets: ["Schools", "Coaching Centres", "Online Learning Brands", "EdTech Startups"],
  },
  {
    key: "logistics",
    title: "Logistics",
    color: "var(--blue)",
    path: "/industries/logistics",
    tagline: "Fleet tracking, dispatch and warehouse systems",
    desc: "Live vehicle tracking, driver apps with digital proof of delivery, and dispatch that doesn't run on phone calls. We run our own fleet app, so we know the ground reality.",
    apps: ["Fleet & GPS", "Dispatch", "Driver App", "Warehouse (WMS)", "Tracking Portal"],
    markets: ["Fleet Operators", "3PL Providers", "E-commerce Fulfilment", "Supply Chain Companies"],
  },
  {
    key: "retail-d2c",
    title: "Retail & D2C",
    color: "var(--plum)",
    path: "/industries/retail-d2c",
    tagline: "Storefronts, loyalty programs and headless commerce",
    desc: "Fast storefronts that convert, loyalty that brings people back, and WhatsApp updates customers actually read. Less marketplace commission, more direct revenue.",
    apps: ["D2C Storefront", "Headless Commerce", "Loyalty & Rewards", "WhatsApp Commerce", "Inventory Sync"],
    markets: ["D2C Brands", "Retail Chains", "FMCG Companies", "Online Marketplaces"],
  },
  {
    key: "agriculture",
    title: "Agriculture",
    color: "var(--green)",
    path: "/industries/agriculture",
    tagline: "Farmer apps, agri marketplaces and traceability",
    desc: "Offline-first apps in the farmer's own language, buyer-seller marketplaces and FPO tools that work where the network doesn't.",
    apps: ["Farmer App", "Agri Marketplace", "FPO Management", "Traceability", "Advisory"],
    markets: ["Farmers & FPOs", "Agribusinesses", "AgriTech Startups", "Food Processing"],
  },
];

export const SERVICES = [
  {
    slug: "mobile",
    title: "Mobile app development",
    short: "Mobile apps",
    desc: "Native Android and iOS, or Flutter when one codebase makes more sense. Built to run well on a ₹8,000 phone, not just a flagship.",
    points: ["Android (Kotlin) & iOS (Swift)", "Flutter & React Native", "Offline-first & low-bandwidth", "Play Store & App Store launch"],
  },
  {
    slug: "web",
    title: "Web application development",
    short: "Web platforms",
    desc: "Portals, dashboards and SaaS products with interfaces your staff can learn in an afternoon.",
    points: ["Admin dashboards & portals", "SaaS & multi-tenant platforms", "Fast, SEO-friendly websites", "Payments, WhatsApp & API integrations"],
  },
  {
    slug: "ai",
    title: "AI agents & automation",
    short: "AI agents",
    tag: "New",
    desc: "AI agents that answer customers, qualify leads, read documents and update your systems, so your team stops copy-pasting and starts deciding.",
    points: ["Custom AI agent builder", "Workflow automation (n8n, Make, custom)", "WhatsApp & web chat assistants", "Document & invoice extraction"],
  },
  {
    slug: "erp",
    title: "Custom ERP",
    short: "Custom ERP",
    desc: "An ERP shaped around how your business actually runs, not a 400-screen package your team works around. Start with one module and grow.",
    points: ["Inventory, purchase & sales", "GST billing & accounting", "HR, payroll & attendance", "CRM, reports & dashboards"],
  },
  {
    slug: "iot",
    title: "IoT with AI",
    short: "AI-powered IoT",
    tag: "New",
    desc: "Connect machines, vehicles and sensors, then let AI spot problems before they happen. Live dashboards, alerts and predictions in one place.",
    points: ["Sensor & device integration", "GPS & telematics", "Predictive maintenance", "Smart farm & cold-chain monitoring"],
  },
  {
    slug: "design",
    title: "UI / UX & product design",
    short: "Product design",
    desc: "Research, flows and Figma prototypes, tested with real users before a line of code is written.",
    points: ["User research & journey mapping", "Wireframes & clickable prototypes", "Design systems", "Usability testing"],
  },
  {
    slug: "cloud",
    title: "Cloud & DevOps",
    short: "Cloud & DevOps",
    desc: "AWS and GCP setups, CI/CD on every merge, monitoring and backups. Your product stays up.",
    points: ["AWS, GCP & Azure", "CI/CD pipelines", "Monitoring & alerting", "Security, backups & scaling"],
  },
  {
    slug: "support",
    title: "Support & growth",
    short: "Support & growth",
    desc: "Maintenance retainers, new features and SEO once the product is live. We don't disappear after launch.",
    points: ["Maintenance retainers", "Feature roadmaps", "SEO & performance", "Analytics & reporting"],
  },
];

export const ENGAGEMENTS = [
  {
    title: "Fixed-scope project",
    desc: "A clear scope, timeline and fixed price. Best for MVPs and well-defined builds.",
    note: "MVPs usually take 6–12 weeks",
  },
  {
    title: "Dedicated team",
    desc: "Engineers and designers working as an extension of your team, month to month.",
    note: "Scale up or down as you need",
  },
  {
    title: "Support retainer",
    desc: "Bug fixes, small features, security updates and monitoring for software that's already live.",
    note: "From 10 hours a month",
  },
];

export const PROCESS = [
  {
    title: "Understand",
    time: "Week 1",
    desc: "We sit with the people who'll use the software: front-desk staff, drivers, teachers. We map how the work really happens.",
  },
  {
    title: "Prototype",
    time: "Weeks 2–3",
    desc: "Clickable Figma flows you can put in front of users. Cheap to change now, expensive later.",
  },
  {
    title: "Build in sprints",
    time: "Every 2 weeks",
    desc: "Working software every fortnight with a demo, not a big reveal at month six. You see progress and steer it.",
  },
  {
    title: "Launch & stay",
    time: "90 days+",
    desc: "Data migration, staff training and 90 days of direct access to the engineers who built it.",
  },
];

export const HIGHLIGHTS = [
  {
    value: "75%",
    label: "less waiting at OPD registration",
    title: "Hospital management system for a 120-bed multi-specialty hospital",
    tag: "Healthcare",
    color: "var(--red)",
  },
  {
    value: "89%",
    label: "student retention, up from 68%",
    title: "Learning platform for an IIT-JEE / NEET coaching centre",
    tag: "EdTech",
    color: "var(--yellow)",
  },
  {
    value: "3.2x",
    label: "direct-channel revenue in six months",
    title: "Storefront and loyalty program for a D2C beauty brand",
    tag: "Retail & D2C",
    color: "var(--plum)",
  },
];

export const PRODUCTS = [
  {
    key: "gaadi",
    name: "Gaadi Tracker",
    url: "https://gaaditracker.in/",
    domain: "gaaditracker.in",
    accent: "#F06A1F",
    tagline: "Every gaadi. Every km. Every rupee.",
    summary:
      "A fleet and driver-hisab app for taxi, auto and lorry owners running 2 to 50 vehicles. Drivers log shifts, odometer readings, fuel and expenses; owners see what each vehicle earned today without making a single call.",
    audience: "Taxi, auto & lorry fleet owners",
    platform: "Android · Owner app + Driver app",
    status: "Live",
    features: [
      "Odometer-checked shifts, so readings can't go backwards",
      "Set a pay rule once and driver hisab calculates itself",
      "Road tax, service and approval alerts",
      "Works offline and syncs when the signal returns",
      "Driver app in Tamil, Hindi, English, Tanglish and Hinglish",
      "Made for India: ₹, CNG in kg, FASTag, lorry tons × rate",
    ],
    lesson: "Taught us offline sync, vernacular UI, and designing for people who'd rather not use an app at all.",
  },
  {
    key: "dost",
    name: "DostXpress",
    url: "https://dostxpress.com/",
    domain: "dostxpress.com",
    accent: "#2F4BA8",
    tagline: "Real people. Real deliveries.",
    summary:
      "Peer-to-peer intercity delivery. DostXpress matches you with a verified traveller already heading your way, so keys, chargers, ID cards and documents reach another city faster than a courier, and for less.",
    audience: "Students, families & frequent travellers",
    platform: "Android & iOS · Beta",
    status: "Beta soon",
    features: [
      "KYC-verified senders and travellers",
      "Parcel released only on the receiver's OTP",
      "Live tracking from pickup to doorstep",
      "In-app chat and two-way ratings",
      "Travellers earn on trips they already take",
      "Campus ambassador program",
    ],
    lesson: "Taught us trust design: KYC, OTP handovers and making a stranger feel safe.",
  },
];
