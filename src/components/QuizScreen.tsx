import { ArrowRight, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/gosaContent';
import { calculateQuizScore, type QuizState } from '../utils/gosaLogic';

interface QuizScreenProps {
  quizState: QuizState;
  onSelectAnswer: (questionIndex: number, answer: 'myth' | 'fact') => void;
  onNextQuestion: () => void;
  onFinishQuiz: () => void;
}

export function QuizScreen({
  quizState,
  onSelectAnswer,
  onNextQuestion,
  onFinishQuiz,
}: QuizScreenProps) {
  const question = QUIZ_QUESTIONS[quizState.currentIndex];
  const record = quizState.answers[question.id];
  const score = calculateQuizScore(quizState);
  const isLastQuestion = quizState.currentIndex === QUIZ_QUESTIONS.length - 1;
  const progressPercent = ((quizState.currentIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section
      aria-labelledby="quiz-screen-heading"
      className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-10"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E3D3BE] pb-4">
        <div>
          <p className="text-xs font-semibold text-[#8B1E24]">
            Part 3 · Myth or Fact Quiz
          </p>
          <h1
            id="quiz-screen-heading"
            className="font-display mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
          >
            Separate Folklore from Fact
          </h1>
        </div>

        <div className="flex items-center gap-3 text-sm font-medium text-[#57534E] tabular-nums">
          <span>
            Question {quizState.currentIndex + 1} / {QUIZ_QUESTIONS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#1C1917]">
            Score: {score.correct} / {score.answered}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[#E6D7C3]"
        role="progressbar"
        aria-valuenow={quizState.currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={QUIZ_QUESTIONS.length}
      >
        <div
          className="h-full rounded-full bg-[#8B1E24] transition-transform duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8B1E24]">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>{question.sourceTag}</span>
        </div>

        <h2 className="font-display mt-3 text-xl leading-snug font-bold text-[#1C1917] sm:text-2xl">
          “{question.statement}”
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {(['myth', 'fact'] as const).map((choice) => {
            const label = choice === 'myth' ? 'Myth' : 'Fact';
            const isSelected = record?.selected === choice;
            const isActualAnswer = question.answer === choice;

            let buttonStyle =
              'border-[#D4C0A5] bg-[#FAF3E8] text-[#1C1917] hover:border-[#8B1E24] hover:bg-[#F9EAEA]';

            if (record) {
              if (isSelected && record.isCorrect) {
                buttonStyle = 'border-[#166534] bg-[#DCFCE7] text-[#14532D]';
              } else if (isSelected && !record.isCorrect) {
                buttonStyle = 'border-[#8B1E24] bg-[#F9EAEA] text-[#8B1E24]';
              } else if (isActualAnswer) {
                buttonStyle = 'border-[#166534] bg-[#F0FDF4] text-[#14532D]';
              } else {
                buttonStyle = 'border-[#E3D3BE] bg-[#FAF3E8]/60 text-[#78716C]';
              }
            }

            return (
              <button
                key={choice}
                type="button"
                disabled={Boolean(record)}
                onClick={() => onSelectAnswer(quizState.currentIndex, choice)}
                aria-pressed={isSelected}
                className={`flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 px-5 py-3.5 text-base font-bold transition-colors disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] ${buttonStyle}`}
              >
                {record && isActualAnswer ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                ) : null}
                {record && isSelected && !record.isCorrect ? (
                  <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                ) : null}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {record ? (
          <div
            aria-live="polite"
            className={`mt-6 rounded-xl border p-4 sm:p-5 ${
              record.isCorrect
                ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
                : 'border-[#E5C5C7] bg-[#F9EAEA] text-[#70151A]'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold">
              {record.isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Correct Answer</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Not quite — the correct answer is{' '}
                    {question.answer === 'fact' ? 'Fact' : 'Myth'}
                  </span>
                </>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#1C1917]">
              {question.explanation}
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={isLastQuestion ? onFinishQuiz : onNextQuestion}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
              >
                <span>{isLastQuestion ? 'See Your Results' : 'Next Question'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-5 text-center text-xs text-[#57534E]">
            Tap Myth or Fact to reveal the cultural explanation.
          </p>
        )}
      </div>
    </section>
  );
}
