import { ExperienceItem, ProjectItem, SkillCategory, CertificationItem, AwardItem, LeadershipItem } from "./types";

export const PERSONAL_INFO = {
  name: "Mohamed Maher",
  title: "AI / Machine Learning Engineer",
  location: "Cairo, Egypt",
  email: "mohamedmaher15320003@gmail.com",
  phone: "+20 112 721 2732",
  github: "https://github.com/Mohamed-Maher5",
  linkedin: "https://www.linkedin.com/in/mohamed-maher-a6b38022b/",
  kaggle: "https://kaggle.com/mohamedmaher5",
  summary: "AI Engineer specializing in RAG Architecture, Multi-Agent Systems, and LLM Fine-tuning, with hands-on experience designing and deploying end-to-end intelligent systems at production scale. Honors graduate from Helwan University with a proven ability to deliver scalable, evaluated, and monitored AI pipelines — from retrieval architecture to deployment."
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-evs",
    role: "AI Instructor (Part-Time)",
    company: "EVS (Electric Vehicle Station)",
    location: "6th of October, Cairo, Egypt",
    period: "May 2026 – Present",
    duration: "Present",
    type: "Part-Time",
    description: [
      "Delivering a structured Machine Learning course to 25 students, building strong theoretical and practical fundamentals covering core ML algorithms, model training, evaluation, and real-world applications.",
      "Designing course materials and hands-on exercises to ensure students develop solid, production-aware ML intuition from the ground up."
    ]
  },
  {
    id: "exp-nti",
    role: "Agentic AI Trainee Intern",
    company: "NTI (National Telecommunication Institute) — (DEY) Training Program",
    location: "Smart Village, Egypt",
    period: "Jan 2026 – Apr 2026",
    duration: "3 months",
    type: "Internship",
    description: [
      "Built 2 production-grade AI systems using RAG architecture with hybrid search, reranking, memory integration, and end-to-end observability through LangSmith, validated for correctness and deployment.",
      "Designed and implemented autonomous multi-agent workflows using LangChain and LangGraph, leveraging LLM-driven task decomposition, tool calling, agent orchestration, tracing, and evaluation."
    ]
  },
  {
    id: "exp-zaka",
    role: "Technical Ambassador / AI Mentor",
    company: "Zaka Ambassadors Egypt",
    location: "Lebanon / Egypt",
    period: "Jul 2024 – Oct 2024",
    duration: "4 months",
    type: "Volunteer",
    description: [
      "Served as Technical Ambassador and AI Mentor for Zaka Ambassadors Egypt.",
      "Mentored a group of 30+ aspiring engineers through hands-on AI workshops and structured learning sessions, covering core ML and AI concepts over a 6-month program."
    ]
  },
  {
    id: "exp-tensorflow",
    role: "Machine Learning Intern",
    company: "Machine Learning Tensorflow Cairo",
    location: "Cairo, Egypt",
    period: "Jun 2024 – Oct 2024",
    duration: "5 months",
    type: "Internship",
    description: [
      "Gained hands-on experience tuning and evaluating state-of-the-art Deep Learning models in TensorFlow and PyTorch.",
      "Conducted extensive model optimization research covering CNNs, transfer learning, and feature extraction."
    ]
  },
  {
    id: "exp-tabaani",
    role: "Data Scientist Intern",
    company: "Tabaani",
    location: "Tunisia (Remote)",
    period: "Jun 2024 – Sep 2024",
    duration: "4 months",
    type: "Internship",
    description: [
      "Assisted in crafting exploratory data analysis and predictive models for real-world datasets.",
      "Designed clean data engineering pipelines and statistical dashboards to derive key platform insights."
    ]
  },
  {
    id: "exp-ischool",
    role: "Coding Instructor",
    company: "iSchool — DEMI Program",
    location: "Cairo, Egypt",
    period: "May 2024 – Aug 2024",
    duration: "3 months",
    type: "Part-Time",
    description: [
      "Taught programming basics to Grade 4 students across 4 groups (~100 students total) over 3 months, earning 2 certificates of recognition upon program completion.",
      "Improved student proficiency across all groups, progressing students from zero coding experience to independently solving structured programming exercises by program end."
    ]
  },
  {
    id: "exp-tensorgraph",
    role: "Software Engineering Intern",
    company: "TensorGraph",
    location: "Cairo, Egypt",
    period: "Aug 2022 – Sep 2022",
    duration: "2 months",
    type: "Internship",
    description: [
      "Developed a reusable Python automation framework and automated testing workflows with Selenium, standardizing script development, and reducing manual QA effort across deployments."
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-codem8",
    title: "Code M8",
    subtitle: "3-Agent Autonomous Coding System",
    period: "Mar 2026",
    description: [
      "Collaborated to build a 3-agent autonomous coding system (Orchestrator, Explorer, Coder) implementing plan-execute-verify pipelines with 7 specialized tools, enabling end-to-end code generation, debugging, and self-correction.",
      "Constructed incremental codebase indexing for significantly faster re-indexing of unchanged files, alongside Graph RAG integration using Neo4j for semantic code search across file relationships and dependencies."
    ],
    technologies: ["LangGraph", "LangChain", "Neo4j", "Graph RAG", "Groq", "Python", "FastAPI"],
    impact: "Created a self-correcting agent workflow reducing manual debugging iterations by up to 70%.",
    githubUrl: "https://github.com/Mohamed-Maher5"
  },
  {
    id: "proj-arxivlens",
    title: "ArxivLens",
    subtitle: "Multimodal RAG for Academic Research",
    period: "Mar 2026",
    description: [
      "Built a multimodal RAG pipeline over ArXiv academic papers, processing text, tables, and figures across 5+ research papers per session, using BGE-M3 dense and sparse embeddings with Qdrant Cloud vector storage.",
      "Designed an elegant 5-stage generation pipeline (intent classification, query contextualization, hybrid retrieval, Groq-based reranking with an answerability threshold, and answer generation) that reduces hallucinations from irrelevant chunks significantly."
    ],
    technologies: ["Multimodal RAG", "BGE-M3", "Qdrant Cloud", "RRF Fusion", "Groq", "Python", "Streamlit"],
    impact: "Established a robust 6.0/10 answerability barrier that filtered out over 90% of out-of-context retrieval hallucinations.",
    githubUrl: "https://github.com/Mohamed-Maher5"
  },
  {
    id: "proj-estedlal",
    title: "Estedlal",
    subtitle: "Arabic Hadith QA & Authenticity System",
    period: "Jun 2024",
    description: [
      "Built an end-to-end RAG pipeline over ~1,300 classical Arabic Hadith records using multilingual E5 embeddings, Qdrant Cloud vector search, and advanced generative LLMs, delivering an intelligent conversational chatbot and classifier.",
      "Benchmarked AraBERT and AraELECTRA, achieving an exceptional F1 score of 83% — substantially surpassing the original paper's reported 60% baseline."
    ],
    technologies: ["Google GenAI", "Multilingual E5", "Qdrant Cloud", "AraBERT", "AraELECTRA", "Hugging Face"],
    impact: "Successfully deployed as a live API on Hugging Face Spaces, outperforming original baseline academic benchmarks.",
    githubUrl: "https://github.com/Mohamed-Maher5"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "LLMs & Agentic AI",
    iconName: "Cpu",
    skills: [
      { name: "LangChain & LangGraph", level: 95 },
      { name: "Multi-Agent Orchestration", level: 92 },
      { name: "RAG Architecture (Graph & Hybrid)", level: 95 },
      { name: "Prompt Engineering", level: 98 },
      { name: "LLM Fine-tuning (PEFT & LoRA)", level: 88 },
      { name: "Vector DBs (Qdrant, Neo4j, Pinecone)", level: 90 }
    ]
  },
  {
    title: "MLOps & Cloud",
    iconName: "Cloud",
    skills: [
      { name: "Docker & Kubernetes", level: 85 },
      { name: "FastAPI & REST APIs", level: 90 },
      { name: "Model Evaluation (RAGAs, DeepEval)", level: 92 },
      { name: "Production Monitoring (LangSmith, Phoenix)", level: 90 },
      { name: "AWS (EC2, S3, Lambda)", level: 82 },
      { name: "CI/CD & ETL Pipelines", level: 85 }
    ]
  },
  {
    title: "Machine Learning & NLP",
    iconName: "Brain",
    skills: [
      { name: "PyTorch & TensorFlow", level: 88 },
      { name: "Scikit-Learn", level: 92 },
      { name: "Transformers & Attention Mechanisms", level: 88 },
      { name: "BERT, CNNs, RNNs, LSTMs", level: 85 },
      { name: "Feature Engineering", level: 90 },
      { name: "Pandas & NumPy", level: 95 }
    ]
  },
  {
    title: "Computer Vision",
    iconName: "Eye",
    skills: [
      { name: "OpenCV", level: 88 },
      { name: "YOLO (Object Detection)", level: 90 },
      { name: "Image Classification", level: 85 }
    ]
  },
  {
    title: "Data Eng & Tools",
    iconName: "Database",
    skills: [
      { name: "SQL (PostgreSQL, SQLite)", level: 88 },
      { name: "MongoDB", level: 80 },
      { name: "Web Scraping (Scrapy, BeautifulSoup)", level: 85 },
      { name: "Workflow Automation (n8n, Selenium)", level: 88 }
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Ultimate RAG Bootcamp",
    issuer: "Krish Naik (Udemy)",
    date: "Mar 2026"
  },
  {
    name: "NLP Specialization",
    issuer: "DeepLearning.AI",
    date: "Dec 2022"
  },
  {
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "Oct 2022"
  },
  {
    name: "Machine Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "Sep 2022"
  },
  {
    name: "Data Science Specialization",
    issuer: "IBM",
    date: "Aug 2022"
  },
  {
    name: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University / Coursera",
    date: "2023"
  }
];

export const AWARDS: AwardItem[] = [
  {
    title: "1st Place Winner",
    event: "IEEE HSB Hackathon (Machine Learning Category)",
    date: "Jul 2024",
    description: [
      "Built an advanced 10-class vehicle classification system, benchmarking 3 different CNN architectures (ResNet50, InceptionV3, Xception) on a custom 1,400-image dataset.",
      "Achieved a highly competitive 98.73% classification accuracy using the Xception model integrated with custom transfer learning, fine-tuning, and robust data augmentation."
    ]
  },
  {
    title: "1st Place Winner",
    event: "MSP Helwan University Hackathon (Web Development Category)",
    date: "Oct 2023",
    description: [
      "Contributed as the core AI/ML Engineer on a team-based Face Recognition attendance system.",
      "Designed and implemented the complete real-time computer vision pipeline, executing seamless face detection, alignment, embedding extraction, and database-linked user identification."
    ]
  }
];

export const LEADERSHIPS: LeadershipItem[] = [
  {
    role: "AI Mentor & Technical Ambassador",
    organization: "Zaka Ambassadors Egypt",
    period: "Feb 2024 – Aug 2024",
    description: [
      "Mentored a hand-picked cohort of 30+ aspiring machine learning engineers across Egypt through structured technical curricula.",
      "Conducted interactive hands-on workshops, review sessions, and model training labs, cementing core AI and Deep Learning foundations over an intensive 6-month duration."
    ]
  },
  {
    role: "Technical Leader",
    organization: "IEEE Helwan Student Branch",
    period: "Oct 2022 – Jun 2023",
    description: [
      "Led the technical initiatives and workshops division in machine learning and mobile application development, conducting 10+ detailed academic and practical sessions.",
      "Guided multiple student groups to successfully deliver 2 complete cross-functional projects, co-organized the landmark 'Modifier 7' technical event, and sat on the review panel for final student project evaluations."
    ]
  }
];

export const EDUCATION = {
  degree: "B.Sc. in Computer Science",
  institution: "Helwan University, Faculty of Computer and AI",
  location: "Cairo, Egypt",
  period: "Oct 2020 – Jun 2024",
  details: "GPA: 3.41 / 4.0 — Excellent with Honors | Major: Computer Science | Minor: Information Systems"
};
