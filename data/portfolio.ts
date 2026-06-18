export const skills = {
  "Languages": ["C++", "Java", "Python", "JavaScript", "TypeScript"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  "Backend & Data": ["Node.js", "Flask", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB", "pgvector", "Supabase"],
  "AI & Automation": ["Agentic AI", "AI Workflows", "LLM Workflows", "n8n Automation", "API Automation", "RAG basics", "Workflow Orchestration", "spaCy", "OpenCV", "scikit-learn", "MediaPipe"],
  "Tools": ["Git", "Docker", "VS Code"]
};

export const featuredProjects = [
  {
    title: "Dyslexia Facial Detection",
    kicker: "Research · Computer Vision",
    description: "FaceMesh-based detection using 400+ facial landmarks to identify subtle visual and muscular cues linked to reading difficulty.",
    metrics: ["85% accuracy", "<300ms APIs", "400+ landmarks"],
    stack: ["Python", "MediaPipe", "OpenCV", "scikit-learn"],
    color: "lime",
    repo: "https://github.com/sambhav674/Joyverse"
  },
  {
    title: "Semantic Discovery Engine",
    kicker: "AI · Full Stack",
    description: "An AI-powered recommendation platform using Gemini embeddings and pgvector similarity search across movies, music, and books.",
    metrics: ["Vector search", "Live filtering", "Multi-domain"],
    stack: ["FastAPI", "PostgreSQL", "React", "Gemini"],
    color: "cyan",
    repo: "https://github.com/sambhav674/Frontend-viara"
  },
  {
    title: "Smooth-In",
    kicker: "Travel Automation · Full Stack",
    description: "A smart hotel pre-arrival platform that parses itinerary PDFs, discovers verified hotel contacts, and prepares professional check-in communication from one dashboard.",
    metrics: ["PDF extraction", "Contact discovery", "JWT-secured"],
    stack: ["React", "FastAPI", "PostgreSQL", "SerpAPI"],
    color: "violet",
    repo: "https://github.com/sambhav674/smooth-In"
  }
];

export const navItems = ["About", "Skills", "Projects", "GitHub", "LeetCode", "Resume", "Contact"];
