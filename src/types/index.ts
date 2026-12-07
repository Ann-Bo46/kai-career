export type StudyForm = 'очная' | 'заочная';
export type TestCategory = 'tech' | 'economy' | 'management' | 'safety';

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  city: string | null;
  school: string | null;
  role: 'user' | 'admin';
}

export interface Speciality {
  id: string;
  code: string;
  title: string;
  description: string;
  forms: StudyForm[];
  exams: string[];
  subjects: string[];
  career: string;
  budget_places: number | null;
  image_url: string | null;
  accent_color: string;
  // Расширенный контент (только в локальных данных)
  tagline?: string;
  long?: string[];
  highlights?: { title: string; text: string }[];
  image?: string;
  gallery?: string[];
}

export interface QuestionOption {
  id: string;
  text: string;
  scores: Partial<Record<TestCategory, number>>;
}

export interface Question {
  id: string;
  text: string;
  category: TestCategory;
  options: QuestionOption[];
}

export interface TestResult {
  id: string;
  user_id: string | null;
  recommended_speciality_id: string;
  score: number; // процент совпадения 0–100
  answers: Record<string, string>; // questionId -> optionId
  created_at: string;
}

export type FetchStatus = 'loading' | 'error' | 'empty' | 'success';
