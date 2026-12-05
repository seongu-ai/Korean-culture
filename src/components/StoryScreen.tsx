import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ENGLISH_EXPRESSIONS, STORY_CARDS } from '../data/gosaContent';
import { evaluateSwipeDelta, stepStoryCard } from '../utils/gosaLogic';
import { StorybookFrame } from './StorybookFrame';

interface StoryScreenProps {
  onCompleteStory: () => void;
}

export function StoryScreen({ onCompleteStory }: StoryScreenProps) {
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const dragStartX = useRef<number | null>(null);

  const currentCard = STORY_CARDS[cardIndex];
  const isFirst = cardIndex === 0;
  const isLast = cardIndex === STORY_CARDS.length - 1;
  const relatedExpression =
    currentCard.relatedExpressionIndex !== undefined
      ? ENGLISH_EXPRESSIONS[currentCard.relatedExpressionIndex]
      : undefined;

  const goNext = () => {
    if (isLast) {
      onCompleteStory();
      return;
    }
    setDirection(1);
    setCardIndex((prev) => stepStoryCard(prev, 'next'));
  };

  const goPrev = () => {
    if (isFirst) return;
    setDirection(-1);
    setCardIndex((prev) => stepStoryCard(prev, 'prev'));
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        if (cardIndex < STORY_CARDS.length - 1) {
          setDirection(1);
          setCardIndex((prev) => stepStoryCard(prev, 'next'));
        }
      } else if (event.key === 'ArrowLeft') {
        if (cardIndex > 0) {
          setDirection(-1);
          setCardIndex((prev) => stepStoryCard(prev, 'prev'));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cardIndex]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = event.clientX - dragStartX.current;
    dragStartX.current = null;

    const swipe = evaluateSwipeDelta(deltaX);
    if (swipe === 'next') {
      goNext();
    } else if (swipe === 'prev') {
      goPrev();
    }
  };

  return (
    <section
      aria-labelledby="story-screen-heading"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#E3D3BE] pb-4">
        <div>
          <p className="text-xs font-semibold text-[#8B1E24]">
            Part 1 · The Story of Gosa
          </p>
          <h1
            id="story-screen-heading"
            className="font-display mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
          >
            Swipe Through the Tradition
          </h1>
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Story card selector">
          {STORY_CARDS.map((card, index) => {
            const active = index === cardIndex;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Story card ${index + 1} of ${STORY_CARDS.length}: ${card.title}`}
                onClick={() => {
                  setDirection(index >= cardIndex ? 1 : -1);
                  setCardIndex(index);
                }}
                className={`min-h-[44px] min-w-[44px] rounded-lg border text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] ${
                  active
                    ? 'border-[#8B1E24] bg-[#8B1E24] text-[#FFFDF8]'
                    : 'border-[#DFCBB0] bg-[#FFFDF8] text-[#57534E] hover:border-[#8B1E24] hover:text-[#1C1917]'
                }`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="touch-pan-y select-none"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentCard.id}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-6">
              <StorybookFrame src={currentCard.imageSrc} alt={currentCard.imageAlt} />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#DFCBB0] bg-[#FFFDF8] p-5 shadow-sm sm:p-7 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57534E]">
                  <span className="font-semibold text-[#8B1E24]">
                    {currentCard.chapterLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Card {cardIndex + 1} of {STORY_CARDS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Swipe or tap Next</span>
                </div>

                <h2 className="font-display mt-3 text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {currentCard.title}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#292524]">
                  {currentCard.summary}
                </p>

                <div className="mt-5 rounded-xl bg-[#FAF3E8] p-4">
                  <p className="text-xs font-semibold text-[#8B1E24]">Folk Note</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#44403C]">
                    {currentCard.culturalNote}
                  </p>
                </div>

                {relatedExpression ? (
                  <div className="mt-3 rounded-xl bg-[#F9EAEA]/80 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8B1E24]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>English Expression Spotlight</span>
                    </div>
                    <p className="font-display mt-1 text-base font-bold text-[#1C1917]">
                      {relatedExpression.expression}
                    </p>
                    <p className="mt-1 text-sm text-[#44403C]">
                      {relatedExpression.example}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E3D3BE] pt-5">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={isFirst}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D4C0A5] bg-[#FFFDF8] px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-[#FFFDF8] transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
                >
                  <span>{isLast ? 'Uncover Hidden Meaning' : 'Next Card'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
