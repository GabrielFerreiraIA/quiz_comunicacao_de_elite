import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import type { ProfileId } from '../../types/quiz';

interface TestimonialsProps {
  profileId: ProfileId;
}

export function Testimonials({ profileId }: TestimonialsProps) {
  // Show relevant testimonials first, then others
  const sorted = [
    ...TESTIMONIALS.filter((t) => t.profiles.includes(profileId)),
    ...TESTIMONIALS.filter((t) => !t.profiles.includes(profileId)),
  ].slice(0, 6);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % sorted.length);
    }, 4000);
    return () => clearInterval(id);
  }, [sorted.length]);

  const current = sorted[index];

  return (
    <div className="mb-4">
      <p className="font-ui text-[9px] uppercase tracking-[0.35em] text-on-surface-variant mb-3 text-center">
        Quem já transformou sua comunicação
      </p>

      <div className="relative overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, x: -20, transition: { duration: 0.25 } }}
            className="p-5"
          >
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={10} className="text-secondary fill-secondary" />
              ))}
            </div>

            <p className="font-editorial italic text-[13px] text-on-surface leading-relaxed mb-3">
              "{current.quote.length > 160 ? current.quote.slice(0, 157) + '...' : current.quote}"
            </p>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-ui text-[11px] font-semibold text-primary">{current.name}</p>
                <p className="font-ui text-[9px] text-on-surface-variant">{current.role}</p>
              </div>
              <div className="bg-secondary/10 px-2.5 py-1 rounded-full">
                <p className="font-ui text-[9px] text-secondary font-semibold text-right">
                  {current.result}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-3">
        {sorted.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`rounded-full transition-all duration-300 ${
              i === index ? 'w-4 h-1.5 bg-secondary' : 'w-1.5 h-1.5 bg-outline-variant'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
