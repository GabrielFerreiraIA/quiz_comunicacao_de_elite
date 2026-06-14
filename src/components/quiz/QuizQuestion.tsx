import { useRef, useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, CheckSquare, Square, Users, Brain, TrendingUp } from 'lucide-react';
import { QuizLogo } from './QuizLogo';
import type { QuizQuestion as QuizQuestionType, QuizAnswers } from '../../types/quiz';

function renderHighlightedHeadline(text: string, keywords?: string[]): ReactNode {
  if (!keywords || keywords.length === 0) return text;

  const escaped = [...keywords]
    .sort((a, b) => b.length - a.length)
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, i) => {
    const isKeyword = keywords.some((k) => k.toLowerCase() === part.toLowerCase());
    return isKeyword
      ? <span key={i} className="text-secondary font-bold">{part}</span>
      : part;
  });
}

function renderFormattedText(text: string): ReactNode {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-error">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

const SPIN_GRADIENT = 'linear-gradient(160deg, #120620 0%, #2d1248 40%, #4a1d6e 75%, #5f2580 100%)';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as any } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.3, ease: 'easeIn' as any } },
};

interface QuizQuestionProps {
  question: QuizQuestionType;
  answers: QuizAnswers;
  getHeadline: (text: string) => string;
  onSelectOption: (id: keyof QuizAnswers, value: string) => void;
  onTextSubmit: (id: keyof QuizAnswers, value: string) => void;
  onMultiSelectSubmit: (id: keyof QuizAnswers, values: string[]) => void;
  onSliderSubmit: (id: keyof QuizAnswers, value: string) => void;
}

// ─── CHOICE ──────────────────────────────────────────────────────
function ChoiceRenderer({
  question, answers, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSelectOption'>) {
  return (
    <div className="flex flex-col gap-3 mb-6 px-1">
      {question.options?.map((opt, idx) => {
        const isSelected = answers[question.id] === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onSelectOption(question.id, opt.value)}
            className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 group flex items-center gap-3 shadow-sm ${
              isSelected
                ? 'border-secondary bg-secondary-container shadow-secondary/15 -translate-y-0.5'
                : 'border-outline-variant/60 bg-white hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md'
            }`}
          >
            <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors border ${
              isSelected
                ? 'bg-secondary border-secondary text-white'
                : 'bg-surface-container border-outline-variant/80 text-primary/50 group-hover:border-secondary/40'
            }`}>
              <span className="font-headline font-semibold text-xs">{idx + 1}</span>
            </div>
            <div className="flex-grow pt-0.5">
              <span className={`block font-headline text-[15px] tracking-wide ${isSelected ? 'font-bold text-primary' : 'font-semibold text-on-surface'}`}>
                {opt.label}
              </span>
              {opt.subtext && (
                <span className="block mt-0.5 font-ui text-[11px] leading-relaxed text-on-surface-variant">
                  {opt.subtext}
                </span>
              )}
            </div>
            <ChevronRight
              size={16} strokeWidth={1.5}
              className={`shrink-0 transition-colors ${isSelected ? 'text-secondary' : 'text-secondary/50 group-hover:text-secondary'}`}
            />
          </button>
        );
      })}
    </div>
  );
}

// ─── CARDS WITH PHOTOS ────────────────────────────────────────────
function CardsRenderer({
  question, answers, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSelectOption'>) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6 px-1">
      {question.options?.map((opt) => {
        const isSelected = answers[question.id] === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onSelectOption(question.id, opt.value)}
            className={`relative rounded-2xl overflow-hidden aspect-[3/4] border-2 transition-all duration-300 ${
              isSelected ? 'border-secondary shadow-lg shadow-secondary/20 scale-[1.02]' : 'border-outline-variant'
            }`}
          >
            {/* Placeholder gradient while images not available */}
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              {opt.image ? (
                <img
                  src={opt.image}
                  alt={opt.label}
                  className="w-full h-full object-cover absolute inset-0"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ) : (
                <span className="text-3xl z-10 relative">{opt.emoji ?? '🎯'}</span>
              )}
            </div>
            <div className={`absolute inset-0 bg-gradient-to-t ${isSelected ? 'from-primary/90 via-primary/40' : 'from-black/70 via-black/20'} to-transparent`} />
            {isSelected && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-secondary flex items-center justify-center z-10">
                <span className="text-white text-[10px] font-bold">✓</span>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
              <p className={`font-headline text-[13px] font-bold leading-tight text-white mb-0.5`}>
                {opt.label}
              </p>
              {opt.subtext && (
                <p className="font-ui text-[10px] text-white/80 leading-tight line-clamp-2">
                  {opt.subtext}
                </p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─── MULTI-SELECT ─────────────────────────────────────────────────
function MultiSelectRenderer({
  question, answers, onMultiSelectSubmit,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onMultiSelectSubmit'>) {
  const current = (answers[question.id] as string[] | undefined) ?? [];
  const [selected, setSelected] = useState<string[]>(current);
  const max = question.maxSelections;

  const toggle = (value: string) => {
    setSelected((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (max && prev.length >= max) return [...prev.slice(1), value];
      return [...prev, value];
    });
  };

  return (
    <div className="flex flex-col gap-3 mb-6 px-1">
      {question.options?.map((opt) => {
        const isSelected = selected.includes(opt.value);
        return (
          <button
            key={opt.value}
            onClick={() => toggle(opt.value)}
            className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3 shadow-sm ${
              isSelected
                ? 'border-secondary bg-secondary-container shadow-secondary/15 -translate-y-0.5'
                : 'border-outline-variant/60 bg-white hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md'
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {isSelected
                ? <CheckSquare size={18} className="text-secondary" />
                : <Square size={18} className="text-outline-variant" />
              }
            </div>
            <div className="flex-grow">
              <span className={`block font-headline text-[15px] tracking-wide ${isSelected ? 'font-bold text-primary' : 'font-semibold text-on-surface'}`}>
                {opt.label}
              </span>
              {opt.subtext && (
                <span className="block mt-0.5 font-ui text-[11px] leading-relaxed text-on-surface-variant">
                  {opt.subtext}
                </span>
              )}
            </div>
          </button>
        );
      })}
      <button
        onClick={() => selected.length > 0 && onMultiSelectSubmit(question.id, selected)}
        disabled={selected.length === 0}
        className="w-full bg-primary text-on-primary py-3 rounded-full font-ui text-[10px] uppercase tracking-widest font-semibold shadow-lg active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed mt-1"
      >
        Continuar {selected.length > 0 && `(${selected.length})`}
      </button>
    </div>
  );
}

// ─── SLIDER ───────────────────────────────────────────────────────
function SliderRenderer({
  question, answers, onSliderSubmit,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSliderSubmit'>) {
  const min = question.sliderMin ?? 0;
  const max = question.sliderMax ?? 10;
  const current = answers[question.id] as string | undefined;
  // Default to 7 — anchors user toward high end
  const [value, setValue] = useState(current ? parseInt(current, 10) : 7);

  const steps = Array.from({ length: max - min + 1 }, (_, i) => i + min);

  const getContextLabel = (v: number) => {
    if (v <= 2) return 'Comunicação tem peso mínimo na sua trajetória';
    if (v <= 4) return 'Comunicação ainda é secundária nos seus resultados';
    if (v <= 6) return 'Comunicação tem papel relevante, mas não central';
    if (v <= 8) return 'Sua comunicação define boa parte dos seus resultados';
    if (v === 9) return 'Sua voz é determinante para tudo que você conquista';
    return 'Comunicação é a base de cada resultado que você alcança';
  };

  const getValueColor = (v: number): string => {
    if (v <= 3) return 'text-on-surface-variant';
    if (v <= 6) return 'text-primary';
    return 'text-secondary';
  };

  const getSegmentClass = (step: number): string => {
    if (step > value) return 'bg-outline-variant/30';
    if (value >= 8) return 'bg-secondary';
    if (value >= 5) return 'bg-primary/70';
    return 'bg-primary/40';
  };

  const showSocialProof = value >= 8;

  return (
    <div className="flex flex-col gap-5 mb-6 px-2">
      {/* Large value display */}
      <div className="flex flex-col items-center gap-1.5 py-2">
        <div className="flex items-end gap-1.5 leading-none">
          <motion.span
            key={value}
            initial={{ scale: 0.6, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            className={`font-headline text-[72px] font-bold leading-none transition-colors duration-500 ${getValueColor(value)}`}
          >
            {value}
          </motion.span>
          <span className="font-headline text-2xl font-semibold text-on-surface-variant/40 mb-3">/10</span>
        </div>
        <motion.p
          key={getContextLabel(value)}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className={`font-editorial italic text-[12px] text-center leading-snug px-4 transition-colors duration-300 ${getValueColor(value)}`}
        >
          {getContextLabel(value)}
        </motion.p>
      </div>

      {/* Segmented visual track */}
      <div className="relative">
        <div className="flex gap-[3px] items-end h-9 px-0.5 pointer-events-none" aria-hidden>
          {steps.map((step) => (
            <motion.div
              key={step}
              animate={{
                height: step === value ? 36 : step < value ? 24 : 14,
                opacity: step > value ? 0.35 : 1,
              }}
              transition={{ type: 'spring', stiffness: 600, damping: 32 }}
              className={`flex-1 rounded-full transition-colors duration-400 ${getSegmentClass(step)}`}
            />
          ))}
        </div>
        {/* Invisible range input layered on top for drag/click */}
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => setValue(parseInt(e.target.value, 10))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          style={{ touchAction: 'none' }}
        />
        {/* Min / Max labels */}
        <div className="flex justify-between mt-2 px-0.5">
          <span className="font-ui text-[8px] text-on-surface-variant/60 uppercase tracking-wide">
            {question.sliderMinLabel}
          </span>
          <span className="font-ui text-[8px] text-on-surface-variant/60 uppercase tracking-wide">
            {question.sliderMaxLabel}
          </span>
        </div>
      </div>

      {/* Social proof hint — appears at 8+ */}
      <AnimatePresence>
        {showSocialProof && (
          <motion.div
            key="social-proof"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="bg-secondary/8 border border-secondary/25 rounded-2xl px-4 py-2.5 text-center"
          >
            <p className="font-ui text-[9px] text-secondary uppercase tracking-wider font-semibold">
              ✦ Líderes e especialistas de alto impacto marcam 8–10
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <motion.button
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onSliderSubmit(question.id, String(value))}
        className="w-full bg-primary text-on-primary py-3.5 rounded-full font-ui text-[10px] uppercase tracking-widest font-semibold shadow-lg shadow-primary/20 transition-all"
      >
        Confirmar
      </motion.button>
    </div>
  );
}

// ─── EMOJI GRID (escolha única, cards quadrados com emoji grande) ─
function EmojiGridRenderer({
  question, answers, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSelectOption'>) {
  const opts  = question.options ?? [];
  const isOdd = opts.length % 2 !== 0;

  return (
    <div className="grid grid-cols-2 gap-3 mb-6 px-1">
      {opts.map((opt, idx) => {
        const isSelected  = answers[question.id] === opt.value;
        const isLastAlone = isOdd && idx === opts.length - 1;

        return (
          <button
            key={opt.value}
            onClick={() => onSelectOption(question.id, opt.value)}
            className={`relative flex flex-col items-center justify-center gap-3 aspect-square rounded-2xl border-2 transition-all duration-200 shadow-sm px-3 ${
              isLastAlone ? 'col-span-2 aspect-auto py-5' : ''
            } ${
              isSelected
                ? 'border-secondary bg-secondary-container shadow-secondary/15 -translate-y-0.5'
                : 'border-outline-variant/50 bg-white hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md'
            }`}
          >
            <motion.span
              animate={{ scale: isSelected ? 1.18 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className={isLastAlone ? 'text-5xl' : 'text-5xl'}
            >
              {opt.emoji ?? '•'}
            </motion.span>
            <div className="text-center">
              <p className={`font-headline font-bold leading-tight ${
                isLastAlone ? 'text-[15px]' : 'text-[13px]'
              } ${isSelected ? 'text-primary' : 'text-on-surface'}`}>
                {opt.label}
              </p>
              {opt.subtext && (
                <p className={`font-ui text-on-surface-variant mt-0.5 ${isLastAlone ? 'text-[11px]' : 'text-[9px]'}`}>
                  {opt.subtext}
                </p>
              )}
            </div>
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-5 h-5 rounded-full bg-secondary flex items-center justify-center"
              >
                <span className="text-white text-[9px] font-bold">✓</span>
              </motion.div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── MULTI CHIPS (multi-select em grid 2 colunas uniforme) ───────
function MultiChipsRenderer({
  question, answers, onMultiSelectSubmit,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onMultiSelectSubmit'>) {
  const current = (answers[question.id] as string[] | undefined) ?? [];
  const [selected, setSelected] = useState<string[]>(current);
  const max  = question.maxSelections;
  const opts = question.options ?? [];
  const isOdd = opts.length % 2 !== 0;

  const toggle = (value: string) => {
    setSelected((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (max && prev.length >= max) return prev;
      return [...prev, value];
    });
  };

  const atMax = !!max && selected.length >= max;

  return (
    <div className="flex flex-col gap-4 mb-6 px-1">
      <div className="grid grid-cols-2 gap-2.5">
        {opts.map((opt, idx) => {
          const isSelected  = selected.includes(opt.value);
          const isLastAlone = isOdd && idx === opts.length - 1;
          const isDisabled  = !isSelected && atMax;

          return (
            <button
              key={opt.value}
              onClick={() => !isDisabled && toggle(opt.value)}
              className={`flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border-2 transition-all duration-200 shadow-sm text-left ${
                isLastAlone ? 'col-span-2 justify-center' : ''
              } ${
                isSelected
                  ? 'border-secondary bg-secondary-container shadow-secondary/15 -translate-y-0.5'
                  : isDisabled
                  ? 'border-outline-variant/30 bg-surface-container/50 opacity-50 cursor-not-allowed'
                  : 'border-outline-variant/50 bg-white hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              {opt.emoji && <span className="text-xl shrink-0">{opt.emoji}</span>}
              <span className={`font-headline text-[13px] font-semibold leading-tight ${
                isSelected ? 'text-primary' : isDisabled ? 'text-on-surface-variant' : 'text-on-surface'
              }`}>
                {opt.label}
              </span>
              <AnimatePresence>
                {isSelected && (
                  <motion.span
                    key="check"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="w-4 h-4 rounded-full bg-secondary flex items-center justify-center ml-auto shrink-0"
                  >
                    <span className="text-white text-[8px] font-bold leading-none">✓</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      {/* Progress indicator */}
      <div className="flex items-center justify-between px-1">
        {max ? (
          <div className="flex gap-1.5 items-center">
            {Array.from({ length: max }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i < selected.length ? 'w-6 bg-secondary' : 'w-3 bg-outline-variant/40'
                }`}
              />
            ))}
            <span className="font-ui text-[9px] text-on-surface-variant ml-1">
              {selected.length}/{max}
            </span>
          </div>
        ) : (
          <span className="font-ui text-[9px] text-on-surface-variant">
            {selected.length} selecionado{selected.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      <button
        onClick={() => selected.length > 0 && onMultiSelectSubmit(question.id, selected)}
        disabled={selected.length === 0}
        className="w-full bg-primary text-on-primary py-3.5 rounded-full font-ui text-[10px] uppercase tracking-widest font-semibold shadow-lg active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Continuar
      </button>
    </div>
  );
}

// ─── EMOJI RIGHT (choice com emoji grande na ponta) ──────────────
function EmojiRightRenderer({
  question, answers, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSelectOption'>) {
  return (
    <div className="flex flex-col gap-3 mb-6 px-1">
      {question.options?.map((opt) => {
        const isSelected = answers[question.id] === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onSelectOption(question.id, opt.value)}
            className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all duration-200 group flex items-center gap-3 shadow-sm ${
              isSelected
                ? 'border-secondary bg-secondary-container shadow-secondary/15 -translate-y-0.5'
                : 'border-outline-variant/50 bg-white hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md'
            }`}
          >
            <div className="flex-grow">
              <span className={`block font-headline text-[15px] tracking-wide leading-snug ${isSelected ? 'font-bold text-primary' : 'font-semibold text-on-surface'}`}>
                {opt.label}
              </span>
              {opt.subtext && (
                <span className="block mt-0.5 font-ui text-[11px] leading-relaxed text-on-surface-variant">
                  {opt.subtext}
                </span>
              )}
            </div>
            <motion.span
              animate={{ scale: isSelected ? 1.2 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="text-2xl shrink-0 ml-1"
            >
              {opt.emoji ?? '→'}
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}

// ─── AGREEMENT (afirmação + concordo / às vezes / discordo) ──────
function AgreementRenderer({
  question, answers, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSelectOption'>) {
  const selected = answers[question.id] as string | undefined;

  const options = [
    { value: 'concordo', label: 'Concordo',  emoji: '😣' },
    { value: 'as_vezes', label: 'Às vezes',  emoji: '😐' },
    { value: 'discordo', label: 'Raramente', emoji: '🙂' },
  ] as const;

  return (
    <div className="flex flex-col gap-5 mb-6 px-1">
      {/* Statement box */}
      <div className="bg-white border border-outline-variant/60 rounded-2xl p-5 shadow-sm relative">
        <span className="absolute top-3 left-4 font-editorial text-4xl text-secondary/30 leading-none select-none">"</span>
        <p className="font-editorial italic text-[15px] text-primary leading-relaxed pt-4 pb-1 px-2 text-center">
          {renderHighlightedHeadline(question.headline, question.keywords)}
        </p>
        <span className="absolute bottom-3 right-4 font-editorial text-4xl text-secondary/30 leading-none select-none">"</span>
      </div>

      {/* 3 buttons */}
      <div className="flex gap-3">
        {options.map((opt) => {
          const isSelected = selected === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onSelectOption(question.id, opt.value)}
              className={`flex-1 flex flex-col items-center gap-2 py-4 px-2 rounded-2xl border-2 transition-all duration-200 shadow-sm ${
                isSelected
                  ? 'border-secondary bg-secondary-container shadow-secondary/15 -translate-y-1'
                  : 'border-outline-variant/50 bg-white hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              <motion.span
                animate={{ scale: isSelected ? 1.25 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="text-3xl"
              >
                {opt.emoji}
              </motion.span>
              <span className={`font-ui text-[10px] font-semibold uppercase tracking-wide ${isSelected ? 'text-secondary' : 'text-on-surface-variant'}`}>
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── SPIN: utilitários visuais ────────────────────────────────────

function AnimatedCounter({ target, duration = 1400 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const p = Math.min((performance.now() - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [target, duration]);
  return <>{count}</>;
}

function CountdownRing() {
  const R = 50, C = 2 * Math.PI * R;
  return (
    <div className="relative w-[128px] h-[128px] flex items-center justify-center mx-auto">
      <svg viewBox="0 0 128 128" className="absolute inset-0 -rotate-90 overflow-visible">
        <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
        <motion.circle cx="64" cy="64" r={R} fill="none" stroke="#c69c6d" strokeWidth="6"
          strokeLinecap="round" strokeDasharray={C}
          initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2.6, delay: 0.6, ease: 'easeInOut' }} />
      </svg>
      <motion.div className="flex flex-col items-center"
        initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.45, type: 'spring', stiffness: 200, damping: 22 }}>
        <span className="font-headline text-[52px] font-black text-white leading-none">3</span>
        <span className="font-ui text-[8px] uppercase tracking-[0.3em] text-secondary font-bold -mt-0.5">seg</span>
      </motion.div>
    </div>
  );
}

function AnimatedChartSVG() {
  return (
    <div className="w-full">
      <svg viewBox="0 0 300 130" className="w-full overflow-visible">
        {[30, 60, 90].map((y) => (
          <line key={y} x1="20" y1={y} x2="280" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        <motion.line x1="20" y1="105" x2="280" y2="105"
          stroke="rgba(255,255,255,0.18)" strokeWidth="1"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          style={{ transformOrigin: '20px 105px' }}
          transition={{ delay: 0.4, duration: 0.9 }} />
        {['Mês 1', 'Mês 2', 'Mês 3'].map((l, i) => (
          <motion.text key={l} x={20 + i * 130} y="120" fill="rgba(255,255,255,0.3)"
            fontSize="8" textAnchor="middle" fontFamily="Inter,sans-serif"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.15 }}>
            {l}
          </motion.text>
        ))}
        <motion.path d="M 20 100 C 90 98,160 94,280 86 L 280 105 L 20 105 Z"
          fill="rgba(255,255,255,0.04)"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.5 }} />
        <motion.path d="M 20 100 C 70 90,150 50,280 12 L 280 105 L 20 105 Z"
          fill="rgba(198,156,109,0.10)"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.6 }} />
        <motion.path d="M 20 100 C 90 98,160 94,280 86"
          stroke="rgba(255,255,255,0.30)" strokeWidth="2" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.7, duration: 1.7, ease: 'easeOut' }} />
        <motion.path d="M 20 100 C 70 90,150 50,280 12"
          stroke="#c69c6d" strokeWidth="2.5" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 2.1, ease: [0.22, 1, 0.36, 1] }} />
        <motion.circle cx="280" cy="86" r="3.5" fill="rgba(255,255,255,0.45)"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          style={{ transformOrigin: '280px 86px' }}
          transition={{ delay: 2.3, type: 'spring' }} />
        <motion.circle cx="280" cy="12" r="4.5" fill="#c69c6d"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          style={{ transformOrigin: '280px 12px' }}
          transition={{ delay: 2.6, type: 'spring' }} />
        <motion.text x="286" y="89" fill="rgba(255,255,255,0.4)" fontSize="7.5"
          fontFamily="Inter,sans-serif"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>
          Técnica
        </motion.text>
        <motion.text x="286" y="15" fill="#c69c6d" fontSize="7.5"
          fontFamily="Inter,sans-serif" fontWeight="700"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0 }}>
          Valor ↑
        </motion.text>
      </svg>
      <motion.div className="flex justify-center gap-6 mt-0.5"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-px bg-white/35" />
          <span className="font-ui text-[8px] text-white/40">Esforço Técnico</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-0.5 bg-secondary rounded-full" />
          <span className="font-ui text-[8px] text-secondary">Percepção de Valor</span>
        </div>
      </motion.div>
    </div>
  );
}

// ─── SPIN: VARIANTE VALIDATION ────────────────────────────────────
function ValidationVariant({ question, onContinue }: { question: QuizQuestionType; onContinue: () => void }) {
  return (
    <div className="relative z-10 flex flex-col items-center gap-6 px-5 py-10 text-center w-full">

      {/* Icon with ring */}
      <motion.div className="relative"
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 22 }}>
        <div className="w-16 h-16 rounded-full bg-white/8 border border-white/12 flex items-center justify-center">
          <Users size={28} className="text-secondary" strokeWidth={1.5} />
        </div>
        <div className="absolute inset-0 rounded-full bg-secondary/12 blur-xl" />
      </motion.div>

      {/* Headline */}
      <motion.h2 className="font-headline text-[32px] font-black text-white leading-tight max-w-[88%]"
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.38, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
        {question.headline}
      </motion.h2>

      {/* Stat card */}
      <motion.div className="w-full rounded-3xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.58 }}>

        {/* Top accent line */}
        <div className="h-[1.5px]" style={{ background: 'linear-gradient(90deg,transparent,#c69c6d,transparent)' }} />

        <div className="px-6 pt-5 pb-6 flex flex-col gap-4">
          {/* Counter */}
          <div className="flex items-end gap-1 leading-none">
            <span className="font-headline text-[72px] font-black text-secondary leading-none">
              <AnimatedCounter target={78} duration={2200} />
            </span>
            <span className="font-headline text-[36px] font-bold text-secondary/45 mb-2">%</span>
          </div>

          {/* Dot grid — 100 dots, 78 amber */}
          <div className="flex gap-[4px] flex-wrap">
            {Array.from({ length: 100 }, (_, i) => (
              <motion.div key={i}
                className={`w-[6px] h-[6px] rounded-full ${i < 78 ? 'bg-secondary/75' : 'bg-white/10'}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.012, type: 'spring', stiffness: 500, damping: 22 }}
              />
            ))}
          </div>

          <p className="font-ui text-[12px] text-white/55 leading-relaxed text-left">
            {question.spinStatDesc}
          </p>
        </div>
      </motion.div>

      {/* Conceito */}
      <motion.div className="flex items-center gap-3 w-full px-1"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}>
        <div className="flex-1 h-px bg-white/10" />
        <span className="font-ui text-[8px] uppercase tracking-[0.28em] text-secondary/55 font-semibold whitespace-nowrap">
          A Maldição do Especialista
        </span>
        <div className="flex-1 h-px bg-white/10" />
      </motion.div>

      {/* Subtext */}
      {question.subtext && (
        <motion.p className="font-editorial italic text-[13px] text-white/42 leading-relaxed max-w-[90%] -mt-1"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.35 }}>
          {question.subtext}
        </motion.p>
      )}

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6 }}
        whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}
        onClick={onContinue}
        className="flex items-center gap-2.5 bg-secondary text-primary px-9 py-3.5 rounded-full font-ui text-[10px] uppercase tracking-[0.24em] font-bold shadow-lg shadow-secondary/25 hover:shadow-secondary/40 transition-all mt-1"
      >
        {question.spinButtonLabel ?? 'Continuar'} <ChevronRight size={13} />
      </motion.button>
    </div>
  );
}

// ─── SPIN: VARIANTE INSIGHT ────────────────────────────────────────
function InsightVariant({ question, onContinue }: { question: QuizQuestionType; onContinue: () => void }) {
  return (
    <div className="relative z-10 flex flex-col items-center gap-5 px-5 py-10 text-center w-full">

      {/* Badge */}
      <motion.div
        className="bg-secondary/15 border border-secondary/30 rounded-full px-5 py-1.5 flex items-center gap-2"
        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}>
        <Brain size={12} className="text-secondary" />
        <span className="font-ui text-[9px] uppercase tracking-[0.3em] text-secondary font-bold">Você Sabia?</span>
      </motion.div>

      {/* Ring countdown */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.28, type: 'spring', stiffness: 200, damping: 20 }}>
        <CountdownRing />
      </motion.div>

      {/* Headline */}
      <motion.h2 className="font-headline text-[30px] font-black text-white leading-tight max-w-[92%]"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.52, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
        {question.headline}
      </motion.h2>

      {/* Main fact — destaque com borda âmbar esquerda */}
      {question.subtext && (
        <motion.div className="w-full rounded-2xl px-5 py-4 text-left"
          style={{ background: 'rgba(198,156,109,0.06)', borderLeft: '3px solid rgba(198,156,109,0.55)' }}
          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.75 }}>
          <p className="font-ui text-[13px] text-white/72 leading-relaxed">
            {question.subtext}
          </p>
        </motion.div>
      )}

      {/* Secondary paragraph */}
      {question.spinBody && (
        <motion.div className="w-full rounded-2xl bg-white/4 border border-white/8 px-5 py-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}>
          <p className="font-editorial italic text-[13px] text-white/50 leading-relaxed text-center">
            {question.spinBody}
          </p>
        </motion.div>
      )}

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35 }}
        whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}
        onClick={onContinue}
        className="flex items-center gap-2.5 bg-secondary text-primary px-9 py-3.5 rounded-full font-ui text-[10px] uppercase tracking-[0.24em] font-bold shadow-lg shadow-secondary/25 hover:shadow-secondary/40 transition-all mt-1"
      >
        {question.spinButtonLabel ?? 'Continuar'} <ChevronRight size={13} />
      </motion.button>
    </div>
  );
}

// ─── SPIN: VARIANTE CHART ─────────────────────────────────────────
function ChartVariant({ question, onContinue }: { question: QuizQuestionType; onContinue: () => void }) {
  return (
    <div className="relative z-10 flex flex-col items-center gap-5 px-5 py-10 text-center w-full">

      {/* Icon */}
      <motion.div className="relative"
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 22 }}>
        <div className="w-14 h-14 rounded-full bg-white/8 border border-white/12 flex items-center justify-center">
          <TrendingUp size={24} className="text-secondary" strokeWidth={1.5} />
        </div>
        <div className="absolute inset-0 rounded-full bg-secondary/12 blur-xl" />
      </motion.div>

      {/* Headline */}
      <motion.h2 className="font-headline text-[27px] font-black text-white leading-tight max-w-[92%]"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.38, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        {question.headline}
      </motion.h2>

      {/* Comparison pills */}
      <motion.div className="w-full grid grid-cols-2 gap-3"
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.58 }}>
        {/* Apenas técnica */}
        <div className="rounded-2xl bg-white/4 border border-white/8 p-4 flex flex-col gap-2.5 text-left">
          <span className="font-ui text-[8px] uppercase tracking-[0.2em] text-white/30 font-semibold">Só técnica</span>
          <div className="flex items-end gap-1 h-10 mt-auto">
            {[28, 32, 30].map((h, i) => (
              <div key={i} className="flex-1 bg-white/15 rounded-t-sm" style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="font-headline text-[11px] text-white/38 font-semibold leading-snug">
            Esforço sem retorno
          </p>
        </div>

        {/* Voz + Arquétipo */}
        <div className="rounded-2xl border border-secondary/22 p-4 flex flex-col gap-2.5 text-left"
          style={{ background: 'rgba(198,156,109,0.07)' }}>
          <span className="font-ui text-[8px] uppercase tracking-[0.2em] text-secondary/60 font-semibold">Voz + Arquétipo</span>
          <div className="flex items-end gap-1 h-10 mt-auto">
            {[25, 55, 100].map((h, i) => (
              <motion.div key={i} className="flex-1 bg-secondary rounded-t-sm"
                initial={{ height: 0 }} animate={{ height: `${h}%` }}
                transition={{ delay: 0.78 + i * 0.18, duration: 0.7, ease: 'easeOut' }} />
            ))}
          </div>
          <p className="font-headline text-[11px] text-secondary font-bold leading-snug">
            Valor percebido dispara ↑
          </p>
        </div>
      </motion.div>

      {/* SVG chart */}
      <motion.div className="w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.25 }}>
        <AnimatedChartSVG />
      </motion.div>

      {/* Subtext */}
      {question.subtext && (
        <motion.p className="font-editorial italic text-[12px] text-white/42 leading-relaxed max-w-[90%] -mt-1"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.3 }}>
          {question.subtext}
        </motion.p>
      )}

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.6 }}
        whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}
        onClick={onContinue}
        className="flex items-center gap-2.5 bg-secondary text-primary px-9 py-3.5 rounded-full font-ui text-[10px] uppercase tracking-[0.24em] font-bold shadow-lg shadow-secondary/25 hover:shadow-secondary/40 transition-all mt-1"
      >
        {question.spinButtonLabel ?? 'Entendi'} <ChevronRight size={13} />
      </motion.button>
    </div>
  );
}

// ─── SPIN TRANSITION — wrapper ────────────────────────────────────
function SpinTransitionRenderer({
  question, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'onSelectOption'>) {
  const variant  = question.spinVariant ?? 'validation';
  const handleContinue = () => onSelectOption(question.id, 'seen');

  return (
    <>
      {/* Full-screen gradient */}
      <motion.div className="fixed inset-0 z-0"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        style={{ background: SPIN_GRADIENT }} />

      {/* Decorative orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-secondary/7 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} />
        <motion.div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-white/3 blur-3xl"
          animate={{ scale: [1, 1.06, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }} />
        {variant === 'insight' && (
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 35%, rgba(198,156,109,0.06) 0%, transparent 70%)',
          }} />
        )}
      </div>

      {variant === 'validation' && <ValidationVariant question={question} onContinue={handleContinue} />}
      {variant === 'insight'    && <InsightVariant    question={question} onContinue={handleContinue} />}
      {variant === 'chart'      && <ChartVariant      question={question} onContinue={handleContinue} />}
    </>
  );
}

// ─── SCALE (1-5) ──────────────────────────────────────────────────
function ScaleRenderer({
  question, answers, onSelectOption,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onSelectOption'>) {
  const selected = answers[question.id] as string | undefined;

  return (
    <div className="flex flex-col gap-4 mb-6 px-1">
      <div className="flex gap-2 justify-between">
        {question.options?.map((opt) => {
          const isSelected = selected === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onSelectOption(question.id, opt.value)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 px-1 rounded-2xl border transition-all duration-200 ${
                isSelected
                  ? 'border-secondary bg-surface shadow-md -translate-y-1'
                  : 'border-outline-variant bg-surface hover:border-secondary/40 hover:-translate-y-0.5'
              }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className={`font-headline text-[10px] font-bold ${isSelected ? 'text-secondary' : 'text-primary/60'}`}>
                {opt.value}
              </span>
            </button>
          );
        })}
      </div>
      {selected && (
        <motion.p
          key={selected}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-editorial italic text-sm text-on-surface-variant text-center leading-snug px-2"
        >
          {question.options?.find((o) => o.value === selected)?.label}
        </motion.p>
      )}
    </div>
  );
}

// ─── TEXT / EMAIL ─────────────────────────────────────────────────
function TextRenderer({
  question, answers, onTextSubmit,
}: Pick<QuizQuestionProps, 'question' | 'answers' | 'onTextSubmit'>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleSubmit = () => {
    const v = inputRef.current?.value ?? '';
    onTextSubmit(question.id, v);
  };

  return (
    <div className="flex flex-col gap-4 mb-6 px-1">
      <input
        ref={inputRef}
        type="text"
        placeholder={question.placeholder}
        defaultValue={(answers[question.id] as string | undefined) ?? ''}
        className="w-full bg-surface-container border border-outline-variant rounded-2xl p-5 font-headline text-xl text-primary focus:outline-none focus:border-secondary transition-colors text-center"
        autoFocus
        onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
      />
      <button
        onClick={handleSubmit}
        className="w-full bg-primary text-on-primary py-3 rounded-full font-ui text-[10px] uppercase tracking-widest font-semibold shadow-lg active:scale-95 transition-all"
      >
        Continuar
      </button>
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────
export function QuizQuestion({
  question, answers, getHeadline,
  onSelectOption, onTextSubmit, onMultiSelectSubmit, onSliderSubmit,
}: QuizQuestionProps) {
  const type = question.type ?? 'choice';
  const isTransition = type === 'spin-transition';
  const isAgreement  = type === 'agreement';

  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`w-full flex-grow flex flex-col ${isTransition ? '' : 'pt-4'}`}
    >
      {!isTransition && <QuizLogo />}

      {!isTransition && !isAgreement && (
        <div className="mb-5 text-center flex flex-col items-center">
          <h2 className="font-headline text-[22px] md:text-[26px] text-primary leading-tight font-semibold">
            {renderHighlightedHeadline(getHeadline(question.headline), question.keywords)}
          </h2>
          {question.subtext ? (
            <p className="font-ui text-[11px] text-on-surface-variant mt-2.5 max-w-[92%] text-center leading-relaxed">
              {renderFormattedText(question.subtext)}
            </p>
          ) : (
            <p className="font-ui text-[10px] text-on-surface-variant mt-2 max-w-[90%] text-center leading-relaxed opacity-60">
              Sua resposta calibra o seu diagnóstico de Elite.
            </p>
          )}
        </div>
      )}

      {isAgreement && (
        <div className="mb-4 text-center">
          <p className="font-ui text-[10px] text-on-surface-variant uppercase tracking-[0.25em] opacity-60">
            Você se identifica com esta afirmação?
          </p>
          {question.subtext && (
            <p className="font-ui text-[10px] text-on-surface-variant mt-1 opacity-50 italic">{question.subtext}</p>
          )}
        </div>
      )}

      {type === 'choice'          && <ChoiceRenderer         question={question} answers={answers} onSelectOption={onSelectOption} />}
      {type === 'cards'           && <CardsRenderer          question={question} answers={answers} onSelectOption={onSelectOption} />}
      {type === 'multi-select'    && <MultiSelectRenderer    question={question} answers={answers} onMultiSelectSubmit={onMultiSelectSubmit} />}
      {type === 'slider'          && <SliderRenderer         question={question} answers={answers} onSliderSubmit={onSliderSubmit} />}
      {type === 'scale'           && <ScaleRenderer          question={question} answers={answers} onSelectOption={onSelectOption} />}
      {type === 'text'            && <TextRenderer           question={question} answers={answers} onTextSubmit={onTextSubmit} />}
      {type === 'emoji-grid'      && <EmojiGridRenderer      question={question} answers={answers} onSelectOption={onSelectOption} />}
      {type === 'multi-chips'     && <MultiChipsRenderer     question={question} answers={answers} onMultiSelectSubmit={onMultiSelectSubmit} />}
      {type === 'emoji-right'     && <EmojiRightRenderer     question={question} answers={answers} onSelectOption={onSelectOption} />}
      {type === 'agreement'       && <AgreementRenderer      question={question} answers={answers} onSelectOption={onSelectOption} />}
      {type === 'spin-transition' && <SpinTransitionRenderer question={question} onSelectOption={onSelectOption} />}
    </motion.section>
  );
}
