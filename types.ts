
export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum Grade {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
  F = 'F'
}

export interface StudentData {
  name: string;
  attendance: number;
  studyHours: number;
  pastGPA: number;
  extracurriculars: number; // 1-10 scale
  sleepHours: number;
  socioeconomicStatus: 'Low' | 'Medium' | 'High';
}

export interface StudyWeek {
  week: number;
  focus: string;
  tasks: string[];
}

export interface DailyTimetable {
  time: string;
  activity: string;
}

export interface PredictionResults {
  riskLevel: RiskLevel;
  expectedGrade: Grade;
  passProbability: number;
  strengths: string[];
  weaknesses: string[];
  analysis: string;
  studyPlan: StudyWeek[];
  timetable: DailyTimetable[];
  motivation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
