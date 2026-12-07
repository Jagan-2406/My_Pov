export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  problemSolved: string;
  architecture: string[];
  keyOutcome: string;
  award?: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  apkUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  skillsLearned: string[];
  certificate: boolean;
  certificateImage: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
  highlight: string;
  badge: string;
  certificateImage?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  category: string;
  certificateImage: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  description: string;
}

export const portfolioData = {
  profile: {
    name: 'Jagan V N',
    role: 'AI & Data Science Engineer',
    subRole: 'Full-Stack Developer • NLP & Speech • Spatial Computing (AR)',
    tagline: 'Driven by curiosity. Focused on innovation. Committed to impact.',
    statement:
      'Technology has always fascinated me—not just how it works behind the screen, but how it can solve tangible problems in daily life. As a B.Tech Artificial Intelligence & Data Science student, I build reliable, human-centric systems spanning real-time web applications, regional NLP models, and immersive augmented reality experiences.',
    mindset:
      'I believe progress comes from consistency, discipline, and actively tackling engineering challenges. Every project is an exercise in building software that is practical, accessible, and engineered with precision.',
    status: 'AVAILABLE FOR INTERNSHIPS & COLLABORATIONS',
    location: 'Chennai, Tamil Nadu, India',
    education: {
      degree: 'B.Tech in Artificial Intelligence & Data Science',
      institution: 'Chettinad College of Engineering and Technology (CCET)',
      timeline: '2023 – 2027',
      cgpa: '8.2 CGPA',
    },
    contacts: {
      email: 'vasujagan382@gmail.com',
      phone: '+91 9345591948',
      whatsapp: 'https://wa.me/919345591948',
      github: 'https://github.com/Jagan-2406',
      linkedin: 'https://www.linkedin.com/in/jagan2406',
      twitter: 'https://x.com/Jagan1529014',
      resumeFile: '/Jagan-Resume.pdf',
    },
    metrics: [
      { label: 'Academic Standing', value: '8.2 CGPA' },
      { label: 'Hackathon Award', value: '1st Prize (₹25k)' },
      { label: 'Core Projects', value: '4 Production Apps' },
      { label: 'Focus Domains', value: 'AI / Full-Stack / AR' },
    ],
  },

  projects: [
    {
      id: 'appointment-system',
      number: '01',
      title: 'Smart Appointment Scheduling System',
      tagline: 'Centralized multi-service scheduling engine with enterprise role-based access control',
      category: 'Full-Stack Web & Distributed Systems',
      problemSolved:
        'Resolves fragmented booking flows across healthcare, legal, and tech providers through conflict-free scheduling and real-time appointment tracking.',
      architecture: [
        'React.js SPA with modular state management',
        'Node.js & Express RESTful API with JWT authentication',
        'MongoDB document store with indexed booking queries',
        'Role-Based Access Control (Admin, Provider, Patient/Client)',
      ],
      keyOutcome:
        'Won 1st Prize at the state-level IBM Naan Mudhalvan Hackathon 2026, earning a ₹25,000 cash grant and official winner certification.',
      award: '1st Prize Winner — IBM Naan Mudhalvan Hackathon (₹25,000)',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'CSS3', 'Vercel'],
      githubUrl: 'https://github.com/Jagan-2406/Appointment_Scheduling',
      liveUrl: 'https://appointment-scheduling-zeta.vercel.app',
    },
    {
      id: 'tamil-nlp-platform',
      number: '02',
      title: 'Solla Marandha Kadhai – AI Tamil Learning Platform',
      tagline: 'Preserving and teaching regional dialect nuance through contextual NLP & voice synthesis',
      category: 'Natural Language Processing & Educational Tech',
      problemSolved:
        'Solves the scarcity of interactive conversational tools for regional Indic languages by pairing grammatical NLP parsing with dynamic dialogues.',
      architecture: [
        'Python Flask microservices handling NLP tokenization & syntax parsing',
        'Open-Tamil library for morphological analysis',
        'Claude AI API for conversational dialog generation and error corrections',
        'gTTS and Web Speech API pipeline for bidirectional speech recognition & synthesis',
      ],
      keyOutcome:
        'Successfully deployed an interactive platform generating real-life Tamil dialogues with grammatical validation and voice practice.',
      award: 'Featured Indic Language AI Initiative',
      technologies: [
        'Python',
        'Flask',
        'Open-Tamil',
        'Claude AI API',
        'SQLite',
        'Web Speech API',
        'gTTS',
        'JavaScript',
        'Vercel',
      ],
      githubUrl: 'https://github.com/Jagan-2406/Solla_marandha_kadhai.git',
      liveUrl: 'https://solla-marandha-kadhai.vercel.app',
    },
    {
      id: 'earthquake-ar',
      number: '03',
      title: 'Earthquake Awareness Using Augmented Reality',
      tagline: 'Interactive spatial disaster preparedness simulation projecting structural stress onto physical environments',
      category: 'Augmented Reality & Spatial Computing',
      problemSolved:
        'Bridges the gap between theoretical emergency drills and realistic spatial experiences by simulating seismic hazards directly on mobile devices.',
      architecture: [
        'Unity3D real-time physics engine simulating Richter-scale structural vibrations',
        'Google ARCore surface detection and real-world plane tracking',
        'C# event-driven simulation scripts and spatial audio positioning',
        'Native Android APK deployment optimized for mobile GPUs',
      ],
      keyOutcome:
        'Demonstrated practical spatial computing for disaster training without dedicated VR headsets, enabling accessible public safety education.',
      award: 'Mobile Spatial Computing Project',
      technologies: ['Unity3D', 'Google ARCore', 'C#', 'Python', 'Android Studio', 'Physics Engine'],
      githubUrl: 'https://github.com/Jagan-2406/My-AR',
      apkUrl: 'https://drive.google.com/drive/folders/1gaArdcPXETYJS9HnuyqUr-W_eh8y7Z4M?usp=sharing',
    },
    {
      id: 'brain-of-sensors',
      number: '04',
      title: 'Brain of Sensors (BoS)',
      tagline: 'AI-powered intelligent surveillance & incident prioritization system',
      category: 'Computer Vision & Real-Time Analytics',
      problemSolved:
        'Replaces passive CCTV monitoring with offline-first real-time object detection, zone-based incident tracking, and automated urgency classification.',
      architecture: [
        'YOLOv11 & OpenCV real-time object detection with GPU acceleration',
        'Rule-based Python engine for High, Medium, and Low urgency classification',
        'Zone-based incident monitoring with SQLite searchable history',
        'Flask live dashboard with Chart.js analytics and 7-day PDF reports',
      ],
      keyOutcome:
        'Delivered an offline-first surveillance pipeline combining real-time computer vision, prioritized alerting, and automated seven-day PDF incident reporting.',
      award: 'Offline-First AI Surveillance System',
      technologies: ['Python', 'YOLOv11', 'OpenCV', 'Flask', 'SQLite', 'Chart.js', 'JavaScript', 'HTML5/CSS3'],
      githubUrl: 'https://github.com/Jagan-2406/Brain-Of-Sensor',
    },
  ] as Project[],

  experience: [
    {
      role: 'Full-Stack Developer Intern',
      company: 'IBM',
      duration: 'Nov 2025 – Dec 2025',
      location: 'CCET, Karur',
      description:
        'Architected end-to-end full-stack web applications. Engineered responsive frontends, integrated RESTful APIs with secure JWT authentication, and structured database queries with strict schema validations.',
      skillsLearned: ['Full-Stack Architecture', 'REST APIs', 'Database Modeling', 'App Security'],
      certificate: true,
      certificateImage: '/certificates/Adroit-FullStack-Intern.jpg',
    },
    {
      role: 'Business Analytics Intern',
      company: 'IBM / Naan Mudhalvan',
      duration: 'Apr 2026 – May 2026',
      location: 'Virtual',
      description:
        'Specialized in enterprise business intelligence using IBM Cognos Analytics. Modeled relational and multidimensional datasets, produced interactive decision dashboards, and performed predictive performance trend forecasting.',
      skillsLearned: ['IBM Cognos Analytics', 'BI Modeling', 'Executive Dashboards', 'Data Storytelling'],
      certificate: true,
      certificateImage: '/certificates/Adroit-Cognos-Intern.jpg',
    },
  ] as ExperienceItem[],

  skillCategories: [
    {
      category: 'Core Languages',
      skills: ['Python', 'Java', 'C#', 'JavaScript (ES6+)', 'SQL', 'HTML5/CSS3'],
      description: 'Foundational programming across system scripting, OOP, and modern web standards.',
    },
    {
      category: 'Frontend & UI Engineering',
      skills: ['React.js', 'Tailwind CSS', 'TypeScript', 'Responsive Design', 'Vite', 'Lucide Icons'],
      description: 'Building accessible, fast, and high-contrast editorial web interfaces.',
    },
    {
      category: 'Backend & Data Infrastructure',
      skills: ['Node.js', 'Express.js', 'Flask', 'MongoDB', 'Supabase (PostgreSQL)', 'MySQL', 'SQLite'],
      description: 'Scalable RESTful microservices, role-based security, and relational data modeling.',
    },
    {
      category: 'AI, NLP & Analytics',
      skills: ['Natural Language Processing', 'Machine Learning', 'scikit-learn', 'Open-Tamil', 'Claude AI API', 'gTTS', 'Data Analysis'],
      description: 'Text parsing, conversational agents, regional language synthesis, and predictive models.',
    },
    {
      category: 'Spatial Computing & AR',
      skills: ['Unity3D', 'Google ARCore', 'Spatial Physics', 'Android Studio', 'C# Scripting'],
      description: 'Augmented reality mobile simulations, surface tracking, and environmental interactions.',
    },
    {
      category: 'Cloud, DevOps & Tooling',
      skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render', 'Netlify', 'Power BI'],
      description: 'CI/CD deployment, version control workflows, and business intelligence suites.',
    },
  ] as SkillCategory[],

  achievements: [
    {
      title: '1st Prize Winner — IBM Naan Mudhalvan Hackathon',
      issuer: 'IBM & Tamil Nadu State Skill Development Corporation',
      year: '2026',
      highlight: 'Awarded ₹25,000 cash grant for the Smart Appointment Scheduling Platform.',
      badge: 'State Winner • ₹25,000 Grant',
      certificateImage: '/certificates/NM IBM - HACK.png',
    },
    {
      title: 'Winner — Data Dive Contest',
      issuer: 'Department of AI & Data Science, CCET',
      year: '2025',
      highlight: 'Recognized for top analytic models, data reasoning, and business intelligence accuracy.',
      badge: 'Department Excellence',
    },
  ] as AchievementItem[],

  certifications: [
    {
      title: 'Full Stack Development',
      issuer: 'Adroit Technologies / IBM Business Partner',
      year: '2025',
      category: 'Full-Stack Engineering',
      certificateImage: '/certificates/Full-Stack-Development.jpg',
    },
    {
      title: 'Microsoft Certified: Power BI Data Analyst',
      issuer: 'Microsoft',
      year: '2026',
      category: 'Data Analytics',
      certificateImage: '/certificates/MICROSOFT-BI.png',
    },
    {
      title: 'NPTEL: Data Analytics with Python',
      issuer: 'Skill India / NPTEL',
      year: '2025',
      category: 'AI & Data Science',
      certificateImage: '/certificates/NPTEL-DA with PY.png',
    },
    {
      title: 'NPTEL: Ethical Hacking',
      issuer: 'Skill India / NPTEL',
      year: '2025',
      category: 'Cybersecurity',
      certificateImage: '/certificates/NPTEL-Ethical Hacking.png',
    },
    {
      title: 'Front-End Technologies Certification',
      issuer: 'IBM',
      year: '2025',
      category: 'Web Engineering',
      certificateImage: '/certificates/IBM Intern - Frontend.png',
    },
    {
      title: 'Introduction to Cognos Analytics',
      issuer: 'IBM',
      year: '2024',
      category: 'Business Intelligence',
      certificateImage: '/certificates/IBM Intern -cognos.png',
    },
  ] as CertificationItem[],

  jadeKnowledge: {
    name: 'Jade',
    role: "Jagan's AI Portfolio Companion",
    greeting:
      "Hello! I am Jade, Jagan's portfolio assistant. I can answer technical questions regarding his projects, IBM hackathon award, engineering stack, or how to get in touch.",
    suggestedQuestions: [
      'Tell me about the ₹25k IBM Hackathon project',
      'What is the Earthquake AR app?',
      'How does the Tamil NLP learning platform work?',
      'What is Jagan’s academic background?',
      'How do I contact or hire Jagan?',
    ],
    faq: [
      {
        question: 'hackathon',
        answer:
          'Jagan won 1st Prize and a ₹25,000 cash prize at the state-level IBM Naan Mudhalvan Hackathon 2026 for building the Smart Appointment Scheduling System—a multi-service booking engine with role-based access built on React, Node.js, and MongoDB.',
      },
      {
        question: 'ar',
        answer:
          'Jagan developed "Earthquake Awareness Using Augmented Reality" with Unity3D, Google ARCore, and C#. It simulates Richter-scale seismic vibrations and emergency evacuation hazards directly onto physical rooms via mobile Android devices.',
      },
      {
        question: 'tamil',
        answer:
          '"Solla Marandha Kadhai" is an AI-powered Tamil language learning platform created by Jagan using Python Flask, Open-Tamil NLP library, the Claude AI API, and speech recognition/synthesis to teach grammatical Tamil dialogues.',
      },
      {
        question: 'skills',
        answer:
          'Jagan works across Python, React.js, Node.js, Express, MongoDB, Flask, C#, Unity3D, ARCore, and Power BI. He focuses on practical software, machine learning, and spatial computing.',
      },
      {
        question: 'education',
        answer:
          'Jagan is pursuing his B.Tech in Artificial Intelligence & Data Science (2023–2027) at Chettinad College of Engineering and Technology (CCET) with an 8.2 CGPA.',
      },
      {
        question: 'contact',
        answer:
          'You can email Jagan directly at vasujagan382@gmail.com, reach out via WhatsApp at +91 9345591948, or connect on LinkedIn at linkedin.com/in/jagan2406.',
      },
    ],
  },
};
