import { motion } from 'motion/react';
import { Eye, TrendingDown, AlertCircle } from 'lucide-react';

const ICONS = [Eye, TrendingDown, AlertCircle];

interface InsightCardsProps {
  insights: string[];
  accentColor: string;
}

const container = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.18 },
  },
};

const item = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as any } },
};

export function InsightCards({ insights, accentColor }: InsightCardsProps) {
  return (
    <motion.div
      variants={container}
      initial="initial"
      animate="animate"
      className="flex flex-col gap-3 mb-4"
    >
      {insights.map((insight, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <motion.div
            key={i}
            variants={item}
            className="flex items-start gap-3 bg-surface-container rounded-2xl p-4 border border-outline-variant/50"
          >
            <div
              className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5"
              style={{ backgroundColor: `${accentColor}15` }}
            >
              <Icon size={14} style={{ color: accentColor }} strokeWidth={2} />
            </div>
            <p className="font-ui text-[11px] text-on-surface leading-relaxed pt-1">{insight}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
