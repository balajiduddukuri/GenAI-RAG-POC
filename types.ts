
export interface InterviewQuestion {
  id: string;
  category: 'Intro' | 'RAG' | 'LLM Principles' | 'Coding';
  question: string;
  context?: string; // Optional context for the AI
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  RAG_SIMULATOR = 'RAG_SIMULATOR',
  CODING_CHALLENGE = 'CODING_CHALLENGE',
  INTERACTIVE_POC = 'INTERACTIVE_POC'
}

export interface RetrievalChunk {
  id: string;
  text: string;
  score: number;
  metadata: string;
}

// New types for Employee Platform
export interface KnowledgeDocument {
  id: string;
  title: string;
  category: 'HR' | 'IT' | 'Legal' | 'Project' | 'General';
  content: string;
  lastUpdated: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  sources?: string[]; // IDs of documents used
  workflow?: string; // If the message triggered a workflow
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  description: string;
}
