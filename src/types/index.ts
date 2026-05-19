export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

export interface GenerateRequest {
  imageBase64: string;
  subject: Subject;
  problemCount: number;
}

export interface GeneratedProblem {
  number: number;
  question: string;
  choices?: string[];
  answer: string;
  explanation: string;
}

export interface FillBlankProblem {
  number: number;
  sentence: string;
  answer: string;
}

export interface GenerateResponse {
  topicAnalysis: string;
  keyConcepts: string;
  similarProblems: GeneratedProblem[];
  fillBlanks: FillBlankProblem[];
}
