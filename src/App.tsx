import { useState } from 'react';
import { EndScreen } from './components/EndScreen';
import { MeaningScreen } from './components/MeaningScreen';
import { QuizScreen } from './components/QuizScreen';
import { StartScreen } from './components/StartScreen';
import { StoryScreen } from './components/StoryScreen';
import { TopBar } from './components/TopBar';
import { QUIZ_QUESTIONS } from './data/gosaContent';
import {
  createInitialQuizState,
  resolveInitialScreen,
  submitQuizAnswer,
  type QuizState,
  type ScreenId,
} from './utils/gosaLogic';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>(() =>
    typeof window !== 'undefined' ? resolveInitialScreen(window.location.search) : 'start',
  );
  const [quizState, setQuizState] = useState<QuizState>(() => createInitialQuizState());

  const handleSelectAnswer = (questionIndex: number, answer: 'myth' | 'fact') => {
    setQuizState((prev) => submitQuizAnswer(prev, questionIndex, answer));
  };

  const handleNextQuestion = () => {
    setQuizState((prev) => ({
      ...prev,
      currentIndex: Math.min(QUIZ_QUESTIONS.length - 1, prev.currentIndex + 1),
    }));
  };

  const handleRestart = () => {
    setQuizState(createInitialQuizState());
    setScreen('start');
  };

  const handleNavigate = (target: ScreenId) => {
    setScreen(target);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      data-screen={screen}
      className="korean-lattice-bg flex min-h-screen flex-col text-[#1C1917]"
    >
      <TopBar
        currentScreen={screen}
        onNavigate={handleNavigate}
        onRestart={handleRestart}
      />

      <main className="flex-1">
        {screen === 'start' ? (
          <StartScreen
            onBegin={() => handleNavigate('story')}
            onJumpToQuiz={() => handleNavigate('quiz')}
          />
        ) : null}

        {screen === 'story' ? (
          <StoryScreen onCompleteStory={() => handleNavigate('meaning')} />
        ) : null}

        {screen === 'meaning' ? (
          <MeaningScreen
            onBackToStory={() => handleNavigate('story')}
            onStartQuiz={() => handleNavigate('quiz')}
          />
        ) : null}

        {screen === 'quiz' ? (
          <QuizScreen
            quizState={quizState}
            onSelectAnswer={handleSelectAnswer}
            onNextQuestion={handleNextQuestion}
            onFinishQuiz={() => handleNavigate('end')}
          />
        ) : null}

        {screen === 'end' ? (
          <EndScreen quizState={quizState} onReplay={handleRestart} />
        ) : null}
      </main>

      <footer className="border-t border-[#E3D3BE] bg-[#FAF3E8]/90 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-[#57534E] sm:px-6">
          <span>The Hidden Story of Gosa</span>
          <span>
            Source: Encyclopedia of Korean Folk Culture – Gosa (Traditional Korean Ritual)
          </span>
        </div>
      </footer>
    </div>
  );
}
