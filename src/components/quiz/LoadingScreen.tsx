import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { adjustGender } from '../../utils/gender';

const BG = 'linear-gradient(185deg, #0b0416 0%, #1c0b32 45%, #0b0416 100%)';

// ─── DATA ─────────────────────────────────────────────────────────
const BARS = [
  { label: 'Mapeando padrão de exposição e voz',           ms: 2200 },
  { label: 'Identificando ruídos de imagem e postura',     ms: 2000 },
  { label: 'Calculando impacto na autoridade percebida',   ms: 2400 },
  { label: 'Avaliando custo emocional e financeiro',       ms: 1800 },
  { label: 'Cruzando com Perfis Arquetípicos de Elite',    ms: 2600 },
];

const QUESTIONS = [
  {
    vision: 'Imagine entrar em qualquer sala e ser reconhecido(a) como autoridade — antes mesmo de abrir a boca.',
    ask: 'Isso é o que você quer para a sua vida?',
    opts: [
      { label: 'Sim, é exatamente isso' },
      { label: 'Já me imagino assim'    },
    ],
  },
  {
    vision: 'Sua voz projeta segurança naturalmente. Clientes pagam mais. Equipes te seguem. Oportunidades chegam até você.',
    ask: 'Você se vê capaz de chegar lá?',
    opts: [
      { label: 'Com certeza, sou capaz' },
      { label: 'Quero muito acreditar'  },
    ],
  },
];

// ─── SCRIPT: sequência de barras e perguntas ──────────────────────
type ScriptItem = { type: 'bar'; idx: number } | { type: 'q'; idx: number };
const SCRIPT: ScriptItem[] = [
  { type: 'bar', idx: 0 },
  { type: 'bar', idx: 1 },
  { type: 'q',   idx: 0 },
  { type: 'bar', idx: 2 },
  { type: 'bar', idx: 3 },
  { type: 'q',   idx: 1 },
  { type: 'bar', idx: 4 },
];

// ─── LIVE PERCENT COUNTER ─────────────────────────────────────────
function BarPercent({ duration }: { duration: number }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const p = Math.min(Math.floor(((performance.now() - start) / duration) * 100), 99);
      setPct(p);
    }, 80);
    return () => clearInterval(id);
  }, [duration]);
  return <>{pct}%</>;
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────
interface LoadingScreenProps {
  onComplete: () => void;
  gender?: string;
}

export function LoadingScreen({ onComplete, gender }: LoadingScreenProps) {
  const [scriptIdx, setScriptIdx]   = useState(0);
  const [filledBars, setFilledBars] = useState<number[]>([]);
  const [activeBar, setActiveBar]   = useState<number | null>(null);

  // Pure updater — safe under StrictMode double-invocation
  const advance = useCallback(() => {
    setScriptIdx((prev) => Math.min(prev + 1, SCRIPT.length));
  }, []);

  // When the script finishes, advance to the result step once.
  // Cleanup prevents StrictMode from firing onComplete twice (which would
  // skip the report and jump straight to the sales page).
  useEffect(() => {
    if (scriptIdx < SCRIPT.length) return;
    const t = setTimeout(onComplete, 700);
    return () => clearTimeout(t);
  }, [scriptIdx, onComplete]);

  // Drive bar steps automatically; question steps wait for user click
  useEffect(() => {
    if (scriptIdx >= SCRIPT.length) return;
    const item = SCRIPT[scriptIdx];

    if (item.type === 'bar') {
      setActiveBar(item.idx);
      const t = setTimeout(() => {
        setFilledBars((prev) => [...prev, item.idx]);
        setActiveBar(null);
        advance();
      }, BARS[item.idx].ms);
      return () => clearTimeout(t);
    }

    // question: wait for user
    setActiveBar(null);
  }, [scriptIdx, advance]);

  const currentItem     = SCRIPT[scriptIdx] ?? null;
  const showQuestion    = currentItem?.type === 'q';
  const currentQuestion = showQuestion ? QUESTIONS[(currentItem as { type: 'q'; idx: number }).idx] : null;
  const visionText      = currentQuestion ? adjustGender(currentQuestion.vision, gender) : '';

  return (
    <motion.section
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ background: BG }}
    >
      <div className="w-full min-h-full flex flex-col items-center px-6 py-10">
        <div className="w-full max-w-[420px] flex flex-col gap-8 pt-4">

          {/* ── Header ───────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="font-ui text-[9px] uppercase tracking-[0.35em] text-white/35 mb-2">
              Diagnóstico em andamento
            </p>
            <h2 className="font-headline text-[22px] font-bold text-white leading-snug">
              Calculando seu{' '}
              <span className="text-secondary">Perfil de Autoridade</span>
            </h2>
          </motion.div>

          {/* ── Analysis Bars ────────────────────────────────────── */}
          <div className="flex flex-col gap-3.5">
            {BARS.map((bar, i) => {
              const isDone    = filledBars.includes(i);
              const isActive  = activeBar === i;
              const isPending = !isDone && !isActive;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: isPending ? 0.28 : 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex flex-col gap-1.5"
                >
                  <div className="flex justify-between items-center gap-3">
                    <span className={`font-ui text-[11px] leading-snug flex-1 transition-colors duration-400 ${
                      isDone ? 'text-secondary' : isActive ? 'text-white/75' : 'text-white/28'
                    }`}>
                      {bar.label}
                    </span>
                    <span className={`font-headline text-[11px] font-bold tabular-nums shrink-0 transition-colors duration-300 ${
                      isDone ? 'text-secondary' : isActive ? 'text-white/50' : 'text-transparent'
                    }`}>
                      {isDone ? '100%' : isActive ? <BarPercent duration={bar.ms} /> : '0%'}
                    </span>
                  </div>

                  <div className="h-[5px] w-full bg-white/6 rounded-full overflow-hidden">
                    {isDone && (
                      <motion.div
                        className="h-full w-full rounded-full bg-secondary/60"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    {isActive && (
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, rgba(198,156,109,0.4) 0%, #c69c6d 100%)' }}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: bar.ms / 1000, ease: 'linear' }}
                      />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ── Vision Question ───────────────────────────────────── */}
          <AnimatePresence mode="wait">
            {showQuestion && currentQuestion && (
              <motion.div
                key={`q-${(currentItem as { type: 'q'; idx: number }).idx}`}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl overflow-hidden border border-white/10"
                style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}
              >
                {/* Decorative top bar */}
                <div className="h-[2px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #c69c6d, transparent)' }} />

                <div className="p-6 flex flex-col gap-5">
                  {/* Vision setup */}
                  <div className="flex flex-col gap-2 text-center">
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.15 }}
                      className="font-editorial italic text-[14px] text-white/60 leading-relaxed"
                    >
                      {visionText}
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.28 }}
                      className="font-headline text-[18px] font-bold text-white leading-snug"
                    >
                      {currentQuestion.ask}
                    </motion.p>
                  </div>

                  {/* Options */}
                  <motion.div
                    className="flex flex-col gap-2.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    {currentQuestion.opts.map((opt, j) => (
                      <motion.button
                        key={j}
                        onClick={advance}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className={`w-full py-3.5 px-5 rounded-2xl font-headline text-[14px] font-semibold tracking-wide transition-all ${
                          j === 0
                            ? 'bg-secondary text-primary shadow-lg shadow-secondary/20'
                            : 'border border-white/20 text-white/75 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </motion.button>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Bottom pulse indicator ────────────────────────────── */}
          {!showQuestion && (
            <motion.div
              className="flex justify-center gap-1.5 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1 rounded-full bg-secondary/50"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          )}

        </div>
      </div>
    </motion.section>
  );
}
