
import React from 'react';
import { Briefcase, Brain, BarChart, Zap, Globe, Target, Layers, Database } from 'lucide-react';
import { CaseStudy, SkillGroup } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ai-compliance',
    company: 'TBM Systems',
    title: 'AI-Driven Compliance Scaling',
    category: 'AI Ops',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    shortDesc: 'Scaling medical networking with rigorous AI model compliance and automation.',
    problem: 'Scaling medical professional networking required rigorous AI model compliance that manual oversight couldn\'t match.',
    solutions: [
      { label: 'Fine-tuning AI models for specific system compliance' },
      { label: 'Increased human review' }
    ],
    choice: 'Trained and fine-tuned AI models to ensure automated system compliance and ROI demonstration.',
    metrics: [
      { label: 'Administrative Bottlenecks', value: 'Reduced' },
      { label: 'System Compliance', value: 'Automated' }
    ],
    workflow: [
      'Identified compliance gaps in manual review',
      'Configured AI model parameters for medical networking standards',
      'Iterative training of models on specific datasets',
      'Automated reporting for ROI validation'
    ],
    outcome: [
      'Proved ROI of automated systems to stakeholders',
      'Accelerated deal-striking through faster compliance validation',
      'Significantly reduced manual administrative overhead'
    ],
    lessons: 'Precision in AI fine-tuning is the difference between a functional tool and a business-critical system.'
  },
  {
    id: 'clean-core',
    company: 'Reckitt',
    title: 'The "Clean Core" Initiative',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=1200&auto=format&fit=crop',
    singleMessage: 'Scaling business intelligence requires a foundation of high-integrity data.',
    category: 'MasterData',
    shortDesc: 'Implementing productized governance for 500+ health product SKUs in France and Benelux.',
    problem: 'At Reckitt, the France and Benelux (FRBNL) sales teams were facing "data friction." Inconsistent SKU entries in SAP S/4HANA led to shipping errors, incorrect pricing, and delayed launches for a portfolio of 500+ SKUs. Every 1% data error led to hours of manual firefighting.',
    solutions: [
      { label: 'Manual Cleanup', pros: 'No system changes', cons: 'High recurring cost; errors return' },
      { label: 'Productized Governance', pros: 'Scalable; prevents errors at source', cons: 'Requires initial stakeholder buy-in' },
      { label: 'AI Data Validation', pros: 'Extremely fast', cons: 'Risk of false positives in medical compliance' }
    ],
    choice: 'Productized Governance. Implemented a standardized Master Data Governance (MDG) workflow to validate data at the point of entry within SAP.',
    metrics: [
      { label: 'SKU Data Integrity', value: '>99.8%' },
      { label: 'Request-to-Live Time', value: '-20%' },
      { label: 'Compliance Adherence', value: '100%' }
    ],
    workflow: [
      'User Research: Interviewed sales managers to identify "most painful" data fields (e.g., pricing units).',
      'System Configuration: Utilized SAP S/4HANA for precise data entry and validation.',
      'Process Mapping: Designed logic flows preventing SKU activation until all mandatory compliance fields were verified.'
    ],
    outcome: [
      'Successfully governed data for 500+ health product SKUs.',
      'Enabled seamless commercial execution across borders by ensuring accurate data.',
      'Built Power BI dashboards to track ongoing compliance and performance.'
    ],
    lessons: 'Data is a Product, not a chore. By building a governance model that actually solved shipping errors, I turned a technical requirement into a business value-add.'
  },
  {
    id: 'visibility-dashboard',
    company: 'Reckitt',
    title: 'Compliance Visibility Dashboard',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    singleMessage: 'Transparency is the key to cross-functional alignment and operational speed.',
    category: 'MasterData',
    shortDesc: 'Automating transparency to reduce status check culture and operational delays.',
    problem: 'There was a "black box" in the data request process. Stakeholders had no visibility into their SKU requests, leading to a "status check" culture and product launch delays.',
    solutions: [
      { label: 'Weekly Manual Reports', scalability: 'Low', cost: 'High effort', impact: 'Moderate (Delayed data)' },
      { label: 'Shared Excel Tracker', scalability: 'Moderate', cost: 'Low', impact: 'Low (Version issues)' },
      { label: 'Power BI Dashboard', scalability: 'High', cost: 'Low (Post-setup)', impact: 'High (Real-time, self-service)' }
    ],
    choice: 'Power BI Dashboard. Built a real-time, self-service transparency tool.',
    metrics: [
      { label: 'Status update inquiries', value: '-50%' },
      { label: 'Time-to-Visibility', value: '30 seconds' },
      { label: 'Manual Reporting Time', value: '-10 hrs/wk' }
    ],
    workflow: [
      'Defining Requirements: Interviewed requestors for KPIs they actually cared about (e.g., "Ready for Sale" date).',
      'Data Engineering: Extracted and cleaned data from SAP for the reporting layer.',
      'Iterative Design: Built the dashboard in sprints, gathering commercial team feedback for intuition.'
    ],
    outcome: [
      'The dashboard became the central "Single Source of Truth" for FRBNL master data discussions.',
      'Saved the team approximately 10 hours per week previously spent on manual data consolidation.',
      'Highlighted "repeat errors" from specific requestors, allowing for targeted training.'
    ],
    lessons: 'Solve for the user, not just the data. Stakeholders were anxious because they were in the dark; transparency as a service built trust.'
  },
  {
    id: 'stakeholder-enablement',
    company: 'Reckitt',
    title: 'The Stakeholder Enablement Program',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop',
    singleMessage: 'User empathy and structured education are the final steps in the product lifecycle.',
    category: 'Product Strategy',
    shortDesc: 'Scaling knowledge and empathy to reduce "First-Time Right" friction in data submission.',
    problem: 'Despite high-performing systems, input quality remained low. 40% of data requests were being sent back for correction, adding an average of 4 days to lead time.',
    solutions: [
      { label: 'Strict System Validation', scalability: 'High', effectiveness: 'Moderate', friction: 'High' },
      { label: 'Email Newsletters', scalability: 'High', effectiveness: 'Low', friction: 'Low' },
      { label: 'On-Demand Training & Guides', scalability: 'High', effectiveness: 'High', friction: 'Low' }
    ],
    choice: 'On-Demand Training & Guides. Created training materials as a product feature designed to improve First-Time Right submissions.',
    metrics: [
      { label: 'First-Time Right (FTR)', value: '>85%' },
      { label: 'Support Ticket Volume', value: '-30%' },
      { label: 'Core User Competency', value: '100%' }
    ],
    workflow: [
      'Gap Analysis: Audited rejected requests to find common fail points (e.g., missing tax indicators).',
      'Content Creation: Built specialized Power BI training dashboards simplifying complex SAP requirements.',
      'Interactive Workshops: Conducted localized training sessions to bridge technical and business goals.'
    ],
    outcome: [
      'The FTR rate significantly improved, allowing for processing 500+ SKUs with higher efficiency.',
      'Shifted the relationship between the data team and stakeholders from "Gatekeeper vs. User" to collaborative partners.',
      'Training materials became a permanent part of the onboarding process for new hires.'
    ],
    lessons: 'Empathy is a technical skill. A user’s "failure" to follow a process is often a failure of product design or its documentation.'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Systems',
    skills: ['SAP S4HANA', 'Salesforce', 'HubSpot']
  },
  {
    category: 'Product Thinking',
    skills: ['PMP Certified', 'BCG Strategy Consulting', 'Agile Execution', 'User Research', 'Data Analysis']
  },
  {
    category: 'Technical Stack',
    skills: ['AI Model Fine-tuning', 'SQL (via BI)', 'Zapier & Make Automation', 'Power BI & Tableau', 'KPI Frameworks']
  }
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/barnabas-michael/', icon: <Globe className="w-5 h-5" /> },
  { name: 'ResearchGate', url: 'https://www.researchgate.net/profile/Barnabas-Michael-2', icon: <Database className="w-5 h-5" /> },
  { name: 'Medium', url: 'https://medium.com/@barnee', icon: <Layers className="w-5 h-5" /> },
  { name: 'YouTube', url: 'https://www.youtube.com/@barnabas_michael', icon: <Zap className="w-5 h-5" /> }
];
