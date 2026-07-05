import { Project, Experience, Education, Certification, Achievement, Participation } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'seatsense',
    title: 'SeatSense',
    type: 'Live Deployment · AI / Systems',
    status: 'live',
    description: 'An intelligent vacant seat recommendation system for Indian Railways, designed to find and rank available berths across partial journey segments.',
    bullets: [
      'Reverse-engineered IRCTC\'s Coach Composition API to scrape real-time coach data with auto-discovery of SL/3A coaches.',
      'Designed a km-weighted vacancy scoring formula to rank berths by actual usefulness across a passenger\'s journey segment.',
      'Implemented BFS-based route reconstruction from train source to search for multi-segment seat combinations.'
    ],
    tech: ['Python', 'FastAPI', 'Vanilla JS', 'Render', 'Vercel'],
    link: 'https://github.com/UKaran2811/SeatSense',
    visualType: 'seats'
  },
  {
    id: 'labellens',
    title: 'LabelLens',
    type: 'AI / NLP · RAG Pipeline',
    status: 'live',
    description: 'A Retrieval-Augmented Generation system that decodes dense, misleading ingredients on food product packaging to explain safety flags, allergen warnings, and health impacts.',
    bullets: [
      'Built a RAG architecture querying nutritional literature and food additive databases at inference time.',
      'Ensures grounded, citation-backed LLM responses to avoid hallucinated health claims.',
      'Translates chemical additive numbers (INS/E codes) into plain-English health impact explanations.'
    ],
    tech: ['RAG', 'Python', 'LLM', 'Vector Store', 'NLP'],
    link: 'https://github.com/UKaran2811/LabelLens',
    visualType: 'labellens'
  },
  {
    id: 'datalens',
    title: 'DataLens AI',
    type: 'Core AI · Data Intelligence',
    status: 'live',
    description: 'An AI-powered data visualization and semantic search platform designed to ingest complex datasets and provide real-time, intelligent lenses into large data systems.',
    bullets: [
      'Designed an end-to-end data intelligence pipeline combining custom visual charts with advanced AI search grounding.',
      'Built robust vector processing and indexing to parse, clean, and map multi-dimensional datasets smoothly.',
      'Implemented a beautiful, interactive, and responsive data exploration cockpit with real-time semantic analysis.'
    ],
    tech: ['AI Search', 'Vector Embeddings', 'React', 'Node.js', 'Data Visualization'],
    link: 'https://github.com/KushMehta9997/DataLens-AI',
    visualType: 'datalens'
  },
  {
    id: 'eventos',
    title: 'EventOS',
    type: 'SaaS · Event Management',
    status: 'platform',
    description: 'A full-stack event operating system streamlining registrations, ticketing, coordination, and real-time operations for large-scale campus fests.',
    bullets: [
      'Designed a highly responsive centralized admin panel for coordinators to track ticket sales and check-ins.',
      'Created a digital ticket generation system with QR codes for seamless entry scanning.',
      'Optimized backend queries to handle surge registration traffic during campus festivals.'
    ],
    tech: ['Full Stack', 'SaaS', 'React', 'Node.js', 'PostgreSQL'],
    visualType: 'event'
  },
  {
    id: 'pixex',
    title: 'Pixex.me',
    type: 'Live Product · Product Studio',
    status: 'live',
    description: 'A co-founded live product studio where design, engineering, and automation merge into high-performance web experiences. Taking ideas from zero to real-world users.',
    bullets: [
      'Co-founded a live digital studio, orchestrating technical decisions and product architecture.',
      'Integrated modern UI styling frameworks with serverless backends for scalable clients.',
      'Managed direct client pipelines, aligning technical solutions with active market demands.'
    ],
    tech: ['Product Strategy', 'Technical Architecture', 'Entrepreneurship', 'Web Dev'],
    link: 'https://www.pixex.me',
    visualType: 'pixex'
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'micrasquare',
    company: 'MicraSquare',
    period: 'May 2026 — Present',
    role: 'AI & Machine Learning Intern',
    type: 'Full-Time Internship · Surat',
    description: [
      'Applying core ML concepts and Python-driven AI pipelines to real-world industrial challenges.',
      'Building and refining model architectures under strict production efficiency constraints.',
      'Bridging academic ML theory with practical, containerized deployment systems.'
    ],
    tags: ['Python', 'Machine Learning', 'AI Systems', 'Data Pipelines'],
    current: true
  },
  {
    id: 'pixex_co',
    company: 'Pixex.me',
    period: '2023 — Present',
    role: 'Co-Founder',
    type: 'Co-Founded Venture · Remote',
    description: [
      'Directing technical architecture decisions, product roadmap strategy, and growth initiatives.',
      'Building and shipping digital solutions directly to the production market, serving active users.',
      'Fostering technical cross-functional collaboration between design, development, and marketing.'
    ],
    tags: ['Product Strategy', 'Entrepreneurship', 'Technical Architecture'],
    current: true
  },
  {
    id: 'adit_tpo',
    company: 'ADIT Training & Placement Cell',
    period: '2025 — Present',
    role: 'Training & Placement Coordinator',
    type: 'Campus Leadership Role',
    description: [
      'Acting as a primary liaison between ADIT\'s student community and corporate talent recruiters.',
      'Coordinating mock interviews, placement preparation sessions, and scheduling on-campus placement drives.',
      'Collaborating with department heads to support class career preparedness and resume validation.'
    ],
    tags: ['Communication', 'Coordination', 'Campus Placement', 'Student Leadership']
  },
  {
    id: 'adit_cr',
    company: 'ADIT CSD Department',
    period: '2023 — Present',
    role: 'Class Representative (CR)',
    type: 'Student Academic Leader',
    description: [
      'Representing the B.Tech Computer Science & Design batch to streamline communication with the faculty.',
      'Organizing study materials, academic scheduling, peer-tutoring sessions, and solving batch issues.',
      'Spearheading academic event execution and leading team efforts in collegiate tech festivals.'
    ],
    tags: ['Student Leadership', 'Academic Coordination', 'Communication']
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology — Computer Science & Design',
    institution: 'A.D. Patel Institute of Technology, CVM University, Anand, Gujarat',
    period: '2023 — 2027',
    status: 'Ongoing',
    scores: [
      { label: 'Current CGPA', value: '8.93 / 10' },
      { label: 'Enrollment ID', value: '12302130601073' }
    ],
    badges: ['CR Position', 'Placement Cell', 'AI/ML Focus', 'Design Systems']
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC) — Class 12 (Science)',
    institution: 'Gujarat Secondary & Higher Secondary Education Board',
    period: '2021 — 2023',
    status: 'Completed',
    scores: [
      { label: 'Percentile Rank', value: '80.41' },
      { label: 'Percentage', value: '65.38%' }
    ],
    badges: ['JEE Mains: 97.8 Percentile', 'Physics', 'Chemistry', 'Mathematics']
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC) — Class 10',
    institution: 'Gujarat Secondary Education Board',
    period: '2019 — 2021',
    status: 'Completed',
    scores: [
      { label: 'Percentile Rank', value: '94.15' },
      { label: 'Percentage', value: '84.00%' }
    ],
    badges: ['STEM Quiz AIR 23']
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'oracle_ai',
    name: 'AI Foundations Associate',
    issuer: 'Oracle',
    icon: '◈',
    link: 'https://drive.google.com/file/d/1EV7NaFbZCl1G6inT-UBsg07esMyT_HVC/view?usp=sharing'
  },
  {
    id: 'oracle_genai',
    name: 'Generative AI Professional',
    issuer: 'Oracle',
    icon: '⬡',
    link: 'https://drive.google.com/file/d/1kPzvfm8tdi0GhtRKQKeDjV_frhmYbja9/view?usp=sharing'
  },
  {
    id: 'stanford_cip',
    name: 'Code in Place 2025',
    issuer: 'Stanford University',
    icon: '◎',
    link: 'https://drive.google.com/file/d/1G8Xv9isnLEeUGrU5TeahqAilw1Ua56rZ/view?usp=sharing'
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'stem',
    value: 'AIR 23',
    label: 'STEM Quiz 2019',
    detail: 'All India Rank 23 out of hundreds of thousands of student participants nationwide.'
  },
  {
    id: 'jee',
    value: '97.8%',
    label: 'JEE Mains 2023',
    detail: 'National Percentile score in Joint Entrance Examination, ranking in the top 2.2% of 1.1 million aspirants.'
  },
  {
    id: 'cgpa',
    value: '8.93',
    label: 'B.Tech CGPA',
    detail: 'Outstanding cumulative academic standing in Computer Science & Design at ADIT, CVM University.'
  },
  {
    id: 'eureka',
    value: '1st',
    label: 'Eureka Jr. 2022',
    detail: 'All India Rank 1 in national entrepreneurship challenge organized by the E-Cell of IIT Bombay.'
  }
];

export const PARTICIPATIONS_DATA: Participation[] = [
  { id: 'sih2024', type: 'National Hackathon', title: 'SIH 2024', subtitle: 'Smart India Hackathon Participant' },
  { id: 'sih2025', type: 'National Hackathon', title: 'SIH 2025', subtitle: 'Smart India Hackathon Participant' },
  { id: 'odoo2024', type: 'ERP Hackathon', title: 'Odoo 2024', subtitle: 'Odoo Hackathon India Participant' },
  { id: 'cvmu2024', type: 'University Hackathon', title: 'CVMU 2024', subtitle: 'CVMU Hackathon Winner/Participant' }
];
