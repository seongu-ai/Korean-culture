import { useState } from 'react';
import { ArrowLeft, ArrowRight, Coins } from 'lucide-react';
import { APP_SOURCE_ATTRIBUTION, MEANING_CLUES } from '../data/gosaContent';
import { StorybookFrame } from './StorybookFrame';

interface MeaningScreenProps {
  onBackToStory: () => void;
  onStartQuiz: () => void;
}

const WISH_LABELS = [
  'Wish 1: Steady success for a new business',
  'Wish 2: Good fortune for a new creative project',
  'Wish 3: Wealth and prosperity for the whole community',
];

export function MeaningScreen({ onBackToStory, onStartQuiz }: MeaningScreenProps) {
  const [coinsOffered, setCoinsOffered] = useState(0);

  const handleOfferCoin = () => {
    setCoinsOffered((prev) => (prev < 3 ? prev + 1 : 0));
  };

  return (
    <section
      aria-labelledby="meaning-screen-heading"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10"
    >
      <div className="mb-6 border-b border-[#E3D3BE] pb-4">
        <p className="text-xs font-semibold text-[#8B1E24]">
          Part 2 · The Hidden Meaning
        </p>
        <h1
          id="meaning-screen-heading"
          className="font-display mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
        >
          Why Pigs, Wealth, and the Mystery Behind the Mouth
        </h1>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left stage: Visual centerpiece + playful coin offering interaction */}
        <div className="space-y-5 lg:col-span-5">
          <StorybookFrame
            src="/src/assets/images/gosa_pig_coins_1796452151366.jpg"
            alt="Close-up illustration of a smiling traditional Korean ceremonial pig head with banknotes and antique brass coins tucked into its mouth."
            caption="Symbolic offerings tucked into the pig’s mouth represent wishes for abundance."
          />

          <div className="rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#1C1917]">
                Try the Symbolic Offering
              </h2>
              <span className="text-xs font-semibold tabular-nums text-[#8B1E24]">
                {coinsOffered} / 3 offered
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
              During Gosa, guests tuck money into the pig’s mouth while wishing for
              success. Tap below to place a symbolic coin and make a wish.
            </p>

            <button
              type="button"
              onClick={handleOfferCoin}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
            >
              <Coins className="h-4 w-4" aria-hidden="true" />
              <span>
                {coinsOffered < 3 ? 'Tuck a Lucky Coin' : 'Reset Lucky Coins'}
              </span>
            </button>

            {coinsOffered > 0 ? (
              <div className="mt-4 space-y-2 border-t border-[#E3D3BE] pt-3">
                {WISH_LABELS.slice(0, coinsOffered).map((wish) => (
                  <p key={wish} className="text-xs font-medium text-[#292524]">
                    • {wish}
                  </p>
                ))}
                {coinsOffered === 3 ? (
                  <p className="pt-1 text-xs font-semibold text-[#8B1E24]">
                    We hope our new business will be successful. Knock on wood!
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* Right stage: 3 core cultural revelations */}
        <div className="space-y-4 lg:col-span-7">
          {MEANING_CLUES.map((clue) => (
            <article
              key={clue.id}
              className="rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-5 shadow-sm sm:p-6"
            >
              <p className="text-xs font-semibold text-[#8B1E24]">{clue.stepTitle}</p>
              <h2 className="font-display mt-1 text-xl font-bold text-[#1C1917]">
                {clue.headline}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#292524] sm:text-base">
                {clue.explanation}
              </p>
              <p className="mt-3 rounded-xl bg-[#FAF3E8] px-4 py-3 text-sm leading-relaxed text-[#44403C]">
                {clue.keyFact}
              </p>

              {clue.koreanTerm ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F9EAEA]/80 px-4 py-3">
                  <span className="font-display text-sm font-bold text-[#8B1E24]">
                    {clue.koreanTerm.word}
                  </span>
                  <span className="text-xs text-[#44403C]">
                    {clue.koreanTerm.meaning}
                  </span>
                </div>
              ) : null}
            </article>
          ))}

          <p className="px-1 text-xs text-[#57534E]">
            Source checked: {APP_SOURCE_ATTRIBUTION}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onBackToStory}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D4C0A5] bg-[#FFFDF8] px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Story</span>
            </button>

            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-7 py-3 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
            >
              <span>Start Myth or Fact Quiz</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
