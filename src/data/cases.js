export const CASE_TAGS = ["All", "Healthcare", "EdTech", "Retail & D2C", "Agriculture"];

export const TAG_COLORS = {
  Healthcare: "var(--red)",
  EdTech: "var(--yellow)",
  Logistics: "var(--blue)",
  "Retail & D2C": "var(--plum)",
  Agriculture: "var(--green)",
};

export const CASES = [
  {
    id: "hms-multi-specialty",
    tag: "Healthcare",
    title: "Hospital management system for a multi-specialty hospital",
    client: "Private multi-specialty hospital",
    location: "Tamil Nadu, India",
    duration: "5 months",
    headline: { value: "75%", label: "less waiting at registration" },
    problem:
      "A 120-bed hospital ran OPD registration on paper, billing on legacy desktop software that crashed often, and sent lab reports over WhatsApp. Delays, billing errors and frustrated patients followed.",
    solution:
      "An end-to-end HMS covering OPD/IPD flow, appointments, doctor scheduling, billing and insurance, pharmacy stock and an integrated lab portal, plus a mobile app for nurses' ward rounds.",
    outcome: [
      "75% less waiting time at registration",
      "Billing errors down from about 12% to under 1%",
      "Lab report turnaround cut from 4 hours to 45 minutes",
      "Full ROI within 8 months of go-live",
    ],
    stack: ["React.js", "Node.js", "PostgreSQL", "Flutter", "AWS"],
  },
  {
    id: "edtech-lms-coaching",
    tag: "EdTech",
    title: "Online learning platform for competitive-exam coaching",
    client: "IIT-JEE / NEET coaching centre",
    location: "Bengaluru, India",
    duration: "4 months",
    headline: { value: "89%", label: "student retention, up from 68%" },
    problem:
      "With 2,000+ students, classes ran on Zoom links shared over WhatsApp, fees came in by bank transfer and performance lived in Excel. Students were leaving for competitors with better platforms.",
    solution:
      "A full LMS with live streaming, a recorded course library, progress dashboards, auto-graded test series, a parent portal and Razorpay payments, plus a companion Android app.",
    outcome: [
      "Retention up from 68% to 89% year on year",
      "400+ students taking online tests every week",
      "Fee collection fully automated, with no manual follow-ups",
      "Scaled to 500 concurrent live students",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "Flutter", "AWS S3"],
  },
  {
    id: "d2c-ecommerce-beauty",
    tag: "Retail & D2C",
    title: "D2C storefront and loyalty platform for a beauty brand",
    client: "D2C beauty & skincare brand",
    location: "Mumbai, India",
    duration: "3 months",
    headline: { value: "3.2x", label: "direct revenue in 6 months" },
    problem:
      "80% of revenue came through Amazon and Nykaa at 20%+ commission. Their own site had 78% cart abandonment and nothing to bring customers back.",
    solution:
      "A mobile-first Next.js storefront built for conversion, with a loyalty points engine, referrals, WhatsApp order updates and personalised recommendations on product pages.",
    outcome: [
      "Cart abandonment down from 78% to 41% in 60 days",
      "Direct-channel revenue up 3.2x in six months",
      "4,200 loyalty members in the first 90 days",
      "28% repeat purchase rate from WhatsApp updates",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "AWS"],
  },
  {
    id: "findicus-agri-mobile-app",
    tag: "Agriculture",
    title: "Farmer mobile app for Findicus",
    client: "Findicus",
    location: "India",
    duration: "Ongoing",
    headline: { value: "Offline", label: "first, in the farmer's language" },
    problem:
      "Findicus needed to digitise its agriculture operations and connect farmers with buyers on one platform. Manual processes, no price transparency and no digital records were holding it back.",
    solution:
      "A mobile app for farmer onboarding, produce listings, buyer-seller matching, market price feeds and orders. Built offline-first for low-connectivity villages, with vernacular-language support.",
    outcome: [
      "Farmers onboarded digitally with crop records and listings",
      "Live market prices to help farmers decide when to sell",
      "Direct buyer-seller connections, fewer middlemen",
      "Works reliably in low-connectivity rural areas",
    ],
    stack: ["Flutter", "Node.js", "PostgreSQL", "AWS"],
  },
];
