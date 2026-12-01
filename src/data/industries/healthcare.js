import React from "react";
import {
  FaHospital,
  FaUserDoctor,
  FaFlask,
  FaHeartPulse,
  FaCloud,
  FaCode,
  FaMobileScreen,
  FaPenNib,
  FaPlugCircleCheck,
  FaWrench,
  FaComments,
  } from "react-icons/fa6";

const products = [
  { title: "Patient Portal & Patient Management System", desc: "Centralised patient records, appointment history, lab reports, and communication tools for patients and clinical staff." },
  { title: "Hospital Management System (HMS)", desc: "End-to-end OPD/IPD management, billing, pharmacy, lab reports, patient records, and doctor scheduling in one platform." },
  { title: "Telemedicine Platform", desc: "Video consultation, e-prescription, and digital health records for remote patient care. HIPAA-aware architecture." },
  { title: "Appointment & Scheduling System", desc: "Online scheduling for clinics, diagnostic centres, and multi-specialty hospitals. SMS/WhatsApp reminders built in." },
  { title: "Lab Portal & Lab Management System", desc: "Sample tracking, report generation, patient notification, and HMS integration for seamless diagnostics workflow." },
  { title: "EHR / EMR System", desc: "Structured electronic health and medical records with role-based access, audit logs, and HL7/FHIR API support." },
  { title: "ePrescription System", desc: "Digital prescription generation, pharmacy routing, drug interaction checks, and patient delivery tracking." },
  { title: "Pharmacy Management System", desc: "Inventory, billing, expiry tracking, and supplier management for pharmacies and hospital dispensaries." },
  { title: "Home Care Management System", desc: "Scheduling, task tracking, and documentation for home healthcare service providers and nursing teams." },
  { title: "Medical Practice Management System", desc: "Admin tools for private practices: scheduling, billing, patient records, and revenue cycle management." },
  { title: "Healthcare Inventory Management System", desc: "Real-time tracking of medical supplies, equipment, and consumables across wards and departments." },
  { title: "Healthcare Task & Staff Scheduling", desc: "Shift management, duty rosters, task assignments, and workload balancing for clinical and non-clinical staff." },
  { title: "Healthcare HR Management System", desc: "Recruitment, onboarding, payroll, compliance tracking, and performance management for healthcare organisations." },
  { title: "Medical Asset Management System", desc: "Equipment lifecycle management, maintenance scheduling, and depreciation tracking for medical assets." },
  { title: "Vendor & Contract Management System", desc: "Supplier onboarding, contract tracking, procurement workflows, and vendor performance dashboards." },
  { title: "Healthcare Supply Chain Management", desc: "Full supply chain visibility from procurement and inventory to delivery and consumption tracking." },
  { title: "Insurance Claim Management System", desc: "Automated claim submission, status tracking, rejection management, and payer integration workflows." },
  { title: "Healthcare eCommerce Platform", desc: "Online pharmacy, medical device sales, or health product marketplace with prescription upload and delivery." },
  { title: "Clinical Trial Management System", desc: "Protocol management, participant tracking, data collection, and regulatory reporting for clinical research." },
  { title: "Medical Training Platform", desc: "E-learning for medical professionals: CME modules, certification tracking, and skills assessments." },
  { title: "Healthcare Startup Products", desc: "MVP-to-product development for wellness apps, fitness trackers, mental health platforms, and health-tech SaaS startups." },
];

// ── Reference data: Segments ──
const segments = [
  {
    title: "Clinics",
    icon: <FaUserDoctor size={22} />,
    examples: [
      "Dental", "Dermatology", "Cardiology", "Orthopedic", "ENT", "Ophthalmology",
      "Pediatric", "Gynecology", "Fertility / IVF", "Psychiatry & Mental Health",
      "Physiotherapy & Rehab", "Neurology", "Gastroenterology", "Urology",
      "Diabetology", "Ayurveda / Siddha", "Wellness", "Hair Transplant",
    ],
    sizes: ["1–10 Employees", "10–25 Employees", "25–50 Employees"],
    stakeholders: ["Clinic Owner / Proprietor", "Practice Manager", "Operations Manager", "Marketing / Growth Head"],
  },
  {
    title: "Small & Mid-sized Healthcare Centers",
    icon: <FaHospital size={22} />,
    examples: [
      "Small Hospitals (10–100 beds)", "Multi-speciality Clinics (2–5 specialities)",
      "Day Care Surgery Centers", "Rehabilitation & Recovery Centers",
      "Home Healthcare Service Providers", "Elderly & Senior Care Centers",
      "Urgent Care Centers / Walk-in Clinics", "Community Health Centers",
    ],
    sizes: ["25–50 Employees", "50–100 Employees", "100–250 Employees"],
    stakeholders: ["Hospital Administrator", "COO / Chief Operating Officer", "IT Head / IT Manager", "Center Manager"],
  },
  {
    title: "Diagnostic & Laboratory Services",
    icon: <FaFlask size={22} />,
    examples: [
      "Diagnostic Centers (multi-test)", "Pathology / Clinical Labs",
      "Radiology Centers", "Medical Imaging Centers (MRI, CT, PET)",
      "Blood Testing & Collection Centers", "Preventive Health Checkup Centers",
      "Genetic Testing Labs", "Corporate Health Screening Centers",
    ],
    sizes: ["10–25 Employees", "25–100 Employees", "100–250 Employees"],
    stakeholders: ["Lab Owner / Director", "Chief Pathologist", "Lab Manager", "IT Head"],
  },
  {
    title: "Healthcare Startups",
    icon: <FaHeartPulse size={22} />,
    examples: [
      "Women Health (FemTech)", "Fitness & Wellness App",
      "Telemedicine / Virtual Clinic", "Mental Health App",
      "Doctor Consultation Platform", "Home Healthcare Tech",
      "AI Healthcare SaaS", "Healthcare Marketplace",
      "Lab Booking & Diagnostic", "Digital Prescription & ePharmacy",
      "Chronic Disease Management", "Nutrition & Personalized Diet App",
    ],
    sizes: ["1–10 Employees", "Early Stage / MVP"],
    stakeholders: ["Founder / Co-Founder", "CTO / Technical Co-Founder", "Product Head"],
  },
];


// ── Tech Stack ──
const techStack = [
  { layer: "Mobile", tech: "Android Native (Kotlin), iOS (Swift), Flutter, React Native" },
  { layer: "Frontend", tech: "React.js, Next.js, TypeScript, Angular" },
  { layer: "Backend", tech: "Node.js, Python (Django / FastAPI), Java (Spring Boot)" },
  { layer: "Database", tech: "PostgreSQL, MongoDB, MySQL, Redis, Elasticsearch" },
  { layer: "Cloud / Infra", tech: "AWS, Google Cloud Platform, Docker, Kubernetes" },
  { layer: "Integrations", tech: "WhatsApp API, Razorpay, Stripe, Twilio, Firebase FCM, HL7 / FHIR APIs" },
  { layer: "Security", tech: "End-to-end encryption, role-based access control, audit logs, DPDP / HIPAA-aware architecture" },
];

// ── Services ──
const services = [
  { icon: <FaCode size={20} />, text: "Custom healthcare web application development" },
  { icon: <FaMobileScreen size={20} />, text: "Mobile app development (Android & iOS) for patient-facing and clinical tools" },
  { icon: <FaPenNib size={20} />, text: "UI/UX design for healthcare platforms, accessible and WCAG-compliant" },
  { icon: <FaPlugCircleCheck size={20} />, text: "API integration with third-party healthcare tools (diagnostic machines, payment gateways, WhatsApp)" },
  { icon: <FaCloud size={20} />, text: "Cloud deployment and data security setup (AWS / GCP)" },
  { icon: <FaWrench size={20} />, text: "Post-launch support and maintenance retainers" },
  { icon: <FaComments size={20} />, text: "Tech consulting for hospitals digitising operations" },
];

// ── Pain Points ──
const painPoints = [
  "Patient records still managed on paper or disconnected Excel sheets with no single source of truth.",
  "Appointment systems relying on phone calls, leading to missed bookings, no-shows, and wasted staff time.",
  "No online presence. Patients cannot find, book, or communicate with the clinic digitally.",
  "Billing and pharmacy management running on outdated software that doesn't connect with clinical workflows.",
  "Telemedicine demand growing but no platform to support virtual consultations securely.",
];

// ── Process ──
const process = [
  { step: "01", title: "Discovery", desc: "We spend time understanding your clinical workflows, compliance requirements, and user types before writing a single line of code." },
  { step: "02", title: "Design", desc: "Wireframes and prototypes built specifically for healthcare users: patients, clinical staff, and administrators, with accessibility in mind." },
  { step: "03", title: "Build", desc: "Iterative development with regular demos. You see working software every 2 weeks, not a big-bang delivery at month 6." },
  { step: "04", title: "Launch", desc: "Deployment, data migration, staff training, and 90-day post-launch support. We don't disappear after go-live." },
];

// ── FAQ ──
const faqs = [
  { q: "Is your software HIPAA / DPDP compliant?", a: "We architect all healthcare products with data privacy in mind: role-based access, audit logs, end-to-end encryption, and secure cloud infrastructure. For India-based clients we follow the DPDP Act; for US clients we implement HIPAA-aware architecture." },
  { q: "Can you integrate with existing hospital systems?", a: "Yes. We have experience integrating with diagnostic machines, lab systems, pharmacy software, payment gateways (Razorpay, Stripe), WhatsApp Business API, and standard healthcare APIs (HL7, FHIR)." },
  { q: "Do you build MVPs or only full-scale systems?", a: "Both. For healthcare startups we offer rapid MVP development (6–12 weeks). For established hospitals we build enterprise-grade systems with phased delivery." },
  { q: "What does a typical engagement look like?", a: "We start with a free 30-min discovery call, followed by a detailed scope document, timeline, and fixed-price proposal. Most projects follow a monthly sprint model with fortnightly demos." },
  { q: "Do you offer post-launch support?", a: "Yes. We offer maintenance retainers starting at 10 hours/month covering bug fixes, minor enhancements, security patches, and uptime monitoring." },
];

const data = {
  accentColor: "#DC3D2E",
  meta: {
    title: "Healthcare Software Development Company in India | Hangoutech",
    description: "Custom healthcare software development: HMS, patient portals, telemedicine apps, and appointment systems. Built for clinics, hospitals, and health-tech startups in India.",
    keywords: "healthcare software development India, hospital management software, patient portal development, telemedicine app development India, HMS software India",
    canonical: "https://hangoutech.com/industries/healthcare",
  },
  hero: {
    badge: "Healthcare Software Development",
    h1: "Software for clinics, hospitals and health-tech startups",
    sub: "We build hospital management systems, patient portals, telemedicine platforms and appointment booking apps for clinics, hospitals, diagnostic centres and health-tech startups across India and abroad.",
    ctaText: "Book a free healthcare consultation",
    pills: ["DPDP / HIPAA-aware architecture", "4 market segments", "21 product types", "HL7 / FHIR integrations"],
  },
  painPoints: {
    heading: "The gaps holding healthcare providers back",
    sub: "These are the problems clinic owners, hospital administrators and health-tech founders bring to us most often.",
    items: painPoints,
  },
  appTypes: {
    heading: "21 kinds of healthcare software we build",
    sub: "From single-specialty clinics to multi-hospital networks and health-tech startups.",
    items: products,
  },
  segments,
  services,
  techStack,
  process,
  faqs,
};

export default data;
