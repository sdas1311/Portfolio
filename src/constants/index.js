import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.png";
import project5 from "../assets/projects/project-5.png";
import projectRag from "../assets/projects/project-rag.png";
import projectBreastCancer from "../assets/projects/project-breast-cancer.png";

export const HERO_CONTENT = `Software Engineer with experience in full-stack and AI-enabled application development, building responsive web applications, scalable backend services, REST APIs, and cloud-based solutions. Skilled in React, TypeScript, Python, C#/.NET, SQL/NoSQL databases, Azure, and CI/CD. Experienced in developing agentic AI applications, document-grounded RAG systems, MCP tools, and automated workflows, while delivering reliable software through testing, observability, and cross-functional collaboration.`;

export const EXPERIENCES = [
  {
    year: "Aug 2025 - Present",
    role: "Associate Software Engineer",
    company: "Bentley Systems, Kolkata",
    highlights: [
      "Developed REST APIs in C#/ASP.NET Core for asynchronous job lifecycle management, including EF Core transactions, batch updates, terminal-state handling, soft deletion, and background cleanup.",
      "Integrated audit-event processing with a transactional outbox, background delivery and acknowledgement, OIDC authentication, retries, and manual-review escalation to support traceable, resilient workflows.",
      "Instrumented distributed workflows with structured logging, stage-level events, and execution telemetry; developed Azure Application Insights dashboards, KQL queries, and alerts for intermittent failures.",
      "Created Azure DevOps YAML automation for certificate lifecycle tasks and cloud access management using Key Vault, service principals, and RBAC.",
      "Built an AI-assisted pull-request review tool along with deploying a model in Azure AI Foundry.",
      "Integrated an AI assistant into engineering software and developed MCP tools for natural-language-to-SQL queries, database reports, spreadsheet exports, and visualization capture.",
      "Migrated legacy C++/Qt desktop workflows to Python/PySide6, adapting UI and resource mappings while maintaining functional behavior and output consistency.",
      "Developed React/TypeScript features for engineering applications, including input forms, interactive 3D model visualization, state management, and frontend/backend communication.",
      "Built guided engineering workflows and analysis-result visualizations; supported major frontend library upgrades and compatibility fixes across applications.",
      "Integrated domain-specific analysis modules into an iTwin-based application, developing protobuf-based handlers for reliable service communication and serialized data processing.",
    ],
    technologies: ["C#", "ASP.NET Core", "EF Core", "Azure", "Azure DevOps", "KQL", "MCP", "Python", "PySide6", "React", "TypeScript", "iTwin.js"],
  },
  {
    year: "Jan 2025 - Jul 2025",
    role: "Software Engineering Intern",
    company: "Bentley Systems, Kolkata",
    highlights: [
      "Contributed to 3 PoC engineering applications, one of which was later selected for MVP development.",
      "Developed components for engineering-analysis visualization and 3D model interaction; created reusable UI tools and widgets to improve usability.",
      "Implemented Redux state management and persistence across application workflows.",
    ],
    technologies: ["React", "TypeScript", "Redux", "iTwin.js"],
  },
];

export const PROJECTS = [
  {
    title: "Enterprise Agentic RAG",
    image: projectRag,
    description:
      `Document-grounded agentic RAG pipeline with LangGraph planner/retriever/responder nodes, conversational memory, a FastAPI query endpoint, and a Streamlit chat interface.
      Parses and chunks PDF, DOCX, PPTX, HTML, and TXT documents locally; indexes Gemini embeddings in Qdrant and applies FlashRank semantic reranking to improve retrieval relevance.
      Includes NeMo Guardrails for unsafe/off-topic inputs, Portkey gateway routing with fallback, LangSmith/Logfire tracing, and a RAGAS-based evaluation suite with six metrics and a dedicated evaluation UI.`,
    technologies: ["Python", "LangGraph", "FastAPI", "Qdrant", "Streamlit", "Gemini Embeddings", "FlashRank", "NeMo Guardrails", "Portkey", "RAGAS"],
    source: "https://github.com/sdas1311/Enterprise-Agentic-RAG",
    visit: "",
  },
  {
    title: "Early Breast Cancer Detection (ML)",
    image: projectBreastCancer,
    description:
      `XGBoost-based machine-learning classification project comparing multiple models, using pandas, Matplotlib, and Seaborn for data preparation and visualization, with a Tkinter demonstration interface.
      Published with Springer Nature (2026).`,
    technologies: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn", "Tkinter"],
    source: "https://github.com/sdas1311/Machine-Learning-Model-for-Early-Breast-Cancer-Detection",
    visit: "https://link.springer.com/chapter/10.1007/978-3-032-27845-6_36",
  },
  {
    title: "Synchronous Chat",
    image: project1,
    description:
      `Responsive MERN-stack real-time chat application with JWT authentication, password hashing, and Socket.IO messaging, including emoji support and file upload/download.
      Uses Mongoose for data modeling, Multer for file handling, and Zustand for frontend state management.`,
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO", "JWT", "Mongoose", "Multer", "Zustand"],
    source: "https://github.com/sdas1311/Synchronous-Chat",
    visit: "",
  },
  {
    title:"CalBurnPredict",
    image: project2,
    description:
      `It is a Machine Learning Model created using ML Regression algorithms like Linear, DecisionTree,RandomForest, XGBoost.
      Dataset is collected from Kaggle and the model can be integrated with a simple web application to allow users to provide input and receive predictions on the number of calories burned.`,
    technologies: ["Numpy", "Pandas", "Matplotlib", "Python","Seaborn", "Sklearn", "Pickle"],
    source: "https://github.com/sdas1311/CalBurnPredict.git",
    visit: "",
  },
  {
    title: "WeatherWise",
    image: project3,
    description:
      `Real time weather forecasting & information showing website made using Tailwind CSS, JavaScript,ReactJS and Vite bundler.
      Visual Crossing Weather API is used from RapidAPI for fetching real time weather data.`,
    technologies: ["JavaScript", "RapidAPI", "React.js", "Tailwind CSS", "Vite"],
    source: "https://github.com/sdas1311/WeatherWise.git",
    visit: "https://weather123xyz.netlify.app/",
  },
  {
    title: "TaskTracker",
    image: project4,
    description:
      `A To-Do web app where one can create Task to do, edit that task, check that task as completed after completion and also remove that task. It is uses local storage of the browser to store the task and context API of React is used which increases code readability and maintainability.  `,
    technologies: ["Javascript", "React.js", "ContextAPI", "Local Storage", "Vite", "Tailwind CSS"],
    source: "https://github.com/sdas1311/TaskTracker.git",
    visit: "https://tasktracker1311.netlify.app/",
  },
];

export const EDUCATION = [
  {
    institution: "Netaji Subhash Engineering College",
    degree: "B.Tech, Computer Science and Engineering",
    duration: "2021 - 2025",
    score: "CGPA: 9.06/10",
  },
  {
    institution: "Scottish Church Collegiate School (WBCHSE)",
    degree: "Higher Secondary",
    duration: "2019 - 2021",
    score: "Percentage: 88.2%",
  },
  {
    institution: "Scottish Church Collegiate School (WBBSE)",
    degree: "Secondary",
    duration: "2008 - 2019",
    score: "Percentage: 86.43%",
  },
];

export const CERTIFICATIONS = [
  { title: "Published with Springer Nature: Machine Learning Model for Early Breast Cancer Detection", year: "2026", link: "https://link.springer.com/chapter/10.1007/978-3-032-27845-6_36" },
  { title: "AWS Academy Cloud Foundations", year: "2024", link: "https://www.credly.com/badges/989567b5-b563-4245-ad5d-539e26e81d91/public_url" },
  { title: "GirlScript Summer of Code Contributor", year: "2024", link: "https://www.linkedin.com/posts/soumya-das-5380a1221_girlscriptsummerofcode-girlscriptsummerofcode-activity-7195050573728030720-ZYkt" },
  { title: "NPTEL: Programming, Data Structures and Algorithms Using Python", year: "2022", link: "https://nptel.ac.in/noc/E_Certificate/NPTEL22CS26S33750520NPTEL2201029488" },
];

export const CONTACT = {
  address: "Kolkata, India",
  phoneNo: "+91-6289472734 ",
  email: "dasronisoumya13@gmail.com",
};
