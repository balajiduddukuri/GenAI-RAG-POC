import { InterviewQuestion } from './types';

export const QUESTIONS: InterviewQuestion[] = [
  // Introduction & GenAI
  {
    id: 'intro-1',
    category: 'Intro',
    question: "What is the latest work you've done on either GenAI, Agentic, or anything related to new technologies in general?"
  },
  {
    id: 'intro-2',
    category: 'Intro',
    question: "Are you into building the LLM? Are you more into the development of the model (training, fine-tuning) or into using the model (calling APIs)?"
  },
  {
    id: 'intro-3',
    category: 'Intro',
    question: "What was the problem at hand in your most recent GenAI project, how did you solve it, and what technical approach did you take?"
  },
  // Technical Deep Dive (RAG/Vector DB)
  {
    id: 'rag-1',
    category: 'RAG',
    question: "Does your model read images, tables, and other graphs or any other visualization from the knowledge base? Or only text?"
  },
  {
    id: 'rag-2',
    category: 'RAG',
    question: "What type of chunking techniques have you utilized in the project you mentioned?"
  },
  {
    id: 'rag-3',
    category: 'RAG',
    question: "Does your model compare the retrieved output from vector database? Is there any algorithm that does that comparison?"
  },
  {
    id: 'rag-4',
    category: 'RAG',
    question: "The chunk and your query is single, so does it compare with all vectors, or is there some optimization?"
  },
  {
    id: 'rag-5',
    category: 'RAG',
    question: "When you index the vector database, what algorithm does it use? Does it compare with every chunk (cosine) or use an optimized way?"
  },
  // LLM Principles
  {
    id: 'llm-1',
    category: 'LLM Principles',
    question: "What is the basic difference between the reasoning model and in general normal alignment (algorithm)?"
  },
  {
    id: 'llm-2',
    category: 'LLM Principles',
    question: "Why are the LLMs non-deterministic (producing different outputs for the same input)?"
  },
  {
    id: 'llm-3',
    category: 'LLM Principles',
    question: "What is the difference between Top-P and Top-K (sampling techniques)?"
  },
  // Coding
  {
    id: 'code-1',
    category: 'Coding',
    question: "From the given two set of arrays, your function should be able to find the maximum sum possible (by switching between two sorted arrays at common elements)."
  }
];