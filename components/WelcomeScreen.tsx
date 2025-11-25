import React from 'react';
import { SunIcon } from './icons';

interface WelcomeScreenProps {
  onStart: () => void;
  onViewHistory: () => void;
  hasHistory: boolean;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onViewHistory, hasHistory }) => {
  return (
    <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-2xl p-8 text-center animate-fade-in">
      <div className="flex justify-center items-center mb-6">
        <SunIcon className="w-16 h-16 text-yellow-500" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Échelle des Esprits</h1>
      <p className="text-slate-600 mb-2 max-w-lg mx-auto">
        Découvrez à quel ordre d'esprit votre comportement actuel correspond selon les enseignements d'Allan Kardec.
      </p>
      <p className="text-sm text-slate-500 mb-8 max-w-lg mx-auto">
        Ce questionnaire est un outil d'introspection. Répondez avec honnêteté pour obtenir le reflet le plus juste de votre état actuel.
      </p>
      
      <div className="space-y-4 sm:space-y-0 sm:flex sm:justify-center sm:space-x-4">
        <button
          onClick={onStart}
          className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Commencer le Test
        </button>
        {hasHistory && (
          <button
            onClick={onViewHistory}
            className="w-full sm:w-auto bg-transparent text-blue-600 font-semibold py-3 px-8 rounded-full border-2 border-blue-500 hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-300 ease-in-out"
          >
            Voir l'historique
          </button>
        )}
      </div>
       <div className="mt-10 text-xs text-gray-400">
         <h3 className="font-semibold text-gray-500 mb-1">Les trois grands ordres :</h3>
         <p><strong className="text-red-500">Imparfaits :</strong> Prédominance de la matière, ignorance, égoïsme.</p>
         <p><strong className="text-green-500">Bons :</strong> Prédominance de l'esprit, désir du bien.</p>
         <p><strong className="text-blue-500">Purs :</strong> Supériorité morale et intellectuelle absolue.</p>
       </div>
    </div>
  );
};

export default WelcomeScreen;