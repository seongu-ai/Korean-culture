import type { ScreenId } from '../utils/gosaLogic';

interface TopBarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onRestart: () => void;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'start', label: 'Start' },
  { id: 'story', label: 'Story' },
  { id: 'meaning', label: 'Meaning' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'end', label: 'Summary' },
];

export function TopBar({ currentScreen, onNavigate, onRestart }: TopBarProps) {
  return (
    <>
      <header className="sticky top-0 z-30 h-14 border-b border-[#E3D3BE] bg-[#FAF3E8]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('start')}
            className="font-display shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-[#1C1917] transition-colors hover:text-[#8B1E24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E24] sm:text-lg"
          >
            The Hidden Story of Gosa
          </button>

          <nav aria-label="Storybook chapters" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E24] ${
                    isActive
                      ? 'border-[#8B1E24] text-[#8B1E24]'
                      : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center">
            {currentScreen === 'start' ? (
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="min-h-[40px] shrink-0 whitespace-nowrap rounded-lg bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-[#FFFDF8] transition-colors hover:bg-[#70151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
              >
                Begin
              </button>
            ) : (
              <button
                type="button"
                onClick={onRestart}
                className="min-h-[40px] shrink-0 whitespace-nowrap rounded-lg border border-[#D4C0A5] bg-[#FFFDF8] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#8B1E24] hover:text-[#8B1E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24]"
              >
                Restart
              </button>
            )}
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile storybook chapters"
        className="border-b border-[#E3D3BE] bg-[#FAF3E8] px-2 md:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] flex-1 shrink-0 whitespace-nowrap border-b-2 px-2 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E24] ${
                  isActive
                    ? 'border-[#8B1E24] text-[#8B1E24]'
                    : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
