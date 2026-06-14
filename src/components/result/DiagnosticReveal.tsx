import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Lock, AlertTriangle, TrendingUp, ChevronRight, FileText } from 'lucide-react';
import { getProfile } from '../../data/profiles';
import { Testimonials } from './Testimonials';
import { adjustGender } from '../../utils/gender';
import type { ProfileId, ProfileGap } from '../../types/quiz';

interface DiagnosticRevealProps {
  profileId: ProfileId;
  scorePercent: number;
  userName?: string;
  gender?: string;
  onContinue: () => void;
}

// ─── Radar pentagonal SVG ─────────────────────────────────────────
const RADAR_DIMS = ['Voz', 'Imagem', 'Emocional', 'Clareza', 'Autoridade'] as const;
const CX = 100, CY = 100, MAX_R = 70, LABEL_R = 88;
const TEXT_ANCHORS = ['middle', 'start', 'start', 'end', 'end'] as const;

function polarXY(idx: number, r: number) {
  const angle = (-90 + idx * 72) * (Math.PI / 180);
  return { x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle) };
}

function toPoints(scores: number[], maxR = MAX_R) {
  return RADAR_DIMS.map((_, i) => {
    const p = polarXY(i, maxR * (scores[i] / 100));
    return `${p.x},${p.y}`;
  }).join(' ');
}

function toGridPoints(pct: number) {
  return RADAR_DIMS.map((_, i) => {
    const p = polarXY(i, MAX_R * pct);
    return `${p.x},${p.y}`;
  }).join(' ');
}

function RadarChart({ scores, accentColor }: { scores: number[]; accentColor: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 200); return () => clearTimeout(t); }, []);

  const elitePoints = RADAR_DIMS.map((_, i) => {
    const p = polarXY(i, MAX_R * 0.88);
    return `${p.x},${p.y}`;
  }).join(' ');

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        viewBox="-10 -14 220 230"
        className="w-full max-w-[280px] overflow-visible"
        aria-label="Radar de dimensões de comunicação"
      >
        {/* Grid rings */}
        {[0.25, 0.5, 0.75, 1].map((pct) => (
          <polygon
            key={pct}
            points={toGridPoints(pct)}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}

        {/* Spoke lines */}
        {RADAR_DIMS.map((_, i) => {
          const outer = polarXY(i, MAX_R);
          return (
            <line
              key={i}
              x1={CX} y1={CY}
              x2={outer.x} y2={outer.y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          );
        })}

        {/* Elite target polygon (dashed) */}
        <polygon
          points={elitePoints}
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
          strokeDasharray="3,3"
        />

        {/* User polygon */}
        <motion.polygon
          points={toPoints(scores)}
          fill={`${accentColor}28`}
          stroke={accentColor}
          strokeWidth="2"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          style={{ filter: `drop-shadow(0 0 6px ${accentColor}55)` }}
        />

        {/* User dimension dots */}
        {RADAR_DIMS.map((_, i) => {
          const p = polarXY(i, MAX_R * (scores[i] / 100));
          return (
            <motion.circle
              key={i}
              cx={p.x} cy={p.y} r="4"
              fill={accentColor}
              stroke="rgba(10,5,20,0.8)"
              strokeWidth="1.5"
              initial={{ opacity: 0, scale: 0 }}
              animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ delay: 0.6 + i * 0.1, type: 'spring', stiffness: 400, damping: 18 }}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
            />
          );
        })}

        {/* Dimension labels */}
        {RADAR_DIMS.map((dim, i) => {
          const p = polarXY(i, LABEL_R);
          return (
            <motion.text
              key={dim}
              x={p.x} y={p.y}
              textAnchor={TEXT_ANCHORS[i]}
              dominantBaseline="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="8"
              fontFamily="Inter, sans-serif"
              fontWeight="600"
              letterSpacing="0.02em"
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
            >
              {dim}
            </motion.text>
          );
        })}
      </svg>

      {/* Dimension bars */}
      <div className="w-full mt-4 flex flex-col gap-2.5">
        {RADAR_DIMS.map((dim, i) => {
          const score = scores[i];
          const isLow = score < 40;
          const isMid = score >= 40 && score < 70;
          const barColor = isLow ? '#EF4444' : isMid ? '#F97316' : accentColor;
          return (
            <div key={dim} className="flex items-center gap-3">
              <span className="font-ui text-[9px] text-white/50 uppercase tracking-wider w-[68px] shrink-0">
                {dim}
              </span>
              <div className="flex-1 h-[5px] rounded-full bg-white/8 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: barColor }}
                  initial={{ width: '0%' }}
                  animate={visible ? { width: `${score}%` } : { width: '0%' }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.8, ease: 'easeOut' }}
                />
              </div>
              <span
                className="font-ui text-[9px] font-bold w-[28px] text-right shrink-0"
                style={{ color: barColor }}
              >
                {score}
              </span>
            </div>
          );
        })}

        <div className="flex items-center gap-4 mt-1 pt-3 border-t border-white/8">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-px border-t border-dashed border-white/25" />
            <span className="font-ui text-[7.5px] text-white/30 uppercase tracking-wider">Meta Elite</span>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <div className="w-3 h-[5px] rounded-full" style={{ background: '#EF4444' }} />
            <span className="font-ui text-[7.5px] text-white/30">Crítico</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-[5px] rounded-full bg-orange-400 rounded-full" />
            <span className="font-ui text-[7.5px] text-white/30">Em risco</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Gap Card ─────────────────────────────────────────────────────
function SeverityDots({ level, color }: { level: number; color: string }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full"
          style={{ background: i <= level ? color : 'rgba(0,0,0,0.12)' }}
        />
      ))}
    </div>
  );
}

function GapCard({
  gap, idx, accentColor,
}: { gap: ProfileGap; idx: number; accentColor: string }) {
  const severityLabel = gap.severity >= 5 ? 'Crítico' : gap.severity >= 4 ? 'Alto' : gap.severity >= 3 ? 'Moderado' : 'Baixo';
  const severityColor = gap.severity >= 5 ? '#EF4444' : gap.severity >= 4 ? '#F97316' : gap.severity >= 3 ? '#FBB024' : accentColor;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl overflow-hidden border"
      style={{ borderColor: `${severityColor}25`, background: `${severityColor}06` }}
    >
      {/* Top accent bar */}
      <div className="h-[2.5px]" style={{ background: `linear-gradient(90deg, ${severityColor}, transparent)` }} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="font-ui text-[8px] uppercase tracking-[0.25em] mb-1"
              style={{ color: severityColor }}>
              Gap {idx + 1} · {severityLabel}
            </p>
            <h4 className="font-headline text-[15px] font-bold text-on-surface leading-snug">
              {gap.title}
            </h4>
          </div>
          <SeverityDots level={gap.severity} color={severityColor} />
        </div>

        <p className="font-ui text-[12px] text-on-surface-variant leading-relaxed mb-3">
          {gap.description}
        </p>

        <div className="flex items-center gap-2 bg-surface-container rounded-xl px-3 py-2.5">
          <TrendingUp size={11} className="shrink-0" style={{ color: severityColor }} strokeWidth={2} />
          <p className="font-ui text-[10px] text-on-surface-variant leading-snug">{gap.cost}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Urgency meter ────────────────────────────────────────────────
const URGENCY_CONFIG = {
  moderada: { color: '#10B981', label: 'Urgência Moderada', meterPct: 40, icon: AlertTriangle },
  alta: { color: '#F97316', label: 'Urgência Alta', meterPct: 72, icon: AlertTriangle },
  crítica: { color: '#EF4444', label: 'URGÊNCIA CRÍTICA', meterPct: 96, icon: AlertTriangle },
} as const;

// ─── Animated score counter ───────────────────────────────────────
function AnimatedScore({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1600;
    const id = setInterval(() => {
      const p = Math.min((performance.now() - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * target));
      if (p >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [target]);
  return <>{count}</>;
}

// ─── Main component ───────────────────────────────────────────────
export function DiagnosticReveal({
  profileId,
  scorePercent,
  userName,
  gender,
  onContinue,
}: DiagnosticRevealProps) {
  const rawProfile = getProfile(profileId);
  const profile = useMemo(() => {
    return {
      ...rawProfile,
      title: adjustGender(rawProfile.title, gender),
      tagline: adjustGender(rawProfile.tagline, gender),
      description: adjustGender(rawProfile.description, gender),
      gaps: rawProfile.gaps.map((gap) => ({
        ...gap,
        title: adjustGender(gap.title, gender),
        description: adjustGender(gap.description, gender),
        cost: adjustGender(gap.cost, gender),
      })) as [ProfileGap, ProfileGap, ProfileGap],
    };
  }, [rawProfile, gender]);

  const description = profile.description.replace('{name}', userName ?? 'Você');
  const urgency = URGENCY_CONFIG[profile.urgencyLevel];

  return (
    <motion.section
      key="result"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col gap-6 pb-16"
    >
      {/* ── HERO ─────────────────────────────────────────────── */}
      <div className="flex flex-col">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-between mb-4"
        >
          <span className="font-ui text-[9px] uppercase tracking-[0.3em] text-on-surface-variant">
            Análise Concluída
          </span>
          <div
            className="px-2.5 py-1 rounded-full border font-ui text-[8px] uppercase tracking-wider font-bold"
            style={{ color: urgency.color, borderColor: `${urgency.color}40`, background: `${urgency.color}10` }}
          >
            {urgency.label}
          </div>
        </motion.div>

        {/* Profile title card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden p-6 mb-4 border"
          style={{
            background: `linear-gradient(135deg, ${profile.accentColor}18 0%, ${profile.accentColor}06 100%)`,
            borderColor: `${profile.accentColor}30`,
          }}
        >
          {/* Glowing orb */}
          <div
            className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-20"
            style={{ background: profile.accentColor }}
          />

          <p className="font-ui text-[9px] uppercase tracking-[0.32em] text-on-surface-variant mb-1 relative z-10">
            Seu Perfil de Comunicação
          </p>

          <motion.h2
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-headline text-[26px] font-black leading-tight mb-2 relative z-10"
            style={{ color: profile.accentColor }}
          >
            {profile.title}
          </motion.h2>

          <motion.div
            className="h-[2px] rounded-full mb-3 relative z-10"
            style={{ background: `linear-gradient(to right, ${profile.accentColor}, transparent)` }}
            initial={{ width: 0 }}
            animate={{ width: '80%' }}
            transition={{ duration: 1.0, delay: 0.55, ease: 'easeOut' }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="font-editorial italic text-[14px] text-on-surface leading-snug relative z-10 mb-5"
          >
            {profile.tagline}
          </motion.p>

          {/* Authority Index */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="relative z-10"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-ui text-[9px] uppercase tracking-widest text-on-surface-variant">
                Índice de Autoridade
              </span>
              <span className="font-headline text-[15px] font-bold" style={{ color: profile.accentColor }}>
                <AnimatedScore target={scorePercent} />%
              </span>
            </div>
            <div className="w-full h-[6px] rounded-full overflow-hidden bg-black/10">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(to right, ${profile.accentColor}80, ${profile.accentColor})`,
                }}
                initial={{ width: '0%' }}
                animate={{ width: `${scorePercent}%` }}
                transition={{ duration: 1.4, delay: 1.0, ease: 'easeOut' }}
              />
            </div>
            <p className="font-ui text-[8px] text-on-surface-variant mt-1 text-right">
              {profile.scoreLabel}
            </p>
          </motion.div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-surface-container rounded-2xl p-4 border border-outline-variant/50"
        >
          <p className="font-ui text-[12px] text-on-surface-variant leading-relaxed">{description}</p>
        </motion.div>
      </div>

      {/* ── RADAR ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl overflow-hidden border border-outline-variant/30 p-6"
        style={{ background: 'linear-gradient(160deg, #120620 0%, #1c0b32 60%, #120620 100%)' }}
      >
        <div className="mb-5">
          <p className="font-ui text-[8.5px] uppercase tracking-[0.3em] text-white/40 mb-1">
            Diagnóstico Visual
          </p>
          <h3 className="font-headline text-[17px] font-bold text-white leading-tight">
            Radiografia da Sua Comunicação
          </h3>
          <p className="font-ui text-[11px] text-white/40 mt-1.5 leading-relaxed">
            A linha tracejada representa o padrão de elite. Compare cada dimensão com onde você está hoje.
          </p>
        </div>

        <RadarChart scores={profile.radarDimensions} accentColor={profile.accentColor} />
      </motion.div>

      {/* ── GAPS ─────────────────────────────────────────────── */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <p className="font-ui text-[8.5px] uppercase tracking-[0.3em] text-on-surface-variant mb-1">
            Mapeamento Detalhado
          </p>
          <h3 className="font-headline text-[17px] font-bold text-on-surface leading-tight">
            Gaps Críticos Identificados
          </h3>
        </motion.div>

        <div className="flex flex-col gap-3">
          {profile.gaps.map((gap, idx) => (
            <GapCard key={idx} gap={gap} idx={idx} accentColor={profile.accentColor} />
          ))}
        </div>
      </div>

      {/* ── CUSTO DE NÃO AGIR ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl overflow-hidden"
        style={{ background: 'linear-gradient(155deg, #0d0520 0%, #1a0930 50%, #0d0520 100%)' }}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={14} strokeWidth={2} style={{ color: urgency.color }} />
            <p className="font-ui text-[8.5px] uppercase tracking-[0.28em] font-bold"
              style={{ color: urgency.color }}>
              {urgency.label}
            </p>
          </div>
          <h3 className="font-headline text-[17px] font-bold text-white leading-tight mb-4">
            O Custo de Não Agir
          </h3>

          {/* Cost items */}
          <div className="flex flex-col gap-2.5 mb-5">
            {profile.costItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-start gap-2.5"
              >
                <div
                  className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: urgency.color }}
                />
                <p className="font-ui text-[12px] text-white/60 leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>

          {/* Urgency meter */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-ui text-[9px] uppercase tracking-wider text-white/35">
                Nível de Urgência
              </span>
              <span className="font-ui text-[9px] font-bold" style={{ color: urgency.color }}>
                {urgency.meterPct}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/8 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(to right, ${urgency.color}80, ${urgency.color})` }}
                initial={{ width: '0%' }}
                whileInView={{ width: `${urgency.meterPct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── OPORTUNIDADES BLOQUEADAS ──────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-4">
          <p className="font-ui text-[8.5px] uppercase tracking-[0.3em] text-on-surface-variant mb-1">
            Acesso Restrito
          </p>
          <h3 className="font-headline text-[17px] font-bold text-on-surface leading-tight">
            O Que Você Poderia Ter Agora
          </h3>
          <p className="font-ui text-[11px] text-on-surface-variant mt-1.5 leading-relaxed">
            Estes módulos fazem parte do seu Dossiê Personalizado — disponíveis após desbloqueio.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          {profile.lockedOpportunities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 p-4 rounded-2xl border border-outline-variant/40 bg-surface-container"
            >
              <div className="w-8 h-8 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0">
                <Lock size={13} className="text-secondary/60" strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-ui text-[12px] text-on-surface-variant leading-snug font-medium">
                  {item}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-3 flex items-center gap-1.5 justify-center"
        >
          <div className="w-3 h-px bg-secondary/30" />
          <p className="font-ui text-[8.5px] text-secondary/50 uppercase tracking-widest">
            + {profile.lockedOpportunities.length} módulos adicionais no dossiê completo
          </p>
          <div className="w-3 h-px bg-secondary/30" />
        </motion.div>
      </motion.div>

      {/* ── QUOTE ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl p-5 border-l-[3px] bg-white/50 border-primary"
      >
        <span className="absolute top-3 left-4 font-editorial text-4xl text-primary/20 leading-none select-none">"</span>
        <p className="font-headline italic text-[14px] text-on-surface leading-snug pt-4 pb-1 px-2">
          A linguagem de um líder não pede licença — ela estabelece verdades. Descobrir a sua Frequência
          de Autoridade é parar de convencer e começar a magnetizar.
        </p>
        <span className="absolute bottom-3 right-4 font-editorial text-4xl text-primary/20 leading-none select-none">"</span>
        <p className="text-right font-ui text-[9px] text-primary uppercase tracking-[0.22em] mt-3">— Hélia</p>
      </motion.div>

      {/* ── DEPOIMENTOS ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-4">
          <p className="font-ui text-[8.5px] uppercase tracking-[0.3em] text-on-surface-variant mb-1">
            Resultados Reais
          </p>
          <h3 className="font-headline text-[17px] font-bold text-on-surface leading-tight">
            Quem Já Transformou a Comunicação
          </h3>
        </div>
        <Testimonials profileId={profileId} />
      </motion.div>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-3"
      >
        <div
          className="w-full rounded-3xl p-6 text-center"
          style={{
            background: `linear-gradient(135deg, ${profile.accentColor}18 0%, ${profile.accentColor}06 100%)`,
            border: `1px solid ${profile.accentColor}30`,
          }}
        >
          <p className="font-ui text-[9px] uppercase tracking-[0.3em] text-on-surface-variant mb-2">
            Próximo Passo
          </p>
          <h3 className="font-headline text-[18px] font-bold text-on-surface leading-tight mb-1.5">
            Acesse o Dossiê Completo
          </h3>
          <p className="font-ui text-[11px] text-on-surface-variant leading-relaxed mb-5 max-w-[88%] mx-auto">
            Seu plano personalizado com protocolo, módulos desbloqueados e acompanhamento direto com Hélia.
          </p>

          <motion.button
            onClick={onContinue}
            whileHover={{ y: -2, boxShadow: `0 16px 40px -8px ${profile.accentColor}50` }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 px-8 rounded-full font-ui text-[10px] uppercase tracking-[0.24em] font-bold text-white flex items-center justify-center gap-2.5 transition-all duration-300 shadow-xl"
            style={{ background: `linear-gradient(135deg, ${profile.accentColor}, ${profile.accentColor}cc)` }}
          >
            <FileText size={14} strokeWidth={2} />
            Acessar Meu Dossiê Personalizado
            <ChevronRight size={14} />
          </motion.button>

          <p className="font-ui text-[9px] text-on-surface-variant mt-3 opacity-60">
            Análise exclusiva · Vagas limitadas desta semana
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
}
