import { motion } from 'motion/react';

interface ProgressBarProps {
  step: number;
  total: number;
}

// Curva psicológica: progresso visual cresce mais rápido no início
// sqrt(step/total) → pergunta 1 = 25%, pergunta 4 = 50%, pergunta 16 = 100%
function psychoPercent(step: number, total: number) {
  return Math.sqrt(step / total) * 100;
}

export function ProgressBar({ step, total }: ProgressBarProps) {
  const pct    = psychoPercent(step, total);
  const pctPrev = psychoPercent(step - 1, total);

  return (
    <div className="w-full fixed top-0 left-0 right-0 z-40 max-w-[480px] mx-auto px-container bg-surface/90 backdrop-blur-md pt-3.5 pb-3 border-b border-outline-variant/30">
      <div className="flex justify-between items-center mb-2 px-0.5">
        <span className="font-ui text-[10px] uppercase tracking-widest text-primary/50 font-semibold">
          Diagnóstico
        </span>
        <span className="font-ui text-[11px] font-semibold text-primary/70">
          {step}<span className="text-primary/30 font-normal">/{total}</span>
        </span>
      </div>
      <div className="w-full h-2.5 bg-primary/8 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(to right, var(--color-primary), var(--color-secondary))' }}
          initial={{ width: `${pctPrev}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
