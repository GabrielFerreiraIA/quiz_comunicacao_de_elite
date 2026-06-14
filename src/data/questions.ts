import type { QuizQuestion } from '../types/quiz';

export const IMG_FEMALE = {
  roleLider:        'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_1_z87bda.png',
  roleAulas:        'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_2_hf7f7n.png',
  roleEspecialista: 'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426545/Slide_1_imagem_3_puhyyl.png',
  roleCarreira:     'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426221/Slide_1_imagem_4_r6hmex.png',
};

export const IMG_MALE = {
  roleLider:        'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_1_V_Mas_seqopq.png',
  roleAulas:        'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_2_V_Mas_zfsa3l.png',
  roleEspecialista: 'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_3_V_Mas_lshdvh.png',
  roleCarreira:     'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_4_V_Mas_imrzye.png',
};

const IMG = {
  // Slide 1 — fallback/default images (female version)
  roleLider:        'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_1_z87bda.png',
  roleAulas:        'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426220/Slide_1_imagem_2_hf7f7n.png',
  roleEspecialista: 'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426545/Slide_1_imagem_3_puhyyl.png',
  roleCarreira:     'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426221/Slide_1_imagem_4_r6hmex.png',

  // Slide 9 — rótulo injusto
  labelInvisivel:   'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426221/Slide_9_imagem_1_b1scax.png',
  labelBonzinho:    'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426221/Slide_9_imagem_2_g2cjo4.png',
  labelAgressivo:   'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426222/Slide_9_imagem_3_g2ogte.png',
  labelFraude:      'https://res.cloudinary.com/dxpfoolyp/image/upload/q_auto/f_auto/v1781426222/Slide_9_imagem_4_ofthel.png',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'gender',
    headline: 'Para começarmos, como você se identifica?',
    type: 'choice',
    options: [
      { value: 'mulher', label: 'Mulher' },
      { value: 'homem', label: 'Homem' },
    ],
  },

  // ─── BLOCO 0: NIVELAMENTO ──────────────────────────────────────
  {
    id: 'role',
    headline: 'Conte para mim: em qual área você deseja elevar seu nível de presença e comunicação hoje?',
    keywords: ['presença', 'comunicação'],
    type: 'cards',
    options: [
      { value: 'lideranca',  label: 'Liderança e Gestão',                subtext: 'Quero passar mais segurança, clareza e respeito ao guiar pessoas no dia a dia.', image: IMG.roleLider },
      { value: 'aulas',      label: 'Comunicação, Vendas ou Ensino',     subtext: 'Uso minha voz o tempo todo e preciso que as pessoas prestem atenção e confiem no que eu falo.', image: IMG.roleAulas },
      { value: 'liberal',    label: 'Profissional Independente ou Autônomo', subtext: 'Quero transmitir mais credibilidade para valorizar meu trabalho e fechar mais clientes.', image: IMG.roleEspecialista },
      { value: 'carreira',   label: 'Crescimento e Carreira',            subtext: 'Busco me destacar mais no meu trabalho e ser notado(a) para novas oportunidades.', image: IMG.roleCarreira },
    ],
  },

  {
    id: 'age',
    headline: 'Qual a sua faixa etária?',
    options: [
      { value: '25-34', label: '25 a 34 anos', subtext: 'Momento de construir presença e se destacar' },
      { value: '35-44', label: '35 a 44 anos', subtext: 'Momento de expandir influência e espaço' },
      { value: '45+',   label: '45 anos ou mais', subtext: 'Momento de colher frutos e deixar sua marca' },
    ],
  },

  {
    id: 'name',
    headline: 'Que ótimo! Como você prefere que eu te chame durante a nossa conversa?',
    keywords: ['nossa conversa'],
    type: 'text',
    placeholder: 'Digite seu primeiro nome',
  },

  // ─── BLOCO 1: SITUAÇÃO (S) ─────────────────────────────────────
  {
    id: 'exposure',
    headline: '{name}, de 0 a 10 — o quanto a sua comunicação e a forma como você se posiciona impactam a sua carreira hoje?',
    keywords: ['comunicação', 'se posiciona', 'impactam a sua carreira'],
    subtext: 'Pense no seu dia a dia: reuniões, conversas, propostas ou apresentações.',
    type: 'slider',
    sliderMin: 0,
    sliderMax: 10,
    sliderMinLabel: 'Quase não impacta',
    sliderMaxLabel: 'Muda o jogo completamente',
  },

  {
    id: 'critical_scenario',
    headline: 'Em qual dessas situações você gostaria de se sentir mais seguro(a) e confiante?',
    keywords: ['seguro(a) e confiante'],
    type: 'emoji-right',
    options: [
      { value: 'reunioes',   label: 'Em reuniões com a equipe, clientes ou liderança', emoji: '🎯' },
      { value: 'cameras',    label: 'Ao gravar vídeos ou expor minhas ideias no digital', emoji: '🎬' },
      { value: 'publico',    label: 'Ao falar em público, dar aulas ou palestras', emoji: '🎤' },
      { value: 'negociacao', label: 'Em conversas decisivas (negociações, propostas ou feedbacks)', emoji: '🤝' },
    ],
  },

  {
    id: 'pain_time',
    headline: 'Há quanto tempo você percebe que a sua voz e presença não mostram todo o seu valor profissional?',
    keywords: ['valor profissional'],
    options: [
      { value: 'sempre',      label: 'Desde o início da carreira.',              subtext: 'Sempre senti que precisava me expressar melhor.' },
      { value: 'cargo_atual', label: 'Desde o meu último desafio profissional.', subtext: 'Sinto que o momento exige mais da minha presença.' },
      { value: 'digital',     label: 'Desde que precisei me expor mais.',        subtext: 'No particular sou firme, mas falar para grupos me trava.' },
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
    spinStatDesc: 'dos profissionais em crescimento sentem que a sua voz e presença não refletem o seu real potencial.',
    subtext: 'A verdade é que ter domínio técnico é apenas metade do caminho. O método da Hélia te ajuda a alinhar o seu talento com a forma como as pessoas te ouvem.',
    spinButtonLabel: 'Continuar',
  },

  // ─── BLOCO 2: PROBLEMA (P) ─────────────────────────────────────
  {
    id: 'physical_symptoms',
    headline: 'Quando você precisa falar em momentos importantes, o que costuma acontecer no seu corpo ou voz?',
    keywords: ['momentos importantes', 'seu corpo ou voz'],
    type: 'multi-chips',
    subtext: 'Marque **todos** que fazem sentido para você.',
    options: [
      { value: 'voz_fraca',   label: 'Voz fraca ou trêmula',             emoji: '🎙️' },
      { value: 'fala_rapida', label: 'Falo rápido demais',               emoji: '💨' },
      { value: 'desgaste',    label: 'Rouquidão ou dor na garganta',     emoji: '🔥' },
      { value: 'rigidez',     label: 'Rigidez no corpo ou postura',      emoji: '🧊' },
      { value: 'vicios',      label: 'Vícios de linguagem',              emoji: '💬' },
    ],
  },

  {
    id: 'unfair_label',
    headline: '{name}, com toda a sinceridade: se alguém fosse descrever a sua presença profissional hoje, o que seria mais marcante?',
    keywords: ['sinceridade', 'presença profissional'],
    type: 'cards',
    options: [
      { value: 'invisivel', label: 'O(a) Discreto(a)',    subtext: 'Tem muito conhecimento, mas acaba falando pouco e sendo menos ouvido(a).',         image: IMG.labelInvisivel },
      { value: 'bonzinho',  label: 'O(a) Acolhedor(a) Excessivo(a)',  subtext: 'É muito empático(a), mas sente dificuldade em se impor e falar firme.',   image: IMG.labelBonzinho },
      { value: 'agressivo', label: 'O(a) Direto(a) Demais', subtext: 'Fala com muita firmeza, mas às vezes pode parecer distante ou sério(a) demais.',             image: IMG.labelAgressivo },
      { value: 'fraude',    label: 'O(a) Impostor(a)',  subtext: 'Sente que, no fundo, a segurança esconde a sua real capacidade.',          image: IMG.labelFraude },
    ],
  },

  {
    id: 'mirror_comfort',
    headline: 'Quando você se vê em uma gravação ou apresentação, como se sente assistindo a si mesmo(a)?',
    keywords: ['gravação ou apresentação', 'assistindo a si mesmo(a)'],
    type: 'scale',
    options: [
      { value: '1', label: 'É muito desconfortável, prefiro não assistir.',         emoji: '😣' },
      { value: '2', label: 'Fico me julgando e reparando em cada detalhe.',   emoji: '😬' },
      { value: '3', label: 'Consigo assistir, mas vejo pontos que me incomodam.',          emoji: '😐' },
      { value: '4', label: 'Acho bom, mas sinto que posso evoluir bastante.',      emoji: '🙂' },
      { value: '5', label: 'Me sinto super confortável e confiante.',        emoji: '😎' },
    ],
  },

  {
    id: 'defense_mechanism',
    headline: 'Quando bate aquela insegurança na hora de falar, como você costuma reagir?',
    keywords: ['insegurança', 'hora de falar'],
    type: 'emoji-right',
    options: [
      { value: 'tecnico',  label: 'Foco muito nos termos técnicos para garantir que não vou errar', emoji: '📚' },
      { value: 'acelera',  label: 'Falo rápido demais para a atenção sair de mim o quanto antes',               emoji: '⚡' },
      { value: 'roteiro',  label: 'Fico apegado(a) ao roteiro ou slides para não perder o controle',       emoji: '📋' },
      { value: 'enrola',   label: 'Dou muitas voltas no assunto por medo de esquecer o ponto principal',            emoji: '🌀' },
    ],
  },

  // ─── TRANSIÇÃO P → I ──────────────────────────────────────────
  {
    id: 'spin_p_i',
    type: 'spin-transition',
    spinVariant: 'insight',
    spinStage: 'PROBLEMA → IMPLICAÇÃO',
    headline: 'O Efeito dos 3 Segundos.',
    subtext: 'A nossa mente faz conexões rápidas. Nos primeiros segundos de uma conversa, as pessoas já formam uma primeira impressão da nossa confiança e preparo — antes mesmo de mostrarmos nosso trabalho.',
    spinBody: 'Essa primeira percepção está ligada ao nosso tom de voz e à nossa presença. É por isso que treinar a comunicação abre tantas portas.',
    spinButtonLabel: 'Continuar',
  },

  // ─── BLOCO 3: IMPLICAÇÃO (I) ───────────────────────────────────
  {
    id: 'tangible_loss',
    headline: 'No seu dia a dia profissional, onde você sente que a sua comunicação atual mais te limita?',
    keywords: ['comunicação atual', 'mais te limita'],
    type: 'emoji-grid',
    options: [
      { value: 'oportunidades', label: 'Oportunidades perdidas',  subtext: 'Sinto que outras pessoas avançam mais rápido.', emoji: '🎯' },
      { value: 'estagnacao',    label: 'Valorização profissional',   subtext: 'Meu esforço e dedicação não aparecem na minha remuneração.', emoji: '💸' },
      { value: 'retrabalho',    label: 'Desgaste no dia a dia',   subtext: 'Preciso explicar as coisas várias vezes para ser compreendido(a).',      emoji: '🔁' },
      { value: 'saude',         label: 'Saúde da minha voz',    subtext: 'Sinto cansaço ou rouquidão frequente após falar bastante.',     emoji: '🎙️' },
    ],
  },

  {
    id: 'mental_hangover',
    headline: 'Quando termino de falar em uma reunião ou apresentação importante, fico repassando na mente tudo o que poderia ter sido melhor.',
    keywords: ['repassando na mente'],
    type: 'agreement',
    subtext: 'Seja honesto(a). Isso é mais comum do que parece.',
  },

  {
    id: 'future_risk',
    headline: '{name}, se você não ajustar a sua comunicação hoje, qual o principal desafio que você pode enfrentar nos próximos meses?',
    keywords: ['ajustar a sua comunicação', 'principal desafio'],
    options: [
      { value: 'estagnacao_carreira', label: 'Ficar no mesmo lugar',          subtext: 'Ver a carreira travada enquanto outros avançam.' },
      { value: 'perder_respeito',     label: 'Falta de engajamento',          subtext: 'Sentir que as pessoas não se conectam ou prestam atenção na minha fala.' },
      { value: 'burnout',             label: 'Desgaste físico e mental',      subtext: 'Sentir a voz cansada e sobrecarregada no fim do dia.' },
      { value: 'desistir_digital',    label: 'Deixar planos de lado',         subtext: 'Desistir de gravar ou de me expor no digital por insegurança.' },
    ],
  },

  // ─── TRANSIÇÃO I → N ──────────────────────────────────────────
  {
    id: 'spin_i_n',
    type: 'spin-transition',
    spinVariant: 'chart',
    spinStage: 'IMPLICAÇÃO → SOLUÇÃO',
    headline: 'Trabalhe sua presença, não apenas seu currículo.',
    subtext: 'Mostrar o seu valor é tão importante quanto o seu trabalho técnico. Quando você alinha sua presença e sua voz, as pessoas percebem a sua competência naturalmente, abrindo portas de forma mais leve e orgânica.',
    spinButtonLabel: 'Entendi',
  },

  // ─── BLOCO 4: NEED-PAYOFF (N) ──────────────────────────────────
  {
    id: 'desired_archetype',
    headline: 'Se você pudesse projetar a sua presença ideal nas conversas de trabalho, como gostaria de ser percebido(a)?',
    keywords: ['presença ideal', 'ser percebido(a)'],
    type: 'emoji-right',
    options: [
      { value: 'comando',    label: 'Presença e Segurança',     subtext: 'Transmitir respeito e firmeza ao falar, com postura segura e confiante.', emoji: '👑' },
      { value: 'inspirador', label: 'Conexão e Carisma',      subtext: 'Falar de forma envolvente, cativando e engajando as pessoas.',  emoji: '✨' },
      { value: 'digital',    label: 'Espontaneidade e Brilho',      subtext: 'Falar com naturalidade nas câmeras, gerando sintonia com o público.',          emoji: '🎬' },
      { value: 'sabio',      label: 'Segurança e Acolhimento', subtext: 'Transmitir profundo conhecimento de forma simples, elegante e próxima.',             emoji: '🧠' },
    ],
  },

  {
    id: 'leverage_points',
    headline: 'Para alcançarmos o seu objetivo de comunicação, por onde você gostaria de começar?',
    keywords: ['objetivo de comunicação'],
    type: 'multi-chips',
    maxSelections: 2,
    subtext: 'Escolha **até 2** áreas prioritárias.',
    options: [
      { value: 'voz',      label: 'Voz e Expressão',    emoji: '🎙️' },
      { value: 'imagem',   label: 'Imagem e Postura',   emoji: '✨' },
      { value: 'emocional',label: 'Segurança e Autocontrole', emoji: '🧠' },
      { value: 'vicios',   label: 'Fluidez na Fala (sem vícios)',  emoji: '🧹' },
    ],
  },

  {
    id: 'commitment',
    headline: 'O método da Hélia integra a saúde da sua voz, a sua postura e o seu estilo de comunicação de forma prática. O quanto você faz questão de evoluir a sua presença profissional a partir de hoje?',
    keywords: ['estilo de comunicação', 'presença profissional'],
    type: 'emoji-right',
    options: [
      { value: 'urgente',    label: 'É uma prioridade máxima. Sinto que a minha comunicação precisa mudar agora.',    emoji: '🔥' },
      { value: 'importante', label: 'É muito importante. Quero que a minha voz e presença façam justiça à minha competência.',            emoji: '⏳' },
      { value: 'disposto',   label: 'Estou super disposto(a). Quero muito seguir o método passo a passo.',emoji: '🛠️' },
    ],
  },
];
