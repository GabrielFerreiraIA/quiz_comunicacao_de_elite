import type { Profile } from '../types/quiz';

export const PROFILES: Profile[] = [
  {
    id: 'comunicador_invisivel',
    title: 'O Comunicador Discreto',
    tagline: 'Seu conhecimento é grande. Vamos dar a ele o destaque que merece.',
    description:
      '{name}, você tem um domínio técnico excelente e ótimas ideias. O desafio é que, às vezes, a sua voz e postura não acompanham a sua segurança interna, fazendo com que outros tomem a frente nas discussões. Ajustando pequenos detalhes na sua projeção, o seu valor profissional ficará evidente para todos.',
    primaryPain: 'Invisibilidade profissional apesar da competência real',
    insights: [
      'Sua voz transmite hesitação antes de você terminar a frase — mesmo quando você tem certeza.',
      'Pessoas ao redor subestimam sua senioridade por sinais não-verbais que você não percebe.',
      'Você evita cobrar o preço justo porque, no fundo, sente que não "parece" que vale.',
    ],
    cta: 'Descobrir como instalar Autoridade na minha voz',
    accentColor: '#7C3AED',
    scoreLabel: 'Autoridade Latente',
    radarDimensions: [55, 40, 65, 60, 28],
    gaps: [
      {
        title: 'Entrega Sem Autoridade Vocal',
        description:
          'Sua voz transmite hesitação em momentos decisivos — mesmo quando você tem certeza do que diz. Em negociações e apresentações, isso é percebido imediatamente e compromete o resultado.',
        cost: 'Contratos subvalorizados por falha de projeção em cada proposta',
        severity: 4,
      },
      {
        title: 'Presença Visual Contradiz a Senioridade',
        description:
          'Sinais não-verbais contrariam seu nível real: postura fechada, contato visual esquivo, microexpressões de dúvida. Tudo isso fala antes da sua voz — e já definiu sua percepção antes de você abrir a boca.',
        cost: 'Colegas menos experientes avançam porque projetam mais confiança',
        severity: 4,
      },
      {
        title: 'Precificação Abaixo do Valor Real',
        description:
          'Quando a comunicação não projeta o valor que você entrega, você compensa com desconto. Você está pagando — do próprio bolso — pelo gap entre quem você é e como você aparece.',
        cost: 'Receita perdida em cada proposta que você envia sem autoridade',
        severity: 3,
      },
    ],
    costItems: [
      'Promoções que foram para colegas com menos competência mas mais presença',
      'Projetos que você liderou sem receber o devido crédito ou reconhecimento',
      'Clientes que escolheram o concorrente mais confiante — não o mais qualificado',
      'Aumento salarial travado há mais de 18 meses sem justificativa técnica real',
    ],
    urgencyLevel: 'alta',
    lockedOpportunities: [
      'Protocolo de Voz de Autoridade — Transformação em 4 Semanas',
      'Calibração de Presença em Reuniões de Alto Impacto',
      'Framework de Ancoragem Vocal para Liderança Executiva',
      'Método de Precificação com Comunicação de Elite',
    ],
  },
  {
    id: 'tecnico_ninguem_ouve',
    title: 'O Técnico Reservado',
    tagline: 'Domínio de especialista. Falta calibrar a força da sua entrega.',
    description:
      '{name}, o seu conhecimento é indiscutível, mas você sente que a sua fala nem sempre ganha a atenção que deveria. Com alguns ajustes simples de dicção e impostação vocal, você poderá apresentar as suas ideias com muito mais peso, segurança e naturalidade.',
    primaryPain: 'Voz e presença não refletem o nível de conhecimento',
    insights: [
      'Sua voz é percebida como mais jovem e menos segura do que seu cargo real.',
      'Você fala e as pessoas concordam na superfície — mas raramente agem.',
      'Sua dicção e ritmo criam um "ruído técnico" que dilui a mensagem antes de ela chegar.',
    ],
    cta: 'Calibrar minha voz para o nível da minha expertise',
    accentColor: '#0369A1',
    scoreLabel: 'Presença em Desenvolvimento',
    radarDimensions: [32, 50, 55, 70, 24],
    gaps: [
      {
        title: 'Voz Não Carrega a Expertise',
        description:
          'Existe um abismo entre o que você domina tecnicamente e como sua voz o projeta. Você tem conteúdo de sênior entregue com dicção de júnior — e isso apaga anos de estudo em segundos.',
        cost: 'Expertise invisível em reuniões, apresentações e negociações',
        severity: 5,
      },
      {
        title: 'Autoridade Vocal Ausente',
        description:
          'Você fala e as pessoas concordam — mas raramente agem. Sua mensagem não ativa porque sua voz não ancora. Sem presença vocal, você precisa repetir, explicar e reforçar o que deveria funcionar na primeira vez.',
        cost: 'Decisões suas sendo sistematicamente ignoradas ou adiadas',
        severity: 4,
      },
      {
        title: 'Ruído Técnico na Comunicação',
        description:
          'Ritmo acelerado, dicção imprecisa, pausas ausentes — tudo cria um ruído que filtra sua mensagem antes de ela chegar. Você perde o interlocutor antes de chegar ao ponto central.',
        cost: 'Resultados e análises apresentados abaixo do real impacto',
        severity: 3,
      },
    ],
    costItems: [
      'Anos de estudo e especialização que não se traduzem em reconhecimento proporcional',
      'Reuniões onde você falou — e ninguém agiu como se tivesse ouvido',
      'Propostas tecnicamente superiores rejeitadas em favor de concorrentes que comunicam melhor',
      'Clientes perdidos para quem vende com confiança, não para quem sabe mais',
    ],
    urgencyLevel: 'alta',
    lockedOpportunities: [
      'Técnica de Voz Sênior: Calibração para Nível Executivo',
      'Método de Presença Magnética em Apresentações Corporativas',
      'Protocolo de Dicção e Ritmo para Comunicação de Alto Impacto',
      'Como Fazer Sua Expertise Ser Percebida Instantaneamente',
    ],
  },
  {
    id: 'voz_desgasta',
    title: 'A Voz Sobrecarregada',
    tagline: 'Sua voz é preciosa. Vamos aprender a usá-la sem esforço físico.',
    description:
      '{name}, você usa muito a sua voz diariamente e é natural sentir fadiga ou cansaço. Esse desgaste é apenas um sinal de que você está fazendo mais força física do que o necessário. Vamos substituir esse esforço por técnicas que protejam a sua prega vocal e tragam conforto.',
    primaryPain: 'Desgaste vocal físico comprometendo saúde e performance',
    insights: [
      'Você perde produtividade real por restrição vocal já nas primeiras horas do dia.',
      'O padrão vocal atual aumenta o risco de lesão permanente — isso é urgência médica.',
      'Seu cansaço vocal já está afetando sua presença e confiança antes mesmo de começar.',
    ],
    cta: 'Proteger e restaurar minha saúde vocal agora',
    accentColor: '#B45309',
    scoreLabel: 'Voz em Estado Crítico',
    radarDimensions: [20, 55, 45, 60, 40],
    gaps: [
      {
        title: 'Voz em Estado de Alerta Clínico',
        description:
          'O desgaste vocal que você sente é um sinal clínico mensurável. Cada dia sem intervenção especializada aumenta o risco de lesão permanente nas pregas vocais. Isso não é fraqueza — é a consequência de uma técnica incorreta aplicada por muito tempo.',
        cost: 'Risco real de afastamento por nódulos vocais ou edema permanente',
        severity: 5,
      },
      {
        title: 'Performance Despenca ao Longo do Dia',
        description:
          'Você perde qualidade vocal nas últimas horas de trabalho — exatamente quando as reuniões mais importantes acontecem. Sua melhor versão fica presa nas primeiras horas da manhã.',
        cost: 'Oportunidades estratégicas perdidas nas janelas críticas do dia',
        severity: 5,
      },
      {
        title: 'Ciclo de Retração Profissional',
        description:
          'Quando a voz falha, a confiança recua. Você começa a evitar situações de exposição — apresentações, reuniões, ligações importantes. Esse ciclo de auto-proteção agrava o isolamento profissional.',
        cost: 'Retrair da exposição profissional por medo do colapso vocal',
        severity: 4,
      },
    ],
    costItems: [
      'Dias de trabalho comprometidos ou cancelados por restrição vocal aguda',
      'Apresentações entregues mal — ou não entregues — por falha da voz',
      'Risco real de afastamento médico por nódulos, edema ou lesão nas pregas vocais',
      'Perda de autoridade percebida toda vez que sua voz falha na frente de alguém',
    ],
    urgencyLevel: 'crítica',
    lockedOpportunities: [
      'Protocolo de Saúde Vocal Intensivo: 21 Dias de Restauração Guiada',
      'Técnicas de Ressonância para Poupar e Potencializar a Voz',
      'Higiene Vocal Completa para Profissionais de Alta Performance',
      'Método de Recuperação Vocal Acelerada com Base Fonoaudiológica',
    ],
  },
  {
    id: 'lider_formacao',
    title: 'O Líder em Ascensão',
    tagline: 'Você já tem a visão. Vamos polir a sua expressão.',
    description:
      '{name}, você tem uma mentalidade de crescimento incrível e sabe que a comunicação é a chave para o seu próximo passo profissional. Você está no momento perfeito para refinar a sua presença, eliminar vícios e se comunicar de forma marcante e leve.',
    primaryPain: 'Potencial alto mas falta método específico para destravar',
    insights: [
      'Você sabe que sua comunicação não reflete ainda sua real competência — e isso te incomoda.',
      'Você está no ponto de inflexão onde um ajuste técnico gera um salto de carreira.',
      'Sua predisposição para aprender já coloca você à frente de 90% dos profissionais.',
    ],
    cta: 'Acessar o método que vai destravar meu potencial',
    accentColor: '#065F46',
    scoreLabel: 'Potencial de Liderança',
    radarDimensions: [50, 55, 62, 66, 50],
    gaps: [
      {
        title: 'Inconsistência na Entrega',
        description:
          'Você tem dias bons e dias medianos sem saber por quê. Sem método estruturado, a excelência fica dependente de como você acorda — e não pode ser assim quando o jogo está valendo.',
        cost: 'Performance imprevisível nos momentos de maior impacto e visibilidade',
        severity: 3,
      },
      {
        title: 'Voz Ainda Não Reflete o Potencial',
        description:
          'Seu nível de pensamento, análise e competência ainda não se materializa completamente na forma como você se expressa. Há um gap entre quem você é e quem você parece quando fala.',
        cost: 'Potencial percebido consistentemente abaixo do potencial real',
        severity: 3,
      },
      {
        title: 'Aprendizado Sem Estrutura',
        description:
          'Você busca melhorar por tentativa e erro, vídeos soltos, cursos genéricos. Sem um método específico para o seu perfil, você desperdicia energia e tempo que poderiam gerar salto exponencial.',
        cost: 'Tempo e energia perdidos sem estrutura nem direção clara',
        severity: 2,
      },
    ],
    costItems: [
      'Oportunidades que passaram enquanto você ainda buscava o método correto',
      'Velocidade de crescimento abaixo do seu potencial real de desenvolvimento',
      'Energia gasta aprendendo sozinho sem estrutura, sem feedback, sem direção',
      'Tempo — o recurso mais escasso que você tem — sendo consumido sem retorno',
    ],
    urgencyLevel: 'moderada',
    lockedOpportunities: [
      'Mapa de Evolução: Do Bom ao Comunicador Verdadeiramente Magnético',
      'Framework de Autoridade Vocal para Líderes em Ascensão',
      'Método de Posicionamento para Profissionais de Alto Potencial',
      'Trilha Completa: Comunicação → Influência → Legado',
    ],
  },
];

export function getProfile(id: string): Profile {
  return PROFILES.find((p) => p.id === id) ?? PROFILES[0];
}
