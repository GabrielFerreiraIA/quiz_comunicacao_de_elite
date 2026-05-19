import { motion } from 'motion/react';
import { CheckCircle2, Star, ArrowLeft } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { getProfile } from '../../data/profiles';
import { CTASection } from './CTASection';
import type { ProfileId } from '../../types/quiz';

const COVER_HELIA =
  'https://lh3.googleusercontent.com/aida/ADBb0uhnn0vuwItKU-gD0t4T67vhVSbbTyeMrOfU8PcAHfxn_3_vr68Hyx6Qrcy03PjrDOk-g5F59bacije9W23MLgUtxLa7Jh3ARs9TInyMbajyG9DzQZ5FRL1pQV0qbtbecSHQawA68uWatlv7MaKePHp0JyNU5zWD6K4yjUXnaCgzrS5kNEzj5ZSe3NcQXGiCxVaVhOV0DBbzGWQk4WqMWnpsrijt4WH1_HiuhUPeCPCeCY0gXOrWuPF-LqX24jkcKCwrgWIeSv1P8mM';

const PROGRAM_MODULES = [
  { title: 'Módulo 1 — Saúde e Resistência Vocal', desc: 'Técnicas fonoaudiológicas para voz saudável e sustentável mesmo em dias exaustivos.' },
  { title: 'Módulo 2 — Presença e Autoridade', desc: 'Postura, frequência vocal e linguagem corporal que transmitem liderança naturalmente.' },
  { title: 'Módulo 3 — Comunicação Estratégica', desc: 'Estrutura de discurso, eliminação de vícios e clareza cirúrgica nas mensagens.' },
  { title: 'Módulo 4 — Identidade e Autenticidade', desc: 'Descoberta do seu arquétipo único para comunicar sendo 100% você mesmo(a).' },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

interface SalesPageProps {
  profileId: ProfileId | null;
  userName?: string;
  onBack?: () => void;
}

export function SalesPage({ profileId, userName, onBack }: SalesPageProps) {
  const profile = profileId ? getProfile(profileId) : null;

  return (
    <motion.section
      key="sales"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      exit={{ opacity: 0 }}
      className="w-full flex-grow flex flex-col pb-8"
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-widest text-primary/50 hover:text-primary mb-5 transition-colors self-start"
      >
        <ArrowLeft size={12} /> Voltar ao diagnóstico
      </button>

      {/* Hero transition */}
      <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.1 }} className="mb-6 text-center">
        <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-secondary mb-2">
          Você identificou o problema
        </p>
        <h2 className="font-headline text-2xl text-primary font-semibold leading-tight mb-2">
          Agora existe um método para{' '}
          <span className="italic font-editorial text-primary/80">resolver.</span>
        </h2>
        {profile && (
          <p className="font-ui text-[11px] text-on-surface-variant leading-relaxed max-w-[90%] mx-auto">
            Sua análise identificou o perfil <strong className="text-primary">"{profile.title}"</strong>.
            Existe um caminho específico para transformar exatamente isso.
          </p>
        )}
      </motion.div>

      {/* Hélia presentation */}
      <motion.div
        variants={fadeIn}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.2 }}
        className="flex items-center gap-4 bg-surface-container p-4 rounded-2xl border border-outline-variant/50 mb-6"
      >
        <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-outline-variant">
          <img src={COVER_HELIA} alt="Hélia" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="font-headline text-sm font-semibold text-primary">Hélia</p>
          <p className="font-ui text-[10px] text-on-surface-variant mb-1">
            Fonoaudióloga CRFa · Mentora de Comunicação
          </p>
          <p className="font-ui text-[10px] text-on-surface leading-relaxed">
            Especialista em transformar a voz e a presença de líderes, professores e especialistas em ferramentas de autoridade real.
          </p>
        </div>
      </motion.div>

      {/* Program modules */}
      <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.3 }} className="mb-6">
        <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-primary/60 mb-3">
          O que você vai trabalhar
        </p>
        <div className="flex flex-col gap-3">
          {PROGRAM_MODULES.map((mod, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-surface-container p-4 rounded-2xl border border-outline-variant/50"
            >
              <CheckCircle2 size={16} className="text-secondary shrink-0 mt-0.5" strokeWidth={2} />
              <div>
                <p className="font-headline text-sm font-semibold text-primary mb-0.5">{mod.title}</p>
                <p className="font-ui text-[10px] text-on-surface-variant leading-relaxed">{mod.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Primary CTA */}
      <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.4 }} className="mb-8">
        <CTASection profileId={profileId ?? undefined} />
      </motion.div>

      {/* All testimonials grid */}
      <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ delay: 0.5 }}>
        <p className="font-ui text-[10px] uppercase tracking-[0.35em] text-primary/60 mb-4 text-center">
          Resultados reais de quem já passou por aqui
        </p>
        <div className="flex flex-col gap-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-surface-container p-4 rounded-2xl border border-outline-variant/50"
            >
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={9} className="text-secondary fill-secondary" />
                ))}
              </div>
              <p className="font-editorial italic text-[12px] text-on-surface leading-relaxed mb-3">
                "{t.quote.length > 200 ? t.quote.slice(0, 197) + '...' : t.quote}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-ui text-[11px] font-semibold text-primary">{t.name}</p>
                  <p className="font-ui text-[9px] text-on-surface-variant">{t.role}</p>
                </div>
                <div className="bg-secondary/10 px-2.5 py-1 rounded-full ml-2 shrink-0">
                  <p className="font-ui text-[9px] text-secondary font-semibold">{t.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Final CTA */}
      <motion.div
        variants={fadeIn}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.6 }}
        className="mt-8"
      >
        <p className="font-ui text-[10px] text-on-surface-variant text-center mb-4 leading-relaxed">
          Sua comunicação pode ser sua maior vantagem competitiva.
          <br />
          <span className="text-primary font-semibold">O próximo passo é seu.</span>
        </p>
        <CTASection profileId={profileId ?? undefined} />
      </motion.div>
    </motion.section>
  );
}
