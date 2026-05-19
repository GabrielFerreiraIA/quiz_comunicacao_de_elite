import { motion } from 'motion/react';
import { ArrowRight, Timer, Lock, Brain } from 'lucide-react';

const COVER_HELIA =
  'https://res.cloudinary.com/duzntztaw/image/upload/v1779183399/Imagem_Capa_Quiz_txiuzu.png';

const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.4 } },
};

interface WelcomeScreenProps {
  onStart: () => void;
}

const TRUST_ITEMS = [
  { icon: Timer, label: 'Teste Rápido (3 min)' },
  { icon: Lock, label: 'Sigilo Absoluto' },
  { icon: Brain, label: 'Base Comportamental' },
];

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <motion.section
      key="welcome"
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full flex-grow flex flex-col items-center pt-2"
    >
      {/* Logo mark */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="mb-5 text-center"
      >
        <p className="font-ui text-[9px] uppercase tracking-[0.4em] text-secondary font-medium">
          Diagnóstico Gratuito · Posicionamento de Elite
        </p>
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="w-full text-center mb-6"
      >
        <h1 className="font-headline text-[22px] md:text-[26px] text-primary font-semibold leading-tight mb-3">
          Sua comunicação transmite a sua{' '}
          <span className="italic font-editorial text-primary/80">real competência</span>
          {' '}ou te faz parecer{' '}
          <span className="italic font-editorial text-secondary">"júnior"?</span>
        </h1>
        <p className="font-ui text-[10px] text-on-surface-variant max-w-[88%] mx-auto leading-relaxed uppercase tracking-wider font-medium">
          Faça o teste e descubra em 3 minutos quais ruídos de voz, imagem e postura estão
          sabotando o seu crescimento corporativo — e qual é o seu Arquétipo de Elite.
        </p>
      </motion.div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative w-full max-w-[340px] aspect-square rounded-[28px] overflow-hidden mb-6 shadow-[0_20px_50px_-10px_rgba(59,26,82,0.25)] border border-outline-variant mx-auto"
      >
        <img
          src={COVER_HELIA}
          className="w-full h-full object-cover"
          alt="Hélia — Especialista em Comunicação de Elite"
        />
      </motion.div>

      {/* Trust bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="flex justify-center gap-5 w-full mb-7"
      >
        {TRUST_ITEMS.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 text-center">
            <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
              <Icon size={14} strokeWidth={1.5} className="text-secondary" />
            </div>
            <span className="font-ui text-[8px] text-on-surface-variant uppercase tracking-widest leading-tight max-w-[60px]">
              {label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="w-full"
      >
        <button
          onClick={onStart}
          className="w-full bg-primary text-on-primary py-4 px-8 rounded-full font-ui text-[10px] uppercase tracking-[0.22em] shadow-xl shadow-primary/25 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/35 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 font-semibold"
        >
          Iniciar Meu Diagnóstico Gratuito <ArrowRight size={14} />
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-4 font-ui text-[9px] text-on-surface-variant text-center leading-relaxed max-w-[85%]"
      >
        <strong className="text-primary">Atenção:</strong> apenas{' '}
        <strong className="text-primary">um diagnóstico por pessoa.</strong>{' '}
        Se você sair, perderá a sua vez.
      </motion.p>
    </motion.section>
  );
}
