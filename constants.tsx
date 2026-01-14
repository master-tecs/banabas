import React from "react";
import {
  Briefcase,
  Brain,
  BarChart,
  Zap,
  Globe,
  Target,
  Layers,
  Database,
} from "lucide-react";
import { CaseStudy, SkillGroup } from "./types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ai-compliance",
    company: "TBM Systems",
    title: "AI-Driven Compliance Scaling",
    category: "AI Ops",
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    shortDesc:
      "Scaling medical networking with rigorous AI model compliance and automation.",
    problem:
      "Scaling medical professional networking required rigorous AI model compliance that manual oversight couldn't match.",
    solutions: [
      { label: "Fine-tuning AI models for specific system compliance" },
      { label: "Increased human review" },
    ],
    choice:
      "Trained and fine-tuned AI models to ensure automated system compliance and ROI demonstration.",
    metrics: [
      { label: "Administrative Bottlenecks", value: "Reduced" },
      { label: "System Compliance", value: "Automated" },
    ],
    workflow: [
      "Identified compliance gaps in manual review",
      "Configured AI model parameters for medical networking standards",
      "Iterative training of models on specific datasets",
      "Automated reporting for ROI validation",
    ],
    outcome: [
      "Proved ROI of automated systems to stakeholders",
      "Accelerated deal-striking through faster compliance validation",
      "Significantly reduced manual administrative overhead",
    ],
    lessons:
      "Precision in AI fine-tuning is the difference between a functional tool and a business-critical system.",
  },
  {
    id: "clean-core",
    company: "Reckitt",
    title: 'The "Clean Core" Initiative',
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=1200&auto=format&fit=crop",
    singleMessage:
      "Scaling business intelligence requires a foundation of high-integrity data.",
    category: "MasterData",
    shortDesc:
      "Implementing productized governance for 500+ health product SKUs in France and Benelux.",
    problem:
      'At Reckitt, the France and Benelux (FRBNL) sales teams were facing "data friction." Inconsistent SKU entries in SAP S/4HANA led to shipping errors, incorrect pricing, and delayed launches for a portfolio of 500+ SKUs. Every 1% data error led to hours of manual firefighting.',
    solutions: [
      {
        label: "Manual Cleanup",
        pros: "No system changes",
        cons: "High recurring cost; errors return",
      },
      {
        label: "Productized Governance",
        pros: "Scalable; prevents errors at source",
        cons: "Requires initial stakeholder buy-in",
      },
      {
        label: "AI Data Validation",
        pros: "Extremely fast",
        cons: "Risk of false positives in medical compliance",
      },
    ],
    choice:
      "Productized Governance. Implemented a standardized Master Data Governance (MDG) workflow to validate data at the point of entry within SAP.",
    metrics: [
      { label: "SKU Data Integrity", value: ">99.8%" },
      { label: "Request-to-Live Time", value: "-20%" },
      { label: "Compliance Adherence", value: "100%" },
    ],
    workflow: [
      'User Research: Interviewed sales managers to identify "most painful" data fields (e.g., pricing units).',
      "System Configuration: Utilized SAP S/4HANA for precise data entry and validation.",
      "Process Mapping: Designed logic flows preventing SKU activation until all mandatory compliance fields were verified.",
    ],
    outcome: [
      "Successfully governed data for 500+ health product SKUs.",
      "Enabled seamless commercial execution across borders by ensuring accurate data.",
      "Built Power BI dashboards to track ongoing compliance and performance.",
    ],
    lessons:
      "Data is a Product, not a chore. By building a governance model that actually solved shipping errors, I turned a technical requirement into a business value-add.",
  },
  {
    id: "visibility-dashboard",
    company: "Reckitt",
    title: "Compliance Visibility Dashboard",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    singleMessage:
      "Transparency is the key to cross-functional alignment and operational speed.",
    category: "MasterData",
    shortDesc:
      "Automating transparency to reduce status check culture and operational delays.",
    problem:
      'There was a "black box" in the data request process. Stakeholders had no visibility into their SKU requests, leading to a "status check" culture and product launch delays.',
    solutions: [
      {
        label: "Weekly Manual Reports",
        scalability: "Low",
        cost: "High effort",
        impact: "Moderate (Delayed data)",
      },
      {
        label: "Shared Excel Tracker",
        scalability: "Moderate",
        cost: "Low",
        impact: "Low (Version issues)",
      },
      {
        label: "Power BI Dashboard",
        scalability: "High",
        cost: "Low (Post-setup)",
        impact: "High (Real-time, self-service)",
      },
    ],
    choice:
      "Power BI Dashboard. Built a real-time, self-service transparency tool.",
    metrics: [
      { label: "Status update inquiries", value: "-50%" },
      { label: "Time-to-Visibility", value: "30 seconds" },
      { label: "Manual Reporting Time", value: "-10 hrs/wk" },
    ],
    workflow: [
      'Defining Requirements: Interviewed requestors for KPIs they actually cared about (e.g., "Ready for Sale" date).',
      "Data Engineering: Extracted and cleaned data from SAP for the reporting layer.",
      "Iterative Design: Built the dashboard in sprints, gathering commercial team feedback for intuition.",
    ],
    outcome: [
      'The dashboard became the central "Single Source of Truth" for FRBNL master data discussions.',
      "Saved the team approximately 10 hours per week previously spent on manual data consolidation.",
      'Highlighted "repeat errors" from specific requestors, allowing for targeted training.',
    ],
    lessons:
      "Solve for the user, not just the data. Stakeholders were anxious because they were in the dark; transparency as a service built trust.",
  },
  {
    id: "stakeholder-enablement",
    company: "Reckitt",
    title: "The Stakeholder Enablement Program",
    imageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
    singleMessage:
      "User empathy and structured education are the final steps in the product lifecycle.",
    category: "Product Strategy",
    shortDesc:
      'Scaling knowledge and empathy to reduce "First-Time Right" friction in data submission.',
    problem:
      "Despite high-performing systems, input quality remained low. 40% of data requests were being sent back for correction, adding an average of 4 days to lead time.",
    solutions: [
      {
        label: "Strict System Validation",
        scalability: "High",
        effectiveness: "Moderate",
        friction: "High",
      },
      {
        label: "Email Newsletters",
        scalability: "High",
        effectiveness: "Low",
        friction: "Low",
      },
      {
        label: "On-Demand Training & Guides",
        scalability: "High",
        effectiveness: "High",
        friction: "Low",
      },
    ],
    choice:
      "On-Demand Training & Guides. Created training materials as a product feature designed to improve First-Time Right submissions.",
    metrics: [
      { label: "First-Time Right (FTR)", value: ">85%" },
      { label: "Support Ticket Volume", value: "-30%" },
      { label: "Core User Competency", value: "100%" },
    ],
    workflow: [
      "Gap Analysis: Audited rejected requests to find common fail points (e.g., missing tax indicators).",
      "Content Creation: Built specialized Power BI training dashboards simplifying complex SAP requirements.",
      "Interactive Workshops: Conducted localized training sessions to bridge technical and business goals.",
    ],
    outcome: [
      "The FTR rate significantly improved, allowing for processing 500+ SKUs with higher efficiency.",
      'Shifted the relationship between the data team and stakeholders from "Gatekeeper vs. User" to collaborative partners.',
      "Training materials became a permanent part of the onboarding process for new hires.",
    ],
    lessons:
      'Empathy is a technical skill. A user\'s "failure" to follow a process is often a failure of product design or its documentation.',
  },
  {
    id: "school-abroad-ai",
    company: "School Abroad",
    title: "AI-Powered Consultation Ecosystem",
    category: "AI Ops",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    singleMessage:
      "Speed is a feature in the study abroad industry—AI builds trust through instant, accurate responses.",
    shortDesc:
      "Transforming lead fatigue into automated qualification through intelligent conversational AI that segments and routes students.",
    problem:
      'School Abroad faced a "Lead Fatigue" crisis. The team was manually answering the same basic questions (e.g., "How much for a German blocked account?") for thousands of unqualified leads. This manual bottleneck meant that high-value students—those ready to pay and fly—were waiting days for a response, leading to high churn and a low conversion rate from inquiry to enrollment.',
    solutions: [
      {
        label: "Standard Web Forms",
        pros: "Simple to implement",
        cons: "Too static; didn't handle nuances of different country requirements (France vs. Malta); high abandonment rates",
      },
      {
        label: "Live Chat Support",
        pros: "Personal touch",
        cons: "Required 24/7 human presence; not cost-effective",
      },
      {
        label: "AI-Driven Conversational Ecosystem",
        pros: 'Intelligent agent simulating "first-round interview"; real-time document verification; automatic lead segmentation',
        cons: "Requires careful edge case management",
      },
    ],
    choice:
      'AI-Driven Conversational Ecosystem. An intelligent agent that could simulate a "first-round interview," verify documents in real-time, and segment leads automatically based on their financial and academic profiles.',
    metrics: [
      { label: "MQL to SQL Conversion", value: "Increased" },
      { label: "Lead Response Time", value: "<10 seconds" },
      { label: "Consultant Efficiency", value: "-50% discovery time" },
      { label: "Customer Acquisition Cost", value: "Reduced" },
    ],
    workflow: [
      "Logic Mapping: Translated complex visa and financial requirements for 5+ countries into decision-tree logic for the AI.",
      'Archetype Segmentation: Built "User Archetypes" (The Dreamer, The Planner, The Urgent Seeker) into the AI\'s prompt engineering, allowing it to switch its "sales tone" based on how a student answered initial questions.',
      'Financial Gatekeeping: Programmed the AI to cross-reference a user\'s declared "Sponsorship/Savings" against the specific legal minimums of their destination country, providing immediate "Eligibility Scores."',
    ],
    outcome: [
      'The "VIP" Filter: Created a seamless hand-off where the AI identified "Tier 1" leads and booked them directly into consultants\' calendars, while "Tier 3" leads were funneled to automated self-help resources.',
      'Revenue Optimization: Integrated upsell triggers for premium services (like the "Germany Specialist" or "Accommodation Search") directly into the AI conversation flow.',
      "Data-Driven Insights: Gained a dashboard showing exactly where students were dropping off in the funnel, allowing us to adjust our service pricing and messaging in real-time.",
    ],
    lessons:
      'AI as a "Confidence Builder": For students, a fast, accurate AI response built more trust than a slow human response. Speed is a feature in the study abroad industry. Edge Case Management: While AI handles 80% of queries, the "Product Manager" must obsess over the 20% "Edge Cases" (unique visa situations) to ensure the system doesn\'t provide incorrect legal advice. Friction is a Filter: Sometimes, adding a "hard" question in an AI flow (like asking for proof of funds) is a good thing—it preserves your human team\'s energy for the most serious clients.',
  },
  {
    id: "school-abroad-intelligence",
    company: "School Abroad",
    title: "Global Market Intelligence & Service Strategy",
    category: "Product Strategy",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    singleMessage:
      "Hyper-localization is a product feature—in global consulting, a generic solution is no solution at all.",
    shortDesc:
      'Productizing deep internal knowledge into high-margin "Specialist Packages" for in-demand destinations, transforming generic consulting into value-based execution.',
    problem:
      'The business was struggling with a "scattergun" approach to international education consulting. We had inquiries from students interested in dozens of countries, but our service offerings were generic and failed to account for the unique legal, financial, and procedural hurdles of specific destinations. This lack of specialization led to a high volume of generic inquiries that were difficult to convert because the "product" (the consultation) didn\'t provide enough specific value to solve a student\'s actual pain points in a particular region.',
    solutions: [
      {
        label: 'The "Agency" Model',
        pros: "Fast to set up",
        cons: "Would have diluted our brand; significantly reduced profit margins",
      },
      {
        label: "Automated Information Portals",
        pros: "Scalable information delivery",
        cons: 'Information alone doesn\'t solve the "execution" problem students face (e.g., actually opening a blocked account)',
      },
      {
        label: 'The "Specialist Hub" Strategy',
        pros: "Productized deepest internal knowledge into high-margin packages; differentiated from generic competitors",
        cons: "Requires deep domain expertise per region",
      },
    ],
    choice:
      'The "Specialist Hub" Strategy. Productizing our deepest internal knowledge into high-margin "Specialist Packages" for the most in-demand destinations like France, Germany, and the Netherlands.',
    metrics: [
      { label: "Conversion Rate by Region", value: "Transformed" },
      { label: "Average Order Value (AOV)", value: "$320 (vs. flat fee)" },
      {
        label: "Student Success (Visa Approval) Rate",
        value: "Higher compliance",
      },
    ],
    workflow: [
      'Regional Intelligence Mapping: Categorized service regions (Western, Southern, Northern, Eastern Europe, North America, and Oceania) based on unique advantages like "Low Tuition" or "Post-Study Work Pathways".',
      'Service Productization: Designed specific "Specialist Packages" for key countries. For example, the France Specialist Package ($290) included mandatory Campus France guidance, Prefecture appointments, and CAF housing allowance support.',
      'Local Office Integration: Leveraged our physical office in France to offer unique "Arrival Support" products that competitors couldn\'t match, such as direct bank account assistance.',
      'Educational Content Strategy: Developed guides like "The Comprehensive Guide to US Scholarships for Nigerian Students" to act as top-of-funnel lead magnets that fed into our premium strategy.',
    ],
    outcome: [
      'Product-Market Fit: Successfully transitioned from "selling advice" to "selling a pathway," which resonated deeply with our target student archetypes.',
      'New Revenue Streams: Successfully launched high-value add-ons like "Rush Processing" ($50) and "SOP/CV Polish" ($50) triggered by specific user needs in the market intelligence funnel.',
      'Market Dominance: By offering "Specialist" labels (e.g., "Netherlands Advantage Package"), we differentiated ourselves from generic competitors and built a reputation for being the go-to authority for specific European corridors.',
    ],
    lessons:
      "Hyper-Localization is a Product Feature: In global consulting, a generic solution is no solution at all. Students don't want \"study abroad advice\"; they want someone who knows exactly how to open a bank account in Paris. Information has a Ceiling, Execution has none: You can't charge a premium for information that's on Google, but you can charge a premium for the guaranteed execution of a complex process. Segmentation is Strategy: By segmenting countries into tiers (e.g., Group 1: Higher Living Costs vs. Group 3: Lower Living Costs), we could tailor our sales pitches to match the financial realities of our students, leading to much higher trust and conversion.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "AI & Product Operations",
    skills: [
      "Prompt Engineering",
      "LLM Logic Mapping",
      "AI Conversational Funnel Design",
      "No-code/Low-code Automation",
      "Zapier/Make",
      "CRM Logic Integration",
      "Agile/Scrum (PSPO II)",
      "PRD Writing",
      "Roadmap Prioritization",
    ],
  },
  {
    category: "Data & Intelligence",
    skills: [
      "Power BI (Advanced)",
      "Google Analytics 4",
      "Master Data Management (MDM)",
      "Market Intelligence",
      "Business Case Modeling",
      "Pricing Strategy",
      "Cross-Cultural User Research",
    ],
  },
  {
    category: "Compliance",
    skills: [
      "SLA Architecture",
      "Service Standards",
      "MSA Alignment",
      "Contractual Strategy",
      "Data Integrity (GDPR)",
      "Automated Risk Auditing",
    ],
  },
];

export const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/barnabas-michael/",
    icon: <Globe className="w-5 h-5" />,
  },
  {
    name: "ResearchGate",
    url: "https://www.researchgate.net/profile/Barnabas-Michael-2",
    icon: <Database className="w-5 h-5" />,
  },
  {
    name: "Medium",
    url: "https://medium.com/@barnee",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@barnabas_michael",
    icon: <Zap className="w-5 h-5" />,
  },
];
