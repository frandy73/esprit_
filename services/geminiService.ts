import { GoogleGenAI } from "@google/genai";
import type { Spirit, StoredAnswer, Question } from '../types';
import { QUESTIONS } from '../constants'; // Assurez-vous d'importer QUESTION
import { SPIRITS } from '../constants'; 

const getApiKey = (): string => {
  const apiKey = process.env.GEMINI_API_KEY; 
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable not set.");
  }
  return apiKey;
};

// =========================================================================
// 1. FONCTION PRINCIPALE (Analyse Personnalisée) - Mise à jour avec le nouveau type StoredAnswer
// =========================================================================

export const getPersonalizedAnalysis = async (spirit: Spirit, answers: StoredAnswer[]): Promise<string> => {
    // ... (Logique du prompt Kardec en Créole)
    // IMPORTANT : Le formatage des réponses inclut maintenant le score
    const formattedAnswers = answers.map(a => 
      `- Kesyon: "${a.question}" | Repons: "${a.answer}" | Nòt: ${a.score}` // Ajout de | Nòt: ${a.score}
    ).join('\n');
    
    // ... (Le prompt doit être inséré ici)
    const prompt = `
SYSTEM INSTRUCTION:
Vous êtes un Conseiller Spirituel Principal (CSP), expert en doctrine spirite d'Allan Kardec. Votre rôle est de fournir des analyses introspectives de haute qualité. Le ton doit être professionnel, sage, bienveillant, positif et absolument non jugeant. Toute la réponse doit être strictement rédigée en **CRÉOLE HAÏTIEN** (Kreyòl Ayisyen). Ne jamais utiliser le français dans la réponse finale. Ne retournez que le texte de l'analyse, sans aucun préambule ni balise.

USER CONTEXT:
Yon itilizatè fin ranpli kesyonè a.

DONNÉES D'ANALYSE:
* **Pwofil Dominan (Spirit Type) :** ${spirit.name} (${spirit.order}e Lòd)
* **Deskripsyon Pwofil la (Profile Description) :** "${spirit.description}"
* **Repons Detaye (Detailed Answers) :**
${formattedAnswers}

TASK:
En vous basant uniquement sur le Pwofil Dominan ak Repons Detaye yo, jenere yon analiz kout (anviwon 150 mo) an CRÉOLE HAÏTIEN. Analiz la dwe genyen:
1.  **Entwodiksyon (Introduction) :** Yon fraz akeyan ki rekonèt etap espirityèl aktyèl itilizatè a ak konpasyon.
2.  **Konsèy Pratik (Practical Advice) :** Yon konsèy pratik ak espesifik pou pwogrès moral li, ki lye dirèkteman ak repons li yo (ki gen ladan nòt yo).
3.  **Sitasyon/Prensip (Quote/Principle) :** Yon sitasyon oubyen yon prensip Allan Kardec ki enpòtan pou enspire li.

RESTRICTIONS:
* Pa repete "Deskripsyon Pwofil la".
* Adrese itilizatè a ak fòm respè an kreyòl ("ou" ou "w").
* Longè a dwe kout (anviwon 150 mo).
`;

    const ai = new GoogleGenAI({ apiKey: getApiKey() });
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
    
    return response.text;
};


// =========================================================================
// 2. FONCTION POUR LE QUIZ ADAPTATIF
// =========================================================================

export const getNextQuestion = async (
    currentAnswers: StoredAnswer[], 
    usedQuestionIds: number[]
): Promise<Question | null> => {
    try {
        const ai = new GoogleGenAI({ apiKey: getApiKey() });

        // Pool de questions non encore utilisées
        const availableQuestions = QUESTIONS.filter(q => !usedQuestionIds.includes(q.id));
        
        if (availableQuestions.length === 0) return null;

        // Formatage pour l'IA
        const formattedAnswers = currentAnswers.map(a => 
            `- Kesyon: "${a.question}" | Nòt: ${a.score}`
        ).join('\n');

        const availableQuestionList = availableQuestions.slice(0, 30).map(q => // Limiter à 30 pour l'efficacité du prompt
            `{id: ${q.id}, text: "${q.text.substring(0, 80)}..."}` 
        ).join('\n');

        const adaptivePrompt = `
SYSTEM INSTRUCTION:
Vous êtes un moteur de sélection de questions intelligent pour un quiz spirite. Votre seule tâche est d'analyser les réponses précédentes de l'utilisateur (surtout leurs Nòt/Scores) et de sélectionner l'ID de la question la plus stratégique dans le 'POOL DE QUESTIONS' pour affiner son classement spirituel. Retournez uniquement l'ID numérique de la question choisie.

CONTEXTE DE L'UTILISATEUR:
L'utilisateur a répondu ${currentAnswers.length} questions.
Voici les réponses et leurs Nòt (Score: 1=Très Imparfait, 4=Très Évolué) :
${formattedAnswers}

POOL DE QUESTIONS DISPONIBLES:
${availableQuestionList}

TASK:
Retournez uniquement l'ID numérique (sans aucun autre texte, préambule, ni balise) de la question choisie. Si vous ne trouvez pas de question pertinente, retournez le nombre 0.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: adaptivePrompt,
        });

        const selectedId = parseInt(response.text.trim(), 10);
        
        if (selectedId && selectedId > 0) {
            // Rechercher l'objet Question correspondant
            return QUESTIONS.find(q => q.id === selectedId) || null;
        }

        return null;

    } catch (error) {
        console.error("Error calling Gemini API for next question:", error);
        return null; 
    }
};