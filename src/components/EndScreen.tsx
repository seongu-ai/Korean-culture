import { useState } from 'react';
import { Award, Check, RotateCcw, Share2 } from 'lucide-react';
import {
  APP_SOURCE_ATTRIBUTION,
  ENGLISH_EXPRESSIONS,
} from '../data/gosaContent';
import {
  buildShareSummary,
  calculateQuizScore,
  getScoreMessage,
  type QuizState,
} from '../utils/gosaLogic';

interface EndScreenProps {
  quizState: QuizState;
  onReplay: () => void;
}

export function EndScreen({ quizState, onReplay }: EndScreenProps) {
  const score = calculateQuizScore(quizState);
  const message = getScoreMessage(score.correct, score.total);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [practicedIds, setPracticedIds] = useState<Record<string, boolean>>({});

  const shareText = buildShareSummary(score.correct, score.total);

  const handleShare = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: 'The Hidden Story of Gosa',
          text: shareText,
        });
        setShareFeedback('Shared what you learned about Gosa.');
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setShareFeedback('Copied your Gosa summary to the clipboard.');
        return;
      }
    } catch {
      // Fall through to inline message if user cancels Web Share or clipboard is unavailable
    }
    setShareFeedback('Summary ready below to copy and share with friends.');
  };

  const togglePracticed = (id: string) => {
    setPracticedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      aria-labelledby="end-screen-heading"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10"
    >
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left column: Quiz Score + Cultural Summary + Share/Replay */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-6 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8B1E24]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Final Chapter · Quiz Results</span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold text-[#8B1E24] tabular-nums">
                {score.correct}
              </span>
              <span className="font-display text-2xl font-semibold text-[#57534E] tabular-nums">
                / {score.total}
              </span>
            </div>

            <h1
              id="end-screen-heading"
              className="font-display mt-3 text-2xl font-bold text-[#1C1917]"
            >
              {message.headline}
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
              {message.detail}
            </p>

            <div className="mt-5 border-t border-[#E3D3BE] pt-4">
              <h2 className="font-display text-base font-bold text-[#1C1917]">
                Cultural Meaning Recap
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#292524]">
                Pigs have been sacred ritual offerings in Korea since the Goguryeo Kingdom
                and symbolize wealth, good fortune, and prosperity. People tuck money into
                the pig’s mouth during Gosa to wish for success—especially for a new
                business or project—helped by the similar sounds of <em>dwaeji</em> (pig)
                and <em>don</em> (money), even though the exact origin remains undocumented.
              </p>
              <p className="mt-3 text-xs text-[#57534E]">
                Source: {APP_SOURCE_ATTRIBUTION}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Share</span>
              </button>

              <button
                type="button"
                onClick={onReplay}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D4C0A5] bg-[#FFFDF8] px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play Again</span>
              </button>
            </div>

            {shareFeedback ? (
              <div
                aria-live="polite"
                className="mt-4 rounded-xl border border-[#DFCBB0] bg-[#FAF3E8] p-3.5 text-xs leading-relaxed text-[#292524]"
              >
                <p className="font-semibold text-[#8B1E24]">{shareFeedback}</p>
                <p className="mt-1 select-all text-[#44403C]">{shareText}</p>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right column: 3 English Expressions Review */}
        <div className="space-y-4 lg:col-span-7">
          <div className="border-b border-[#E3D3BE] pb-3">
            <p className="text-xs font-semibold text-[#8B1E24]">
              English Learning Point
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#1C1917]">
              Three Expressions About Luck & Tradition
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Review each expression, its meaning, and how to use it when talking about
              cultural stories.
            </p>
          </div>

          {ENGLISH_EXPRESSIONS.map((item, idx) => {
            const isPracticed = Boolean(practicedIds[item.id]);
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#8B1E24] tabular-nums">
                      Expression 0{idx + 1}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-bold text-[#1C1917]">
                      {item.expression}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePracticed(item.id)}
                    aria-pressed={isPracticed}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] ${
                      isPracticed
                        ? 'border-[#166534] bg-[#DCFCE7] text-[#14532D]'
                        : 'border-[#D4C0A5] bg-[#FAF3E8] text-[#44403C] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isPracticed ? 'Reviewed' : 'Mark Reviewed'}</span>
                  </button>
                </div>

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-[#57534E]">Meaning</dt>
                    <dd className="mt-0.5 text-[#1C1917]">{item.meaning}</dd>
                  </div>
                  <div className="rounded-xl bg-[#FAF3E8] px-4 py-3">
                    <dt className="text-xs font-semibold text-[#8B1E24]">Example</dt>
                    <dd className="mt-0.5 font-medium text-[#1C1917]">{item.example}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
