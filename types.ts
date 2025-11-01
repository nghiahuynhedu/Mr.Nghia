
export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  FILL_IN_THE_BLANK = 'FILL_IN_THE_BLANK',
  UNSCRAMBLE = 'UNSCRAMBLE',
}

export interface AnswerOption {
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  type: QuestionType;
  questionText: string | [string, string];
  options?: AnswerOption[];
  correctAnswer: string;
  unscrambleWords?: string[];
  explanation: string;
  category: 'Vocabulary' | 'Grammar';
}

export interface UserAnswer {
  questionId: number;
  answer: string | string[];
  isCorrect: boolean;
}
