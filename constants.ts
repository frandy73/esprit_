import type { Question, Spirit } from './types';
import { FlameIcon, DropletIcon, WindIcon, BalanceIcon, BrainIcon, HeartIcon, BookIcon, CrownIcon, SunIcon } from './components/icons';

export const SPIRITS: Spirit[] = [
    { order: 10, name: 'Esprit Impur', group: 'Troisième Ordre - Esprits Imparfaits', description: 'Prédominance de la matière sur l\'esprit. Propension au mal. Ignorance, orgueil, égoïsme, et toutes les mauvaises passions qui en sont la suite.', icon: FlameIcon },
    { order: 9, name: 'Esprit Léger', group: 'Troisième Ordre - Esprits Imparfaits', description: 'Ignorants, malins, inconséquents et moqueurs. Ils se mêlent de tout, répondent à tout, sans se soucier de la vérité.', icon: WindIcon },
    { order: 8, name: 'Esprit Faux-Savant', group: 'Troisième Ordre - Esprits Imparfaits', description: 'Leurs connaissances sont assez étendues, mais ils croient savoir plus qu\'ils ne savent en réalité. Ils ont une sorte de jalousie et d\'envie.', icon: BrainIcon },
    { order: 7, name: 'Esprit Neutre', group: 'Troisième Ordre - Esprits Imparfaits', description: 'Ni assez bons pour faire le bien, ni assez mauvais pour faire le mal. Ils ne s\'élèvent pas au-dessus de la vulgarité de la vie terrestre.', icon: DropletIcon },
    { order: 6, name: 'Esprit Perturbateur', group: 'Troisième Ordre - Esprits Imparfaits', description: 'Bien que parfois intelligents, ils sont souvent la cause de troubles et de désaccords. Ils agissent par malice ou par impulsion.', icon: FlameIcon },
    { order: 5, name: 'Esprit Bienveillant', group: 'Deuxième Ordre - Bons Esprits', description: 'Leur qualité dominante est la bonté ; ils se plaisent à rendre service aux hommes et à les protéger. Leurs connaissances sont limitées.', icon: HeartIcon },
    { order: 4, name: 'Esprit Savant', group: 'Deuxième Ordre - Bons Esprits', description: 'Ils se distinguent par l\'étendue de leurs connaissances. Ils se préoccupent moins des questions morales que des questions scientifiques.', icon: BookIcon },
    { order: 3, name: 'Esprit Sage', group: 'Deuxième Ordre - Bons Esprits', description: 'Les qualités morales de l\'ordre le plus élevé forment leur caractère. Ils possèdent la science, la sagesse et la bonté.', icon: BalanceIcon },
    { order: 2, name: 'Esprit Supérieur', group: 'Deuxième Ordre - Bons Esprits', description: 'Ils réunissent la science, la sagesse et la bonté. Leur langage ne respire que la bienveillance ; il est constamment digne et élevé.', icon: CrownIcon },
    { order: 1, name: 'Esprit Pur', group: 'Premier Ordre - Esprits Purs', description: 'Aucune influence de la matière. Supériorité intellectuelle et morale absolue. Ils parcourent les différents degrés de l\'échelle et se sont dépouillés de toutes les impuretés de la matière.', icon: SunIcon },
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Quand quelqu'un vous contredit, quelle est votre réaction la plus courante ?",
    answers: [
      { text: "Je m'emporte et cherche à imposer mon point de vue.", score: 1 },
      { text: "Je me tais mais je rumine ma frustration.", score: 2 },
      { text: "J'essaie de comprendre son point de vue, même si je suis en désaccord.", score: 3 },
      { text: "J'accueille la critique comme une chance d'apprendre.", score: 4 }
    ]
  },
  {
    id: 2,
    text: "Face à la réussite d'autrui, que ressentez-vous le plus souvent ?",
    answers: [
      { text: "De l'envie ou de la jalousie.", score: 1 },
      { text: "De l'indifférence.", score: 2 },
      { text: "De l'admiration.", score: 3 },
      { text: "Une joie sincère, comme si c'était ma propre réussite.", score: 4 }
    ]
  },
  {
    id: 3,
    text: "Comment abordez-vous les connaissances nouvelles ou les idées qui défient les vôtres ?",
    answers: [
      { text: "Je les rejette, je sais déjà ce qui est vrai.", score: 1 },
      { text: "Je suis méfiant et je préfère rester sur mes positions.", score: 2 },
      { text: "Je suis curieux et ouvert à l'exploration de nouvelles perspectives.", score: 3 },
      { text: "Je recherche activement des connaissances qui élargissent ma compréhension du monde.", score: 4 }
    ]
  },
  {
    id: 4,
    text: "Quelle est votre relation avec les biens matériels ?",
    answers: [
      { text: "Ils sont ma principale source de sécurité et de bonheur.", score: 1 },
      { text: "J'aime en profiter, mais leur perte me contrarierait beaucoup.", score: 2 },
      { text: "Je les apprécie mais je peux m'en détacher sans grande peine.", score: 3 },
      { text: "Je les vois comme des outils et je partage volontiers ce que j'ai.", score: 4 }
    ]
  },
  {
    id: 5,
    text: "Quand vous faites une erreur, comment réagissez-vous ?",
    answers: [
      { text: "Je cherche à blâmer quelqu'un d'autre ou les circonstances.", score: 1 },
      { text: "J'ai du mal à l'admettre et je me sens honteux.", score: 2 },
      { text: "Je reconnais mon erreur et j'essaie de la réparer.", score: 3 },
      { text: "Je vois l'erreur comme une leçon précieuse pour m'améliorer.", score: 4 }
    ]
  },
  {
    id: 6,
    text: "Votre aide envers les autres est-elle le plus souvent...",
    answers: [
      { text: "Rare, je me concentre sur mes propres problèmes.", score: 1 },
      { text: "Conditionnelle, j'attends quelque chose en retour.", score: 2 },
      { text: "Spontanée, quand l'occasion se présente.", score: 3 },
      { text: "Active et désintéressée, je cherche à aider autant que possible.", score: 4 }
    ]
  },
  {
    id: 7,
    text: "Comment gérez-vous une insulte ou une offense ?",
    answers: [
      { text: "Je cherche la vengeance ou je garde une forte rancune.", score: 1 },
      { text: "Cela me blesse profondément et j'ai du mal à pardonner.", score: 2 },
      { text: "J'essaie de ne pas prendre les choses personnellement et de passer à autre chose.", score: 3 },
      { text: "Je ressens de la compassion pour la personne et je pardonne sincèrement.", score: 4 }
    ]
  },
  {
    id: 8,
    text: "Face à l'inconnu ou à l'avenir, quel sentiment prédomine ?",
    answers: [
      { text: "La peur et l'anxiété.", score: 1 },
      { text: "L'inquiétude, mais avec un peu d'espoir.", score: 2 },
      { text: "La curiosité et l'optimisme.", score: 3 },
      { text: "Une confiance sereine en une guidance supérieure.", score: 4 }
    ]
  },
  {
    id: 9,
    text: "Votre quête spirituelle est...",
    answers: [
      { text: "Inexistante, je ne m'intéresse pas à ces sujets.", score: 1 },
      { text: "Superficielle, je m'y intéresse de temps en temps.", score: 2 },
      { text: "Importante, j'y consacre du temps et de la réflexion.", score: 3 },
      { text: "Le pilier central de ma vie, guidant toutes mes actions.", score: 4 }
    ]
  },
  {
    id: 10,
    text: "Quand vous pensez à vos plus grandes aspirations, elles concernent principalement...",
    answers: [
      { text: "Le plaisir personnel et la satisfaction matérielle.", score: 1 },
      { text: "La réussite professionnelle et la reconnaissance sociale.", score: 2 },
      { text: "L'harmonie dans mes relations et mon développement personnel.", score: 3 },
      { text: "Le service à l'humanité et mon union avec le divin.", score: 4 }
    ]
  },
];