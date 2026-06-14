export type ProfileId =
  | 'comunicador_invisivel'
  | 'tecnico_ninguem_ouve'
  | 'voz_desgasta'
  | 'lider_formacao';

export interface ProfileGap {
  title: string;
  description: string;
  cost: string;
  severity: number; // 1-5
}

export interface Profile {
  id: ProfileId;
  title: string;
  tagline: string;
  description: string;
  primaryPain: string;
  insights: string[];
  cta: string;
  accentColor: string;
  scoreLabel: string;
  /** Radar dimensions: [Voz, Imagem, Emocional, Clareza, Autoridade] — 0 to 100 */
  radarDimensions: [number, number, number, number, number];
  gaps: [ProfileGap, ProfileGap, ProfileGap];
  costItems: string[];
  urgencyLevel: 'moderada' | 'alta' | 'crítica';
  lockedOpportunities: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  result: string;
  imageFile?: string;
  profiles: ProfileId[];
}

export interface QuizAnswers {
  // Nivelamento
  gender?: string;
  role?: string;
  age?: string;
  name?: string;
  // Situação
  exposure?: string;
  critical_scenario?: string;
  pain_time?: string;
  // Transição S→P
  spin_s_p?: string;
  // Problema
  physical_symptoms?: string[];
  unfair_label?: string;
  mirror_comfort?: string;
  defense_mechanism?: string;
  // Transição P→I
  spin_p_i?: string;
  // Implicação
  tangible_loss?: string;
  mental_hangover?: string;
  future_risk?: string;
  // Transição I→N
  spin_i_n?: string;
  // Need-Payoff
  desired_archetype?: string;
  leverage_points?: string[];
  commitment?: string;
}

export type QuestionType =
  | 'choice'
  | 'text'
  | 'slider'
  | 'multi-select'
  | 'scale'
  | 'cards'
  | 'emoji-grid'
  | 'multi-chips'
  | 'emoji-right'
  | 'agreement'
  | 'spin-transition';

export interface QuizOption {
  value: string;
  label: string;
  subtext?: string;
  /** Placeholder path — replace with real image from ChatGPT */
  image?: string;
  emoji?: string;
}

export interface QuizQuestion {
  id: keyof QuizAnswers;
  headline: string;
  type?: QuestionType;
  placeholder?: string;
  subtext?: string;
  options?: QuizOption[];
  /** Words/phrases in the headline to highlight with accent color */
  keywords?: string[];
  /** For multi-select / multi-chips: max items selectable */
  maxSelections?: number;
  /** For slider */
  sliderMin?: number;
  sliderMax?: number;
  sliderMinLabel?: string;
  sliderMaxLabel?: string;
  /** For spin-transition */
  spinStage?: string;
  spinNextLabel?: string;
  spinVariant?: 'validation' | 'insight' | 'chart';
  spinStat?: string;
  spinStatDesc?: string;
  spinBody?: string;
  spinButtonLabel?: string;
}
