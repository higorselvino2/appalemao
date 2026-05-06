export interface VocabWord {
  id: string;
  word: string;
  translation: string;
  exampleSentence: string;
  exampleTranslation: string;
  pack: number;
}

export const weeklyVocab: VocabWord[] = [
  // Week 1
  { id: 'v1', word: 'Hallo', translation: 'Olá', exampleSentence: 'Hallo, wie geht es dir?', exampleTranslation: 'Olá, como vai você?', pack: 1 },
  { id: 'v2', word: 'Danke', translation: 'Obrigado(a)', exampleSentence: 'Danke für die Hilfe.', exampleTranslation: 'Obrigado pela ajuda.', pack: 1 },
  { id: 'v3', word: 'Bitte', translation: 'Por favor / De nada', exampleSentence: 'Ein Kaffee, bitte.', exampleTranslation: 'Um café, por favor.', pack: 1 },
  { id: 'v4', word: 'Ja', translation: 'Sim', exampleSentence: 'Ja, das ist gut.', exampleTranslation: 'Sim, isso é bom.', pack: 1 },
  { id: 'v5', word: 'Nein', translation: 'Não', exampleSentence: 'Nein, danke.', exampleTranslation: 'Não, obrigado.', pack: 1 },
  { id: 'v6', word: 'Der Hund', translation: 'O cachorro', exampleSentence: 'Der Hund ist klein.', exampleTranslation: 'O cachorro é pequeno.', pack: 1 },
  { id: 'v7', word: 'Die Katze', translation: 'O gato', exampleSentence: 'Die Katze schläft.', exampleTranslation: 'A gata dorme.', pack: 1 },
  { id: 'v8', word: 'Das Haus', translation: 'A casa', exampleSentence: 'Das Haus ist groß.', exampleTranslation: 'A casa é grande.', pack: 1 },
  { id: 'v9', word: 'Was', translation: 'O que', exampleSentence: 'Was ist das?', exampleTranslation: 'O que é isso?', pack: 1 },
  { id: 'v10', word: 'Wer', translation: 'Quem', exampleSentence: 'Wer bist du?', exampleTranslation: 'Quem é você?', pack: 1 },
  
  // Week 2
  { id: 'v11', word: 'Guten Morgen', translation: 'Bom dia', exampleSentence: 'Guten Morgen, mein Freund.', exampleTranslation: 'Bom dia, meu amigo.', pack: 2 },
  { id: 'v12', word: 'Gute Nacht', translation: 'Boa noite', exampleSentence: 'Gute Nacht, schlaf gut.', exampleTranslation: 'Boa noite, durma bem.', pack: 2 },
  { id: 'v13', word: 'Essen', translation: 'Comer', exampleSentence: 'Ich esse Brot.', exampleTranslation: 'Eu como pão.', pack: 2 },
  { id: 'v14', word: 'Trinken', translation: 'Beber', exampleSentence: 'Er trinkt Wasser.', exampleTranslation: 'Ele bebe água.', pack: 2 },
  { id: 'v15', word: 'Das Auto', translation: 'O carro', exampleSentence: 'Das Auto ist schnell.', exampleTranslation: 'O carro é rápido.', pack: 2 },
  { id: 'v16', word: 'Der Mann', translation: 'O homem', exampleSentence: 'Der Mann liest.', exampleTranslation: 'O homem lê.', pack: 2 },
  { id: 'v17', word: 'Die Frau', translation: 'A mulher', exampleSentence: 'Die Frau arbeitet.', exampleTranslation: 'A mulher trabalha.', pack: 2 },
  { id: 'v18', word: 'Das Kind', translation: 'A criança', exampleSentence: 'Das Kind spielt.', exampleTranslation: 'A criança brinca.', pack: 2 },
  { id: 'v19', word: 'Wo', translation: 'Onde', exampleSentence: 'Wo wohnst du?', exampleTranslation: 'Onde você mora?', pack: 2 },
  { id: 'v20', word: 'Wie', translation: 'Como', exampleSentence: 'Wie heißt du?', exampleTranslation: 'Como você se chama?', pack: 2 },
  
  // Week 3
  { id: 'v21', word: 'Schön', translation: 'Bonito', exampleSentence: 'Das Haus ist schön.', exampleTranslation: 'A casa é bonita.', pack: 3 },
  { id: 'v22', word: 'Groß', translation: 'Grande', exampleSentence: 'Der Hund ist groß.', exampleTranslation: 'O cachorro é grande.', pack: 3 },
  { id: 'v23', word: 'Klein', translation: 'Pequeno', exampleSentence: 'Die Katze ist klein.', exampleTranslation: 'A gata é pequena.', pack: 3 },
  { id: 'v24', word: 'Heute', translation: 'Hoje', exampleSentence: 'Heute ist ein guter Tag.', exampleTranslation: 'Hoje é um bom dia.', pack: 3 },
  { id: 'v25', word: 'Morgen', translation: 'Amanhã', exampleSentence: 'Morgen arbeite ich.', exampleTranslation: 'Amanhã eu trabalho.', pack: 3 },
  { id: 'v26', word: 'Das Buch', translation: 'O livro', exampleSentence: 'Ich lese das Buch.', exampleTranslation: 'Eu leio o livro.', pack: 3 },
  { id: 'v27', word: 'Der Freund', translation: 'O amigo', exampleSentence: 'Er ist mein Freund.', exampleTranslation: 'Ele é meu amigo.', pack: 3 },
  { id: 'v28', word: 'Sprechen', translation: 'Falar', exampleSentence: 'Ich spreche Deutsch.', exampleTranslation: 'Eu falo alemão.', pack: 3 },
  { id: 'v29', word: 'Sehen', translation: 'Ver', exampleSentence: 'Ich sehe dich.', exampleTranslation: 'Eu vejo você.', pack: 3 },
  { id: 'v30', word: 'Gut', translation: 'Bom / Bem', exampleSentence: 'Das ist sehr gut.', exampleTranslation: 'Isso é muito bom.', pack: 3 },
];
