import type { ProfileId, QuizAnswers } from '../types/quiz';

type ProfileScores = Record<ProfileId, number>;

const PROFILE_IDS: ProfileId[] = [
  'comunicador_invisivel',
  'tecnico_ninguem_ouve',
  'voz_desgasta',
  'lider_formacao',
];

// Respostas de escolha simples → pontos por perfil
const SCORING_MATRIX: Record<string, Record<string, Partial<ProfileScores>>> = {
  unfair_label: {
    invisivel:  { comunicador_invisivel: 4, tecnico_ninguem_ouve: 2 },
    bonzinho:   { comunicador_invisivel: 3, lider_formacao: 1 },
    agressivo:  { lider_formacao: 3, comunicador_invisivel: 1 },
    fraude:     { lider_formacao: 3, comunicador_invisivel: 1 },
  },
  tangible_loss: {
    oportunidades: { comunicador_invisivel: 3, tecnico_ninguem_ouve: 2 },
    estagnacao:    { comunicador_invisivel: 4, lider_formacao: 1 },
    retrabalho:    { tecnico_ninguem_ouve: 4, lider_formacao: 1 },
    saude:         { voz_desgasta: 5 },
  },
  desired_archetype: {
    comando:    { lider_formacao: 3, tecnico_ninguem_ouve: 1 },
    inspirador: { comunicador_invisivel: 3, lider_formacao: 1 },
    digital:    { comunicador_invisivel: 3, lider_formacao: 1 },
    sabio:      { tecnico_ninguem_ouve: 3, comunicador_invisivel: 1 },
  },
  defense_mechanism: {
    tecnico:  { tecnico_ninguem_ouve: 2, comunicador_invisivel: 1 },
    acelera:  { comunicador_invisivel: 2, lider_formacao: 1 },
    roteiro:  { comunicador_invisivel: 2, tecnico_ninguem_ouve: 1 },
    enrola:   { tecnico_ninguem_ouve: 2, lider_formacao: 1 },
  },
  critical_scenario: {
    reunioes:    { lider_formacao: 2, comunicador_invisivel: 1 },
    cameras:     { comunicador_invisivel: 2, lider_formacao: 1 },
    publico:     { voz_desgasta: 1, tecnico_ninguem_ouve: 1 },
    negociacao:  { comunicador_invisivel: 2, tecnico_ninguem_ouve: 1 },
  },
  future_risk: {
    estagnacao_carreira: { comunicador_invisivel: 2, lider_formacao: 1 },
    perder_respeito:     { lider_formacao: 2, tecnico_ninguem_ouve: 1 },
    burnout:             { voz_desgasta: 3, lider_formacao: 1 },
    desistir_digital:    { comunicador_invisivel: 2, lider_formacao: 1 },
  },
  mirror_comfort: {
    '1': { comunicador_invisivel: 1, voz_desgasta: 1 },
    '2': { comunicador_invisivel: 2 },
    '3': { comunicador_invisivel: 1, lider_formacao: 1 },
    '4': { lider_formacao: 2 },
    '5': { lider_formacao: 2 },
  },
  mental_hangover: {
    // Valores antigos (choice)
    alivio_frustracao: { comunicador_invisivel: 2, lider_formacao: 1 },
    tortura:           { comunicador_invisivel: 2, tecnico_ninguem_ouve: 1 },
    esgotamento:       { voz_desgasta: 2, lider_formacao: 1 },
    // Valores novos (agreement)
    concordo:  { comunicador_invisivel: 2, tecnico_ninguem_ouve: 1 },
    as_vezes:  { comunicador_invisivel: 1, lider_formacao: 1 },
    discordo:  { lider_formacao: 2 },
  },
  commitment: {
    urgente:    { lider_formacao: 1 },
    importante: { comunicador_invisivel: 1 },
    disposto:   { lider_formacao: 1 },
  },
  role: {
    lideranca: { lider_formacao: 1, comunicador_invisivel: 1 },
    aulas:     { voz_desgasta: 1, tecnico_ninguem_ouve: 1 },
    liberal:   { tecnico_ninguem_ouve: 1, comunicador_invisivel: 1 },
    carreira:  { lider_formacao: 1, comunicador_invisivel: 1 },
  },
};

// Multi-select symptoms → pontos por perfil
const SYMPTOM_SCORES: Record<string, Partial<ProfileScores>> = {
  voz_fraca:   { tecnico_ninguem_ouve: 3, comunicador_invisivel: 1 },
  fala_rapida: { comunicador_invisivel: 2, lider_formacao: 1 },
  desgaste:    { voz_desgasta: 4 },
  rigidez:     { lider_formacao: 2, comunicador_invisivel: 1 },
  vicios:      { tecnico_ninguem_ouve: 2, comunicador_invisivel: 1 },
};

// Multi-select leverage → pontos por perfil
const LEVERAGE_SCORES: Record<string, Partial<ProfileScores>> = {
  voz:      { voz_desgasta: 2, tecnico_ninguem_ouve: 1 },
  imagem:   { comunicador_invisivel: 2, lider_formacao: 1 },
  emocional:{ lider_formacao: 2, comunicador_invisivel: 1 },
  vicios:   { tecnico_ninguem_ouve: 2, comunicador_invisivel: 1 },
};

function applyPoints(scores: ProfileScores, partial: Partial<ProfileScores>) {
  for (const [id, pts] of Object.entries(partial)) {
    scores[id as ProfileId] += pts ?? 0;
  }
}

function buildBaseScores(): ProfileScores {
  return { comunicador_invisivel: 0, tecnico_ninguem_ouve: 0, voz_desgasta: 0, lider_formacao: 0 };
}

export function calculateProfile(answers: QuizAnswers): ProfileId {
  const scores = buildBaseScores();

  // Single-answer questions
  for (const [field, matrix] of Object.entries(SCORING_MATRIX)) {
    const answer = answers[field as keyof QuizAnswers];
    if (typeof answer === 'string' && matrix[answer]) {
      applyPoints(scores, matrix[answer]);
    }
  }

  // Multi-select: physical_symptoms
  const symptoms = answers.physical_symptoms ?? [];
  for (const sym of symptoms) {
    if (SYMPTOM_SCORES[sym]) applyPoints(scores, SYMPTOM_SCORES[sym]);
  }

  // Multi-select: leverage_points
  const leverage = answers.leverage_points ?? [];
  for (const lev of leverage) {
    if (LEVERAGE_SCORES[lev]) applyPoints(scores, LEVERAGE_SCORES[lev]);
  }

  // Slider: high exposure (>= 7) bonus for active profiles
  const exp = parseInt(answers.exposure ?? '5', 10);
  if (exp >= 7) {
    applyPoints(scores, { comunicador_invisivel: 1, lider_formacao: 1 });
  }

  return PROFILE_IDS.reduce((best, id) => (scores[id] > scores[best] ? id : best), PROFILE_IDS[0]);
}

export function calculateScorePercent(answers: QuizAnswers): number {
  const scores = buildBaseScores();

  for (const [field, matrix] of Object.entries(SCORING_MATRIX)) {
    const answer = answers[field as keyof QuizAnswers];
    if (typeof answer === 'string' && matrix[answer]) {
      applyPoints(scores, matrix[answer]);
    }
  }

  const symptoms = answers.physical_symptoms ?? [];
  for (const sym of symptoms) {
    if (SYMPTOM_SCORES[sym]) applyPoints(scores, SYMPTOM_SCORES[sym]);
  }

  const leverage = answers.leverage_points ?? [];
  for (const lev of leverage) {
    if (LEVERAGE_SCORES[lev]) applyPoints(scores, LEVERAGE_SCORES[lev]);
  }

  const maxScore = 22;
  const topScore = Math.max(...Object.values(scores));
  return Math.min(Math.round((topScore / maxScore) * 100), 96);
}
