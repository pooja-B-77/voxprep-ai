export interface InterviewConfig {
  role: string;
  experienceLevel: string;
  interviewType: string;
  targetCompany: string;
  focusTopics: string[];
  resumeSkills?: string[];
}

export interface InterviewQuestion {
  id: string;
  text: string;
  difficulty: "easy" | "medium" | "hard";
  topic: string;
  followUp?: string;
}

export interface AnswerEvaluation {
  score: number;
  technicalAccuracy: number;
  communication: number;
  confidence: number;
  fillerWords: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export interface InterviewSession {
  id: string;
  config: InterviewConfig;
  questions: InterviewQuestion[];
  answers: { questionId: string; transcript: string; evaluation: AnswerEvaluation }[];
  startedAt: string;
  endedAt?: string;
}

export interface FeedbackReport {
  overallScore: number;
  technicalAccuracy: number;
  communication: number;
  confidence: number;
  fillerWordCount: number;
  strengths: string[];
  improvements: string[];
  topicScores: { topic: string; score: number }[];
  recommendations: string[];
}

export type Role = {
  id: string;
  title: string;
  icon: string;
  description: string;
};

export const ROLES: Role[] = [
  { id: "swe", title: "Software Engineer", icon: "Code2", description: "DSA, system design, coding rounds" },
  { id: "fullstack", title: "Full Stack Developer", icon: "Layers", description: "Frontend, backend, databases" },
  { id: "data-analyst", title: "Data Analyst", icon: "BarChart3", description: "SQL, statistics, data viz" },
  { id: "pm", title: "Product Manager", icon: "Target", description: "Strategy, metrics, user stories" },
  { id: "consultant", title: "Consultant", icon: "Briefcase", description: "Case studies, frameworks" },
  { id: "mba", title: "MBA Interviews", icon: "GraduationCap", description: "Leadership, strategy, fit" },
  { id: "upsc", title: "UPSC / Civil Services", icon: "Landmark", description: "GK, ethics, governance" },
];

export const EXPERIENCE_LEVELS = ["Fresher", "1–3 years", "5+ years"];
export const INTERVIEW_TYPES = ["Technical", "Behavioral", "System Design", "HR Round"];
export const TARGET_COMPANIES = ["Google", "Microsoft", "Amazon", "Startup", "Other"];
export const FOCUS_TOPICS = ["DSA", "React", "System Design", "SQL", "Machine Learning", "Statistics", "Data Analysis", "Leadership", "Communication"];
