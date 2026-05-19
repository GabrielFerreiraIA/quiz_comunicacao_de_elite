import type { QuizQuestion } from '../types/quiz';

const IMG = {
  // Slide 1 — papel profissional
  roleLider:        'https://res.cloudinary.com/duzntztaw/image/upload/v1779183398/Slide_1_imagem_1_ff257o.png',
  roleAulas:        'https://res.cloudinary.com/duzntztaw/image/upload/v1779183398/Slide_1_imagem_2_j2hnlu.png',
  roleEspecialista: 'https://res.cloudinary.com/duzntztaw/image/upload/v1779183399/Slide_1_imagem_3_bpssxz.png',
  roleCarreira:     'https://res.cloudinary.com/duzntztaw/image/upload/v1779183457/Slide_1_imagem_4_aswq32.png',
  // Slide 9 — rótulo injusto
  labelInvisivel:   'https://res.cloudinary.com/duzntztaw/image/upload/v1779184804/Slide_9_imagem_1_ppxtfm.png',
  labelBonzinho:    'https://res.cloudinary.com/duzntztaw/image/upload/v1779184804/Slide_9_imagem_2_st9tvi.png',
  labelAgressivo:   'https://res.cloudinary.com/duzntztaw/image/upload/v1779184804/Slide_9_imagem_3_iso8k4.png',
  labelFraude:      'https://res.cloudinary.com/duzntztaw/image/upload/v1779184909/Slide_9_imagem_4_ni6crd.png',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [

  // ─── BLOCO 0: NIVELAMENTO ──────────────────────────────────────
  {
    id: 'role',
    headline: 'Para calibrar nosso diagnóstico, qual cenário representa melhor o seu papel profissional hoje?',
    keywords: ['diagnóstico', 'papel profissional'],
    type: 'cards',
    options: [
      { value: 'lideranca',  label: 'Liderança / Gestão',               subtext: 'Direciono equipes e projetos corporativos.',                    image: IMG.roleLider },
      { value: 'aulas',      label: 'Aulas / Palestras',                 subtext: 'Ensino, dou treinamentos e uso a voz o dia todo.',              image: IMG.roleAulas },
      { value: 'liberal',    label: 'Especialista / Profissional Liberal',subtext: 'Vendo serviços de alto valor (Direito, Saúde, Consultoria).', image: IMG.roleEspecialista },
      { value: 'carreira',   label: 'Carreira em Crescimento',           subtext: 'Busco promoções, transição ou recolocação no mercado.',         image: IMG.roleCarreira },
    ],
  },

  {
    id: 'age',
    headline: 'Qual a sua faixa etária?',
    options: [
      { value: '25-34', label: '25 a 34 anos', subtext: 'Foco em consolidação' },
      { value: '35-44', label: '35 a 44 anos', subtext: 'Foco em liderança e expansão' },
      { value: '45+',   label: '45 anos ou mais', subtext: 'Foco em legado e senioridade' },
    ],
  },

  {
    id: 'name',
    headline: 'Perfeito. Para personalizar o seu relatório final, como você prefere ser chamado(a)?',
    keywords: ['relatório final'],
    type: 'text',
    placeholder: 'Digite seu primeiro nome',
  },

  // ─── BLOCO 1: SITUAÇÃO (S) ─────────────────────────────────────
  {
    id: 'exposure',
    headline: '{name}, de 0 a 10 — o quanto os seus resultados profissionais dependem da sua capacidade de comunicar, persuadir e liderar?',
    keywords: ['resultados profissionais', 'comunicar, persuadir e liderar'],
    subtext: 'Profissionais de alto impacto costumam marcar entre 8 e 10.',
    type: 'slider',
    sliderMin: 0,
    sliderMax: 10,
    sliderMinLabel: 'Não impacta',
    sliderMaxLabel: 'Determina tudo',
  },

  {
    id: 'critical_scenario',
    headline: 'Onde você sente a maior "pressão de performance" atualmente?',
    keywords: ['pressão de performance'],
    type: 'emoji-right',
    options: [
      { value: 'reunioes',   label: 'Em reuniões estratégicas com superiores ou diretoria', emoji: '🎯' },
      { value: 'cameras',    label: 'Ao gravar vídeos, fazer lives ou expor minha imagem no digital', emoji: '🎬' },
      { value: 'publico',    label: 'Em cima do palco, dando aulas ou palestrando para grupos', emoji: '🎤' },
      { value: 'negociacao', label: 'Em negociações 1 a 1 para fechar clientes ou dar feedbacks difíceis', emoji: '🤝' },
    ],
  },

  {
    id: 'pain_time',
    headline: 'Há quanto tempo você sente esse "descompasso" entre o quão bom você é tecnicamente e a imagem que projeta?',
    keywords: ['descompasso', 'imagem que projeta'],
    options: [
      { value: 'sempre',      label: 'Desde sempre.',              subtext: 'É um fantasma que carrego desde o início da carreira.' },
      { value: 'cargo_atual', label: 'Desde que assumi meu cargo/desafio atual.', subtext: 'O sarrafo subiu e minha postura não acompanhou.' },
      { value: 'digital',     label: 'Desde que percebi que precisava estar no digital.', subtext: 'No 1 a 1 eu me saio bem, mas me expor me trava.' },
    ],
  },

  // ─── TRANSIÇÃO S → P ──────────────────────────────────────────
  {
    id: 'spin_s_p',
    type: 'spin-transition',
    spinVariant: 'validation',
    spinStage: 'SITUAÇÃO → PROBLEMA',
    headline: 'Você não está sozinho(a) nessa.',
    spinStat: '78%',
    spinStatDesc: 'dos profissionais seniores sentem que a sua imagem e voz não refletem o seu verdadeiro nível de competência.',
    subtext: 'O mercado chama isso de "A Maldição do Especialista". Vamos descobrir o quão fundo isso está afetando você.',
    spinButtonLabel: 'Continuar',
  },

  // ─── BLOCO 2: PROBLEMA (P) ─────────────────────────────────────
  {
    id: 'physical_symptoms',
    headline: 'Nos momentos de alta exposição, quais sintomas costumam aparecer?',
    keywords: ['alta exposição', 'sintomas'],
    type: 'multi-chips',
    subtext: 'Marque todos que se aplicam.',
    options: [
      { value: 'voz_fraca',   label: 'Voz fraca ou trêmula',             emoji: '🎙️' },
      { value: 'fala_rapida', label: 'Falo rápido demais',               emoji: '💨' },
      { value: 'desgaste',    label: 'Rouquidão ou dor na garganta',     emoji: '🔥' },
      { value: 'rigidez',     label: 'Rigidez no corpo ou postura',      emoji: '🧊' },
      { value: 'vicios',      label: 'Excesso de "né", "tipo", "ééé"',   emoji: '💬' },
    ],
  },

  {
    id: 'unfair_label',
    headline: '{name}, sendo brutalmente honesto: se as pessoas pudessem colocar um "rótulo" na sua imagem hoje, qual seria o mais provável?',
    keywords: ['brutalmente honesto', 'rótulo'],
    type: 'cards',
    options: [
      { value: 'invisivel', label: 'O(a) Invisível',    subtext: 'Técnico excelente, mas que não se impõe e passa despercebido.',         image: IMG.labelInvisivel },
      { value: 'bonzinho',  label: 'O(a) Bonzinho(a)',  subtext: 'Empático e acessível, mas que não transmite respeito ou autoridade.',   image: IMG.labelBonzinho },
      { value: 'agressivo', label: 'O(a) Agressivo(a)', subtext: 'Transmite muita dureza, parece inacessível ou arrogante.',             image: IMG.labelAgressivo },
      { value: 'fraude',    label: 'A Fraude',          subtext: 'Transmite insegurança e parece sempre "fingindo" confiança.',          image: IMG.labelFraude },
    ],
  },

  {
    id: 'mirror_comfort',
    headline: 'Quando você assiste a um vídeo seu gravando conteúdo ou apresentando um projeto, qual o seu nível de conforto?',
    keywords: ['nível de conforto'],
    type: 'scale',
    options: [
      { value: '1', label: 'Odeio, não consigo nem dar o play.',         emoji: '😣' },
      { value: '2', label: 'Assisto com muita vergonha e julgamento.',   emoji: '😬' },
      { value: '3', label: 'Tolero, mas vejo muitos defeitos.',          emoji: '😐' },
      { value: '4', label: 'Acho bom, mas sei que falta "brilho".',      emoji: '🙂' },
      { value: '5', label: 'Tenho orgulho da minha performance.',        emoji: '😎' },
    ],
  },

  {
    id: 'defense_mechanism',
    headline: 'Quando você se sente acuado(a) em uma fala, o que costuma fazer para tentar se salvar?',
    keywords: ['acuado(a)', 'se salvar'],
    type: 'emoji-right',
    options: [
      { value: 'tecnico',  label: 'Uso palavras muito técnicas e difíceis, para provar que sou inteligente', emoji: '📚' },
      { value: 'acelera',  label: 'Tento acelerar para acabar logo e sair do foco de atenção',               emoji: '⚡' },
      { value: 'roteiro',  label: 'Fico engessado(a), leio slides ou roteiros e perco a naturalidade',       emoji: '📋' },
      { value: 'enrola',   label: 'Falo sem parar, dou mil voltas e não consigo ser objetivo(a)',            emoji: '🌀' },
    ],
  },

  // ─── TRANSIÇÃO P → I ──────────────────────────────────────────
  {
    id: 'spin_p_i',
    type: 'spin-transition',
    spinVariant: 'insight',
    spinStage: 'PROBLEMA → IMPLICAÇÃO',
    headline: 'O Efeito dos 3 Segundos.',
    subtext: 'Estudos de neurociência comprovam que o cérebro humano decide se você é uma Autoridade ou um "Júnior" nos primeiros 3 segundos de interação — muito antes de você demonstrar sua capacidade técnica.',
    spinBody: 'Essa decisão é baseada 100% no seu Tom de Voz e na Frequência do seu Arquétipo Visual.',
    spinButtonLabel: 'Continuar',
  },

  // ─── BLOCO 3: IMPLICAÇÃO (I) ───────────────────────────────────
  {
    id: 'tangible_loss',
    headline: 'Todo ruído tem um preço. Qual tem sido o maior "custo" cobrado pela sua comunicação atual?',
    keywords: ['ruído tem um preço', 'custo'],
    type: 'emoji-grid',
    options: [
      { value: 'oportunidades', label: 'Oportunidades Perdidas',  subtext: 'Pessoas menos qualificadas avançando no meu lugar.', emoji: '🎯' },
      { value: 'estagnacao',    label: 'Estagnação Financeira',   subtext: 'Ganho menos do que mereço. Vergonha de pedir mais.', emoji: '💸' },
      { value: 'retrabalho',    label: 'Retrabalho e Estresse',   subtext: 'Ninguém entende de primeira. Desgaste diário.',      emoji: '🔁' },
      { value: 'saude',         label: 'Risco de Saúde Vocal',    subtext: 'Desgaste ameaça minha capacidade de trabalhar.',     emoji: '🎙️' },
    ],
  },

  {
    id: 'mental_hangover',
    headline: 'Quando uma apresentação difícil termina, fico em modo crítico interno — repassando mentalmente tudo que poderia ter sido melhor.',
    keywords: ['modo crítico interno', 'repassando mentalmente'],
    type: 'agreement',
    subtext: 'Seja honesto(a). Isso é mais comum do que parece.',
  },

  {
    id: 'future_risk',
    headline: '{name}, se você continuar com essa exata mesma postura, imagem e voz nos próximos 6 meses, qual o seu maior risco?',
    keywords: ['postura, imagem e voz', 'maior risco'],
    options: [
      { value: 'estagnacao_carreira', label: 'Ficar estagnado(a) na carreira',          subtext: 'Enquanto o mercado é dominado por quem "sabe se vender".' },
      { value: 'perder_respeito',     label: 'Perder o engajamento e o respeito da equipe ou alunos.' },
      { value: 'burnout',             label: 'Burnout de comunicação',                   subtext: 'Ou perder minha saúde vocal de vez.' },
      { value: 'desistir_digital',    label: 'Desistir dos projetos no digital',         subtext: 'A vergonha de gravar vai me vencer.' },
    ],
  },

  // ─── TRANSIÇÃO I → N ──────────────────────────────────────────
  {
    id: 'spin_i_n',
    type: 'spin-transition',
    spinVariant: 'chart',
    spinStage: 'IMPLICAÇÃO → SOLUÇÃO',
    headline: 'Trabalhe sua presença, não apenas seu currículo.',
    subtext: 'Focar apenas em entregar um bom trabalho gera esgotamento e estagnação. Quando você alinha sua Voz e Arquétipo, a sua "Percepção de Valor" dispara, atraindo oportunidades sem que você precise forçar a barra.',
    spinButtonLabel: 'Entendi',
  },

  // ─── BLOCO 4: NEED-PAYOFF (N) ──────────────────────────────────
  {
    id: 'desired_archetype',
    headline: 'Se você pudesse "vestir" um novo perfil de autoridade a partir de amanhã, como gostaria de ser visto(a)?',
    keywords: ['novo perfil de autoridade'],
    type: 'emoji-right',
    options: [
      { value: 'comando',    label: 'Presença de Comando',     subtext: 'Entrar na sala e transmitir respeito imediato. Voz grave, postura inabalável.', emoji: '👑' },
      { value: 'inspirador', label: 'O(a) Inspirador(a)',      subtext: 'Fala hipnótica, com brilho nos olhos, que cativa e engaja qualquer plateia.',  emoji: '✨' },
      { value: 'digital',    label: 'Autoridade Digital',      subtext: 'Naturalidade para gravar, autenticidade que atrai clientes premium.',          emoji: '🎬' },
      { value: 'sabio',      label: 'O(a) Sábio(a) Acessível', subtext: 'Imagem sofisticada que ancora alto valor sem parecer arrogante.',             emoji: '🧠' },
    ],
  },

  {
    id: 'leverage_points',
    headline: 'Para chegarmos a esse nível de Elite, onde você acredita que precisamos colocar energia primeiro?',
    keywords: ['nível de Elite'],
    type: 'multi-chips',
    maxSelections: 2,
    subtext: 'Escolha até 2 áreas prioritárias.',
    options: [
      { value: 'voz',      label: 'Voz e Expressão',    emoji: '🎙️' },
      { value: 'imagem',   label: 'Imagem e Postura',   emoji: '✨' },
      { value: 'emocional',label: 'Controle Emocional', emoji: '🧠' },
      { value: 'vicios',   label: 'Limpeza de Vícios',  emoji: '🧹' },
    ],
  },

  {
    id: 'commitment',
    headline: 'Nosso diagnóstico cruza fonoaudiologia, visagismo e psicologia arquetípica. Ele funciona rápido, mas exige prática. O quão comprometido(a) você está em assumir seu Posicionamento de Elite hoje?',
    keywords: ['Posicionamento de Elite', 'comprometido(a)'],
    type: 'emoji-right',
    options: [
      { value: 'urgente',    label: 'É urgente. Sinto que estou perdendo dinheiro e respeito. Preciso do método agora.',    emoji: '🔥' },
      { value: 'importante', label: 'É prioridade. Já passou da hora da minha imagem refletir o meu currículo.',            emoji: '⏳' },
      { value: 'disposto',   label: 'Estou 100% disposto(a). Sei que não nasci com o "dom", mas vou seguir o passo a passo.',emoji: '🛠️' },
    ],
  },
];
