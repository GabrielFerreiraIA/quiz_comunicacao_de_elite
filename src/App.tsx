import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useQuiz } from './hooks/useQuiz';
import { ProgressBar } from './components/quiz/ProgressBar';
import { WelcomeScreen } from './components/quiz/WelcomeScreen';
import { QuizQuestion } from './components/quiz/QuizQuestion';
import { LoadingScreen } from './components/quiz/LoadingScreen';
import { DiagnosticReveal } from './components/result/DiagnosticReveal';
import { SalesPage } from './components/sales/SalesPage';

export default function App() {
  const quiz = useQuiz();
  const [navMode, setNavMode] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Ctrl+K → toggle nav mode
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setNavMode((v) => !v);
        return;
      }
      if (!navMode) return;
      // When nav mode is active: → = forward, ← = back, Esc = off
      if (e.key === 'ArrowRight' || e.key === 'l') quiz.nextStep();
      if (e.key === 'ArrowLeft'  || e.key === 'h') quiz.prevStep();
      if (e.key === 'Escape') setNavMode(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [navMode, quiz.nextStep, quiz.prevStep]);

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface flex flex-col items-center selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden">
      {/* Ctrl+K nav mode indicator */}
      <AnimatePresence>
        {navMode && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-full shadow-lg font-ui text-[10px] uppercase tracking-widest font-semibold"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            Nav ← → &nbsp;·&nbsp; Esc para sair
          </motion.div>
        )}
      </AnimatePresence>
      {quiz.isQuestionStep && quiz.currentQuestion?.type !== 'spin-transition' && (
        <ProgressBar step={quiz.step} total={quiz.totalQuestions} />
      )}

      <main
        className={`w-full max-w-[480px] px-container flex flex-col relative ${
          quiz.currentQuestion?.type === 'spin-transition' ? 'pt-0 pb-0' :
          quiz.isQuestionStep ? 'pt-[72px] pb-8' : 'pt-10 pb-12'
        } min-h-screen`}
      >
        <AnimatePresence mode="wait">
          {quiz.isWelcome && (
            <WelcomeScreen key="welcome" onStart={quiz.nextStep} />
          )}

          {quiz.isQuestionStep && quiz.currentQuestion && (
            <QuizQuestion
              key={`question-${quiz.currentQuestion.id}`}
              question={quiz.currentQuestion}
              answers={quiz.answers}
              getHeadline={quiz.getHeadline}
              onSelectOption={quiz.handleSelectOption}
              onTextSubmit={quiz.handleTextSubmit}
              onMultiSelectSubmit={quiz.handleMultiSelectSubmit}
              onSliderSubmit={quiz.handleSliderSubmit}
            />
          )}

          {quiz.isLoadingStep && (
            <LoadingScreen
              key="loading"
              gender={quiz.answers.gender}
              onComplete={quiz.nextStep}
            />
          )}

          {quiz.isResultStep && quiz.diagnosedProfile && (
            <DiagnosticReveal
              key="result"
              profileId={quiz.diagnosedProfile}
              scorePercent={quiz.scorePercent}
              userName={quiz.answers.name}
              gender={quiz.answers.gender}
              onContinue={quiz.goToSales}
            />
          )}

          {quiz.isSalesStep && (
            <SalesPage
              key="sales"
              profileId={quiz.diagnosedProfile}
              userName={quiz.answers.name}
              gender={quiz.answers.gender}
              onBack={quiz.prevStep}
            />
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
