import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Lock, Zap } from 'lucide-react';
import type { ProfileId } from '../../types/quiz';

// Substitua pela URL real do checkout
export const CHECKOUT_URL = 'https://checkout.exemplo.com.br/app-comunicacao-magnetica';

export function getCheckoutUrl(profileId?: ProfileId) {
  return profileId ? `${CHECKOUT_URL}?perfil=${profileId}` : CHECKOUT_URL;
}

interface CTASectionProps {
  profileId?: ProfileId;
  variant?: 'primary' | 'secondary';
  label?: string;
}

export function CTASection({ profileId, variant = 'primary', label }: CTASectionProps) {
  const checkoutUrl = getCheckoutUrl(profileId);
  const text = label ?? 'Quero meu acesso agora';

  if (variant === 'secondary') {
    return (
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[52px] flex items-center justify-center gap-2 border border-secondary text-secondary py-3.5 rounded-full font-ui text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-secondary/5 transition-colors duration-200 active:scale-[0.98] cursor-pointer"
      >
        {text}
        <ArrowRight size={14} />
      </a>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <motion.a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="w-full min-h-[60px] flex items-center justify-center gap-2.5 bg-secondary text-white py-4 px-5 rounded-full font-ui text-[13px] uppercase tracking-[0.14em] font-bold shadow-xl shadow-secondary/30 cursor-pointer"
      >
        <Zap size={16} className="shrink-0 fill-white" />
        {text}
        <ArrowRight size={16} className="shrink-0" />
      </motion.a>

      <div className="flex items-center justify-center gap-5">
        <div className="flex items-center gap-1.5">
          <Lock size={11} className="text-secondary" />
          <span className="font-ui text-[9px] text-on-surface-variant">Pagamento seguro</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={11} className="text-secondary" />
          <span className="font-ui text-[9px] text-on-surface-variant">7 dias de garantia</span>
        </div>
      </div>
    </div>
  );
}
