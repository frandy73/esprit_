// Fichier: ResultsScreen.tsx

import React, { useState, useEffect } from 'react';
import type { QuizResult, Spirit, StoredAnswer } from '../types';
import { SPIRITS } from '../constants';
import { getPersonalizedAnalysis } from '../services/geminiService';
import { ChevronDownIcon } from './icons';
import { Transition } from '@headlessui/react';

interface ResultsScreenProps {
  result: QuizResult;
  answers: StoredAnswer[];
  onRetake: () => void;
  onHome: () => void;
}

// ----------------------------------------------------
// MODIFICATION CLÉ DE mapScoreToSpirit
// ----------------------------------------------------
// La fonction reçoit maintenant l'objet QuizResult entier
const mapScoreToSpirit = (result: QuizResult): Spirit => {
    // Le nombre total de questions (qui était fixe à 10, est maintenant dynamique)
    const totalQuestions = result.totalQuestions; 

    // Calcul dynamique des scores min et max
    const maxScore = totalQuestions * 4;
    const minScore = totalQuestions * 1;
    
    // Clamp score to be within the expected range
    const clampedScore = Math.max(minScore, Math.min(result.score, maxScore));
    
    // Calculate percentage, ensuring it's between 0 and 1
    const scorePercentage = (clampedScore - minScore) / (maxScore - minScore);

    // Map percentage to an index from 0 to 9
    const index = Math.min(Math.floor(scorePercentage * SPIRITS.length), SPIRITS.length - 1);
    
    // SPIRITS are ordered from 10 (index 0) to 1 (index 9)
    return SPIRITS[index];
};
// ----------------------------------------------------

const ResultsScreen: React.FC<ResultsScreenProps> = ({ result, answers, onRetake, onHome }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);
  
  // Utiliser la fonction modifiée en passant l'objet result entier
  const spirit = mapScoreToSpirit(result);
  
  // Mettre à jour l'objet result avec l'ordre d'esprit trouvé
  // Ceci est important pour que l'historique (HistoryScreen) puisse fonctionner
  // puisqu'il se base sur result.spiritOrder
  result.spiritOrder = spirit.order; 
  
  const SpiritIcon = spirit.icon;
  
  useEffect(() => {
    const fetchAnalysis = async () => {
      setIsLoading(true);
      // getPersonalizedAnalysis utilise maintenant le score dans chaque 'StoredAnswer'
      const personalizedText = await getPersonalizedAnalysis(spirit, answers);
      setAnalysis(personalizedText);
      setIsLoading(false);
    };
    fetchAnalysis();
  }, [spirit, answers]);

  return (
    <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-6 sm:p-10 text-center animate-fade-in">
      <div className="flex justify-center items-center mb-4">
        <SpiritIcon className="w-20 h-20 text-blue-600" />
      </div>
      <p className="text-blue-500 font-semibold mb-2">{spirit.group}</p>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-2">
        {spirit.name}
      </h1>
      <p className="text-lg text-slate-600 mb-6">(Ordre {spirit.order})</p>
      
      {/* Affichage du nombre de questions pour la transparence */}
      <p className="text-sm text-slate-500 mb-4">
        Score total: <strong className="text-slate-700">{result.score} points</strong> sur {result.totalQuestions * 4} possibles ({result.totalQuestions} questions)
      </p>

      <div className="text-left bg-slate-50 rounded-lg p-4 mb-8 border border-slate-200">
        <h3 className="font-bold text-slate-700 mb-2">Description Générale :</h3>
        <p className="text-slate-600 text-sm">{spirit.description}</p>
      </div>
      
      <div className="text-left bg-blue-50 rounded-lg p-4 mb-8 border border-blue-200 min-h-[150px]">
        <h3 className="font-bold text-blue-800 mb-2">Analyse Personnalisée :</h3>
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse [animation-delay:0.2s]"></div>
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse [animation-delay:0.4s]"></div>
            <p className="text-blue-700 text-sm">Génération de votre analyse par l'IA...</p>
          </div>
        ) : (
          <p className="text-blue-900 text-sm whitespace-pre-wrap">{analysis}</p>
        )}
      </div>

      <div className="mb-8">
        <button
          onClick={() => setShowAnswers(!showAnswers)}
          className="w-full flex justify-between items-center text-left p-3 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-expanded={showAnswers}
        >
          <span className="font-semibold text-slate-700">
            {showAnswers ? 'Cacher mes réponses' : 'Voir mes réponses'}
          </span>
          <ChevronDownIcon className={`w-5 h-5 text-slate-600 transition-transform duration-300 ${showAnswers ? 'transform rotate-180' : ''}`} />
        </button>
        <Transition
          show={showAnswers}
          enter="transition-all duration-300 ease-out"
          enterFrom="opacity-0 max-h-0"
          enterTo="opacity-100 max-h-[1000px]"
          leave="transition-all duration-200 ease-in"
          leaveFrom="opacity-100 max-h-[1000px]"
          leaveTo="opacity-0 max-h-0"
        >
          <div className="overflow-hidden">
            <div className="mt-4 space-y-3 text-left p-4 bg-slate-50 border border-slate-200 rounded-lg">
              {answers.map((item, index) => (
                <div key={index} className="pb-3 border-b border-slate-200 last:border-b-0">
                  <p className="text-sm font-semibold text-slate-600">{index + 1}. {item.question}</p>
                  <p className="text-sm text-blue-700 pl-4">→ {item.answer} <span className="font-bold text-blue-500">({item.score} pts)</span></p>
                </div>
              ))}
            </div>
          </div>
        </Transition>
      </div>

      <div className="space-y-4 sm:space-y-0 sm:flex sm:justify-center sm:space-x-4">
        <button
          onClick={onRetake}
          className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300"
        >
          Refaire le Test
        </button>
        <button
          onClick={onHome}
          className="w-full sm:w-auto bg-transparent text-blue-600 font-semibold py-3 px-8 rounded-full border-2 border-blue-500 hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-300"
        >
          Accueil
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;