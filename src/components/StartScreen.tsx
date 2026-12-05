import { ArrowRight, BookOpen } from 'lucide-react';
import { StorybookFrame } from './StorybookFrame';

interface StartScreenProps {
  onBegin: () => void;
  onJumpToQuiz: () => void;
}

export function StartScreen({ onBegin, onJumpToQuiz }: StartScreenProps) {
  return (
    <section
      aria-labelledby="start-hero-title"
      className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-14"
    >
      <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
        <p className="text-xs font-semibold tracking-wide text-[#8B1E24]">
          Korean Folk Culture · Interactive Story
        </p>

        <h1
          id="start-hero-title"
          className="font-display mt-3 text-3xl leading-[1.15] font-bold tracking-tight text-[#1C1917] sm:text-4xl lg:text-5xl"
        >
          Why Do Koreans Put Money in a Pig’s Mouth?
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#44403C] sm:text-lg">
          Walk past a grand opening in Korea and you might spot a curious sight: smiling
          guests bowing before a ritual table and tucking crisp cash into a pig’s mouth.
          Discover the ancient story behind Gosa, test your instincts, and pick up three
          everyday English idioms along the way.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onBegin}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#8B1E24] px-7 py-3 text-base font-semibold text-[#FFFDF8] shadow-sm transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
          >
            <span>Begin</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onJumpToQuiz}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D4C0A5] bg-[#FFFDF8] px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
          >
            <BookOpen className="h-4 w-4 text-[#8B1E24]" aria-hidden="true" />
            <span>Skip to Quiz</span>
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E3D3BE] pt-5 text-xs font-medium text-[#57534E]">
          <span>4 illustrated story cards</span>
          <span aria-hidden="true">·</span>
          <span>5 Myth or Fact questions</span>
          <span aria-hidden="true">·</span>
          <span>3 English expressions</span>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-6">
        <StorybookFrame
          src="/src/assets/images/gosa_cover_altar_1796452148850.jpg"
          alt="Traditional Korean Gosa ritual table at twilight with a ceremonial pig head holding money and a brass coin in its mouth, surrounded by candles, fruit, and rice cakes."
          caption="A traditional Gosa offering table prepared to wish peace and prosperity for a new venture."
        />
      </div>
    </section>
  );
}
