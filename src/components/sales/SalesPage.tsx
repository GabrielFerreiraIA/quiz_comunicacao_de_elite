import { useState, useEffect, useRef, useMemo } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  Star, ArrowLeft, ArrowRight, Mic2, Drama, Sparkles, Crown, Smile,
  AlertTriangle, X, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronRight as ChevR,
  ShieldCheck, Quote, BadgeCheck, Image as ImageIcon, Clock, Gift,
  Zap, Smartphone, Infinity as InfinityIcon, Copy, Leaf,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { CTASection, getCheckoutUrl } from './CTASection';
import { adjustGender } from '../../utils/gender';
import type { ProfileId } from '../../types/quiz';

/* ════════════════════════════════════════════════════════════════
   HELPERS
   ════════════════════════════════════════════════════════════════ */

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
};
const vp = { once: true, amount: 0.2 };

/** Cabeçalho de seção unificado (eyebrow com filetes + título). */
function SectionHeader({
  eyebrow, title, light = false, className = '',
}: { eyebrow?: string; title: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <div className="flex items-center justify-center gap-2.5 mb-2.5">
          <span className={`h-px w-6 ${light ? 'bg-white/25' : 'bg-secondary/40'}`} />
          <span className="font-ui text-[9px] uppercase tracking-[0.25em] font-semibold text-secondary">{eyebrow}</span>
          <span className={`h-px w-6 ${light ? 'bg-white/25' : 'bg-secondary/40'}`} />
        </div>
      )}
      <h2 className={`font-headline text-[22px] font-bold leading-tight ${light ? 'text-white' : 'text-primary'}`}>{title}</h2>
    </div>
  );
}

/** Contador animado ao entrar em tela. */
function AnimatedNumber({
  value, duration = 1400, format,
}: { value: number; duration?: number; format?: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);
  return <span ref={ref}>{format ? format(n) : Math.round(n).toString()}</span>;
}

/** Glow radial decorativo para faixas escuras. */
function Glow({ from = 'rgba(198,156,109,0.20)' }: { from?: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{ background: `radial-gradient(130% 90% at 50% -10%, ${from}, transparent 58%)` }}
    />
  );
}

/** Placeholder de imagem — substitua pela arte gerada no ChatGPT. */
function ImagePlaceholder({
  label, prompt, ratio = '4 / 3', className = '',
}: { label: string; prompt: string; ratio?: string; className?: string }) {
  return (
    <div
      className={`relative rounded-2xl border-2 border-dashed border-secondary/40 bg-secondary/[0.06] flex flex-col items-center justify-center text-center px-4 py-5 overflow-hidden ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <div className="w-9 h-9 rounded-full bg-secondary/15 flex items-center justify-center mb-2">
        <ImageIcon size={16} className="text-secondary" />
      </div>
      <p className="font-ui text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">{label}</p>
      <p className="font-ui text-[9px] text-on-surface-variant leading-snug max-w-[90%]">Prompt: {prompt}</p>
    </div>
  );
}

function CountdownTimer() {
  const [secs, setSecs] = useState(9 * 60 + 47);
  useEffect(() => {
    const id = setInterval(() => setSecs((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return <span className="tabular-nums">{mm}:{ss}</span>;
}

/* ════════════════════════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════════════════════════ */

interface Pillar { icon: LucideIcon; title: string; desc: string; }

const APP_PILLARS: Pillar[] = [
  { icon: Mic2, title: 'Voz e Mensagem Não-Verbal', desc: 'Aquecimentos rápidos, trava-línguas e o passo a passo para "baixar o tom" e soar com autoridade em segundos.' },
  { icon: Drama, title: 'Guia de Arquétipos', desc: 'Descubra a luz e a sombra do seu arquétipo aplicado à comunicação — e pare de ser ignorado(a).' },
  { icon: Sparkles, title: 'Imagem com Inteligência Artificial', desc: 'Prompts prontos: copie, cole sua foto no ChatGPT e receba uma consultoria de estilo em 3 cliques.' },
  { icon: Crown, title: 'Liderança e Presença Executiva', desc: 'Checklists de postura para reuniões presenciais e online: olhar, mãos, corpo e a "visão do leão".' },
  { icon: Smile, title: 'O Código do Carisma', desc: 'Escuta ativa, sorriso e contato visual estratégicos para gerar confiança e conexão imediatas.' },
];

const CONTRAST = {
  now: ['Voz hesitante e baixa', 'Postura que encolhe', 'É interrompido(a) e esquecido(a)'],
  goal: ['Voz firme e calma', 'Presença que ocupa o espaço', 'É ouvido(a) e respeitado(a)'],
};

const PAIN_POINTS = [
  'A Síndrome do Impostor te faz sentir uma fraude — mesmo sendo competente.',
  'Os vícios de linguagem e o nervosismo entregam insegurança antes de você terminar a frase.',
  'Você é brilhante na cabeça, mas confuso(a) na fala — e acaba ignorado(a) em reuniões.',
];

const HOW: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Smartphone, title: '100% online', desc: 'Acesse pelo celular ou computador, sem instalar nada.' },
  { icon: Clock, title: 'Vitórias em 5 min', desc: 'Exercícios e checklists rápidos, de aplicação imediata.' },
  { icon: Copy, title: 'Ferramentas copia-e-cola', desc: 'Prompts e roteiros prontos para usar agora mesmo.' },
  { icon: InfinityIcon, title: 'Acesso vitalício', desc: 'Compre uma vez e consulte sempre que precisar.' },
];

const GOALS = [
  'Falar sem travar em reuniões',
  'Voz que transmite autoridade',
  'Fim da Síndrome do Impostor',
  'Presença que abre portas',
  'Imagem alinhada ao seu valor',
  'Carisma que gera conexão',
];

const VALUE_STACK = [
  { item: 'Os 5 pilares completos da comunicação magnética', price: 'R$97' },
  { item: 'Biblioteca de Prompts de IA para imagem', price: 'R$60' },
  { item: 'Checklists de presença e liderança', price: 'R$40' },
  { item: 'Bônus: Guia de Arquétipos aplicado', price: 'R$30' },
];

const FAQ = [
  { q: 'É um aplicativo para baixar nas lojas?', a: 'Não. O acesso é web e instantâneo. Você abre direto no celular ou no computador, sem instalar nada e sem ocupar espaço.' },
  { q: 'Serve para quem não é chefe?', a: 'Sim. Liderança é postura, não cargo. As ferramentas funcionam para especialistas, professores, autônomos e qualquer pessoa que precise ser ouvida com respeito.' },
  { q: 'Quanto tempo leva para ver resultado?', a: 'O conteúdo é prático e de aplicação imediata. Muitos exercícios levam 5 minutos e já mudam sua próxima reunião ou apresentação.' },
  { q: 'E se não for para mim?', a: 'Você tem 7 dias de garantia incondicional. Se não fizer sentido, devolvemos 100% do seu investimento. O risco é todo nosso.' },
];

/* ════════════════════════════════════════════════════════════════
   PAGE
   ════════════════════════════════════════════════════════════════ */

interface SalesPageProps {
  profileId: ProfileId | null;
  userName?: string;
  gender?: string;
  onBack?: () => void;
}

export function SalesPage({ profileId, gender, onBack }: SalesPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [tIdx, setTIdx] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const t = TESTIMONIALS[tIdx];
  const checkout = getCheckoutUrl(profileId ?? undefined);

  const parsedPainPoints = useMemo(() => {
    return PAIN_POINTS.map((pt) => adjustGender(pt, gender));
  }, [gender]);

  const parsedContrast = useMemo(() => {
    return {
      now: CONTRAST.now.map((n) => adjustGender(n, gender)),
      goal: CONTRAST.goal.map((g) => adjustGender(g, gender)),
    };
  }, [gender]);

  const parsedPillars = useMemo(() => {
    return APP_PILLARS.map((p) => ({
      ...p,
      title: adjustGender(p.title, gender),
      desc: adjustGender(p.desc, gender),
    }));
  }, [gender]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 680);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isMale = gender === 'homem';
  const beforeImg = isMale ? '/sales/antes-homem.png' : '/sales/antes-mulher.png';
  const afterImg = isMale ? '/sales/depois-homem.png' : '/sales/depois-mulher.png';

  return (
    <motion.section
      key="sales"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.4 } }}
      exit={{ opacity: 0 }}
      className="w-full flex-grow flex flex-col pb-10"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 font-ui text-[10px] uppercase tracking-widest text-primary/40 hover:text-primary mb-5 transition-colors self-start cursor-pointer"
      >
        <ArrowLeft size={12} /> Voltar ao diagnóstico
      </button>

      {/* ═══════════ 1. HERO — CONTRASTE ANTES/DEPOIS ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" animate="whileInView" transition={{ duration: 0.5, ease: 'easeOut' }} className="relative text-center">
        <div aria-hidden className="absolute -top-10 left-1/2 -translate-x-1/2 w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(198,156,109,0.16), transparent 65%)' }} />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 bg-secondary/12 rounded-full px-3 py-1 mb-4 ring-1 ring-secondary/20">
            <BadgeCheck size={12} className="text-secondary" />
            <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-secondary font-semibold">Diagnóstico concluído</span>
          </div>
          <h1 className="font-headline text-[27px] leading-[1.15] text-primary font-bold mb-5">
            Sua competência já é alta.{' '}
            <span className="italic font-editorial text-secondary">Falta a presença que faz todos perceberem.</span>
          </h1>

          {/* Before/After image pair com seta central */}
          <div className="relative grid grid-cols-2 gap-2.5 mb-3">
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-outline-variant bg-surface-container-low aspect-[3/4]">
              <img
                src={beforeImg}
                alt="Hoje"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white px-2 py-0.5 rounded-md font-ui text-[9px] uppercase tracking-wider font-semibold">
                Hoje
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-outline-variant bg-surface-container-low aspect-[3/4]">
              <img
                src={afterImg}
                alt="Depois"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 bg-secondary text-white px-2 py-0.5 rounded-md font-ui text-[9px] uppercase tracking-wider font-semibold">
                Depois
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg shadow-secondary/40 ring-4 ring-surface z-10">
              <ArrowRight size={16} strokeWidth={2.5} />
            </div>
          </div>

          {/* Attribute comparison */}
          <div className="grid grid-cols-2 gap-2.5 mb-6">
            <div className="bg-surface-container rounded-2xl p-3.5 text-left border border-outline-variant">
              <p className="font-ui text-[9px] uppercase tracking-wider text-on-surface-variant mb-2.5 text-center">Hoje</p>
              {parsedContrast.now.map((n, i) => (
                <div key={i} className="flex items-start gap-1.5 mb-1.5">
                  <X size={12} className="text-error shrink-0 mt-px" />
                  <span className="font-ui text-[10px] text-on-surface-variant leading-snug">{n}</span>
                </div>
              ))}
            </div>
            <div className="bg-secondary/10 rounded-2xl p-3.5 text-left border border-secondary/30 shadow-sm shadow-secondary/10">
              <p className="font-ui text-[9px] uppercase tracking-wider text-secondary font-semibold mb-2.5 text-center">Seu objetivo</p>
              {parsedContrast.goal.map((g, i) => (
                <div key={i} className="flex items-start gap-1.5 mb-1.5">
                  <Check size={12} className="text-secondary shrink-0 mt-px" strokeWidth={3} />
                  <span className="font-ui text-[10px] text-on-surface leading-snug">{g}</span>
                </div>
              ))}
            </div>
          </div>

          <CTASection profileId={profileId ?? undefined} label="Quero virar o jogo agora" />
          <p className="font-ui text-[8px] text-on-surface-variant/60 mt-3 leading-relaxed max-w-[85%] mx-auto">
            *Resultados ilustrativos. A evolução varia conforme dedicação e prática.
          </p>
        </div>
      </motion.div>

      {/* ═══════════ 2. SEU GAP ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="my-14">
        <SectionHeader eyebrow="Baseado nas suas respostas" title="O gap entre o que você é e o que você transmite" className="mb-5" />
        <div className="relative bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm p-5">
          {[
            { label: 'Seu potencial real', value: 92, color: 'var(--color-secondary)' },
            { label: 'O que sua comunicação transmite hoje', value: 41, color: 'var(--color-error)' },
          ].map((bar, i) => (
            <div key={i} className="mb-4 last:mb-0">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-ui text-[11px] text-on-surface">{bar.label}</span>
                <span className="font-headline text-[15px] font-bold tabular-nums" style={{ color: bar.color }}>
                  <AnimatedNumber value={bar.value} format={(x) => `${Math.round(x)}%`} />
                </span>
              </div>
              <div className="h-2.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: bar.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${bar.value}%` }}
                  viewport={vp}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.15 * i }}
                />
              </div>
            </div>
          ))}
          <p className="font-ui text-[11px] text-on-surface-variant leading-relaxed mt-4 pt-4 border-t border-outline-variant">
            Essa diferença é exatamente o que faz você ser <strong className="text-primary">{adjustGender('subestimado(a)', gender)}</strong>. A boa notícia: ela se fecha com método — não com talento nato.
          </p>
        </div>
      </motion.div>

      {/* ═══════════ 3. AGITAÇÃO (faixa escura) ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="relative -mx-container px-container py-10 bg-primary text-white overflow-hidden">
        <Glow />
        <div className="relative">
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle size={16} className="text-secondary shrink-0" />
            <p className="font-ui text-[10px] uppercase tracking-[0.22em] text-secondary font-semibold">O custo de não agir</p>
          </div>
          <div className="flex flex-col gap-4">
            {parsedPainPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0 mt-[7px]" />
                <p className="font-ui text-[13px] text-white/85 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
          <p className="font-editorial italic text-[15px] text-white leading-relaxed mt-6 pt-6 border-t border-white/15">
            Enquanto isso não muda, sua energia se perde — e as oportunidades vão para quem fala com presença.
          </p>
        </div>
      </motion.div>

      {/* ═══════════ 4. A SOLUÇÃO + MOCKUP ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mt-14 mb-6">
        <SectionHeader eyebrow="A solução prática" title="App Comunicação Magnética" className="mb-3" />
        <p className="font-ui text-[12px] text-on-surface-variant leading-relaxed max-w-[90%] mx-auto text-center">
          Não é mais um curso de 50 horas. É um guia de bolso interativo — com ferramentas copia-e-cola, checklists e exercícios de 5 minutos para consultar antes de cada reunião.
        </p>
      </motion.div>
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mb-14 overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low shadow-md">
        <img
          src="/sales/mockup-app.png"
          alt="Mockup do App Presença Magnética"
          className="w-full h-auto object-cover aspect-square"
        />
      </motion.div>

      {/* ═══════════ 5. OS 5 PILARES ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mb-5">
        <SectionHeader eyebrow="O que tem dentro" title="5 pilares para sua presença" />
      </motion.div>
      <div className="flex flex-col gap-3 mb-14">
        {parsedPillars.map((pillar, i) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={i} variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: (i % 2) * 0.05 }}
              className="group relative flex items-start gap-3.5 bg-surface-container-lowest p-4 pl-5 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md hover:border-secondary/30 transition-all"
            >
              <span aria-hidden className="absolute left-0 top-4 bottom-4 w-1 rounded-full bg-secondary/30 group-hover:bg-secondary transition-colors" />
              <div className="relative w-11 h-11 rounded-xl bg-secondary/12 flex items-center justify-center shrink-0">
                <Icon size={19} className="text-secondary" strokeWidth={2} />
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-primary text-white font-ui text-[9px] font-bold flex items-center justify-center">{i + 1}</span>
              </div>
              <div className="flex-1">
                <p className="font-headline text-[15px] font-semibold text-primary mb-1 leading-tight">{pillar.title}</p>
                <p className="font-ui text-[11px] text-on-surface-variant leading-relaxed">{pillar.desc}</p>
              </div>
              <ChevR size={15} className="text-secondary/0 group-hover:text-secondary/60 transition-colors shrink-0 mt-1" />
            </motion.div>
          );
        })}
      </div>

      {/* ═══════════ 6. COMO FUNCIONA ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mb-5">
        <SectionHeader eyebrow="Feito para o dia a dia" title="Cabe na sua rotina" />
      </motion.div>
      <div className="grid grid-cols-2 gap-3 mb-14">
        {HOW.map((h, i) => {
          const Icon = h.icon;
          return (
            <motion.div
              key={i} variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: (i % 2) * 0.05 }}
              className="bg-surface-container rounded-2xl p-4 border border-outline-variant hover:border-secondary/30 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-secondary/12 flex items-center justify-center mb-2.5">
                <Icon size={18} className="text-secondary" strokeWidth={2} />
              </div>
              <p className="font-headline text-[13px] font-semibold text-primary mb-0.5 leading-tight">{h.title}</p>
              <p className="font-ui text-[10px] text-on-surface-variant leading-snug">{h.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* ═══════════ 7. BÔNUS ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="relative overflow-hidden rounded-3xl bg-primary text-white p-6 mb-14 shadow-xl shadow-primary/20">
        <Glow from="rgba(198,156,109,0.28)" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 bg-secondary rounded-full px-3 py-1 mb-3 shadow-md shadow-secondary/30">
            <Gift size={12} className="text-white" />
            <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-white font-bold">Bônus exclusivo incluso</span>
          </div>
          <h3 className="font-headline text-[20px] font-bold mb-2 leading-tight">Biblioteca de Prompts de IA 2026</h3>
          <p className="font-ui text-[11px] text-white/75 leading-relaxed mb-4">
            Comandos prontos para colar sua foto no ChatGPT e receber uma análise completa de estilo, cores e o que sua imagem comunica — como uma consultoria profissional, em segundos.
          </p>
          <div className="relative w-full aspect-square overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-md">
            <img
              src="/sales/mockup-prompts.png"
              alt="Biblioteca de Prompts de IA"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* ═══════════ 8. BENEFÍCIOS ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="-mx-container px-container py-12 bg-[#faf6ef] mb-14">
        <SectionHeader eyebrow="Sua transformação" title="O que muda na sua vida" className="mb-6" />
        <div className="grid grid-cols-1 gap-2.5">
          {GOALS.map((g, i) => (
            <motion.div
              key={i} variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp}
              transition={{ duration: 0.35, ease: 'easeOut', delay: i * 0.04 }}
              className="flex items-center gap-2.5 bg-white rounded-xl px-4 py-3 border border-secondary/15 shadow-sm shadow-secondary/5"
            >
              <div className="w-5 h-5 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
                <Check size={12} className="text-secondary" strokeWidth={3} />
              </div>
              <span className="font-ui text-[12px] text-on-surface font-medium">{g}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ═══════════ 9. PROVA SOCIAL ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="text-center mb-14">
        <div className="flex items-center justify-center gap-1">
          <Leaf size={38} className="text-secondary/60 rotate-[35deg] scale-x-[-1] shrink-0" strokeWidth={1.5} />
          <div className="px-1">
            <p className="font-headline text-[34px] font-bold text-primary leading-none mb-1 tabular-nums">
              <AnimatedNumber value={10000} format={(x) => `+${Math.round(x).toLocaleString('pt-BR')}`} />
            </p>
            <p className="font-ui text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">profissionais transformados</p>
          </div>
          <Leaf size={38} className="text-secondary/60 -rotate-[35deg] shrink-0" strokeWidth={1.5} />
        </div>
        <div className="inline-flex items-center gap-1.5 mt-4 bg-secondary/8 rounded-full px-3 py-1.5 ring-1 ring-secondary/15">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="text-secondary fill-secondary" />)}
          </div>
          <span className="font-headline text-[13px] font-bold text-primary">4,9</span>
          <span className="font-ui text-[10px] text-on-surface-variant">· centenas de avaliações 5★</span>
        </div>
      </motion.div>

      {/* ═══════════ 10. AUTORIDADE (Hélia) ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="bg-surface-container-lowest rounded-3xl border border-outline-variant overflow-hidden shadow-md mb-14">
        <div className="relative w-full aspect-square bg-surface-container-low overflow-hidden border-b border-outline-variant">
          <img
            src="/sales/imagem-helia.jpg"
            alt="Hélia Gonçalves"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5">
          <p className="font-ui text-[10px] uppercase tracking-[0.22em] text-secondary mb-1 font-semibold">Quem te guia</p>
          <h3 className="font-headline text-[20px] font-bold text-primary mb-1">Hélia Gonçalves</h3>
          <p className="font-ui text-[10px] text-on-surface-variant mb-3">Fonoaudióloga CRFa · Mentora de Comunicação e Presença</p>
          <p className="font-ui text-[12px] text-on-surface leading-relaxed mb-4">
            Especialista em transformar voz, imagem e postura de líderes, professores e especialistas em ferramentas de autoridade real. O método que era exclusivo de mentorias, agora no seu bolso.
          </p>
          <div className="flex gap-2">
            {[{ n: '+10', l: 'anos de prática' }, { n: 'CRFa', l: 'fonoaudióloga' }, { n: '+500', l: 'transformados' }].map((s, i) => (
              <div key={i} className="flex-1 bg-secondary/8 rounded-xl py-2.5 text-center">
                <p className="font-headline text-[16px] font-bold text-secondary leading-none mb-1">{s.n}</p>
                <p className="font-ui text-[8px] uppercase tracking-wide text-on-surface-variant">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ═══════════ 11. FAIXA GRADIENTE ═══════════ */}
      <motion.div
        variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative -mx-container px-container py-12 mb-14 text-white text-center overflow-hidden"
        style={{ background: 'linear-gradient(155deg, #3b1a52 0%, #5a2a78 55%, #c69c6d 140%)' }}
      >
        <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(100% 60% at 50% 0%, rgba(255,255,255,0.10), transparent 60%)' }} />
        <div className="relative">
          <Zap size={26} className="text-secondary fill-secondary mx-auto mb-3" />
          <h2 className="font-headline text-[24px] font-bold leading-tight mb-3">
            Tudo isso por menos do que{' '}
            <span className="italic font-editorial text-secondary">um almoço.</span>
          </h2>
          <p className="font-ui text-[12px] text-white/75 max-w-[85%] mx-auto leading-relaxed">
            O método completo, prático e vitalício — pelo preço de uma decisão simples que muda como o mundo te vê.
          </p>
        </div>
      </motion.div>

      {/* ═══════════ 12. OFERTA ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mb-6">
        <div className="flex items-center justify-center gap-2 bg-error/10 rounded-t-2xl py-2.5 px-4 border-2 border-b-0 border-secondary">
          <Clock size={13} className="text-error" />
          <span className="font-ui text-[10px] text-error font-semibold uppercase tracking-wider">Seu desconto expira em</span>
          <span className="font-headline text-[14px] font-bold text-error"><CountdownTimer /></span>
        </div>

        <div className="relative rounded-b-2xl border-2 border-secondary bg-[#faf6ef] p-6 shadow-2xl shadow-secondary/20 overflow-hidden">
          <div aria-hidden className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-40 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(198,156,109,0.22), transparent 70%)' }} />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 bg-secondary rounded-full px-3 py-1 mb-4 mx-auto w-full justify-center shadow-md shadow-secondary/30">
              <BadgeCheck size={12} className="text-white" />
              <span className="font-ui text-[9px] uppercase tracking-[0.16em] text-white font-bold">Você desbloqueou o maior desconto</span>
            </div>

            <p className="font-headline text-[17px] font-bold text-primary text-center mb-4">Tudo que você recebe hoje</p>

            <div className="flex flex-col gap-2 mb-4">
              {VALUE_STACK.map((v, i) => (
                <div key={i} className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <Check size={13} className="text-secondary shrink-0 mt-0.5" strokeWidth={3} />
                    <span className="font-ui text-[11px] text-on-surface leading-snug">{v.item}</span>
                  </div>
                  <span className="font-ui text-[11px] text-on-surface-variant line-through tabular-nums shrink-0">{v.price}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-secondary/20 pt-3 mb-4">
              <span className="font-ui text-[11px] text-on-surface-variant">Valor total</span>
              <span className="font-headline text-[15px] font-bold text-on-surface-variant line-through tabular-nums">R$227</span>
            </div>

            <div className="text-center mb-1">
              <p className="font-ui text-[11px] text-on-surface-variant mb-1">Hoje, por apenas</p>
              <div className="flex items-end justify-center gap-1">
                <span className="font-headline text-[22px] font-bold text-secondary mb-2">R$</span>
                <span className="font-headline text-[64px] font-bold text-secondary leading-none tabular-nums">
                  <AnimatedNumber value={49} />
                </span>
              </div>
              <p className="font-ui text-[10px] text-on-surface-variant mb-5">ou <span className="font-semibold text-primary">12x de R$ 4,90</span> · pagamento único</p>
            </div>

            <CTASection profileId={profileId ?? undefined} label="Quero meu acesso agora" />

            <p className="font-ui text-[8px] text-on-surface-variant/70 text-center mt-3 leading-relaxed">
              Compra única, sem assinatura. Acesso liberado na hora após o pagamento.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ═══════════ 13. GARANTIA ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="flex items-center gap-4 bg-surface-container rounded-2xl border border-outline-variant p-5 mb-14">
        <div className="relative w-20 h-20 shrink-0 rounded-full border-2 border-dashed border-secondary/50 bg-white flex flex-col items-center justify-center shadow-sm">
          <ShieldCheck size={24} className="text-secondary" />
          <span className="font-headline text-[15px] font-bold text-secondary leading-none mt-0.5">7</span>
          <span className="font-ui text-[7px] uppercase tracking-wider text-secondary font-bold">dias</span>
        </div>
        <div>
          <h3 className="font-headline text-[16px] font-bold text-primary mb-1">Garantia incondicional</h3>
          <p className="font-ui text-[11px] text-on-surface-variant leading-relaxed">
            Teste por 7 dias. Se não for para você, devolvemos 100% do valor — sem perguntas, sem burocracia. O risco é todo nosso.
          </p>
        </div>
      </motion.div>

      {/* ═══════════ 14. DEPOIMENTOS (carrossel) ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mb-14">
        <SectionHeader eyebrow="Resultados reais" title="Quem já passou por aqui" className="mb-5" />

        <div className="relative bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm p-5 min-h-[210px] flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex-1 flex flex-col"
            >
              <Quote size={22} className="text-secondary/40 mb-2" fill="currentColor" />
              <p className="font-editorial italic text-[13px] text-on-surface leading-relaxed mb-4 flex-1">
                "{t.quote.length > 200 ? t.quote.slice(0, 197) + '...' : t.quote}"
              </p>
              <div className="bg-secondary/10 self-start px-2.5 py-1 rounded-full mb-3">
                <p className="font-ui text-[9px] text-secondary font-semibold">{t.result}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <div>
                  <p className="font-ui text-[12px] font-semibold text-primary">{t.name}</p>
                  <p className="font-ui text-[9px] text-on-surface-variant">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={9} className="text-secondary fill-secondary" />)}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            onClick={() => setTIdx((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-primary hover:bg-surface-container active:scale-95 transition-all cursor-pointer"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTIdx(i)}
                aria-label={`Ir para depoimento ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${i === tIdx ? 'w-5 bg-secondary' : 'w-1.5 bg-outline'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setTIdx((p) => (p + 1) % TESTIMONIALS.length)}
            className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-primary hover:bg-surface-container active:scale-95 transition-all cursor-pointer"
            aria-label="Próximo depoimento"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </motion.div>

      {/* ═══════════ 14b. PRINTS REAIS ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="-mx-container mb-14">
        <div className="px-container mb-4">
          <div className="flex justify-center mb-2">
            <div className="inline-flex items-center gap-1.5 bg-secondary/12 rounded-full px-3 py-1 ring-1 ring-secondary/20">
              <BadgeCheck size={12} className="text-secondary" />
              <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-secondary font-semibold">Sem edição</span>
            </div>
          </div>
          <h2 className="font-headline text-[20px] text-primary font-bold leading-tight text-center">Prints reais de quem foi atendido</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-container pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {TESTIMONIALS.filter((tt) => tt.imageFile).map((tt) => {
            const src = encodeURI(`/testimonials/${tt.imageFile}`);
            return (
              <motion.div
                key={tt.id}
                onClick={() => setZoomedImage(src)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="snap-center shrink-0 w-[156px] rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-md transition-shadow bg-surface-container-lowest cursor-pointer select-none"
              >
                <img src={src} alt={`Depoimento real de ${tt.name}`} loading="lazy" className="w-full h-[250px] object-cover object-top pointer-events-none" />
                <div className="px-3 py-2.5 border-t border-outline-variant">
                  <p className="font-ui text-[11px] font-semibold text-primary truncate">{tt.name}</p>
                  <p className="font-ui text-[9px] text-secondary truncate">{tt.result}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
        <p className="font-ui text-[9px] text-on-surface-variant/60 text-center mt-1">← arraste · toque para ampliar →</p>
      </motion.div>

      {/* ═══════════ 15. FAQ ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="mb-5">
        <SectionHeader eyebrow="Tire suas dúvidas" title="Perguntas frequentes" />
      </motion.div>
      <div className="flex flex-col gap-2.5 mb-14">
        {FAQ.map((item, i) => {
          const open = openFaq === i;
          return (
            <div key={i} className={`bg-surface-container-lowest rounded-2xl border overflow-hidden transition-colors ${open ? 'border-secondary/40' : 'border-outline-variant'}`}>
              <button
                onClick={() => setOpenFaq(open ? null : i)}
                className="w-full min-h-[52px] flex items-center justify-between gap-3 p-4 text-left cursor-pointer"
              >
                <span className="font-ui text-[12px] font-semibold text-primary leading-snug">{item.q}</span>
                <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0">
                  <ChevronDown size={16} className="text-secondary" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="font-ui text-[11px] text-on-surface-variant leading-relaxed px-4 pb-4">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* ═══════════ 16. CTA FINAL ═══════════ */}
      <motion.div variants={fadeIn} initial="initial" whileInView="whileInView" viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} className="relative -mx-container px-container py-12 bg-primary text-white text-center overflow-hidden">
        <Glow />
        <div className="relative">
          <h2 className="font-headline text-[24px] font-bold leading-tight mb-3">
            Sua comunicação pode ser sua{' '}
            <span className="italic font-editorial text-secondary">maior vantagem competitiva.</span>
          </h2>
          <p className="font-ui text-[12px] text-white/70 mb-6 max-w-[85%] mx-auto leading-relaxed">
            Comece hoje por R$49 com 7 dias de garantia. O próximo passo é seu.
          </p>
          <CTASection profileId={profileId ?? undefined} label="Quero meu acesso agora" />
        </div>
      </motion.div>

      {/* ═══════════ STICKY CTA BAR ═══════════ */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] bg-surface/95 backdrop-blur-md border-t border-outline-variant shadow-[0_-8px_24px_-12px_rgba(59,26,82,0.25)]"
          >
            <a
              href={checkout}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 bg-secondary text-white rounded-full pl-4 pr-2 py-2 shadow-lg shadow-secondary/30 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-ui text-[10px] text-white/70 line-through tabular-nums">R$197</span>
                <span className="font-headline text-[18px] font-bold tabular-nums leading-none">R$49</span>
              </div>
              <span className="flex items-center gap-1.5 bg-white/15 rounded-full px-3.5 py-2 font-ui text-[10px] uppercase tracking-[0.12em] font-bold">
                Quero acesso <ArrowRight size={13} />
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox / Zoom Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[90%] max-h-[85vh] rounded-3xl overflow-hidden bg-surface border border-outline-variant shadow-2xl flex flex-col items-center justify-center"
            >
              <button
                onClick={() => setZoomedImage(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm active:scale-95 transition-all cursor-pointer border-0"
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
              <img
                src={zoomedImage}
                alt="Depoimento ampliado"
                className="w-auto h-auto max-w-full max-h-[70vh] object-contain rounded-t-3xl"
              />
              <div className="w-full p-4 bg-surface text-center border-t border-outline-variant">
                <p className="font-ui text-[11px] text-on-surface-variant font-medium">Toque fora ou no X para voltar</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
