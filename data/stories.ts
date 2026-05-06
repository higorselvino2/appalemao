export interface Story {
  id: string;
  title: string;
  germanTitle: string;
  germanText: string;
  ptText: string;
  requiredPacks: number;
}

export const stories: Story[] = [
  {
    id: 's1',
    title: 'O Encontro',
    germanTitle: 'Das Treffen',
    germanText: 'Hallo! Wer bist du?\nJa, ich bin Marcus.\nWas ist das? Das ist ein Haus.\nDer Hund und die Katze sind hier. Danke!',
    ptText: 'Olá! Quem é você?\nSim, eu sou Marcus.\nO que é isso? Isso é uma casa.\nO cachorro e o gato estão aqui. Obrigado!',
    requiredPacks: 1
  },
  {
    id: 's2',
    title: 'A Manhã',
    germanTitle: 'Der Morgen',
    germanText: 'Guten Morgen! Die Frau isst Brot. Der Mann trinkt Wasser.\nDas Auto ist schnell.\nWo ist das Kind? Das Kind spielt.',
    ptText: 'Bom dia! A mulher come pão. O homem bebe água.\nO carro é rápido.\nOnde está a criança? A criança brinca.',
    requiredPacks: 2
  },
  {
    id: 's3',
    title: 'O Bom Amigo',
    germanTitle: 'Der gute Freund',
    germanText: 'Heute ist ein guter Tag. Ich sehe meinen Freund.\nWir sprechen Deutsch. Das Buch ist sehr schön und groß!\nMorgen arbeiten wir.',
    ptText: 'Hoje é um bom dia. Eu vejo meu amigo.\nNós falamos alemão. O livro é muito bonito e grande!\nAmanhã nós trabalhamos.',
    requiredPacks: 3
  },
  {
    id: 's4',
    title: 'No Restaurante',
    germanTitle: 'Im Restaurant',
    germanText: 'Guten Abend! Ich möchte bitte eine Pizza und ein Bier.\nDie Pizza ist sehr lecker.\nZahlen, bitte! Das macht fünfzehn Euro. Auf Wiedersehen!',
    ptText: 'Boa noite! Eu gostaria de uma pizza e uma cerveja, por favor.\nA pizza é muito saborosa.\nA conta, por favor! Dá quinze euros. Adeus!',
    requiredPacks: 4
  },
  {
    id: 's5',
    title: 'Viagem de Fim de Semana',
    germanTitle: 'Der Wochenendausflug',
    germanText: 'Am Wochenende fahre ich nach Berlin. Die Stadt ist toll und sehr groß.\nIch besuche das Museum und trinke Kaffee im Café.\nDas Wetter ist wunderbar, die Sonne scheint.',
    ptText: 'No fim de semana eu viajo para Berlim. A cidade é legal e muito grande.\nEu visito o museu e bebo café da cafeteria.\nO tempo está maravilhoso, o sol brilha.',
    requiredPacks: 5
  },
  {
    id: 's6',
    title: 'O Novo Trabalho',
    germanTitle: 'Die neue Arbeit',
    germanText: 'Gestern habe ich mit meinem neuen Job angefangen. Meine Kollegen sind sehr nett.\nJeden Tag schreibe ich viele E-Mails und rufe Kunden an.\nIch finde den Beruf interessant, aber manchmal auch etwas anstrengend.',
    ptText: 'Ontem eu comecei no meu novo emprego. Meus colegas são muito simpáticos.\nTodos os dias eu escrevo muitos e-mails e ligo para clientes.\nEu acho a profissão interessante, mas às vezes também um pouco cansativa.',
    requiredPacks: 6
  },
  {
    id: 's7',
    title: 'Uma Pequena Aventura',
    germanTitle: 'Ein kleines Abenteuer',
    germanText: 'Als wir im Wald spazieren gingen, fanden wir einen alten Schlüssel.\nNiemand wusste, wohin er gehörte. Aber er sah geheimnisvoll aus.\nWir haben beschlossen, ihn zum Fundbüro zu bringen.',
    ptText: 'Quando estávamos passeando na floresta, encontramos uma chave velha.\nNinguém sabia a que pertencia. Mas parecia misterioso.\nNós decidimos levá-la aos achados e perdidos.',
    requiredPacks: 7
  },
  {
    id: 's8',
    title: 'A Preparação para a Viagem',
    germanTitle: 'Die Reisevorbereitung',
    germanText: 'Bevor ich meinen Urlaub antrat, musste ich noch ein paar Dinge erledigen.\nMein Koffer war fast gepackt, aber ich konnte meinen Reisepass nirgends finden.\nGlücklicherweise lag er unter einem Stapel Zeitungen auf dem Schreibtisch.',
    ptText: 'Antes de começar minhas férias, eu ainda precisava resolver algumas coisas.\nMinha mala estava quase arrumada, mas eu não conseguia achar meu passaporte em lugar nenhum.\nFelizmente estava sob uma pilha de jornais na escrivaninha.',
    requiredPacks: 8
  },
  {
    id: 's9',
    title: 'Reflexões sobre o Futuro',
    germanTitle: 'Gedanken über die Zukunft',
    germanText: 'Es ist faszinierend darüber nachzudenken, wie sich unsere Gesellschaft in den nächsten Jahrzehnten entwickeln wird.\nTechnologischer Fortschritt verändert unseren Alltag in einem atemberaubenden Tempo.\nWir müssen sicherstellen, dass wir ethische Standards nicht aus den Augen verlieren.',
    ptText: 'É fascinante pensar sobre como nossa sociedade se desenvolverá nas próximas décadas.\nO progresso tecnológico altera nosso cotidiano em um ritmo de tirar o fôlego.\nNós precisamos garantir que não perderemos de vista os padrões éticos.',
    requiredPacks: 10
  }
];
