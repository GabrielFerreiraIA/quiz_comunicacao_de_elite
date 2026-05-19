import { useState, useEffect, useCallback } from 'react';
import { QUIZ_QUESTIONS } from '../data/questions';
import { calculateProfile, calculateScorePercent } from '../data/scoring';
import type { QuizAnswers, ProfileId } from '../types/quiz';

export function useQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [diagnosedProfile, setDiagnosedProfile] = useState<ProfileId | null>(null);
  const [scorePercent, setScorePercent] = useState(0);

  const totalQuestions = QUIZ_QUESTIONS.length;

  const isWelcome     = step === 0;
  const isQuestionStep = step > 0 && step <= totalQuestions;
  const isLoadingStep  = step === totalQuestions + 1;
  const isResultStep   = step === totalQuestions + 2;
  const isSalesStep    = step === totalQuestions + 3;

  const currentQuestionIdx = step - 1;
  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIdx] ?? null;

  const getHeadline = useCallback(
    (headline: string) => headline.replace('{name}', answers.name ?? 'você'),
    [answers.name],
  );

  const nextStep   = useCallback(() => setStep((s) => s + 1), []);
  const prevStep   = useCallback(() => setStep((s) => (s > 1 ? s - 1 : s)), []);
  const goToSales  = useCallback(() => setStep(totalQuestions + 3), [totalQuestions]);
  const reset      = useCallback(() => {
    setStep(0); setAnswers({}); setLoadingIndex(0);
    setDiagnosedProfile(null); setScorePercent(0);
  }, []);

  // Single-choice → auto-advance
  const handleSelectOption = useCallback(
    (id: keyof QuizAnswers, value: string) => {
      setAnswers((prev) => ({ ...prev, [id]: value }));
      setTimeout(nextStep, 400);
    },
    [nextStep],
  );

  // Text submit → advance immediately
  const handleTextSubmit = useCallback(
    (id: keyof QuizAnswers, value: string) => {
      if (!value.trim()) return;
      setAnswers((prev) => ({ ...prev, [id]: value.trim() }));
      nextStep();
    },
    [nextStep],
  );

  // Multi-select submit (requires explicit "Continuar" click)
  const handleMultiSelectSubmit = useCallback(
    (id: keyof QuizAnswers, values: string[]) => {
      if (values.length === 0) return;
      setAnswers((prev) => ({ ...prev, [id]: values }));
      nextStep();
    },
    [nextStep],
  );

  // Slider submit (requires explicit "Continuar" click)
  const handleSliderSubmit = useCallback(
    (id: keyof QuizAnswers, value: string) => {
      setAnswers((prev) => ({ ...prev, [id]: value }));
      nextStep();
    },
    [nextStep],
  );

  // Loading screen → calculate profile immediately; LoadingScreen calls nextStep when done
  // Safety fallback at 45s in case something goes wrong
  useEffect(() => {
    if (!isLoadingStep) return;

    const profile = calculateProfile(answers);
    const percent = calculateScorePercent(answers);
    setDiagnosedProfile(profile);
    setScorePercent(percent);

    const timerId = setTimeout(() => {
      setStep(totalQuestions + 2);
    }, 45000);

    return () => clearTimeout(timerId);
  }, [isLoadingStep]);

  return {
    step,
    answers,
    diagnosedProfile,
    scorePercent,
    totalQuestions,
    currentQuestion,
    currentQuestionIdx,
    isWelcome,
    isQuestionStep,
    isLoadingStep,
    isResultStep,
    isSalesStep,
    getHeadline,
    nextStep,
    prevStep,
    goToSales,
    reset,
    handleSelectOption,
    handleTextSubmit,
    handleMultiSelectSubmit,
    handleSliderSubmit,
  };
}
