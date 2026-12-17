import cvPdfAsset from './assets/Md_Touhidul_Islam_CV.pdf';

export interface QuickFact {
  label: string;
  value: string;
}

export interface RoleEntry {
  title: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface CompanyExperience {
  company: string;
  location: string;
  roles: RoleEntry[];
}

export interface ProjectItem {
  title: string;
  dates: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  period: string;
  institution: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    initials: string;
    photoUrl: string;
    photoAlt: string;
    titleLine: string;
    tagline: string;
    location: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    cvUrl: string;
    cvFilename: string;
    languages: string;
  };
  navigation: NavItem[];
  quickFacts: QuickFact[];
  about: string[];
  experience: CompanyExperience[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  footer: {
    copyrightYear: string;
    creditName: string;
    creditUrl?: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Md. Touhidul Islam',
    initials: 'MTI',
    photoUrl: '/assets/aistudio/VAi_adc5d342.png',
    photoAlt: 'Md. Touhidul Islam',
    titleLine: 'AI Data Processing Associate | CSE Graduate | Aspiring AI Engineer',
    tagline:
      'Working across speech and text AI data pipelines, model training operations, and Python web engineering.',
    location: 'Rajshahi, Bangladesh',
    email: 'touhid0503@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/touhid0503',
    githubUrl: 'https://github.com/touhid0503',
    // Drag & drop your updated CV into src/assets/Md_Touhidul_Islam_CV.pdf to update the download file
    cvUrl: cvPdfAsset,
    cvFilename: 'Md_Touhidul_Islam_CV.pdf',
    languages: 'Bangla and English',
  },
  navigation: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
  ],
  quickFacts: [
    { label: 'Based in', value: 'Rajshahi, Bangladesh' },
    { label: 'Education', value: 'B.Sc. in CSE, Varendra University' },
    { label: 'Languages', value: 'Bangla and English' },
  ],
  about: [
    'I am a Computer Science and Engineering graduate from Varendra University, Rajshahi, with strong skills in Artificial Intelligence and software engineering. I currently work as an AI Data Processing Associate at Fixensy, focusing on speech recognition, data annotation, and quality assurance, and as a Senior Operational Officer at Craftly, handling AI model training, quality checking, and managing GPU contributors.',
    'Previously, I served as an R&D Intern at Fixensy, contributing to research, machine learning, backend development, and the IDP R&D Project. I am experienced in multilingual data annotation, QA, transcription, and speech/text AI pipelines across several languages.',
    'Skilled in Python web tools (Django, Flask, FastAPI) and AI work including machine learning, deep learning, and NLP, I have built real AI projects such as sentiment analysis, disease diagnosis, and prediction systems. I am looking to grow further as an AI Engineer.',
  ],
  // The first role marked current: true is automatically highlighted in the hero "Currently" slot.
  experience: [
    {
      company: 'Fixensy',
      location: 'Rajshahi',
      roles: [
        {
          title: 'AI Data Processing Associate',
          period: 'Nov 2026 – Present',
          current: true,
          bullets: [
            'Working on speech and text AI data projects, including Automatic Speech Recognition (ASR) data processing',
            'Performing accurate data annotation and transcription across multiple languages',
            'Conducting quality assurance checks to keep output consistent and aligned with project standards',
          ],
        },
        {
          title: 'R&D Intern',
          period: 'Sept 2026 – Oct 2026',
          bullets: [
            'Contributed to research, machine learning, and backend development on the IDP R&D Project',
            'Supported model development workflows spanning research, engineering, and applied ML',
            'Collaborated across research and engineering teams to advance document intelligence capabilities',
          ],
        },
        {
          title: 'Project Contributor',
          period: 'Aug 2026 – Sept 2026',
          bullets: [
            'Worked across multiple multilingual AI data projects: Vietnamese CSR, Malay QA, Tagalog TR, Embodied Video Annotation, Indonesian TTS, Tagalog QA, Indonesian ASR, Indonesian QA',
            'Delivered high-accuracy annotation, transcription, and QA output across diverse language pairs and data types under tight project timelines',
            'Adapted quickly across 8 distinct project types while maintaining quality and consistency',
          ],
        },
      ],
    },
    {
      company: 'Craftly',
      location: 'Remote',
      roles: [
        {
          title: 'Senior Operational Officer',
          period: 'Jun 2026 – Present',
          current: true,
          bullets: [
            'Managed daily work for a decentralized AI compute network, including model training and onboarding GPU contributors',
            'Tested the platform, found and tracked bugs, improved usability, and wrote documentation',
            'Managed the developer/user community and ran bilingual content plans to grow the network',
          ],
        },
        {
          title: 'Junior Operational Officer',
          period: 'May 2026 – Jun 2026',
          bullets: [
            'Supported daily operations for the decentralized AI compute network, assisting with GPU contributor onboarding',
            'Contributed to platform testing and issue tracking to improve reliability and usability',
            'Assisted in community engagement and content coordination for the developer/user base',
          ],
        },
        {
          title: 'Engineer',
          period: 'Apr 2026 – May 2026',
          bullets: [
            'Joined the Operations Department, contributing to early-stage platform testing and workflow setup',
            'Assisted with model training tasks and operational processes for the AI compute network',
            'Collaborated with the team to identify and report technical issues during onboarding',
          ],
        },
      ],
    },
    {
      company: 'Ukil',
      location: 'Remote',
      roles: [
        {
          title: 'Technology Intern',
          period: 'Feb 2026 – Jul 2026',
          bullets: [
            'Contributed to building software tools and improving digital workflows',
            'Worked on research, testing, and improving internal processes',
            'Collaborated with the team to identify technical issues and suggest practical solutions for smoother workflow',
          ],
        },
      ],
    },
  ],
  projects: [
    {
      title: 'Sentiment Analysis System',
      dates: 'Mar 2026 – May 2026',
      highlights: [
        'Built a tool to detect emotions and opinions in text using a Bidirectional LSTM model with 4-class classification',
        'Deployed the model as a FastAPI web app on Render for real-time predictions',
      ],
      tags: ['Bidirectional LSTM', 'NLP', 'FastAPI', 'Render'],
      githubUrl: 'https://github.com/touhid0503/sentiment_api',
    },
    {
      title: 'Heart Disease Diagnosis Support System',
      dates: 'Jan 2026 – Feb 2026',
      highlights: [
        'Built an AI model to help detect heart disease risk from patient data',
        'Trained and tested the model using machine learning techniques to improve diagnostic accuracy',
      ],
      tags: ['Machine Learning', 'Healthcare'],
      githubUrl: 'https://github.com/touhid0503/Heart_Disease_Diagnosis_Support_System',
    },
    {
      title: 'The Space Window',
      dates: '2025',
      highlights: [
        'Interactive educational platform built with Team Planet Savers for the NASA International Space Apps Challenge 2025 (Rajshahi), using real NASA data to help students explore space science',
      ],
      tags: ['NASA data', 'Education', 'Space Apps 2025'],
    },
  ],
  skills: [
    {
      category: 'Technical',
      items: ['Python', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'C++', 'C', 'Java'],
    },
    {
      category: 'Research / Professional',
      items: [
        'Data Annotation & QA',
        'Multilingual Data Pipelines (ASR/TTS/Transcription)',
        'Prompt Engineering',
        'Machine Learning',
        'Deep Learning',
        'NLP',
        'LLM',
        'R&D Project Support',
      ],
    },
    {
      category: 'Leadership / Coordination',
      items: [
        'Team Leadership',
        'Cross-functional Coordination',
        'Project Coordination',
        'Stakeholder Communication',
        'Community Management',
      ],
    },
    {
      category: 'Tools',
      items: ['Django', 'Flask', 'FastAPI', 'MySQL', 'Git', 'GitHub'],
    },
  ],
  education: [
    {
      degree: 'B.Sc. in Computer Science and Engineering',
      period: 'Jun 2022 – Jul 2026',
      institution: 'Varendra University',
      location: 'Rajshahi, Bangladesh',
    },
  ],
  certifications: [
    {
      title: 'AI for Immersive Technology',
      issuer: 'BHTPA, ICT Division, Government of Bangladesh',
      year: '2026',
    },
    {
      title: 'Data Analysis with Python: Zero to Pandas',
      issuer: 'Jovian',
      year: '2026',
    },
    {
      title: 'Aspire Leaders Program',
      issuer: 'Aspire Institute',
      year: '2026',
    },
    {
      title: 'AI+ Prompt Engineer™: Level 1',
      issuer: 'AI CERTs®',
      year: '2025',
    },
    {
      title: 'AgentX: Build Your Own Agent',
      issuer: 'NetCom Learning Bangladesh',
      year: '2025',
    },
    {
      title: 'Galactic Problem Solver',
      issuer: 'NASA Space Apps Challenge',
      year: '2025',
    },
    {
      title: 'Professional Digital Marketing',
      issuer: 'UY LAB',
      year: '2025',
    },
    {
      title: 'Fundamentals of Python for Web Development',
      issuer: 'Ostad',
      year: '2024',
    },
    {
      title: 'Fundamentals of Web Development',
      issuer: 'Ostad',
      year: '2024',
    },
  ],
  footer: {
    copyrightYear: '2027',
    creditName: 'HypnotiXstudio',
    creditUrl: 'https://www.facebook.com/HypnotiXstudio',
  },
};
