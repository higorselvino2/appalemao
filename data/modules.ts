export type ExerciseType = 'flashcard' | 'multiple_choice' | 'fill_blank' | 'translation_pt_de' | 'translation_de_pt' | 'text_info';

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string; // The question, word to translate, or title
  content?: string; // For text_info type (longer text/dialogue)
  options?: string[]; // For multiple choice
  correctAnswer: string;
  translation?: string; // Additional context
  audioUrl?: string; // Simulated audio
  explanation?: string; // Shown after answering
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  exercises: Exercise[];
  xpReward: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  level: string; // "A0", "A1"
  lessons: Lesson[];
}

export const courseModules: Module[] = [
  {
    id: 'm1',
    title: 'Módulo 1 – Fundamentos',
    description: 'Aprenda a dizer olá, pedir desculpas e usar as frases mais vitais.',
    level: 'A1',
    lessons: [
      {
        id: 'l1_1',
        title: 'Imersão Inicial',
        description: 'Primeiros contatos com a língua.',
        xpReward: 15,
        exercises: [
          {
            id: 'ex1_intro',
            type: 'text_info',
            prompt: 'Bem-vindo ao Alemão',
            content: 'Guten Tag, Anna!\nHallo, Thomas! Wie geht es dir?\nDanke, gut. Und dir?',
            translation: 'Boa tarde, Anna!\nOlá, Thomas! Como vai você?\nObrigado, bem. E você?',
            correctAnswer: 'entendido',
          },
          {
            id: 'ex1_fc1',
            type: 'flashcard',
            prompt: 'Guten Morgen!',
            correctAnswer: 'Bom dia!',
            translation: 'Alemães usam "Guten Morgen" apenas no período da manhã (até umas 10h ou 11h).',
            explanation: 'Guten (Bom) + Morgen (Manhã). Substantivos SEMPRE começam com maiúscula.',
          },
          {
            id: 'ex1_fc2',
            type: 'flashcard',
            prompt: 'Wie geht es dir?',
            correctAnswer: 'Como vai você?',
            translation: 'Literalmente: "Como vai a ti?". Forma informal de perguntar "tudo bem?".',
          },
          {
            id: 'ex2',
            type: 'multiple_choice',
            prompt: 'Qual a resposta natural (informal) para "Wie geht es dir?" ?',
            options: ['Guten Morgen', 'Danke, gut!', 'Tschüss', 'Hallo'],
            correctAnswer: 'Danke, gut!',
          },
          {
            id: 'ex3',
            type: 'translation_de_pt',
            prompt: 'Guten Tag',
            correctAnswer: 'Boa tarde',
            options: ['Bom dia', 'Boa noite', 'Boa tarde', 'Tchau'],
            explanation: 'Usado geralmente do fim da manhã até as 18h.',
          },
          {
            id: 'ex4',
            type: 'fill_blank',
            prompt: 'Gute _____! (Boa noite / Hora de dormir)',
            correctAnswer: 'Nacht',
            options: ['Abend', 'Morgen', 'Tag', 'Nacht'],
            explanation: 'Gute Nacht não leva o "n" em Gute. "Die Nacht" (A noite) é feminina!',
          },
          {
            id: 'ex5',
            type: 'flashcard',
            prompt: 'Tschüss!',
            correctAnswer: 'Tchau!',
            translation: 'Pode soar como "txüss!". É muito comum na Alemanha inteira.',
          }
        ],
      },
      {
        id: 'l1_2',
        title: 'Verbos Essenciais e Pessoas',
        description: 'Aprenda I, You, He/She, e o verbo Ser (Sein)',
        xpReward: 20,
        exercises: [
          {
            id: 'l1_2_intro',
            type: 'text_info',
            prompt: 'Quem é você?',
            content: 'Ich bin Max.\nDu bist Sarah.\nEr ist alt.',
            translation: 'Eu sou Max.\nVocê é Sarah.\nEle é velho.',
            correctAnswer: 'entendido',
          },
          {
            id: 'ex2_1',
            type: 'flashcard',
            prompt: 'Ich bin...',
            correctAnswer: 'Eu sou / Eu estou...',
            translation: 'Ex: Ich bin müde (Eu estou cansado) / Ich bin Julia (Eu sou a Julia)',
          },
          {
            id: 'ex2_2',
            type: 'translation_de_pt',
            prompt: 'Du bist...',
            correctAnswer: 'Você é / Você está...',
            options: ['Ele é...', 'Eu sou...', 'Você é / Você está...', 'Nós somos...'],
          },
          {
            id: 'ex2_3',
            type: 'fill_blank',
            prompt: '_____ (Eu) bin glücklich.',
            correctAnswer: 'Ich',
            options: ['Du', 'Er', 'Wir', 'Ich'],
          }
        ]
      }
    ],
  },
  {
    id: 'm2',
    title: 'Módulo 2 – Ação e Rotina',
    description: 'Vocabulário de ação, verbos regulares.',
    level: 'A1',
    lessons: [
      {
        id: 'l2_1',
        title: 'Kaffee e Rotina',
        description: 'Amando os vícios germânicos',
        xpReward: 20,
        exercises: [
          {
            id: 'l2_1_intro',
            type: 'text_info',
            prompt: 'Rotina Matinal',
            content: 'Ich trinke Kaffee jeden Morgen.\nOhne Kaffee bin ich müde.',
            translation: 'Eu bebo café toda manhã.\nSem café eu estou cansado.',
            correctAnswer: 'entendido',
          },
          {
            id: 'ex3_fc1',
            type: 'flashcard',
            prompt: 'Ich trinke Kaffee',
            correctAnswer: 'Eu bebo café',
            translation: 'Verbos regulares em "eu" ganham a terminação -e na Alemanha (trink-e).',
          },
          {
            id: 'ex3_1',
            type: 'fill_blank',
            prompt: 'Ich _____ (bebo) Wasser.',
            correctAnswer: 'trinke',
            options: ['trinkst', 'trinkt', 'trinke', 'trinken'],
          },
          {
            id: 'ex3_2',
            type: 'translation_pt_de',
            prompt: 'Café',
            correctAnswer: 'Der Kaffee',
            options: ['Das Wasser', 'Der Tee', 'Der Wein', 'Der Kaffee'],
            explanation: 'Na Alemanha se consome muito Kaffee!'
          }
        ]
      }
    ]
  },
  {
    id: 'm3',
    title: 'Módulo 3 – Vocabulário Essencial',
    description: 'Aprenda sobre família, comida e lugares.',
    level: 'A1',
    lessons: [
      {
        id: 'l3_1',
        title: 'Família',
        description: 'Mutter, Vater, Bruder...',
        xpReward: 20,
        exercises: [
          {
            id: 'exm3_1',
            type: 'flashcard',
            prompt: 'Die Mutter',
            correctAnswer: 'A mãe',
            translation: 'Substantivos em alemão sempre começam com letra maiúscula.'
          },
          {
            id: 'exm3_2',
            type: 'translation_de_pt',
            prompt: 'Der Vater',
            correctAnswer: 'O pai',
            options: ['O irmão', 'O tio', 'O avô', 'O pai']
          }
        ]
      },
      {
        id: 'l3_2',
        title: 'Comidas',
        description: 'Brot, Wasser, Apfel...',
        xpReward: 20,
        exercises: [
          {
            id: 'exm3_3',
            type: 'translation_pt_de',
            prompt: 'Pão',
            correctAnswer: 'Das Brot',
            options: ['Der Apfel', 'Das Wasser', 'Der Käse', 'Das Brot']
          }
        ]
      }
    ]
  },
  {
    id: 'm4',
    title: 'Módulo 4 – Conversação',
    description: 'Apresente-se e faça perguntas simples.',
    level: 'A1',
    lessons: [
      {
        id: 'l4_1',
        title: 'Apresentações',
        description: 'Ich heiße...',
        xpReward: 30,
        exercises: [
          {
            id: 'exm4_intro',
            type: 'text_info',
            prompt: 'Diálogo de Apresentação',
            content: 'Hallo! Ich heiße Lukas. Und du?\nIch bin Maria. Freut mich!',
            translation: 'Olá! Eu me chamo Lukas. E você?\nEu sou Maria. Prazer em conhecer!',
            correctAnswer: 'entendido',
          },
          {
            id: 'exm4_1',
            type: 'fill_blank',
            prompt: 'Ich _____ (chamo-me) João.',
            correctAnswer: 'heiße',
            options: ['bin', 'heiße', 'komme', 'wohne']
          },
          {
            id: 'exm4_2',
            type: 'translation_de_pt',
            prompt: 'Wie heißt du?',
            correctAnswer: 'Como você se chama?',
            options: ['De onde você é?', 'Onde você mora?', 'Como você está?', 'Como você se chama?']
          }
        ]
      }
    ]
  },
  {
    id: 'm5',
    title: 'Módulo 5 – Passado e Histórias',
    description: 'Comece a falar sobre o que aconteceu ontem. (A2)',
    level: 'A2',
    lessons: [
      {
        id: 'l5_1',
        title: 'O Perfekt',
        description: 'Verbos auxiliares haben e sein no passado.',
        xpReward: 30,
        exercises: [
          {
            id: 'exm5_1',
            type: 'flashcard',
            prompt: 'Ich habe gemacht',
            correctAnswer: 'Eu fiz',
            translation: 'O passado "Perfekt" é o mais usado na língua falada alemã.'
          },
          {
            id: 'exm5_2',
            type: 'fill_blank',
            prompt: 'Gestern _____ ich einen Film gesehen.',
            correctAnswer: 'habe',
            options: ['bin', 'hat', 'habe', 'habt']
          }
        ]
      }
    ]
  },
  {
    id: 'm6',
    title: 'Módulo 6 – Opiniões e Razões',
    description: 'Use Weil e Dass para expressar ideias complexas. (B1)',
    level: 'B1',
    lessons: [
      {
        id: 'l6_1',
        title: 'Por que?',
        description: 'Usando conjunções subordinativas.',
        xpReward: 35,
        exercises: [
          {
            id: 'exm6_1',
            type: 'translation_de_pt',
            prompt: 'Ich lerne Deutsch, weil ich in Berlin arbeite.',
            correctAnswer: 'Eu aprendo alemão, porque eu trabalho em Berlim.',
            options: ['Eu moro na Alemanha e aprendo alemão.', 'Eu aprendo alemão, porque eu trabalho em Berlim.', 'Eu gosto da Alemanha.', 'Eu falo alemão no trabalho.']
          }
        ]
      }
    ]
  },
  {
    id: 'm7',
    title: 'Módulo 7 – Argumentação Avançada',
    description: 'Particípios, passiva e vocabulário técnico. (B2)',
    level: 'B2',
    lessons: [
      {
        id: 'l7_1',
        title: 'A Voz Passiva',
        description: 'O que está sendo feito.',
        xpReward: 40,
        exercises: [
          {
            id: 'exm7_1',
            type: 'fill_blank',
            prompt: 'Das Auto _____ repariert. (O carro é consertado)',
            correctAnswer: 'wird',
            options: ['ist', 'wird', 'hat', 'wurde']
          }
        ]
      }
    ]
  }
];
