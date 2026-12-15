import {
  Scale, Handshake, Calculator, Rocket, Building2, Users, Briefcase, Store,
  Factory, Landmark, GraduationCap, type LucideIcon,
} from "lucide-react";

export const firm = {
  name: "Justice Law Bridge Legal Services",
  short: "Justice Law Bridge",
  tagline: "Bridging People and Justice.",
  phone: "+91 82332 24091",
  phoneHref: "tel:+918233224091",
  whatsapp: "https://wa.me/918233224091",
  email: "Justicelawllp@gmail.com",
  location: "Sawai Madhopur, Rajasthan, India",
  address: "Aastha Circle, Near Gemini Dental Hospital, Bajariya, Sawai Madhopur, Rajasthan",
  mapsUrl: "https://maps.app.goo.gl/vBsPeyBHdGVv95M2A",
  mobile: "8233224091",
  hours: "9AM to 7PM"
};

export type Service = {
  slug: string;
  num: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  items: string[];
  beneficiaries: string;
  situations: string;
  scope: string;
};

export const services: Service[] = [
  {
    slug: "litigation-advocacy-dispute-resolution",
    num: "01",
    title: "Litigation, Advocacy & Dispute Resolution",
    icon: Scale,
    summary: "Court representation, legal proceedings and dispute-resolution support across civil, criminal, family, property, commercial and other matters through appropriately authorized professionals.",
    items: [
      "Civil and criminal litigation",
      "Bail and anticipatory bail",
      "Family disputes, divorce, maintenance and custody",
      "Revenue, land, property and tenancy disputes",
      "Banking and debt recovery",
      "Cheque-bounce / NI Act matters",
      "Consumer disputes",
      "GST and income-tax dispute assistance",
      "Company disputes and NCLT matters",
      "Corporate disputes",
      "Insurance claims",
      "Motor accident claims",
      "Cybercrime and online fraud",
      "Financial fraud matters",
      "Legal notices, replies, petitions and appeals",
      "Mediation, conciliation and arbitration",
    ],
    beneficiaries: "Individuals, families, businesses and organizations seeking assistance with legal disputes, court-related matters, claims or alternative dispute resolution.",
    situations: "Civil or criminal proceedings, family and property disputes, banking and consumer matters, corporate disputes, fraud-related concerns and compensation claims.",
    scope: "Legal notices, petitions, appeals, documentation and dispute-resolution assistance, including mediation, conciliation and arbitration, with court representation through duly authorized advocates where applicable.",
  },
  {
    slug: "legal-aid-social-justice-legal-awareness",
    num: "02",
    title: "Legal Aid, Social Justice & Legal Awareness",
    icon: Handshake,
    summary: "Legal information, assistance and awareness initiatives focused on access to justice, rights, public awareness and support for individuals and vulnerable communities.",
    items: [
      "Guidance for eligible persons seeking free legal aid",
      "DLSA and SLSA information and assistance",
      "Women's rights awareness",
      "Children's rights awareness",
      "Senior citizen rights",
      "Workers' rights",
      "Legal awareness camps",
      "Constitutional and fundamental-rights awareness",
      "Police complaints",
      "Administrative complaints",
      "RTI application guidance",
      "Public-interest representations",
      "Government complaint portal guidance",
      "Labour and employment rights",
      "Social-security scheme information",
      "NGO and community legal-awareness programs",
      "Cyber-safety awareness",
      "Digital-fraud awareness",
      "Consumer-rights awareness",
      "Connecting people with suitable advocates and legal-aid organizations",
    ],
    beneficiaries: "Individuals and communities seeking access to legal information, legal-aid guidance, rights awareness or support in navigating public and administrative processes.",
    situations: "Concerns involving legal rights, police or administrative complaints, RTI applications, labour matters, social-security schemes and cyber-safety awareness.",
    scope: "Guidance on available legal-aid mechanisms, rights and government processes, together with legal-awareness initiatives and assistance in connecting people with suitable advocates or legal-aid organizations.",
  },
  {
    slug: "corporate-government-professional-support",
    num: "03",
    title: "Corporate, Government & Professional Support",
    icon: Building2,
    summary: "Documentation, compliance, administrative and professional support for companies, institutions, government departments and other organizations.",
    items: [
      "Legal documents and contracts",
      "MoUs and office drafts",
      "Contract management",
      "Document verification coordination",
      "Record management",
      "Compliance assistance",
      "Company / LLP / firm compliance",
      "Trust and society compliance",
      "Government application support",
      "Private-office application support",
      "Tender and e-tender documentation",
      "Government procurement support",
      "Bookkeeping and accounting-record assistance",
      "GST, income tax, TDS and payroll assistance",
      "Tax-return process assistance",
      "Internal controls",
      "Compliance records",
      "Audit preparation",
      "HR documentation",
      "Appointment letters",
      "Service-condition documentation",
      "Policies and SOPs",
      "Grievance-redressal processes",
      "Banking documentation",
      "Loan-application support",
    ],
    beneficiaries: "Companies, LLPs, firms, institutions, government departments, trusts, societies and other organizations requiring structured documentation or administrative support.",
    situations: "Contract and compliance requirements, government applications, tenders, HR documentation, banking processes, record management and preparation for professional audits or reviews.",
    scope: "Assistance with contracts, MoUs, compliance records, applications, tenders, HR systems, internal controls and banking documentation, with reserved professional services coordinated through appropriately qualified professionals.",
  },
  {
    slug: "business-startup-ngo-digital-solutions",
    num: "04",
    title: "Business, Startup, NGO & Digital Solutions",
    icon: Rocket,
    summary: "Business formation, startup support, NGO assistance and digital solutions designed to help organizations establish, operate and grow.",
    items: [
      "Company formation",
      "LLP formation",
      "Partnership-firm formation",
      "NGO registration",
      "Trust registration",
      "Society registration",
      "MSME / Udyam registration",
      "Business-licence assistance",
      "Startup business plans",
      "Project reports",
      "Business models",
      "Government schemes",
      "Grants and subsidies guidance",
      "Eligibility guidance",
      "Bank-loan documentation",
      "Business-loan applications",
      "Government certificates and permissions",
      "Website development",
      "Logo and branding",
      "Digital marketing",
      "Online presence",
      "IT support",
      "Online forms",
      "Digital records",
      "Business-portal solutions",
      "Business contracts",
      "Business agreements",
      "Franchise documentation",
      "Partnership documents",
      "Trademark registration coordination",
      "Copyright registration coordination",
      "Intellectual-property-rights registration coordination",
      "Business management",
      "Market research",
      "Project management",
      "Operational improvement",
      "Institutional/project support for education, healthcare and social-sector ventures",
    ],
    beneficiaries: "Entrepreneurs, startups, MSMEs, companies, NGOs, trusts, societies and organizations looking to establish, formalize, strengthen or digitally expand their operations.",
    situations: "Business formation, registrations, government schemes, financing documentation, branding, website requirements, digital transformation or operational improvement.",
    scope: "Business and entity formation assistance, planning, registrations, government-scheme guidance, financing documentation, digital presence, branding, intellectual-property coordination and business-management support.",
  },
  {
    slug: "online-legal-services-e-governance-consultancy",
    num: "05",
    title: "Online Legal Services, E-Governance & Consultancy",
    icon: Calculator,
    summary: "Accessible online legal assistance, consultation, digital documentation and e-governance support through an integrated digital service platform.",
    items: [
      "Online service requests",
      "Online appointments",
      "Online legal consultation",
      "Video consultation with advocates",
      "E-filing assistance where permitted",
      "Online complaint guidance",
      "Police complaint guidance",
      "Cyber-fraud reporting guidance",
      "E-FIR / online FIR guidance subject to applicable local rules",
      "Online legal drafting",
      "Legal notices and applications",
      "Contract drafting support",
      "Online mediation",
      "Online conciliation",
      "Case-status assistance",
      "Hearing-date assistance",
      "Digital document management",
      "Legal research",
      "Case-law search",
      "Legal-information services",
      "Higher-education consultancy",
      "Legal education guidance",
      "PhD admission guidance",
      "Academic documentation",
      "Online legal-awareness programs",
      "Webinars",
      "Training",
      "E-governance portal assistance",
      "Government digital-service assistance",
      "Digital record management",
    ],
    beneficiaries: "Individuals, businesses and organizations seeking convenient access to legal consultation, digital assistance, government portals or online professional services.",
    situations: "Remote consultations, online documentation, e-filing assistance, cyber-fraud reporting, government digital services, legal research or case-information requirements.",
    scope: "Online consultations, drafting assistance, e-filing guidance, digital document management, legal research, e-governance assistance, online awareness programs and selected consultancy services through an integrated digital platform.",
  },
];

export type Segment = { title: string; icon: LucideIcon; text: string; needs: string[] };

export const segments: Segment[] = [
  { title: "Individuals & Families", icon: Users, text: "Guidance on documentation, disputes, tax and everyday legal questions.", needs: ["Agreements and documentation", "Mediation of personal disputes", "Income tax filing", "Legal awareness"] },
  { title: "Startups & Entrepreneurs", icon: Rocket, text: "Foundational registration, compliance and digital presence for new ventures.", needs: ["Business registration", "Grant and funding applications", "Website services", "Founder documentation"] },
  { title: "MSMEs & Small Businesses", icon: Store, text: "Bookkeeping, GST, payroll and contracts that keep operations steady.", needs: ["Accounting and GST", "Payroll assistance", "Vendor and client contracts", "Payment dispute resolution"] },
  { title: "Firms & Companies", icon: Factory, text: "Corporate advisory, compliance coordination and audit support.", needs: ["Management advisory", "Audit support", "Contract review", "Arbitration assistance"] },
  { title: "Institutions & Government Offices", icon: Landmark, text: "Institutional consultancy and structured awareness programmes.", needs: ["Institutional consultancy", "Documentation support", "Staff legal-awareness sessions", "Process advisory"] },
  { title: "Students & Education", icon: GraduationCap, text: "Seminars, workshops and legal literacy for learning communities.", needs: ["Legal awareness seminars", "Career and civic workshops", "Educational initiatives", "Institution partnerships"] },
];

export const leaders = [
  {
    name: "Vikash Barar",
    role: "Founder",
    initials: "VB",
    image: "/vikash.jpeg",
    bio: "Vikash Brar is a practicing advocate and the Founder of Justice Law Bridge Legal Services. With a strong academic background—including BCA, MCA, LL.B., and LL.M. degrees, and currently pursuing a Ph.D. in Law—he brings a deep, multifaceted understanding to the legal field. His practice experience spans the Rajasthan High Court, Jaipur Bench, and the Sessions Court in Sawai Madhopur, where he focuses on effective dispute resolution and robust client representation.",
  },
  {
    name: "Bhagwat Ram Barar",
    role: "Co-Founder and Director",
    initials: "BB",
    image: "/bhagwat-ram-brar.png",
    bio: "Co-Founder of Justice Law Bridge Legal Services and founder of Paras Holistics Health and wellness centre. He brings 20+ years of professional experience to the firm.",
  },
];

export type AdvocateProfile = {
  slug: string;
  name: string;
  role: string;
  initials: string;
  image?: string;
  shortBio: string;
  biography: string;
  qualifications?: string[];
  practiceAreas?: string[];
  experience?: string;
  enrolment?: string;
  education?: string;
  /** Show this card only on the Co-Counsel page, not in general advocate listings. */
  coCounselOnly?: boolean;
  /** Show this card on the All Profiles page (/advocates) but not in the home-page / leadership grid. */
  allProfilesOnly?: boolean;
  /** The firm's mentor: shown in the "Meet Our Mentor" section and on /advocates/mentor, not in advocate listings. */
  mentor?: boolean;
};

export type OfficeStaffProfile = {
  name: string;
  role: string;
  image?: string;
  initials: string;
  /** Short description shown under the role on the Office Team card. */
  bio?: string;
};

export const officeStaff: OfficeStaffProfile[] = [
  {
    name: "Sagar Gusaiwal",
    role: "Office Administration & Finance Operations",
    initials: "SG",
    image: "/sagar-gusaiwal.jpg",
    bio: "Oversees office administration, financial documentation, operational coordination and client relations. He brings about five years of experience in financial services as a Branch Manager, Senior Executive and Loan Officer with Baroda Global Shared Services, Urban Living Finance and Tata Capital Micro Finance. He holds an M.A. in Political Science and a B.A. in English Literature from the University of Kota.",
  },
  {
    name: "Vikram Singh Bairwa",
    role: "Office Administration & Operations Support",
    initials: "VB",
    image: "/vikram-singh-bairwa.jpg",
    bio: "Manages day-to-day office operations, records, documentation and administrative coordination, supporting the smooth running of the firm. He holds a B.A., a Polytechnic Diploma in Electrical Engineering and a Diploma in Computer Applications.",
  },
  {
    name: "Raja Babu Singhiwal",
    role: "Office Administration & Administrative Support",
    initials: "RS",
    image: "/raja-babu-singhiwal.jpg",
    bio: "Supports day-to-day office administration, digital documentation, record keeping, data entry and Tally-based accounting assistance. He holds a B.A. from the University of Kota, along with a Diploma in Computer Applications and Tally certification.",
  },
  {
    name: "Bhumi Jangam",
    role: "Office Administration & Accounts Support",
    initials: "BJ",
    image: "/bhumi-jangam.jpg",
    bio: "Assists with day-to-day office administration, billing and accounts, data entry, digital documentation and MIS reporting, with practical experience in stock billing, Tally operations and MIS work in the banking and finance sector. She is pursuing a B.A. from the University of Kota and holds an Advanced Diploma in Information Technology and System Management (ADITSM).",
  },
  {
    name: "Vanshita Singhal",
    role: "Office Administration & Client Communication Support",
    initials: "VS",
    image: "/vanshita-singhal.jpg",
    bio: "Assists with day-to-day office administration, client communication, enquiry handling, telephonic follow-ups, documentation and record maintenance. She brings one year of experience as a Caller at Hero Finance, Sawai Madhopur, and holds a B.A. from the University of Kota.",
  },
];

export const advocates: AdvocateProfile[] = [
  {
    slug: "vikash-brar",
    name: "Vikash Barar",
    role: "Founder & Advocate",
    initials: "VB",
    image: "/vikash.jpeg",
    shortBio: "Experienced advocate specializing in dispute resolution, client representation, and commercial law.",
    biography: "As a Founder of the firm and a practicing advocate, Vikash Brar brings a wealth of academic knowledge and practical experience. He is actively involved in legal practice at the Rajasthan High Court, Jaipur Bench, and the Sessions Court in Sawai Madhopur. His work is centered on effective dispute resolution, dedicated client representation, and promoting legal awareness. With qualifications including BCA, MCA, LL.B., and LL.M., and a Ph.D. in Law in progress, he is committed to both the practice and the advancement of legal scholarship.",
    qualifications: ["Ph.D. in Law (Pursuing)", "LL.M.", "LL.B.", "MCA", "BCA"],
    practiceAreas: ["Dispute Resolution", "Client Representation", "Legal Awareness", "Women's Rights", "Legal Education", "Legal Research", "Legal Aid"],
  },
  {
    slug: "abhay-kumar-gupta",
    name: "Abhay Kumar Gupta",
    role: "Mentor & Senior Advocate",
    initials: "AG",
    image: "/abhay-kumar-gupta.webp",
    mentor: true,
    shortBio: "27+ years of practice in civil, criminal and revenue law before the courts of Sawai Madhopur.",
    biography: "Abhay Kumar Gupta is an advocate based in Sawai Madhopur, Rajasthan, with over 27 years of legal practice since his enrolment on 3 October 1999. He holds an M.A. and an LL.B., and his practice spans civil, criminal and revenue matters, representing clients before the District and Sessions Court, subordinate courts, the District Collector’s Court and other revenue courts. Over his career he has built a thorough understanding of litigation and judicial practice, with a focus on protecting clients’ legal interests through informed guidance and effective representation.",
    qualifications: ["M.A.", "LL.B."],
    practiceAreas: [
      "Civil Law and Litigation",
      "Criminal Law and Litigation",
      "Revenue Law",
      "Property and Land-Related Disputes",
      "Legal Consultation and Advisory",
      "Court Representation",
    ],
    experience: "Practising since 1999 (enrolled 3 October 1999) before the District and Sessions Court, subordinate courts, the District Collector’s Court and other revenue courts. Office: District Court Complex, Sawai Madhopur, Rajasthan.",
  },
  {
    slug: "preeti-meena",
    name: "Preeti Meena",
    role: "Co-Counsel / Advocate",
    initials: "PM",
    image: "/preeti-meena.jpg",
    shortBio: "Practicing advocate with expertise in family disputes, matrimonial matters, and legal counselling.",
    biography: "Preeti Meena is a practicing advocate with professional experience in the District and Sessions Court, Sawai Madhopur. Her practice includes family disputes, matrimonial matters and legal counselling, with an emphasis on understanding clients'' concerns and providing empathetic and professional guidance. With an academic background in Law, Human Rights and International Law, she brings legal knowledge, client understanding and a strong sense of professional responsibility to her practice.",
    qualifications: [
      "LL.M. — University of Rajasthan, 2010",
      "LL.B. — University of Rajasthan, 2008",
      "Graduation — University of Rajasthan, 2005",
      "Master''s Degree in Human Rights & International Law",
      "Diploma in Travel & Tourism Management — RTDC",
      "RS-CIT Computer Diploma — Vardhman Mahaveer Open University"
    ],
    practiceAreas: [
      "Family Disputes",
      "Matrimonial Matters",
      "Legal Counselling",
      "Human Rights & International Law",
      "Client Advisory & Legal Guidance"
    ],
    experience: "Practicing in the District and Sessions Court, Sawai Madhopur, with experience in handling family disputes and matrimonial matters. Provides legal counselling and client guidance in sensitive legal matters. Known for maintaining composure under pressure, a strong sense of responsibility and ethics, and an empathetic approach toward clients. Associated with the International Human Rights Security Foundation."
  },
  {
    slug: "ananth-shankar-sharma",
    name: "Ananth Shankar Sharma",
    role: "Co-Counsel / Advocate",
    initials: "AS",
    image: "/ananth.jpeg",
    shortBio: "Advocate practicing before the Rajasthan High Court, Jaipur, with experience in diverse legal matters.",
    biography: "Ananth Shankar Sharma is an advocate practising before the Rajasthan High Court, Jaipur. His areas of practice include criminal law, civil disputes, revenue matters, and motor accident cases, and he also assists clients with compliance under the Digital Personal Data Protection (DPDP) Act, 2023. He is committed to providing professional legal assistance and supporting clients in navigating legal matters with diligence and a clear understanding of their concerns.",
    qualifications: ["LL.M.", "LL.B."],
    practiceAreas: ["Criminal Law", "Civil Disputes", "Revenue Matters", "Motor Accident Cases", "DPDP Act Compliance Services"],
    experience: "Practicing in the Rajasthan High Court, Jaipur, with a focus on criminal law, civil disputes, revenue matters, and motor accident cases."
  },
  {
    slug: "akshay-rai-goyal",
    name: "Akshay Rai Goyal",
    role: "Co-Counsel / Advocate",
    initials: "AG",
    image: "/akshay.jpeg",
    shortBio: "Legal professional specializing in corporate law, property matters, regulatory compliance, and GST and taxation.",
    biography: "Adv. Akshay Rai Goyal is a legal professional specializing in Corporate & Company Law, Property Matters, Legal Drafting, Regulatory Compliance, and GST and Taxation. With extensive experience in finance, accounting, and auditing, he brings a multidisciplinary perspective to legal and corporate matters. He has also completed the Company Secretary (CS) Professional qualification from the Institute of Company Secretaries of India (ICSI), strengthening his expertise in corporate governance and compliance.",
    qualifications: [
      "LL.B. — St. Wilfred College of Law, University of Rajasthan",
      "B.Com. (Pass Course) — University Commerce College, University of Rajasthan",
      "CS (Professional) — Institute of Company Secretaries of India (ICSI)",
    ],
    practiceAreas: ["Corporate & Company Law", "Property Matters", "Legal Drafting", "Regulatory Compliance", "GST and Taxation"],
  },
  {
    slug: "manisha-sharma",
    name: "Manisha Sharma",
    role: "Advocate & Legal Consultant",
    initials: "MS",
    image: "/manisha-sharma.jpg",
    allProfilesOnly: true,
    shortBio: "Advocate before the Rajasthan High Court, Jaipur Bench, specialising in civil and criminal litigation and human rights law.",
    biography: "Manisha Sharma is a practising advocate before the Rajasthan High Court, Jaipur Bench, and the District and Sessions Courts of Sawai Madhopur and Bikaner. Holding a postgraduate specialisation in Human Rights Law, she brings a research-oriented, analytical approach to civil and criminal litigation, constitutional matters, family and matrimonial disputes, commercial and banking recovery matters, and legal advisory work. She is committed to protecting individual rights and promoting access to justice, with representation grounded in professional ethics, confidentiality and integrity.",
    qualifications: [
      "LL.M. (Human Rights Law) — Government Law P.G. College, Bikaner",
      "B.A. LL.B. — Mody University of Science and Technology, Rajasthan",
    ],
    practiceAreas: [
      "Civil and Criminal Litigation",
      "Constitutional Law and Human Rights",
      "Family and Matrimonial Law",
      "Banking and Financial Recovery",
      "Commercial Disputes and Arbitration",
      "Property Law and Title Verification",
    ],
    experience: "Practising before the Rajasthan High Court, Jaipur Bench, and the District and Sessions Courts of Sawai Madhopur and Bikaner, with interests in legal research, statutory interpretation and criminal jurisprudence.",
  },
  {
    slug: "neeku-rathore",
    name: "Neeku Rathore",
    role: "Advocate / Legal Professional",
    initials: "NR",
    image: "/neeku-rathore.jpg",
    allProfilesOnly: true,
    shortBio: "Psychologist / Counsellor",
    biography: "Neeku Rathore is a legal professional based in Jaipur, Rajasthan, with academic training in law, human rights, psychology and counselling. She holds an LL.M. in Human Rights and an LL.B. from the University of Rajasthan, along with a postgraduate degree in Psychology and a Postgraduate Diploma in Guidance and Counselling. This multidisciplinary background allows her to approach legal and social matters with an understanding of human behaviour, individual rights and psychological well-being, combining legal knowledge and analytical thinking with empathy and a commitment to human rights and social welfare.",
    qualifications: [
      "LL.M. (Human Rights) — University of Rajasthan",
      "LL.B. — University of Rajasthan",
      "Postgraduation in Psychology — University of Rajasthan",
      "PG Diploma in Guidance and Counselling — MJRP University, Jaipur",
      "Graduation — Maharani College, University of Rajasthan",
    ],
    practiceAreas: [
      "Human Rights Law",
      "Legal Research and Analysis",
      "Guidance and Counselling",
      "Psychology and Human Behaviour",
      "Intellectual Property Rights",
      "Women's Empowerment and Social Welfare",
    ],
    experience: "Practical exposure through an internship at SMS Psychiatric Centre, Jaipur, and experience at Manomaya Holistic Centre, Jaipur. She has also taken part in international conferences and professional programmes on intellectual property rights, nationalism, women's empowerment and leadership.",
  },
  {
    slug: "rahul-kulshrestha",
    name: "Rahul Kulshrestha",
    role: "Advocate / Law Education",
    initials: "RK",
    image: "/rahul-kulshrestha.jpg",
    allProfilesOnly: true,
    shortBio: "AIBE-qualified legal professional and researcher focused on constitutional law, international arbitration, cyber law and data protection.",
    biography: "Rahul Kulshrestha is a multidisciplinary legal professional, researcher and educator based in New Delhi, with an academic background in law, technology, political science and international relations. He holds an LL.B. (First Division) from Dr. Bhimrao Ambedkar Law University, Jaipur, and a B.Tech. in Computer Science Engineering from A.P.J. Abdul Kalam Technical University, and has cleared the All India Bar Examination (AIBE). His legal interests span constitutional law, criminal law and civil procedure, international law and arbitration, and cyber law and data protection, and his ongoing research examines international arbitration, emerging technologies and data protection within the Indian legal framework. Having twice appeared in the UPSC Civil Services Mains Examination, he brings a thorough understanding of governance, public administration and constitutional principles, combining legal knowledge, technical proficiency and analytical thinking in his professional approach.",
    qualifications: [
      "LL.B. (2024, First Division) — Dr. Bhimrao Ambedkar Law University, Jaipur",
      "B.Tech. in Computer Science Engineering (2017) — A.P.J. Abdul Kalam Technical University",
      "All India Bar Examination (AIBE) — Qualified",
    ],
    practiceAreas: [
      "Constitutional Law",
      "Criminal Law and Civil Procedure",
      "International Law and Arbitration",
      "Cyber Law and Data Protection",
      "Legal Research and Analysis",
      "Legal Drafting and Documentation",
      "Governance and Public Policy",
      "AI-Assisted Legal Research",
    ],
    experience: "Experienced educator and mentor for Civil Services aspirants: History & International Relations Faculty at Forum IAS, Bangalore (2026 – present), under the Government of Karnataka Minority Education Development Programme; Current Affairs Faculty at Grace IAS Academy, Bangalore (2025 – 2026); Guest Lecturer in Political Science, Constitutional Studies and International Law at Women's PG College, Rajasthan (2021 – 2022); and UPSC Faculty at StudyIQ, New Delhi (2018 – 2021). He has also served as a Political Science and International Relations mentor in Kohima, Nagaland, and earlier worked as a Web Developer & Business Analyst at Crew Karma, Bangalore (2016 – 2017).",
  },
  {
    slug: "daisy-jain",
    name: "Daisy Jain",
    role: "Advocate",
    initials: "DJ",
    image: "/daisy-jain.jpg",
    allProfilesOnly: true,
    shortBio: "Practising advocate at the Sessions Court, Bani Park, Jaipur, focused on legal drafting, case analysis and litigation support.",
    biography: "Daisy Jain is a practising advocate based in Jaipur, Rajasthan, appearing at the Sessions Court, Bani Park, Jaipur. She holds an LL.B. from Dr. Bhimrao Ambedkar Law University, Jaipur, along with an M.A. and a B.A. from Government Girls College, Sawai Madhopur. Her work covers legal documentation, drafting, case analysis, evidence review and litigation support, including identifying legal issues, assisting in case preparation and drafting applications, notices and case summaries. She approaches every matter with diligence, attention to detail and a sound understanding of judicial procedure.",
    qualifications: [
      "LL.B. (2024) — Dr. Bhimrao Ambedkar Law University, Jaipur",
      "M.A. (2016) — Government Girls College, Sawai Madhopur",
      "B.A. (2014) — Government Girls College, Sawai Madhopur",
      "RS-CIT — Rajasthan State Certificate in Information Technology",
    ],
    practiceAreas: [
      "Legal Drafting and Documentation",
      "Case Analysis and Issue Identification",
      "Litigation and Case Preparation Support",
      "Evidence Review and Document Verification",
      "Court Procedures and Judicial Practice",
      "Legal Strategy Support",
    ],
    experience: "Practising advocate at the Sessions Court, Bani Park, Jaipur, managing case files, reviewing legal documents, drafting applications, notices and case summaries, and assisting in case preparation and legal strategy.",
  },
];

/** Advocates shown on the All Profiles page (/advocates) and in profile-page suggestions. */
export const listedAdvocates = advocates.filter((a) => !a.coCounselOnly && !a.mentor);

/** The firm's mentor, featured separately from the advocate listings. */
export const mentor = advocates.find((a) => a.mentor);

/** Advocates shown in the home-page / leadership grid. */
export const featuredAdvocates = listedAdvocates.filter((a) => !a.allProfilesOnly);

export const vision = "To become a trusted one-stop legal and business support firm that makes justice and professional services accessible and affordable for all.";
export const mission = "To provide qualified, ethical legal assistance; promote legal aid and awareness for underserved communities; explore technology-enabled dispute resolution; and deliver integrated support for startups, MSMEs, and institutions.";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/industries", label: "Industries & Clients" },
  { to: "/leadership", label: "Leadership" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export { Briefcase };

export function seo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}