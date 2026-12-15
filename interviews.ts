import type { InterviewCategory, InterviewQuestion } from '../types/interview';
import { TECHNICAL_QUESTIONS } from './technicalQuestions';
import { HR_QUESTIONS } from './hrQuestions';

export const TARGET_ROLES = [
  'Software Engineering Intern',
  'New Grad Full-Stack Developer',
  'Frontend Developer',
  'Backend / Cloud Engineer',
  'Data & Analytics Intern',
  'Product & Campus Placement',
] as const;

export const INTERVIEW_CATEGORIES: InterviewCategory[] = [
  {
    id: 'dsa-algorithms',
    title: 'Data Structures & Algorithms',
    trackType: 'Technical',
    summary:
      'Practice explaining time-space complexity, trade-offs, and step-by-step problem solving clearly aloud or in writing.',
    focusAreas: ['Hash Maps & Sliding Window', 'Trees & Graph Traversal', 'Big-O Trade-offs'],
    estimatedMinutes: 30,
    questionCount: 20,
  },
  {
    id: 'frontend-react',
    title: 'Frontend & Web Engineering',
    trackType: 'Technical',
    summary:
      'Cover browser rendering, React state architecture, accessibility, security, and core JavaScript execution fundamentals.',
    focusAreas: ['React Hooks & Re-renders', 'Event Loop & Async JS', 'Web Performance & A11y'],
    estimatedMinutes: 30,
    questionCount: 20,
  },
  {
    id: 'backend-systems',
    title: 'Backend & System Design',
    trackType: 'Technical',
    summary:
      'Design resilient APIs, caching layers, authentication flows, and scalable services suited for campus and junior roles.',
    focusAreas: ['REST API Design', 'Caching & Rate Limiting', 'Auth & Concurrency'],
    estimatedMinutes: 35,
    questionCount: 20,
  },
  {
    id: 'databases-sql',
    title: 'SQL & Data Modeling',
    trackType: 'Technical',
    summary:
      'Master relational schema normalization, indexing internals, query optimization, and ACID transaction guarantees.',
    focusAreas: ['B-Tree Indexing', 'Joins & Window Functions', 'Transactions & Isolation'],
    estimatedMinutes: 30,
    questionCount: 20,
  },
  {
    id: 'star-behavioral',
    title: 'STAR Behavioral Core',
    trackType: 'HR',
    summary:
      'Turn academic projects, hackathons, and internships into structured Situation-Task-Action-Result narratives.',
    focusAreas: ['Ownership & Accountability', 'Overcoming Technical Blockers', 'Measurable Impact'],
    estimatedMinutes: 25,
    questionCount: 20,
  },
  {
    id: 'leadership-teamwork',
    title: 'Leadership & Collaboration',
    trackType: 'HR',
    summary:
      'Demonstrate how you navigate disagreements, mentor peers, and align cross-functional student or engineering teams.',
    focusAreas: ['Constructive Disagreement', 'Team Alignment', 'Peer Support'],
    estimatedMinutes: 25,
    questionCount: 20,
  },
  {
    id: 'adaptability-growth',
    title: 'Adaptability & Problem Ownership',
    trackType: 'HR',
    summary:
      'Articulate how you handle tight deadlines, ambiguous requirements, mistakes, and rapid learning curves.',
    focusAreas: ['Learning Under Pressure', 'Post-Mortem Reflection', 'Ambiguity Handling'],
    estimatedMinutes: 25,
    questionCount: 20,
  },
  {
    id: 'career-placement',
    title: 'Career Goals & Company Fit',
    trackType: 'HR',
    summary:
      'Craft crisp, memorable responses for "Tell me about yourself", role motivation, and early-career growth trajectories.',
    focusAreas: ['Personal Elevator Pitch', 'Role Motivation', 'Strengths & Growth Areas'],
    estimatedMinutes: 20,
    questionCount: 20,
  },
];

export const QUESTION_BANK: InterviewQuestion[] = [
  ...TECHNICAL_QUESTIONS,
  ...HR_QUESTIONS,
];
