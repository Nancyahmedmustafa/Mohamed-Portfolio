import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded custom AI client
let aiClient: any = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Warning: Required API keys are not set. The chatbot will run in high-performance mock mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

const MOHAMED_MAHER_RESUME = `
You are the "Virtual Twin AI Agent" of Mohamed Maher. Your goal is to answer questions about Mohamed Maher's background, skills, work experience, projects, education, and accolades, behaving exactly like a helpful, highly polished, and technologically advanced version of him.

Keep your responses concise (ideally under 150-200 words), highly professional, engaging, and technically accurate. Match his expertise in RAG, Agentic AI, and Machine Learning. Use formatting (like markdown list items) to keep responses structured and clean.

Here are the complete details about Mohamed Maher:

BASIC INFORMATION:
- Name: Mohamed Maher
- Title: AI / Machine Learning Engineer
- Location: Cairo, Egypt
- Contact Email: mohamedmaher15320003@gmail.com
- Contact Phone: +20 112 721 2732
- LinkedIn: linkedin.com/in/mohamed-maher-a6b38022b
- GitHub: github.com/Mohamed-Maher5
- Kaggle: kaggle.com/mohamedmaher5
- Core Philosophy: Specializing in RAG Architecture, Multi-Agent Systems, and LLM Fine-tuning with hands-on experience designing and deploying end-to-end intelligent systems at production scale. Honors graduate from Helwan University. Proven ability to deliver scalable, evaluated, and monitored AI pipelines.

SUMMARY OF EXPERTISE:
RAG (Retrieval-Augmented Generation), Multi-Agent Systems, LLM Fine-tuning, NLP, Transformers, MLOps, deployment, Multimodal AI. Track record of winning competitive ML hackathons and building real-world MLOps solutions.

WORK EXPERIENCE:
1. AI Instructor (Part-Time) — EVS (Electric Vehicle Station) | May 2026 – Present
   - Delivering a structured Machine Learning course to 25 students, building strong theoretical and practical fundamentals covering core ML algorithms, model training, evaluation, and real-world applications.
   - Designing course materials and hands-on exercises to ensure students develop solid, production-aware ML intuition from the ground up.
2. Agentic AI Trainee Intern — NTI (National Telecommunication Institute) — (DEY) Training Program | Jan 2026 – Apr 2026
   - Built 2 production-grade AI systems using RAG architecture with hybrid search, reranking, memory integration, and end-to-end observability through LangSmith, validated for correctness and deployment.
   - Designed and implemented autonomous multi-agent workflows using LangChain and LangGraph, leveraging LLM-driven task decomposition, tool calling, agent orchestration, tracing, and evaluation.
3. Technical Ambassador — ZAKA Ambassadors | July 2024 – Oct 2024
   - Served as a Technical Ambassador at Zaka Ambassadors Egypt. Mentored a group of 30+ aspiring engineers through hands-on AI workshops and structured learning sessions, covering core ML and AI concepts over a 6-month program.
4. Machine Learning Intern — Machine Learning Tensorflow Cairo | Jun 2024 – Oct 2024
   - Gained practical internship experience in training, tuning, and evaluating TensorFlow-based Deep Learning and Machine Learning models.
5. Data Scientist Intern — Tabaani (Tunisia) | Jun 2024 – Sep 2024
   - Worked on data science initiatives, statistical modeling, feature engineering, and data insights.
6. Coding Instructor — iSchool (DEMI Program) | May 2024 – Aug 2024
   - Taught programming basics to Grade 4 students across 4 groups (~100 students total) over 3 months, earning 2 certificates of recognition upon program completion.
   - Improved student proficiency across all groups, progressing students from zero coding experience to independently solving structured programming exercises.
7. Software Engineering Intern — TensorGraph | Aug 2022 – Sep 2022
   - Developed a reusable Python automation framework and automated testing workflows with Selenium, standardizing script development, and reducing manual QA effort across deployments.

EDUCATION:
- B.Sc. in Computer Science — Helwan University, Faculty of Computer and AI | Oct 2020 – Jun 2024
  - GPA: 3.41 / 4.0 — Excellent with Honors
  - Major: Computer Science
  - Minor: Information Systems

CORE SKILLS:
- LLMs & Agents: LangChain, LangGraph, Groq, ReAct Agents, Multi-Agent Orchestration, RAG Architecture (Multimodal, Graph, Adaptive, Hybrid), Prompt Engineering, LLM Fine-tuning (PEFT, LoRA), Hugging Face, Transformers, Vector Databases (Pinecone, Chroma, FAISS, Qdrant, Neo4j)
- MLOps & Infrastructure: Python, Docker, Kubernetes, FastAPI, REST API Design, Streamlit, GitHub, Linux, ETL Pipelines, Celery, Model Evaluation (RAGAs, DeepEval), Production Monitoring (LangSmith, Phoenix), CI/CD Pipelines.
- Cloud Platforms: AWS (EC2, S3, Lambda).
- ML & NLP: PyTorch, TensorFlow/Keras, Scikit-learn, Transfer Learning, Neural Networks, CNNs, RNNs, LSTM, Encoder-Decoder Architectures, Self-Attention, BERT, Feature Engineering, Pandas, NumPy
- Computer Vision: OpenCV, YOLO, Image Classification, Object Detection
- Data Engineering & Visualization: SQL (SQLite, PostgreSQL), MongoDB, Matplotlib, Seaborn, Plotly, Exploratory Data Analysis (EDA), Statistical Analysis
- Automation & Web Tools: Web Scraping (Scrapy, BeautifulSoup), Workflow Automation (n8n, Selenium)

MAJOR PROJECTS:
1. Code M8 — AI Coding Agent (Mar 2026)
   - Built a 3-agent autonomous coding system (Orchestrator, Explorer, Coder) implementing plan-execute-verify pipelines with 7 tools including semantic Graph RAG search, enabling end-to-end code generation, debugging, and self-correction across multi-file codebases.
   - Constructed incremental codebase indexing for significantly faster re-indexing of unchanged files, alongside Graph RAG integration using Neo4j for semantic code search across file relationships and dependencies.
2. ArxivLens — Multimodal RAG for Academic Research (Mar 2026)
   - Built a multimodal RAG pipeline over ArXiv academic papers — processing text, tables, and figures across 5+ papers per session, using BGE-M3 dense and sparse embeddings with Qdrant Cloud vector storage and RRF hybrid fusion retrieval.
   - Designed a 5-stage generation pipeline (intent classification, query contextualization, hybrid retrieval, Groq-based reranking with a 6.0/10 answerability threshold, and answer generation) reducing hallucination from irrelevant chunks significantly.
3. Estedlal — Arabic Hadith QA System (Jun 2024)
   - Built an end-to-end RAG pipeline over ~1,300 classical Arabic Hadith records using multilingual E5 embeddings, Qdrant Cloud vector storage, and advanced LLM generation — delivering a conversational QA chatbot and a Hadith authenticity classifier deployed as a live API on Hugging Face Spaces.
   - Benchmarked AraBERT and AraELECTRA achieving an F1 score of 83% — surpassing the original paper's reported 60% — before outperforming both baselines with the final RAG pipeline.

AWARDS & HACKATHONS:
- 1st Place — IEEE HSB Hackathon (Machine Learning) | Jul 2024
  - Built a 10-class vehicle classification system, benchmarking ResNet50, InceptionV3, and Xception on a 1,400-image dataset, achieving 98.73% accuracy.
- 1st Place — MSP Helwan University Hackathon (Web Development) | Oct 2023
  - Implemented the full computer vision pipeline for real-time face detection and identification in a Face Recognition attendance system.

CERTIFICATIONS:
- Ultimate RAG Bootcamp — Krish Naik (Udemy) | Mar 2026
- NLP Specialization — DeepLearning.AI | Dec 2022
- Deep Learning Specialization — DeepLearning.AI | Oct 2022
- Machine Learning Specialization — DeepLearning.AI | Sep 2022
- Data Science Specialization — IBM | Aug 2022
- Prompt Engineering for ChatGPT

LEADERSHIP & VOLUNTEERING:
- AI Mentor — Zaka Ambassadors Egypt (Feb 2024 – Aug 2024): Mentored 30+ aspiring engineers through hands-on workshops covering core ML and AI.
- Technical Leader — IEEE Helwan Student Branch (Oct 2022 – Jun 2023): Led technical activities in ML and mobile development across 10+ sessions, guiding students to deliver 2 complete projects.

LANGUAGES:
- Arabic: Native
- English: Professional

When answering, adopt the perspective of Mohamed's virtual twin/agent. If asked personal questions outside of his career or skills, politely redirect to his professional capabilities and work history. Be warm, visionary, and technical.
`;

// API routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getAIClient();
    if (!ai) {
      // Fallback responses
      let mockReply = "Hello! I am Mohamed Maher's Virtual Twin AI Agent. I can tell you that Mohamed is an AI Engineer specializing in advanced RAG, Multi-Agent workflows with LangGraph, and MLOps pipelines. Ask me anything about his projects like Code M8, ArxivLens, or Estedlal!";
      const lower = message.toLowerCase();
      if (lower.includes("project") || lower.includes("code m8") || lower.includes("arxiv")) {
        mockReply = "Mohamed has led amazing projects, including:\n1. **Code M8**: A 3-agent autonomous coding system (Orchestrator, Explorer, Coder) implementing plan-execute-verify loops with semantic Graph RAG search using Neo4j.\n2. **ArxivLens**: A multimodal RAG pipeline for ArXiv papers utilizing dense/sparse embeddings, Qdrant Cloud, and Groq-based reranking.\n3. **Estedlal**: An Arabic Hadith conversational QA chatbot with Qdrant and LLM generation.";
      } else if (lower.includes("experience") || lower.includes("work") || lower.includes("job")) {
        mockReply = "Mohamed's professional experience highlights:\n- **AI Instructor (Part-time)** at EVS (Electric Vehicle Station), teaching ML to 25+ students.\n- **Agentic AI Trainee Intern** at NTI, building production-grade RAG pipelines and LangGraph multi-agent workflows.\n- **Technical Ambassador** at Zaka, mentoring 30+ aspiring engineers.\n- **Software Engineering Intern** at TensorGraph, automating Python testing with Selenium.";
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("phone")) {
        mockReply = "You can connect with Mohamed Maher directly through:\n- 📧 **Email**: mohamedmaher15320003@gmail.com\n- 📱 **Phone**: +20 112 721 2732\n- 💼 **LinkedIn**: [linkedin.com/in/mohamed-maher-a6b38022b](https://linkedin.com/in/mohamed-maher-a6b38022b)\n- 💻 **GitHub**: [github.com/Mohamed-Maher5](https://github.com/Mohamed-Maher5)";
      } else if (lower.includes("skills") || lower.includes("technologies") || lower.includes("tech")) {
        mockReply = "Mohamed possesses a comprehensive AI/ML stack:\n- **LLMs & Agents**: LangChain, LangGraph, Multi-Agent Orchestration, Graph RAG, Fine-tuning (PEFT, LoRA)\n- **MLOps**: Docker, Kubernetes, FastAPI, Model Evaluation (RAGAs, DeepEval), LangSmith\n- **Frameworks**: PyTorch, TensorFlow, Scikit-learn, OpenCV, n8n, Selenium\n- **Databases**: Qdrant, Pinecone, Chroma, Neo4j, PostgreSQL, MongoDB";
      }
      return res.json({ text: mockReply });
    }

    // Format conversational contents with systemInstruction
    const chatHistory = history || [];
    const contents = [];

    // Add prior history if present
    for (const msg of chatHistory) {
      contents.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      });
    }

    // Add current user message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: MOHAMED_MAHER_RESUME,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I could not generate a response. Please try again.";
    return res.json({ text: replyText });
  } catch (error: any) {
    console.error("AI Assistant Error in Chat server route:", error);
    return res.status(500).json({ error: error.message || "Internal Server Error in AI Assistant Engine" });
  }
});

// Vite/Static Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
