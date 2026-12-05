import { QUIZ_QUESTIONS, STORY_CARDS } from '../data/gosaContent';

export type ScreenId = 'start' | 'story' | 'meaning' | 'quiz' | 'end';

export const SCREEN_ORDER: ScreenId[] = ['start', 'story', 'meaning', 'quiz', 'end'];

export interface QuizAnswerRecord {
  questionId: string;
  selected: 'myth' | 'fact';
  isCorrect: boolean;
}

export interface QuizState {
  currentIndex: number;
  answers: Record<string, QuizAnswerRecord>;
}

export function resolveInitialScreen(search: string): ScreenId {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1' ? 'story' : 'start';
}

export function stepStoryCard(
  currentIndex: number,
  direction: 'next' | 'prev',
  totalCards: number = STORY_CARDS.length,
): number {
  if (totalCards <= 0) {
    return 0;
  }
  if (direction === 'next') {
    return Math.min(totalCards - 1, currentIndex + 1);
  }
  return Math.max(0, currentIndex - 1);
}

export function evaluateSwipeDelta(deltaX: number, threshold: number = 45): 'next' | 'prev' | null {
  if (deltaX <= -threshold) {
    return 'next';
  }
  if (deltaX >= threshold) {
    return 'prev';
  }
  return null;
}

export function createInitialQuizState(): QuizState {
  return {
    currentIndex: 0,
    answers: {},
  };
}

export function submitQuizAnswer(
  state: QuizState,
  questionIndex: number,
  selected: 'myth' | 'fact',
): QuizState {
  const question = QUIZ_QUESTIONS[questionIndex];
  if (!question) {
    return state;
  }
  if (state.answers[question.id]) {
    return state;
  }
  const isCorrect = question.answer === selected;
  return {
    ...state,
    answers: {
      ...state.answers,
      [question.id]: {
        questionId: question.id,
        selected,
        isCorrect,
      },
    },
  };
}

export function calculateQuizScore(state: QuizState): {
  correct: number;
  answered: number;
  total: number;
} {
  const records = Object.values(state.answers);
  const correct = records.filter((record) => record.isCorrect).length;
  return {
    correct,
    answered: records.length,
    total: QUIZ_QUESTIONS.length,
  };
}

export function getScoreMessage(correct: number, total: number): {
  headline: string;
  detail: string;
} {
  if (total <= 0) {
    return { headline: 'Journey Complete', detail: 'Explore the meaning of Gosa anytime.' };
  }
  if (correct === total) {
    return {
      headline: 'Master of Gosa Secrets',
      detail: 'You spotted every cultural myth and hidden historical fact.',
    };
  }
  if (correct >= 3) {
    return {
      headline: 'Sharp Cultural Explorer',
      detail: 'You uncovered the core traditions and surprising mysteries behind Gosa.',
    };
  }
  return {
    headline: 'Curious Traveler',
    detail: 'Folk traditions are full of surprises—review the clues below and try again anytime!',
  };
}

export function buildShareSummary(correct: number, total: number): string {
  return `I scored ${correct}/${total} on "The Hidden Story of Gosa"! Pigs have been sacred offerings in Korea since the Goguryeo Kingdom, symbolizing wealth and good fortune—and I learned 3 English expressions: "An old wives’ tale", "Knock on wood", and "Take it with a grain of salt".`;
}
