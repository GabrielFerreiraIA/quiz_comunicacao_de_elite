import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Clock, Zap } from 'lucide-react';
import type { ProfileId } from '../../types/quiz';
import { getProfile } from '../../data/profiles';

// Substitua pela URL real do checkout
const CHECKOUT_URL = 'https://checkout.exemplo.com.br/posicionamento-de-elite';

interface CTASectionProps {
  profileId?: ProfileId;
  variant?: 'primary' | 'secondary';
}

export function CTASection({ profileId, variant = 'primary' }: CTASectionProps) {
  const profile = profileId ? getProfile(profileId) : null;

  const checkoutUrl = profileId
    ? `${CHECKOUT_URL}?perfil=${profileId}`
    : CHECKOUT_URL;

  if (variant === 'secondary') {
    return (
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 border border-secondary text-secondary py-3 rounded-full font-ui text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-secondary/5 transition-all active:scale-95"
      >
        <ArrowRight size={13} />
        {profile?.cta ?? 'Quero começar agora'}
      </a>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Urgency bar */}
      <div className="flex items-center justify-center gap-2 bg-secondary/10 rounded-full py-2 px-4">
        <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
        <p className="font-ui text-[9px] text-secondary uppercase tracking-wider font-semibold">
          Vagas limitadas — turma fechando esta semana
        </p>
      </div>

      {/* Main CTA button */}
      <motion.a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="w-full flex items-center justify-center gap-2.5 bg-secondary text-white py-4 rounded-full font-ui text-[11px] uppercase tracking-[0.2em] font-semibold shadow-xl shadow-secondary/30 active:scale-95 transition-all"
      >
        <Zap size={15} className="shrink-0" />
        {profile?.cta ?? 'Quero Meu Posicionamento de Elite'}
        <ArrowRight size={14} className="shrink-0" />
      </motion.a>

      {/* Trust micro-copy */}
      <div className="flex justify-center gap-5 mt-1">
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={11} className="text-secondary" />
          <span className="font-ui text-[9px] text-on-surface-variant">Compra 100% segura</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={11} className="text-secondary" />
          <span className="font-ui text-[9px] text-on-surface-variant">Acesso imediato</span>
        </div>
      </div>
    </div>
  );
}
