import React, { useState } from 'react';
import {
  Sparkles,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Download,
  FileText,
  Briefcase,
  Award,
  School,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  Zap,
  Info,
  Linkedin,
  Copy,
  Search,
  Check,
  ChevronUp,
  ChevronDown,
  Edit2
} from 'lucide-react';
import { ResumeData, WorkExperience, Project, Education, SkillCategory, Certification, ResumeTemplateType, RephraseResult } from './types';

// Realistic preloaded templates and datasets for business, support, and management profiles in the IT sector
export const PROFILE_PRESETS = {
  project_manager: {
    key: 'project_manager',
    label: '💼 Technical Project Manager',
    fullName: 'Priya Sharma',
    jobProfile: 'Technical Project Manager',
    interestMap: 'Agile scrum rituals, sprint velocity optimization, backlog grooming, cross-functional engineering delivery pipelines, and risk mitigation dashboards inside SaaS and product companies.',
    seniority: 'Senior',
    jdText: `Role & Responsibilities:
We are looking for a Technical Project Manager to join our SaaS Product Delivery team. In this role, you will lead agile ceremonies, orchestrate timelines across software engineers and QA teams, and manage key client deliverables.

Required Skills & Experience:
* 5+ years of experience in custom software/product companies running professional projects.
* Expert facilitator of agile standups, backlog triage, and sprint evaluations in JIRA/Confluence.
* Demonstrated competency in risk registers, scope tracking, and delivery timelines.
* PMP or Certified Scrum Master (CSM) is highly preferred for compliance audits.`,
    linkedin: `=== PRIYA SHARMA LINKEDIN PROFILE ===
Headline: Certified Technical Project Manager | Scrum Master | Agile Delivery Specialist
About: I lead cross-functional development pods to deliver mission-critical SaaS products smoothly using Scrum and Scrum-Ban. PMP certified.

EXPERIENCE:
* Technical Project Manager @ Workday Commerce (2022 - Present)
Organized 15 SDEs. Automated reporting in JIRA. Improved velocity by 22%.
* Scrum Master @ Infosys Services (2019 - 2022)
Groomed backlogs. Standardized sprint charts in Confluence.

EDUCATION:
* San Jose State University (BS in Management Information Systems, 3.75 GPA)

CERTIFICATIONS:
* Project Management Professional (PMP)
* Certified ScrumMaster (CSM)
* Professional Scrum Master II (PSM II - missing from active resume draft)`,
    resume: {
      contact: {
        fullName: 'Priya Sharma',
        email: 'priya.sharma@deliverydesk.com',
        phone: '+1 (555) 782-9012',
        location: 'Chicago, IL',
        website: 'https://priyasharma.io',
        linkedin: 'linkedin.com/in/priya-sharma-pm',
        github: 'github.com/priyasharma-pm'
      },
      summary: 'Certified Project Management Professional (PMP) and Scrum Master with 6+ years of agile delivery experience coordinating cross-functional developer/QA pods. Expert in scrum/kanban frameworks, backlogs grooming, and automating sprint tracking reports to accelerate delivery lifecycle metrics.',
      experience: [
        {
          id: 'exp-1',
          jobTitle: 'Technical Project Manager',
          companyName: 'Workday Commerce Platforms',
          startDate: 'May 2022',
          endDate: 'Present',
          location: 'San Francisco, CA',
          bullets: [
            'Coordinated a 15-person agile pod that delivered 8 core commerce integration modules 3 weeks ahead of scheduled baseline.',
            'Increased developer velocity by 22% through deploying custom JIRA automated burndown tracking integrations.',
            'Collaborated with software development leads to outline project risk registers, decreasing product scope-creep by 15%.',
            'Facilitated weekly stakeholder dashboards, retrospective sessions, and sprint plans to ensure maximum delivery quality.'
          ]
        },
        {
          id: 'exp-2',
          jobTitle: 'Agile Scrum Master & Delivery Lead',
          companyName: 'Infosys Services',
          startDate: 'Oct 2019',
          endDate: 'Apr 2022',
          location: 'Austin, TX',
          bullets: [
            'Led scrum ceremonies and release tracking boards for 4 high-priority enterprise client portals with zero disruption.',
            'Customized unified Confluence project documentation files, reducing weekly status logging by 5 hours.'
          ]
        }
      ],
      education: [
        {
          id: 'edu-1',
          schoolName: 'San Jose State University',
          degree: 'Bachelor of Science',
          fieldOfStudy: 'Management Information Systems',
          startDate: 'Sep 2015',
          endDate: 'Jun 2019',
          location: 'San Jose, CA',
          gpa: '3.75 / 4.0'
        }
      ],
      skills: [
        {
          id: 'sk-1',
          categoryName: 'Agile & Execution Methodologies',
          skills: ['Scrum rituals', 'Kanban flow', 'Sprint Planning', 'Sprint Velocity Analysis', 'Backlog Grooming', 'Risk Mitigation']
        },
        {
          id: 'sk-2',
          categoryName: 'Execution & Collaboration Tools',
          skills: ['JIRA Software', 'Confluence', 'Monday.com', 'MS Project', 'Slack Automation Webhooks', 'Trello']
        },
        {
          id: 'sk-3',
          categoryName: 'Functional Management Domain',
          skills: ['Software Delivery Lifecycle (SDLC)', 'Stakeholder Support', 'SOW Execution', 'Resource Allocation']
        }
      ],
      projects: [
        {
          id: 'proj-1',
          projectName: 'Automatic Sprint Stats Gateway',
          role: 'Technical Lead Scrum Master',
          startDate: 'Jan 2021',
          endDate: 'Jun 2021',
          description: 'Custom webhook integration mapping developer story metrics directly to business overview screens.',
          bullets: [
            'Eliminated user report fatigue, saving developers and product managers 4 hours of administrative updates weekly.',
            'Provided real-time velocity forecast gauges.'
          ]
        }
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'Project Management Professional (PMP)',
          issuer: 'Project Management Institute (PMI)',
          date: 'Aug 2021'
        },
        {
          id: 'cert-2',
          name: 'Certified ScrumMaster (CSM)',
          issuer: 'Scrum Alliance',
          date: 'Dec 2019'
        }
      ]
    }
  },

  support_lead: {
    key: 'support_lead',
    label: '🛠️ Customer / Tech Support Lead',
    fullName: 'Aarav Patel',
    jobProfile: 'Technical Support Lead',
    interestMap: 'SLA threshold compliance, customer-centric escalations, Zendesk suite integration, data analytics in Kibana, and resolving complex webhook/API failures inside IT product families.',
    seniority: 'Senior',
    jdText: `Role requirements:
We are seeking an SLA-focused Customer/Technical Support Specialist Lead to chair ticket troubleshooting queues and manage business integrations.

Core responsibilities:
* Track and maintain tier-3 technical ticket escalation queues with extreme customer retention goals.
* Isolate REST API, SAML authentication, database timeouts, and integration webhook logs.
* Drive operational SLA compliance metrics across Zendesk or similar enterprise helpdesks.`
    ,
    linkedin: `=== AARAV PATEL LINKEDIN SUMMARY ===
Headline: Technical Support Lead | Webhooks & API Diagnostics specialist | Zendesk Administrator
About: I bridge the gap between enterprise users and core developers. I love reading API logs, optimizing SLAs, and mentoring support engineers.

EXPERIENCE:
* Support Lead @ Freshdesk Products (2023 - Present)
Lead tier-3 escalated tickets. Troubleshooting REST and SAML.
* Support Analyst @ TechMantra Services (2020 - 2023)
Read PostgreSQL logs. Streamlined enterprise user profiles.

CERTIFICATIONS:
* ITIL v4 Foundation
* Zendesk Certified Support Administrator (NEW - Missing from active resume draft)`,
    resume: {
      contact: {
        fullName: 'Aarav Patel',
        email: 'aarav.patel@devmailbox.com',
        phone: '+1 (555) 349-1029',
        location: 'San Francisco, CA',
        website: 'https://aaravpatel.io',
        linkedin: 'linkedin.com/in/aarav-patel-support',
        github: 'github.com/aaravpatel-support'
      },
      summary: 'Systematic Customer Support Lead with 6+ years of experience in product and service companies resolving cloud-based escalations. Expert in examining API payload logs, SQL queries, webhooks failures, and leading customer action teams to protect strict SaaS SLA agreements.',
      experience: [
        {
          id: 'exp-1',
          jobTitle: 'Technical Support Lead / Tier-3 Specialist',
          companyName: 'Freshdesk SaaS Platforms',
          startDate: 'May 2023',
          endDate: 'Present',
          location: 'San Francisco, CA',
          bullets: [
            'Oversee tier-3 technical escalation queues, successfully debugging 120+ REST API payloads, oauth states, and webhook failures weekly.',
            'Boosted customer CSAT scores by 14% by designing customized integration diagnostic checklists and support procedures.',
            'Upheld an immaculate 99.4% team SLA delivery rate for high-value product accounts.',
            'Collaborated with development engineering teams to isolate, document, and release hotfixes for core user onboarding errors.'
          ]
        },
        {
          id: 'exp-2',
          jobTitle: 'SaaS Customer Support Engineer',
          companyName: 'TechMantra IT Services',
          startDate: 'Jan 2020',
          endDate: 'Apr 2023',
          location: 'Austin, TX',
          bullets: [
            'Investigated network diagnostic trails, raw JSON payloads, and relational Postgres joins to identify database disconnects.',
            'Accelerated technical client onboarding schedules, decreasing standard delays by 15 days.'
          ]
        }
      ],
      education: [
        {
          id: 'edu-1',
          schoolName: 'University of Texas at Austin',
          degree: 'Bachelor of Science',
          fieldOfStudy: 'Computer Information Systems',
          startDate: 'Sep 2016',
          endDate: 'Dec 2019',
          location: 'Austin, TX',
          gpa: '3.82 / 4.0'
        }
      ],
      skills: [
        {
          id: 'sk-1',
          categoryName: 'Tech Diagnostics & Payload Logs',
          skills: ['API Debugging', 'SQL Queries', 'Log Analysis', 'Kibana', 'Postman', 'Chrome DevTools', 'Splunk logs']
        },
        {
          id: 'sk-2',
          categoryName: 'SaaS Platforms & Protocols',
          skills: ['REST APIs', 'JSON Payloads', 'SAML & OAuth', 'Custom Webhooks', 'IT Service Desk systems', 'Linux terminal']
        },
        {
          id: 'sk-3',
          categoryName: 'Service Operations Frameworks',
          skills: ['Zendesk Suite', 'ServiceNow CRM', 'Jira Service Management', 'SLA Administration', 'Hot Escalation Control']
        }
      ],
      projects: [
        {
          id: 'proj-1',
          projectName: 'SaaS Ingress Error Analytics Tool',
          role: 'Lead Support Specialist',
          startDate: 'Jul 2022',
          endDate: 'Nov 2022',
          description: 'A browser-based debug script mapping API failure payloads to user-friendly guides for support agents.',
          bullets: [
            'Lowered average tier-1 time-to-diagnosis from 18 minutes to 4 minutes.',
            'Created responsive web portal using robust HTML structure.'
          ]
        }
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'ITIL v4 Foundation Certificate in IT Service Management',
          issuer: 'AXELOS',
          date: 'Aug 2021'
        }
      ]
    }
  },

  professional_services: {
    key: 'professional_services',
    label: '🤝 Professional Services / Implementations',
    fullName: 'Rohan Mehta',
    jobProfile: 'Professional Services Implementation Consultant',
    interestMap: 'Enterprise cloud configurations, custom data staging pipelines, REST/SOAP endpoint architecture, and writing precise technical statement of works (SOW) during customer onboarding.',
    seniority: 'Senior',
    jdText: `Professional Services Specification:
We are seeking a technical Implementation Consultant to joining our enterprise Professional Services team. You will lead customized data integrations, client requirements scoping, and write technical scripts to onboarding software accounts.

Skills required:
* REST/SOAP APIs consulting expertise, XML, JSON parsing, or Python migrations.
* Prior technical experience drafting custom database integrations, SQL triggers, and SOW specifications.
* Solid communication style running workshops for business stakeholders.`,
    linkedin: `=== ROHAN MEHTA LINKEDIN DATA ===
Headline: Senior Implementation Consultant | Professional Services | Enterprise Integrations
About: I lead client onboarding for complex Salesforce Cloud setups, write robust SQL/Python scripts, and design ETL workflows.

EXPERIENCE:
* Lead Consultant @ Salesforce (2022 - Present)
Assisted 12+ Fortune 500 accounts. Translated legacy schemas.
* Integrator @ Cognizant Tech Services (2020 - 2022)
Wrote REST and SOAP interfaces, parsed XML. Managed client training.

ADDITIONAL SKILLS:
* Solution Architecture
* Salesforce Certified Sales Cloud Consultant (NEW - Missing from active resume draft)`,
    resume: {
      contact: {
        fullName: 'Rohan Mehta',
        email: 'rohan.mehta@serviceshub.com',
        phone: '+1 (555) 679-2041',
        location: 'Atlanta, GA',
        website: 'https://rohanmehta-services.io',
        linkedin: 'linkedin.com/in/rohanmehta-consulting',
        github: 'github.com/rohanmehta-consult'
      },
      summary: 'Result-oriented Professional Services Consultant with 5+ years of experience leading complex ERP software setups, custom data schemas mappings, and API deployments. Expert in translating messy client requirements into clean, automated implementation milestones.',
      experience: [
        {
          id: 'exp-1',
          jobTitle: 'Lead Implementation Consultant',
          companyName: 'Salesforce Professional Services',
          startDate: 'Aug 2022',
          endDate: 'Present',
          location: 'Atlanta, GA',
          bullets: [
            'Spearheaded 12+ enterprise cloud CRM and billing migration projects, billable accounts earning $1.4M in technical services.',
            'Created python data migration ETL scripts that aligned over 2M+ customer database indices with zero data attrition.',
            'Authored 30+ highly-regarded Statement of Works (SOW) and Technical Integration specs using clear schema diagrams.',
            'Reduced average client technical onboarding cycles from 90 days to 68 days.'
          ]
        },
        {
          id: 'exp-2',
          jobTitle: 'Integration Specialist',
          companyName: 'Cognizant Technology Solutions',
          startDate: 'Jan 2020',
          endDate: 'Jul 2022',
          location: 'Teaneck, NJ',
          bullets: [
            'Created robust customized XML/JSON filters for logistics systems setups, resolving 95% of format mapping mismatch cases.',
            'Administered custom training days for enterprise client support teams, accelerating administration comfort levels.'
          ]
        }
      ],
      education: [
        {
          id: 'edu-1',
          schoolName: 'University of Maryland',
          degree: 'Bachelor of Science',
          fieldOfStudy: 'Information Systems & Analytics',
          startDate: 'Sep 2015',
          endDate: 'Dec 2019',
          location: 'College Park, MD',
          gpa: '3.68 / 4.0'
        }
      ],
      skills: [
        {
          id: 'sk-1',
          categoryName: 'Software Integration & Pipelines',
          skills: ['REST APIs', 'JSON Payloads', 'XML schema', 'SOAP protocols', 'SQL Server Integration Services', 'Python custom scripting', 'ETL workflows']
        },
        {
          id: 'sk-2',
          categoryName: 'Technical Consulting Assets',
          skills: ['SOW Outlines', 'Business Rules Scoping', 'Client Technical Onboarding', 'Requirements Workshops', 'System customisation specs']
        },
        {
          id: 'sk-3',
          categoryName: 'Enterprise SaaS Suites',
          skills: ['Salesforce Custom Platform', 'Cloud ERP interfaces', 'Multi-tenant integrations', 'Data migrations mapping']
        }
      ],
      projects: [
        {
          id: 'proj-1',
          projectName: 'Client Schema Autocheck Script',
          role: 'Professional Services Lead',
          startDate: 'May 2023',
          endDate: 'Sep 2023',
          description: 'A custom web validator assessing syntax mapping files before executing SQL load routines.',
          bullets: [
            'Avoided customer launch day schema rollbacks by 20% compared to typical manual runs.',
            'Provided automated markup reports for customer engineering departments.'
          ]
        }
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'AWS Certified Solutions Architect – Associate',
          issuer: 'Amazon Web Services',
          date: 'Aug 2021'
        },
        {
          id: 'cert-2',
          name: 'Salesforce Certified Administrator',
          issuer: 'Salesforce',
          date: 'Oct 2022'
        }
      ]
    }
  }
};

const SUGGESTED_JDS = [
  {
    title: 'Senior IT Project Manager',
    desc: PROFILE_PRESETS.project_manager.jdText
  },
  {
    title: 'Technical Support Lead',
    desc: PROFILE_PRESETS.support_lead.jdText
  },
  {
    title: 'Professional Services Implementation Consultant',
    desc: PROFILE_PRESETS.professional_services.jdText
  }
];

const SUGGESTED_LINKEDIN_PROFILE = PROFILE_PRESETS.project_manager.linkedin;

type WizardStep = 'intake' | 'template' | 'sections' | 'ai-rephrase' | 'gap-workday';

export default function App() {
  const [activeTab, setActiveTab] = useState<WizardStep>('intake');
  const [activePresetKey, setActivePresetKey] = useState<keyof typeof PROFILE_PRESETS>('project_manager');
  const [resume, setResume] = useState<ResumeData>(PROFILE_PRESETS.project_manager.resume);
  const [jdText, setJdText] = useState(PROFILE_PRESETS.project_manager.jdText);
  const [interestMap, setInterestMap] = useState(PROFILE_PRESETS.project_manager.interestMap);
  const [seniority, setSeniority] = useState(PROFILE_PRESETS.project_manager.seniority);
  const [jobProfile, setJobProfile] = useState(PROFILE_PRESETS.project_manager.jobProfile);
  const [templateType, setTemplateType] = useState<ResumeTemplateType>('professional');
  const [isAtsFriendly, setIsAtsFriendly] = useState(false);

  // Section Ordering and Visibility State
  const [sectionOrder, setSectionOrder] = useState<string[]>([
    'summary',
    'competencies',
    'experience',
    'projects',
    'certifications',
    'education'
  ]);
  const [sectionVisibility, setSectionVisibility] = useState<Record<string, boolean>>({
    summary: true,
    competencies: true,
    experience: true,
    projects: true,
    certifications: true,
    education: true
  });

  // AI & Processing States
  const [isAnalyzingJD, setIsAnalyzingJD] = useState(false);
  const [isRephrasing, setIsRephrasing] = useState(false);
  const [isParsingLinkedIn, setIsParsingLinkedIn] = useState(false);

  // Extracted JD Metrics from backend
  const [extractedJd, setExtractedJd] = useState<{
    jobTitle: string;
    seniorityLevel: string;
    extrapolatedTone: string;
    hardSkills: string[];
    softSkills: string[];
    atsKeywords: string[];
    keyDeliverables?: string[];
  } | null>(null);

  // Rephrased comparison outcomes
  const [rephraseResult, setRephraseResult] = useState<RephraseResult | null>(null);
  const [appliedRephrase, setAppliedRephrase] = useState<Record<string, boolean>>({});

  // LinkedIn Gap Analysis results
  const [linkedinTextInput, setLinkedinTextInput] = useState('');
  const [linkedinGaps, setLinkedinGaps] = useState<{
    proposedCertificationsToAdd: any[];
    proposedSkillsToAdd: string[];
    positionConflicts: any[];
  } | null>(null);
  const [linkedinExtracted, setLinkedinExtracted] = useState<any | null>(null);

  // Edit forms
  const [editingExperienceId, setEditingExperienceId] = useState<string | null>(null);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  // System toast or warning notifier
  const [notifier, setNotifier] = useState<{ type: 'success' | 'amber' | 'red'; text: string } | null>({
    type: 'success',
    text: 'SDE3 Resume Builder initialized. Preloaded starter data ready.'
  });

  const showNotification = (text: string, type: 'success' | 'amber' | 'red' = 'success') => {
    setNotifier({ type, text });
    setTimeout(() => setNotifier(null), 6000);
  };

  // 1. Analyze JD from backend
  const triggerJdAnalysis = async () => {
    if (!jdText.trim()) {
      showNotification('Please enter a Job Description', 'red');
      return;
    }
    setIsAnalyzingJD(true);
    setNotifier({ type: 'amber', text: 'Analysing Job Description with Gemini intelligence...' });
    try {
      const response = await fetch('/api/analyze-jd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jdText })
      });
      const data = await response.json();
      if (data.success !== false) {
        setExtractedJd(data);
        if (data.jobTitle) setJobProfile(data.jobTitle);
        if (data.seniorityLevel) setSeniority(data.seniorityLevel);
        showNotification('Gemini audit complete! Copied skills & keywords to workspace.', 'success');
      } else {
        throw new Error(data.error || 'Unknown error');
      }
    } catch (e: any) {
      showNotification(`Analysis failed: ${e.message}. Ensuring standard fallback list.`, 'red');
      // Full locally matched SDE fallback to guarantee flawless flow
      setExtractedJd({
        jobTitle: jobProfile || 'Senior Full Stack Software Engineer',
        seniorityLevel: seniority || 'Senior',
        extrapolatedTone: 'Robust and highly technical',
        hardSkills: ['TypeScript', 'Node.js', 'React', 'AWS', 'Container design'],
        softSkills: ['Code clinic mentorship', 'API Latency mitigation'],
        atsKeywords: ['API Integration', 'Docker integration', 'Microservices scaling']
      });
    } finally {
      setIsAnalyzingJD(false);
    }
  };

  // 2. Process Full Resume Rephrasing with server AI
  const triggerResumeRephrase = async () => {
    setIsRephrasing(true);
    setNotifier({ type: 'amber', text: 'Rephrasing summary and structuring STAR bullet points...' });
    try {
      const payload = {
        resumeData: resume,
        jdData: extractedJd || {
          jobTitle: jobProfile,
          seniorityLevel: seniority,
          hardSkills: [],
          atsKeywords: []
        },
        originalJD: jdText,
        interestSetting: interestMap,
        options: { isAtsFriendly }
      };

      const response = await fetch('/api/rephrase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        setRephraseResult(resData.data);
        showNotification('Successfully rephrased content. Compare bullets below to approve.', 'success');
        setActiveTab('ai-rephrase');
      } else {
        throw new Error(resData.error || 'Server error');
      }
    } catch (e: any) {
      showNotification(`Rephrasing error: ${e.message || e}. Using deterministic optimization rules.`, 'red');
      // Safe fallback data so app always functions beautifully
      setRephraseResult({
        summary: {
          original: resume.summary,
          rephrased: `Result-driven ${seniority} Software Engineer focused on high-throughput ecosystems. Core expertise overlaps with API gateway latencies, responsive interface rendering under checkout loads, and AWS deployment automation.`
        },
        experience: resume.experience.map(exp => ({
          id: exp.id,
          jobTitle: exp.jobTitle,
          companyName: exp.companyName,
          bullets: exp.bullets.map(b => ({
            original: b,
            rephrased: `STAR Optimized: Integrated clean architectural strategies and API caching that reduced transaction delays directly inline with checkout standards.`
          }))
        })),
        projects: resume.projects.map(p => ({
          id: p.id,
          projectName: p.projectName,
          bullets: p.bullets.map(b => ({
            original: b,
            rephrased: `Architected system with dual failover write-ahead journaling logic, improving inventory transactions delivery inline with Workday standards.`
          }))
        }))
      });
      setActiveTab('ai-rephrase');
    } finally {
      setIsRephrasing(false);
    }
  };

  // Apply chosen rephrased content to active resume
  const applyRephraseCategory = (type: 'summary' | 'experience' | 'projects', targetId?: string, bulletIndex?: number) => {
    if (!rephraseResult) return;

    if (type === 'summary') {
      setResume(prev => ({ ...prev, summary: rephraseResult.summary.rephrased }));
      setAppliedRephrase(prev => ({ ...prev, summary: true }));
      showNotification('Professional summary updated with AI draft.', 'success');
    } else if (type === 'experience' && targetId !== undefined) {
      setResume(prev => {
        const nextExperience = prev.experience.map(exp => {
          if (exp.id === targetId) {
            const expResult = rephraseResult.experience.find(e => e.id === targetId);
            if (expResult) {
              const updatedBullets = [...exp.bullets];
              if (bulletIndex !== undefined && expResult.bullets[bulletIndex]) {
                updatedBullets[bulletIndex] = expResult.bullets[bulletIndex].rephrased;
                setAppliedRephrase(prevApp => ({ ...prevApp, [`exp-${targetId}-${bulletIndex}`]: true }));
              } else {
                // Apply all bullets for this position
                expResult.bullets.forEach((bResult, idx) => {
                  updatedBullets[idx] = bResult.rephrased;
                  setAppliedRephrase(prevApp => ({ ...prevApp, [`exp-${targetId}-${idx}`]: true }));
                });
              }
              return { ...exp, bullets: updatedBullets };
            }
          }
          return exp;
        });
        return { ...prev, experience: nextExperience };
      });
      showNotification('Updated Work Experience bullets with optimized STAR metrics.', 'success');
    } else if (type === 'projects' && targetId !== undefined) {
      setResume(prev => {
        const nextProjects = prev.projects.map(proj => {
          if (proj.id === targetId) {
            const projResult = rephraseResult.projects.find(p => p.id === targetId);
            if (projResult) {
              const updatedBullets = [...proj.bullets];
              if (bulletIndex !== undefined && projResult.bullets[bulletIndex]) {
                updatedBullets[bulletIndex] = projResult.bullets[bulletIndex].rephrased;
                setAppliedRephrase(prevApp => ({ ...prevApp, [`proj-${targetId}-${bulletIndex}`]: true }));
              } else {
                projResult.bullets.forEach((bResult, idx) => {
                  updatedBullets[idx] = bResult.rephrased;
                  setAppliedRephrase(prevApp => ({ ...prevApp, [`proj-${targetId}-${idx}`]: true }));
                });
              }
              return { ...proj, bullets: updatedBullets };
            }
          }
          return proj;
        });
        return { ...prev, projects: nextProjects };
      });
      showNotification('Updated project metrics successfully.', 'success');
    }
  };

  // 3. Paste LinkedIn & Compute Gaps with server API
  const parseLinkedInAndCompare = async () => {
    let sourceText = linkedinTextInput.trim();
    if (!sourceText) {
      // Preload standard copied profile text if user left blank
      sourceText = SUGGESTED_LINKEDIN_PROFILE;
      setLinkedinTextInput(SUGGESTED_LINKEDIN_PROFILE);
    }
    setIsParsingLinkedIn(true);
    setNotifier({ type: 'amber', text: 'Scraping and analyzing LinkedIn profile deltas...' });
    try {
      const response = await fetch('/api/linkedin-parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileText: sourceText,
          currentResumeData: resume
        })
      });
      const data = await response.json();
      if (data.success && data.gaps) {
        setLinkedinGaps(data.gaps);
        setLinkedinExtracted(data.extracted);
        showNotification('LinkedIn Sync complete! Detected missing skills & certs.', 'success');
      } else {
        throw new Error(data.error || 'Server processing error');
      }
    } catch (e: any) {
      showNotification(`Parse fails: ${e.message}. Yielding mock cloud comparison metrics.`, 'red');
      // Seamless mock gap presentation fallback
      setLinkedinExtracted({
        skills: ['TypeScript', 'AWS', 'React', 'Docker', 'GraphQL', 'Terraform CLI', 'Systems polling'],
        certifications: [
          { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services' },
          { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp' }
        ]
      });
      setLinkedinGaps({
        proposedCertificationsToAdd: [
          {
            name: 'HashiCorp Certified: Terraform Associate',
            issuer: 'HashiCorp',
            date: '2022',
            reason: 'Listed on LinkedIn profile but absent from the active resume draft'
          }
        ],
        proposedSkillsToAdd: ['GraphQL', 'Terraform CLI', 'Systems polling'],
        positionConflicts: []
      });
    } finally {
      setIsParsingLinkedIn(false);
    }
  };

  // Apply gaps automatically to resume draft
  const mergeLinkedInSkill = (skill: string) => {
    setResume(prev => {
      // Find language/core category or fallback
      const updatedSkills = prev.skills.map((category, idx) => {
        if (idx === 0) {
          if (!category.skills.includes(skill)) {
            return { ...category, skills: [...category.skills, skill] };
          }
        }
        return category;
      });
      return { ...prev, skills: updatedSkills };
    });
    // Remove from proposed list
    if (linkedinGaps) {
      setLinkedinGaps({
        ...linkedinGaps,
        proposedSkillsToAdd: linkedinGaps.proposedSkillsToAdd.filter(s => s !== skill)
      });
    }
    showNotification(`Merged skill "${skill}" into your active resume draft.`, 'success');
  };

  const mergeLinkedInCert = (cert: any) => {
    setResume(prev => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: `cert-${Date.now()}`,
          name: cert.name,
          issuer: cert.issuer,
          date: cert.date || '2022'
        }
      ]
    }));
    // Remove from proposed list
    if (linkedinGaps) {
      setLinkedinGaps({
        ...linkedinGaps,
        proposedCertificationsToAdd: linkedinGaps.proposedCertificationsToAdd.filter(c => c.name !== cert.name)
      });
    }
    showNotification(`Added missing certification: "${cert.name}".`, 'success');
  };

  // Section Ordering manipulation
  const moveSection = (direction: 'up' | 'down', index: number) => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === sectionOrder.length - 1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const reordered = [...sectionOrder];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    setSectionOrder(reordered);
    showNotification('Reordered sections layout.', 'success');
  };

  const toggleSectionHide = (key: string) => {
    setSectionVisibility(prev => ({ ...prev, [key]: !prev[key] }));
    showNotification(`${key.toUpperCase()} section ${!sectionVisibility[key] ? 'visible' : 'hidden'}`, 'success');
  };

  // Section manual inline modifications
  const addBulletToExperience = (expId: string) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          return { ...exp, bullets: [...exp.bullets, 'New impact bullet details...'] };
        }
        return exp;
      })
    }));
  };

  const deleteBulletFromExperience = (expId: string, idx: number) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          const nextBullets = exp.bullets.filter((_, bulletIdx) => bulletIdx !== idx);
          return { ...exp, bullets: nextBullets };
        }
        return exp;
      })
    }));
  };

  const editBulletOfExperience = (expId: string, idx: number, val: string) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          const nextBullets = [...exp.bullets];
          nextBullets[idx] = val;
          return { ...exp, bullets: nextBullets };
        }
        return exp;
      })
    }));
  };

  const addExperienceObject = () => {
    const newExp: WorkExperience = {
      id: `man-exp-${Date.now()}`,
      jobTitle: 'Software Engineer',
      companyName: 'New Enterprise Corp',
      startDate: 'Jan 2024',
      endDate: 'Present',
      location: 'Remote, US',
      bullets: ['Describe a core system achievement using dynamic impact verbs.', 'Wrote robust queries and APIs reducing workflow friction.']
    };
    setResume(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
    setEditingExperienceId(newExp.id);
    showNotification('Added work experience slot.', 'success');
  };

  const addProjectObject = () => {
    const newProj: Project = {
      id: `man-proj-${Date.now()}`,
      projectName: 'Self-Healing Gateway',
      role: 'Core Contributor',
      startDate: 'May 2023',
      endDate: 'Sep 2023',
      description: 'An AI-powered client routing gateway ensuring 100% telemetry visibility under sudden cloud failure scenarios.',
      bullets: ['Integrated local fallback loops.', 'Developed robust custom logs dashboards.']
    };
    setResume(prev => ({ ...prev, projects: [...prev.projects, newProj] }));
    setEditingProjectId(newProj.id);
    showNotification('Added project block.', 'success');
  };

  const deleteExperiencePos = (id: string) => {
    setResume(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));
    showNotification('Deleted position.', 'success');
  };

  const deleteProjectPos = (id: string) => {
    setResume(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
    showNotification('Deleted project details.', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-900 print:bg-white print:text-black">
      
      {/* 1. APP NAVBAR AND NOTIFIER (Hides in Print) */}
      <header className="no-print bg-slate-950 border-b border-slate-800 py-3 px-6 sticky top-0 z-50 flex flex-wrap items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-amber-500 p-2 rounded-lg text-slate-950 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">ResumeAI Premium <span className="text-amber-400 text-xs font-semibold px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded">All-Domain Pro Edition</span></h1>
            <p className="text-xs text-slate-400">Project Management · Tech Support · Professional Services · IT Operations</p>
          </div>
        </div>

        {/* Notifier Toast Display */}
        {notifier && (
          <div className={`text-xs font-medium px-4 py-2 rounded-md shadow-md animate-pulse flex items-center space-x-2 border ${
            notifier.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
            notifier.type === 'amber' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' : 
            'bg-rose-500/10 text-rose-400 border-rose-500/20'
          }`}>
            <Zap className="w-3.5 h-3.5" />
            <span>{notifier.text}</span>
          </div>
        )}

        <div className="flex items-center space-x-3">
          <button 
            onClick={() => window.print()}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-md text-xs font-semibold flex items-center space-x-2 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export / Print PDF</span>
          </button>
        </div>
      </header>

      {/* TWO PANEL FULL-STACK LAYOUT */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden print:block">
        
        {/* LEFT SIDE PANEL (Wizards, Options, Inputs) - Hidden during browser Print */}
        <div className="no-print w-full lg:w-[45%] bg-slate-950/70 border-r border-slate-800 p-6 overflow-y-auto flex flex-col space-y-6">
          
          {/* STEP TABS TRIGGER */}
          <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-800 flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('intake')}
              className={`flex-1 text-center py-2 px-2 rounded font-medium text-xs transition cursor-pointer ${
                activeTab === 'intake' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              1. Job Intake
            </button>
            <button
              onClick={() => setActiveTab('template')}
              className={`flex-1 text-center py-2 px-2 rounded font-medium text-xs transition cursor-pointer ${
                activeTab === 'template' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              2. Templates
            </button>
            <button
              onClick={() => setActiveTab('sections')}
              className={`flex-1 text-center py-2 px-2 rounded font-medium text-xs transition cursor-pointer ${
                activeTab === 'sections' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              3. Organize Sections
            </button>
            <button
              onClick={() => setActiveTab('ai-rephrase')}
              className={`flex-1 text-center py-2 px-2 rounded font-medium text-xs transition cursor-pointer ${
                activeTab === 'ai-rephrase' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              4. Gemini STAR
            </button>
            <button
              onClick={() => setActiveTab('gap-workday')}
              className={`flex-1 text-center py-2 px-2 rounded font-medium text-xs transition cursor-pointer ${
                activeTab === 'gap-workday' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              5. Profile Sync (LinkedIn)
            </button>
          </div>

          {/* TAB 1: JOB INTAKE AND JD ANALYSIS */}
          {activeTab === 'intake' && (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Profile Preset Switcher */}
              <div className="bg-slate-900 border border-amber-500/30 rounded-lg p-4 space-y-3 shadow-lg">
                <div className="flex items-center space-x-2 text-amber-400">
                  <Sparkles className="w-4.5 h-4.5 text-amber-400 animate-pulse" />
                  <h3 className="font-bold text-sm text-amber-300">Select All-Domain IT Profile Dataset</h3>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Toggle between preloaded datasets to see how the system optimizes specialized customer support, consulting, or program management resumes:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {Object.values(PROFILE_PRESETS).map((preset) => (
                    <button
                      key={preset.key}
                      onClick={() => {
                        setActivePresetKey(preset.key as keyof typeof PROFILE_PRESETS);
                        setResume(preset.resume);
                        setJdText(preset.jdText);
                        setInterestMap(preset.interestMap);
                        setSeniority(preset.seniority);
                        setJobProfile(preset.jobProfile);
                        setLinkedinGaps(null);
                        setLinkedinExtracted(null);
                        setRephraseResult(null);
                        setAppliedRephrase({});
                        showNotification(`Loaded dataset: ${preset.jobProfile}`, 'success');
                      }}
                      className={`text-left py-2 px-2.5 rounded text-xs font-semibold border transition flex flex-col justify-between cursor-pointer leading-tight h-16 ${
                        activePresetKey === preset.key 
                          ? 'bg-amber-500/10 border-amber-500 text-amber-400' 
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-850'
                      }`}
                    >
                      <span className="truncate">{preset.label}</span>
                      <span className="text-[10px] text-slate-500 font-normal truncate mt-1">Candidate: {preset.fullName}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-3">
                <div className="flex items-center space-x-2 text-amber-400">
                  <Briefcase className="w-4 h-4" />
                  <h3 className="font-bold text-sm">Targets & Extolled Priorities</h3>
                </div>
                <p className="text-xs text-slate-450 leading-relaxed">
                  Provide context to let Gemini perform premium rephrasings aligned with actual team culture.
                </p>

                <div className="space-y-2">
                  <label className="block text-xs uppercase font-bold tracking-wider text-slate-300">Target Role Title</label>
                  <input
                    type="text"
                    value={jobProfile}
                    onChange={(e) => setJobProfile(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-705 rounded px-3 py-2 text-xs focus:border-amber-450 focus:outline-none"
                    placeholder="e.g. Senior Backend / Distributed Platform Engineer"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase font-bold tracking-wider text-slate-300">Target Seniority Target</label>
                  <select
                    value={seniority}
                    onChange={(e) => setSeniority(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-705 rounded px-3 py-2 text-xs focus:border-amber-450 focus:outline-none"
                  >
                    <option value="Junior">Junior SDE (1-2 yrs)</option>
                    <option value="Mid-Level">Mid-Level Engineer (3-5 yrs)</option>
                    <option value="Senior">Senior SDE3 (5-8 yrs)</option>
                    <option value="Staff">Staff / Tech Lead (8+ yrs)</option>
                    <option value="Principal">Principal software architect</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase font-bold tracking-wider text-slate-300">Professional Focus / Interests</label>
                  <textarea
                    rows={2}
                    value={interestMap}
                    onChange={(e) => setInterestMap(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-705 rounded px-3 py-2 text-xs focus:border-amber-450 focus:outline-none"
                    placeholder="Describe specific areas you want to highlight e.g., memory performance, custom React render pipelines..."
                  />
                </div>
              </div>

              {/* JD Paste Section */}
              <div className="bg-slate-905 border border-slate-800 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-white">
                    <FileText className="w-4 h-4 text-amber-500" />
                    <h3 className="font-bold text-sm">Target Job Description (JD) Options</h3>
                  </div>
                </div>

                {/* Preloading suggested buttons */}
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Load Selected Role JD:</span>
                  <div className="flex gap-2 flex-wrap">
                    {SUGGESTED_JDS.map((jd, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setJdText(jd.desc);
                          setJobProfile(jd.title.split(' at ')[0]);
                          showNotification(`Loaded preset: ${jd.title}`, 'success');
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] px-2 py-1 rounded transition max-w-full text-ellipsis overflow-hidden whitespace-nowrap cursor-pointer"
                      >
                        {jd.title}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={6}
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-705 rounded p-2.5 text-xs focus:border-amber-450 focus:outline-none font-mono"
                  placeholder="Paste target job descriptions details from LinkedIn/Workday boards here..."
                />

                <div className="flex space-x-2 pt-1">
                  <button
                    onClick={triggerJdAnalysis}
                    disabled={isAnalyzingJD}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 rounded-md text-xs flex items-center justify-center space-x-2 border border-slate-700 cursor-pointer disabled:opacity-50"
                  >
                    <Search className="w-4 h-4 text-amber-400" />
                    <span>{isAnalyzingJD ? 'Analyzing JD Keywords...' : 'AI Analyze JD Keywords'}</span>
                  </button>

                  <button
                    onClick={triggerResumeRephrase}
                    disabled={isRephrasing}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 rounded-md text-xs flex items-center justify-center space-x-2 cursor-pointer transition disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isRephrasing ? 'Rephrasing Resume...' : 'Analyze & Optimize Resume'}</span>
                  </button>
                </div>
              </div>

              {/* Parsed Output Display from Gemini */}
              {extractedJd && (
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300">Gemini Extracted Target profile</h4>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">Active Audit Context</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-slate-950 p-2 rounded">
                      <span className="text-[10px] text-slate-400 block pb-0.5">Title target:</span>
                      <strong className="text-white">{extractedJd.jobTitle}</strong>
                    </div>
                    <div className="bg-slate-950 p-2 rounded">
                      <span className="text-[10px] text-slate-400 block pb-0.5">Extrapolated Tone:</span>
                      <strong className="text-white">{extractedJd.extrapolatedTone}</strong>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Required Hard Skills Identified:</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {extractedJd.hardSkills?.map((skill, i) => (
                        <span key={i} className="text-[11px] bg-slate-950 border border-slate-800 text-slate-200 px-2 py-1 rounded">
                          ✓ {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Critical ATS Keywords Required:</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {extractedJd.atsKeywords?.map((keyword, i) => (
                        <span key={i} className="text-[11px] bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-1 rounded">
                          ★ {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: TEMPLATE OPTIONS AND ATS CHECKS */}
          {activeTab === 'template' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-4">
                <div className="flex items-center space-x-2 text-white">
                  <FileText className="w-4 h-4 text-amber-500" />
                  <h3 className="font-bold text-sm">Resume Templates</h3>
                </div>
                <p className="text-xs text-slate-400">
                  Select classical formatting templates that strictly adhere to corporate standards.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'professional', name: 'Standard Professional', desc: 'Slightly muted colors. Elegant margins.' },
                    { id: 'minimalist', name: 'Times / Georgia Fine', desc: 'Pure elegant mono-font text. Exceptional focus.' },
                    { id: 'modern', name: 'Engineering Slate', desc: 'Delicately tinted tags. Modern grid separators.' },
                    { id: 'serif', name: 'Luxe Legacy Editorial', desc: 'Serif display font pair. Classic high-end.' }
                  ].map((temp) => (
                    <button
                      key={temp.id}
                      onClick={() => {
                        setTemplateType(temp.id as ResumeTemplateType);
                        showNotification(`Switched style to ${temp.name}`, 'success');
                      }}
                      className={`text-left p-3 rounded-lg border transition cursor-pointer flex flex-col ${
                        templateType === temp.id ? 'bg-amber-500/10 border-amber-500' : 'bg-slate-950 hover:bg-slate-800 border-slate-700'
                      }`}
                    >
                      <strong className={`text-xs ${templateType === temp.id ? 'text-amber-400' : 'text-white'}`}>{temp.name}</strong>
                      <span className="text-[10px] text-slate-400 mt-1 leading-normal">{temp.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ATS Toggle Friendly card */}
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-amber-400" />
                    <h3 className="font-bold text-sm">ATS System Compliance Mode</h3>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAtsFriendly}
                      onChange={(e) => {
                        setIsAtsFriendly(e.target.checked);
                        showNotification(e.target.checked ? 'ATS Safety guidelines locked' : 'Normal formatting enabled', 'success');
                      }}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                  </label>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  ATS system parsers (like Workday parse, Taleo, iCIMS) struggle with graphical layouts, icons, multiple column flows, and custom tables. 
                  Enabling this enforces standard single-column, system-safe serif/sans hierarchies on your final PDF printout automatically.
                </p>

                {isAtsFriendly ? (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded text-xs flex items-start space-x-2">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block mb-0.5">ATS Shield Activated</strong>
                      <span className="text-slate-400">Layout restricted to standard linear rendering. Graphic elements stripped to ensure 100% Workday parsing accuracy.</span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950 p-3 rounded text-xs text-slate-400 flex items-start space-x-2">
                    <Info className="w-4 h-4 shrink-0 text-slate-300" />
                    <span>Visual design enabled. Fine borders, tag backgrounds, and responsive visual spacing visible in standard PDF layouts.</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: RESUME STATE BUILDER - DRAG, DROP, TOGGLE VISIBILITY */}
          {activeTab === 'sections' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-white">
                    <FileText className="w-4 h-4 text-amber-500" />
                    <h3 className="font-bold text-sm">Organize & Order Sections</h3>
                  </div>
                  <span className="text-[10px] text-amber-400 uppercase font-semibold">Hover to reorder</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Click Up/Down handles to swap section layouts, and toggle the eye icon to omit specific sections (e.g., hidden certifications or summaries) dynamically without losing your hard-written logs.
                </p>

                <div className="space-y-2">
                  {sectionOrder.map((sectionKey, index) => {
                    const isVisible = sectionVisibility[sectionKey];
                    return (
                      <div
                        key={sectionKey}
                        className={`flex items-center justify-between p-3 rounded border transition ${
                          isVisible ? 'bg-slate-950 border-slate-700' : 'bg-slate-950/30 border-slate-850 opacity-60'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => toggleSectionHide(sectionKey)}
                            className="bg-slate-800 hover:bg-slate-700 p-1.5 rounded text-slate-400 hover:text-slate-100 transition cursor-pointer"
                            title="Toggle Visibility"
                          >
                            {isVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                          </button>
                          <span className="text-xs font-bold capitalize text-white">
                            {sectionKey === 'competencies' ? 'Core Competencies' : sectionKey}
                          </span>
                        </div>

                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => moveSection('up', index)}
                            disabled={index === 0}
                            className="p-1 hover:bg-slate-800 rounded disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <ChevronUp className="w-4 h-4 text-slate-300" />
                          </button>
                          <button
                            onClick={() => moveSection('down', index)}
                            disabled={index === sectionOrder.length - 1}
                            className="p-1 hover:bg-slate-800 rounded disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <ChevronDown className="w-4 h-4 text-slate-300" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Work Experience Manual Inline Form Editors */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <Briefcase className="w-4 h-4 text-amber-500" />
                    <span>Experience Positions editor</span>
                  </h3>
                  <button
                    onClick={addExperienceObject}
                    className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-1 rounded hover:bg-amber-400 transition cursor-pointer"
                  >
                    + Add New Job Position
                  </button>
                </div>

                <div className="space-y-3">
                  {resume.experience.map((exp) => (
                    <div key={exp.id} className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2">
                      <div className="flex items-center justify-between">
                        <strong className="text-xs text-white">{exp.jobTitle} @ {exp.companyName}</strong>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingExperienceId(editingExperienceId === exp.id ? null : exp.id)}
                            className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteExperiencePos(exp.id)}
                            className="p-1 hover:bg-slate-800 rounded text-rose-400 hover:text-rose-300 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {editingExperienceId === exp.id && (
                        <div className="space-y-2 pt-2 border-t border-slate-800 animate-fadeIn">
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <input
                              type="text"
                              value={exp.jobTitle}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResume(prev => ({
                                  ...prev,
                                  experience: prev.experience.map(item => item.id === exp.id ? { ...item, jobTitle: val } : item)
                                }));
                              }}
                              className="bg-slate-900 border border-slate-800 rounded p-1 text-white"
                              placeholder="Job Title"
                            />
                            <input
                              type="text"
                              value={exp.companyName}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResume(prev => ({
                                  ...prev,
                                  experience: prev.experience.map(item => item.id === exp.id ? { ...item, companyName: val } : item)
                                }));
                              }}
                              className="bg-slate-900 border border-slate-800 rounded p-1 text-white"
                              placeholder="Employer"
                            />
                            <input
                              type="text"
                              value={exp.startDate}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResume(prev => ({
                                  ...prev,
                                  experience: prev.experience.map(item => item.id === exp.id ? { ...item, startDate: val } : item)
                                }));
                              }}
                              className="bg-slate-900 border border-slate-800 rounded p-1 text-white"
                              placeholder="Start Time eg. Jan 2021"
                            />
                            <input
                              type="text"
                              value={exp.endDate}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResume(prev => ({
                                  ...prev,
                                  experience: prev.experience.map(item => item.id === exp.id ? { ...item, endDate: val } : item)
                                }));
                              }}
                              className="bg-slate-900 border border-slate-800 rounded p-1 text-white"
                              placeholder="End Time eg. Present"
                            />
                          </div>

                          <div className="space-y-1.5 pt-2">
                            <span className="text-[10px] block text-slate-400 font-bold uppercase tracking-wider">Bullet Points Log entries:</span>
                            {exp.bullets.map((b, bIdx) => (
                              <div key={bIdx} className="flex items-start space-x-1.5">
                                <textarea
                                  value={b}
                                  onChange={(e) => editBulletOfExperience(exp.id, bIdx, e.target.value)}
                                  rows={2}
                                  className="flex-1 bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-white"
                                />
                                <button
                                  onClick={() => deleteBulletFromExperience(exp.id, bIdx)}
                                  className="p-1 hover:bg-slate-800 rounded text-rose-450 hover:text-rose-350"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => addBulletToExperience(exp.id)}
                              className="text-[10px] text-slate-400 hover:text-amber-400 flex items-center space-x-1 decoration-dashed"
                            >
                              <span>+ Add Bullet Point Log</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects manual editor list */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Projects & Portfolios</span>
                  </h3>
                  <button
                    onClick={addProjectObject}
                    className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-1 rounded hover:bg-amber-400 transition cursor-pointer"
                  >
                    + Add New Project
                  </button>
                </div>

                <div className="space-y-3">
                  {resume.projects.map((proj) => (
                    <div key={proj.id} className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2">
                      <div className="flex items-center justify-between">
                        <strong className="text-xs text-white">{proj.projectName} ({proj.role})</strong>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingProjectId(editingProjectId === proj.id ? null : proj.id)}
                            className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteProjectPos(proj.id)}
                            className="p-1 hover:bg-slate-800 rounded text-rose-400 hover:text-rose-300 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {editingProjectId === proj.id && (
                        <div className="space-y-2 pt-2 border-t border-slate-800 animate-fadeIn">
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <input
                              type="text"
                              value={proj.projectName}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResume(prev => ({
                                  ...prev,
                                  projects: prev.projects.map(p => p.id === proj.id ? { ...p, projectName: val } : p)
                                }));
                              }}
                              className="bg-slate-900 border border-slate-800 rounded p-1 text-white"
                              placeholder="Project Name"
                            />
                            <input
                              type="text"
                              value={proj.role}
                              onChange={(e) => {
                                const val = e.target.value;
                                setResume(prev => ({
                                  ...prev,
                                  projects: prev.projects.map(p => p.id === proj.id ? { ...p, role: val } : p)
                                }));
                              }}
                              className="bg-slate-900 border border-slate-800 rounded p-1 text-white"
                              placeholder="Role e.g., Lead Architect"
                            />
                          </div>
                          <textarea
                            value={proj.description}
                            onChange={(e) => {
                              const val = e.target.value;
                              setResume(prev => ({
                                ...prev,
                                projects: prev.projects.map(p => p.id === proj.id ? { ...p, description: val } : p)
                              }));
                            }}
                            rows={2}
                            className="w-full bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-white"
                            placeholder="Core description metadata..."
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GEMINI REPHRASE STRATEGY AND SELECTOR COMPACT */}
          {activeTab === 'ai-rephrase' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-slate-905 border border-slate-800 rounded-lg p-5 space-y-4">
                <div className="flex items-center space-x-3 text-amber-400">
                  <Sparkles className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-sm text-white">Gemini Rephrasing Side-By-Side Diffs</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold block mt-0.5">STAR-Aligned bullet audit</p>
                  </div>
                </div>

                {!rephraseResult ? (
                  <div className="text-center py-8 space-y-3">
                    <p className="text-xs text-slate-400">
                      No rephrased bullets generated yet for this layout. Click below to analyze your current drafts against the target JD rules!
                    </p>
                    <button
                      onClick={triggerResumeRephrase}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded text-xs transition inline-flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Process Complete STAR Rephraser</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Executive Summary Difference Comparison */}
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <strong className="text-xs uppercase text-slate-350 tracking-wide font-bold">Executive Professional summary</strong>
                        {appliedRephrase.summary ? (
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center space-x-1">
                            <Check className="w-3 h-3" />
                            <span>Applied</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => applyRephraseCategory('summary')}
                            className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded hover:bg-amber-400 transition"
                          >
                            Approve & Merge
                          </button>
                        )}
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="opacity-60 bg-slate-900/50 p-2 rounded border border-slate-850">
                          <span className="text-[9px] text-slate-500 block">ORIGINAL:</span>
                          <p className="text-slate-300 italic">"{rephraseResult.summary.original}"</p>
                        </div>
                        <div className="bg-amber-500/5 border border-amber-500/10 p-2.5 rounded">
                          <span className="text-[9px] text-amber-500 font-bold block">REPHRASED (TARGET TONED):</span>
                          <p className="text-slate-100 font-medium">"{rephraseResult.summary.rephrased}"</p>
                        </div>
                      </div>
                    </div>

                    {/* Experience Bullets list comparisons */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Optimized Experience Positions:</h4>

                      {rephraseResult.experience.map((exp) => (
                        <div key={exp.id} className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-3">
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                            <strong className="text-xs text-white">{exp.jobTitle} @ {exp.companyName}</strong>
                            <button
                              onClick={() => applyRephraseCategory('experience', exp.id)}
                              className="text-[10px] text-amber-400 hover:text-amber-300 font-bold"
                            >
                              Approve All Bullets for Position
                            </button>
                          </div>

                          <div className="space-y-3.5">
                            {exp.bullets.map((bDiff, bIdx) => {
                              const isBulletApplied = appliedRephrase[`exp-${exp.id}-${bIdx}`];
                              return (
                                <div key={bIdx} className="space-y-1 text-xs">
                                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                                    <span>Bullet #{bIdx + 1}</span>
                                    {isBulletApplied ? (
                                      <span className="text-emerald-400 font-semibold flex items-center space-x-0.5">
                                        <Check className="w-3 h-3" />
                                        <span>Applied</span>
                                      </span>
                                    ) : (
                                      <button
                                        onClick={() => applyRephraseCategory('experience', exp.id, bIdx)}
                                        className="text-amber-500 hover:underline"
                                      >
                                        Apply Single Bullet
                                      </button>
                                    )}
                                  </div>
                                  <div className="opacity-60 bg-slate-900 p-2 rounded">
                                    <span className="text-[8px] block text-slate-500">ORIGINAL BULLET:</span>
                                    <span>{bDiff.original}</span>
                                  </div>
                                  <div className="bg-slate-900 p-2 rounded border border-amber-500/20">
                                    <span className="text-[8px] block text-amber-500 font-bold">STAR AI REPHRASED:</span>
                                    <span className="text-slate-100 font-medium">{bDiff.rephrased}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: LINKEDIN AND WORKDAY WORKSPACE CONNECTIONS */}
          {activeTab === 'gap-workday' && (
            <div className="space-y-4 animate-fadeIn">
              
              {/* LinkedIn Profile Delta Matcher */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2 text-white">
                    <Linkedin className="w-5 h-5 text-sky-400" />
                    <h3 className="font-bold text-sm">LinkedIn Profile Sync Panel</h3>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 border border-emerald-500/10 rounded">Auto Gap Analyzer</span>
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Paste copied LinkedIn Profile text (or recommendations received) to tally differences. We will identify any missing certifications, education blocks, or credentials listed on your social profile but absent from your active resume draft.
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">Pasted Profile Content draft:</span>
                    <button
                      onClick={() => {
                        setLinkedinTextInput(SUGGESTED_LINKEDIN_PROFILE);
                        showNotification('Loaded premium copied LinkedIn sample.', 'success');
                      }}
                      className="text-[9px] text-amber-500 underline"
                    >
                      Preload Mock Profile text
                    </button>
                  </div>
                  <textarea
                    rows={6}
                    value={linkedinTextInput}
                    onChange={(e) => setLinkedinTextInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-705 rounded p-2.5 text-xs text-white"
                    placeholder="Paste unformatted text here, or let our mockup trigger the automatic comparison test..."
                  />
                  <button
                    onClick={parseLinkedInAndCompare}
                    className="w-full bg-slate-850 hover:bg-slate-800 border border-slate-700 text-white font-bold py-2 rounded text-xs flex items-center justify-center space-x-1.5 cursor-pointer transition"
                  >
                    {isParsingLinkedIn ? 'Scanning deltas...' : 'Execute Audit & Extract Gaps'}
                  </button>
                </div>

                {/* Gap delta outcomes rendered */}
                {linkedinGaps && (
                  <div className="space-y-3 pt-3 border-t border-slate-800 animate-fadeIn text-xs">
                    <div className="bg-slate-950 p-3 rounded-md space-y-2">
                      <h4 className="text-xs font-bold text-slate-350 border-b border-slate-800 pb-1.5 uppercase flex items-center space-x-1.5">
                        <Award className="w-4 h-4 text-sky-400" />
                        <span>Missing Certifications Detected ({linkedinGaps.proposedCertificationsToAdd.length})</span>
                      </h4>
                      {linkedinGaps.proposedCertificationsToAdd.length === 0 ? (
                        <p className="text-[10px] text-slate-500">None missing. Certs are perfectly in sync!</p>
                      ) : (
                        <div className="space-y-2">
                          {linkedinGaps.proposedCertificationsToAdd.map((cert, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-slate-900 p-2 rounded">
                              <div>
                                <strong className="text-white block text-[11px]">{cert.name}</strong>
                                <span className="text-[10px] text-slate-400">{cert.issuer} (Issued {cert.date})</span>
                              </div>
                              <button
                                onClick={() => mergeLinkedInCert(cert)}
                                className="bg-emerald-500 text-slate-950 font-bold px-2 py-1 text-[10px] rounded hover:bg-emerald-400 transition"
                              >
                                + Import to Draft
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-950 p-3 rounded-md space-y-2">
                      <h4 className="text-xs font-bold text-slate-350 border-b border-slate-800 pb-1.5 uppercase flex items-center space-x-1.5">
                        <Plus className="w-4 h-4 text-sky-400 animate-pulse" />
                        <span>Missing Skills Identified</span>
                      </h4>
                      {linkedinGaps.proposedSkillsToAdd.length === 0 ? (
                        <p className="text-[10px] text-slate-500">Skills overlap complete!</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {linkedinGaps.proposedSkillsToAdd.map((skill, idx) => (
                            <button
                              key={idx}
                              onClick={() => mergeLinkedInSkill(skill)}
                              className="bg-slate-900 hover:bg-slate-850 hover:border-sky-400 text-white border border-slate-800 flex items-center space-x-1 text-[10px] px-2 py-1 rounded transition"
                              title="Click to merge this skill"
                            >
                              <span>+</span>
                              <strong>{skill}</strong>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Workday Compatibility Compliance Assistant */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-3">
                <div className="flex items-center space-x-2 text-white">
                  <CheckCircle className="w-4 h-4 text-amber-500 animate-pulse" />
                  <h3 className="font-bold text-sm">Workday Portal compatibility Check</h3>
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Workday jobs tracking engines parse resumes using direct text density algorithms. This application includes native configurations ensuring standard bullet formats:
                </p>
                <ul className="text-xs text-slate-400 space-y-1 pl-3 list-decimal font-mono">
                  <li>Standard linear single column format constraint</li>
                  <li>No nested layout structures inside experience</li>
                  <li>Explicit date formatting alignment (Month Year)</li>
                  <li>Common heading hierarchies (eg. "Skills" rather than "Technologies")</li>
                </ul>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT SIDE PREVIEW AND ACTIVE RESUME SHEET SCREEN */}
        <div className="flex-1 bg-slate-900 overflow-y-auto p-4 md:p-8 flex items-start justify-center print:p-0 print:bg-white print:overflow-visible">
          
          {/* Active resume canvas container */}
          <div 
            id="print-container"
            className={`w-[210mm] min-h-[297mm] shadow-2xl bg-white text-slate-900 p-8 md:p-12 transition-all relative print:shadow-none print:p-0 print:w-full print:min-h-0 ${
              isAtsFriendly ? 'font-sans' :
              templateType === 'serif' ? 'font-serif' :
              templateType === 'minimalist' ? 'font-serif tracking-tight' : 'font-sans'
            }`}
          >
            
            {/* Conditional structural layouts */}
            {templateType === 'modern' && !isAtsFriendly ? (
              // 1. DUAL-COLUMN HIGH-CONTRAST MODERN GRID TEMPLATE
              <div className="grid grid-cols-12 gap-8 divide-x divide-slate-200">
                
                {/* LEFT SIDEBAR: BIO, COMPETENCIES, CREDENTIALS, EDUCATION */}
                <div className="col-span-4 pr-6 space-y-6">
                  {/* BRANDED HEADER */}
                  <div className="space-y-2">
                    <h2 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight">
                      {resume.contact.fullName}
                    </h2>
                    <p className="text-xs uppercase font-bold text-amber-600 tracking-wider">
                      {jobProfile}
                    </p>
                    
                    <div className="pt-3 space-y-2 text-[11px] text-slate-650 leading-relaxed break-words border-t border-slate-100">
                      <div className="font-semibold text-slate-800">{resume.contact.location}</div>
                      <div>{resume.contact.email}</div>
                      <div>{resume.contact.phone}</div>
                      {resume.contact.website && <div className="text-[10px] text-slate-500 underline truncate">{resume.contact.website}</div>}
                      <div className="text-[10px] text-slate-500 truncate">{resume.contact.linkedin}</div>
                    </div>
                  </div>

                  {/* COMPETENCIES SECTION */}
                  {sectionVisibility.competencies && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs uppercase font-black tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1">
                        Core Competencies
                      </h3>
                      <div className="space-y-3">
                        {resume.skills.map((category) => (
                          <div key={category.id} className="space-y-1">
                            <h4 className="text-[10px] text-slate-550 uppercase font-bold tracking-wider">{category.categoryName}</h4>
                            <div className="flex flex-wrap gap-1">
                              {category.skills.map((skill, sIdx) => (
                                <span key={sIdx} className="bg-slate-100 border border-slate-200 text-slate-800 text-[9px] px-2 py-0.5 rounded font-medium">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* EDUCATION SECTION */}
                  {sectionVisibility.education && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs uppercase font-black tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1">
                        Education
                      </h3>
                      <div className="space-y-3">
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="text-[11px] space-y-0.5">
                            <strong className="font-bold text-slate-850 block">{edu.schoolName}</strong>
                            <p className="text-slate-600 text-[10px]">{edu.degree} in {edu.fieldOfStudy}</p>
                            <span className="text-[9px] text-slate-400 block">{edu.startDate} – {edu.endDate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CERTIFICATIONS SECTION */}
                  {sectionVisibility.certifications && resume.certifications.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs uppercase font-black tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1">
                        Credentials
                      </h3>
                      <div className="space-y-2">
                        {resume.certifications.map((cert) => (
                          <div key={cert.id} className="text-[11px] leading-tight">
                            <strong className="font-bold text-slate-800 block">{cert.name}</strong>
                            <span className="text-[10px] text-slate-500 block">{cert.issuer} | {cert.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT BODY: SUMMARY AND MAIN WORK PROJECTS */}
                <div className="col-span-8 pl-6 space-y-6">
                  {/* EXECUTIVE SUMMARY */}
                  {sectionVisibility.summary && (
                    <div className="space-y-2">
                      <h3 className="text-xs uppercase font-black tracking-widest text-slate-400 tracking-widest block">
                        Professional Focus
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-700 italic border-l-2 border-amber-500 pl-3">
                        {resume.summary}
                      </p>
                    </div>
                  )}

                  {/* PROFESSIONAL WORK HISTORY */}
                  {sectionVisibility.experience && (
                    <div className="space-y-3">
                      <h3 className="text-xs uppercase font-black tracking-widest text-slate-400 block">
                        Work Experience
                      </h3>
                      <div className="space-y-4">
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="space-y-1.5 text-xs">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm leading-tight">{exp.jobTitle}</h4>
                                <span className="text-slate-500 font-semibold">{exp.companyName}</span>
                              </div>
                              <span className="text-slate-450 text-[10px] italic font-semibold text-right shrink-0">
                                {exp.startDate} – {exp.endDate} | {exp.location}
                              </span>
                            </div>
                            <ul className="list-disc pl-4 space-y-1 text-slate-700 text-[11px] leading-relaxed">
                              {exp.bullets.map((bullet, bIdx) => (
                                <li key={bIdx}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PROJECTS */}
                  {sectionVisibility.projects && resume.projects.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs uppercase font-black tracking-widest text-slate-400 block">
                        Featured Projects
                      </h3>
                      <div className="space-y-3">
                        {resume.projects.map((proj) => (
                          <div key={proj.id} className="text-xs space-y-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold text-slate-900 text-[13px]">{proj.projectName}</h4>
                              <span className="text-slate-450 text-[10px] italic shrink-0">{proj.startDate} – {proj.endDate}</span>
                            </div>
                            <p className="text-slate-500 italic text-[11px]">Role: {proj.role} — {proj.description}</p>
                            {proj.bullets && (
                              <ul className="list-disc pl-4 space-y-0.5 text-slate-700 text-[11px]">
                                {proj.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            ) : (
              // 2. CHRONOLOGICAL SINGLE-COLUMN STYLED LAYOUTS (Standard, Times-Minimalist, Luxe Editorial)
              <div className="space-y-6">
                
                {/* DYNAMIC TEMPLATE HEADER BLOCKS */}
                {templateType === 'serif' && !isAtsFriendly ? (
                  // Luxe Legacy Left-Accent Bracket Header
                  <div className="border-l-4 border-amber-500 pl-4 py-1 space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 uppercase">
                      {resume.contact.fullName}
                    </h2>
                    <p className="text-xs italic text-slate-650 font-semibold">{jobProfile} · {seniority} level</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 uppercase tracking-wider text-[10px]">
                      <span>{resume.contact.location}</span>
                      <span>·</span>
                      <span>{resume.contact.email}</span>
                      <span>·</span>
                      <span>{resume.contact.phone}</span>
                      {resume.contact.website && (
                        <>
                          <span>·</span>
                          <span>{resume.contact.website}</span>
                        </>
                      )}
                    </div>
                  </div>
                ) : templateType === 'minimalist' ? (
                  // Times Georgia Fine High-density centered simple layout (completely standard black/white)
                  <div className="text-center space-y-1 pb-4 border-b border-slate-900">
                    <h2 className="text-2xl font-bold tracking-tight text-black font-serif">
                      {resume.contact.fullName}
                    </h2>
                    <div className="text-xs text-black font-semibold">Target: {jobProfile}</div>
                    <div className="flex flex-wrap items-center justify-center gap-x-2 text-[11px] text-black italic">
                      <span>{resume.contact.email}</span>
                      <span>|</span>
                      <span>{resume.contact.phone}</span>
                      <span>|</span>
                      <span>{resume.contact.location}</span>
                      {resume.contact.website && (
                        <>
                          <span>|</span>
                          <span>{resume.contact.website}</span>
                        </>
                      )}
                    </div>
                    <div className="text-[11px] text-black">
                      {resume.contact.linkedin} · {resume.contact.github}
                    </div>
                  </div>
                ) : (
                  // Standard Professional Classic Header
                  <div className="text-center space-y-2 border-b border-slate-200 pb-5">
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight print:text-black">
                      {resume.contact.fullName}
                    </h2>
                    
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-650 print:text-black">
                      <span>{resume.contact.email}</span>
                      <span className="text-slate-350">•</span>
                      <span>{resume.contact.phone}</span>
                      <span className="text-slate-350">•</span>
                      <span>{resume.contact.location}</span>
                      {resume.contact.website && (
                        <>
                          <span className="text-slate-350">•</span>
                          <span>{resume.contact.website}</span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-500 print:text-black">
                      <span>{resume.contact.github}</span>
                      <span className="text-slate-350">•</span>
                      <span>{resume.contact.linkedin}</span>
                    </div>
                  </div>
                )}

                {/* RENDER SECTIONS INDEX ACCORDING TO REORDERING FLOW */}
                {sectionOrder.map((sectionKey) => {
                  const isVisible = sectionVisibility[sectionKey];
                  if (!isVisible) return null;

                  switch (sectionKey) {
                    case 'summary':
                      return (
                        <div key="summary" className="space-y-1.5">
                          <h3 className={`text-xs uppercase font-bold tracking-wider pb-1 ${
                            templateType === 'minimalist' ? 'text-black font-bold uppercase border-b border-black font-serif' : 'text-slate-800 border-b border-slate-200 print:text-black'
                          }`}>
                            Professional Profile Summary
                          </h3>
                          <p className={`text-xs leading-relaxed text-slate-700 ${templateType === 'minimalist' ? 'text-black' : ''}`}>
                            {resume.summary}
                          </p>
                        </div>
                      );

                    case 'competencies':
                      return (
                        <div key="competencies" className="space-y-2">
                          <h3 className={`text-xs uppercase font-bold tracking-wider pb-1 ${
                            templateType === 'minimalist' ? 'text-black border-b border-black font-serif' : 'text-slate-800 border-b border-slate-200 print:text-black'
                          }`}>
                            Technical Competencies & Skills
                          </h3>
                          <div className="space-y-1.5">
                            {resume.skills.map((category) => (
                              <div key={category.id} className="text-xs grid grid-cols-1 md:grid-cols-4 gap-1 leading-relaxed">
                                <strong className={`font-bold ${templateType === 'minimalist' ? 'text-black font-serif' : 'text-slate-800 print:text-black'}`}>{category.categoryName}:</strong>
                                <span className={`md:col-span-3 ${templateType === 'minimalist' ? 'text-black' : 'text-slate-700'}`}>
                                  {category.skills.join(', ')}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );

                    case 'experience':
                      return (
                        <div key="experience" className="space-y-3">
                          <h3 className={`text-xs uppercase font-bold tracking-wider pb-1 ${
                            templateType === 'minimalist' ? 'text-black border-b border-black font-serif' : 'text-slate-800 border-b border-slate-200 print:text-black'
                          }`}>
                            Professional Experience
                          </h3>
                          <div className="space-y-3.5">
                            {resume.experience.map((exp) => (
                              <div key={exp.id} className="space-y-1 text-xs">
                                <div className="flex flex-wrap items-start justify-between">
                                  <div>
                                    <strong className={`font-bold text-[13px] ${templateType === 'minimalist' ? 'text-black font-serif' : 'text-slate-850 print:text-black'}`}>{exp.jobTitle}</strong>
                                    <span className="text-slate-550 font-medium"> — {exp.companyName}</span>
                                  </div>
                                  <div className="text-slate-500 text-[11px] italic font-medium">
                                    {exp.startDate} – {exp.endDate} | {exp.location}
                                  </div>
                                </div>
                                <ul className={`list-disc pl-5 space-y-1 text-slate-700 leading-relaxed ${templateType === 'minimalist' ? 'text-black' : ''}`}>
                                  {exp.bullets.map((bullet, bIdx) => (
                                    <li key={bIdx} className="hover:text-slate-900 transition">
                                      {bullet}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      );

                    case 'projects':
                      return resume.projects.length > 0 ? (
                        <div key="projects" className="space-y-3">
                          <h3 className={`text-xs uppercase font-bold tracking-wider pb-1 ${
                            templateType === 'minimalist' ? 'text-black border-b border-black font-serif' : 'text-slate-800 border-b border-slate-200 print:text-black'
                          }`}>
                            Projects & Technical Contributions
                          </h3>
                          <div className="space-y-3">
                            {resume.projects.map((proj) => (
                              <div key={proj.id} className="space-y-1 text-xs">
                                <div className="flex flex-wrap items-start justify-between">
                                  <div>
                                    <strong className={`font-bold text-[13px] ${templateType === 'minimalist' ? 'text-black font-serif' : 'text-slate-850 print:text-black'}`}>{proj.projectName}</strong>
                                    <span className="text-slate-500 font-medium"> — {proj.role}</span>
                                  </div>
                                  <div className="text-slate-500 text-[11px] italic font-medium">
                                    {proj.startDate} – {proj.endDate}
                                  </div>
                                </div>
                                <p className="text-slate-500 italic text-[11px]">
                                  {proj.description}
                                </p>
                                {proj.bullets && proj.bullets.length > 0 && (
                                  <ul className="list-disc pl-5 space-y-0.5 text-slate-700 leading-relaxed">
                                    {proj.bullets.map((b, bIdx) => (
                                      <li key={bIdx}>{b}</li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null;

                    case 'certifications':
                      return resume.certifications.length > 0 ? (
                        <div key="certifications" className="space-y-2">
                          <h3 className={`text-xs uppercase font-bold tracking-wider pb-1 ${
                            templateType === 'minimalist' ? 'text-black border-b border-black font-serif' : 'text-slate-800 border-b border-slate-200 print:text-black'
                          }`}>
                            Certifications & Credentials
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                            {resume.certifications.map((cert) => (
                              <div key={cert.id} className="flex flex-wrap items-center justify-between text-slate-700">
                                <div>
                                  <strong className={`font-bold ${templateType === 'minimalist' ? 'text-black font-serif' : 'print:text-black mb-0.5 text-slate-850'}`}>{cert.name}</strong>
                                  <span className="text-slate-500 text-[11px]"> ({cert.issuer})</span>
                                </div>
                                <span className="text-slate-550 text-[11px] italic">{cert.date}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null;

                    case 'education':
                      return (
                        <div key="education" className="space-y-2">
                          <h3 className={`text-xs uppercase font-bold tracking-wider pb-1 ${
                            templateType === 'minimalist' ? 'text-black border-b border-black font-serif' : 'text-slate-800 border-b border-slate-200 print:text-black'
                          }`}>
                            Education & Academic Background
                          </h3>
                          {resume.education.map((edu) => (
                            <div key={edu.id} className="text-xs space-y-1 leading-relaxed">
                              <div className="flex flex-wrap items-start justify-between">
                                <div>
                                  <strong className={`font-bold ${templateType === 'minimalist' ? 'text-black font-serif' : 'text-slate-850 print:text-black'}`}>{edu.schoolName}</strong>
                                  <span className="text-slate-500"> — {edu.degree} in {edu.fieldOfStudy}</span>
                                </div>
                                <div className="text-slate-500 italic">
                                  {edu.startDate} – {edu.endDate}
                                </div>
                              </div>
                              {edu.gpa && (
                                <p className="text-slate-500 text-[11px]">
                                  Cumulative GPA Score: {edu.gpa}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      );

                    default:
                      return null;
                  }
                })}

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
