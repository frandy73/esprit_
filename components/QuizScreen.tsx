import React, { useState, useCallback } from 'react';
import { QUESTIONS } from '../constants';
import type { QuizResult, StoredAnswer, Question } from '../types';
import { getNextQuestion } from '../services/geminiService'; // Nouvelle fonction

interface QuizScreenProps {
  onQuizComplete: (result: QuizResult, answers: StoredAnswer[]) => void;
}

const MAX_QUESTIONS = 15; // Limite fixée pour l'utilisateur

const QuizScreen: React.FC<QuizScreenProps> = ({ onQuizComplete }) => {
  // L'état de la question courante n'est plus un index mais l'objet question
  const [currentQuestion, setCurrentQuestion] = useState<Question>(QUESTIONS[0]); 
  
  const [questionsAnswered, setQuestionsAnswered] = useState(1);
  const [score, setScore] = useState(0);
  const [storedAnswers, setStoredAnswers] = useState<StoredAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Conserver la liste des IDs déjà utilisés pour ne pas les répéter
  const [usedQuestionIds, setUsedQuestionIds] = useState<number[]>([QUESTIONS[0].id]);


  // Fonction asynchrone pour interroger l'IA et passer à la question suivante
  const fetchNextQuestion = useCallback(async (currentAnswers: StoredAnswer[], currentScore: number) => {
    
    // Condition d'arrêt du quiz (limite atteinte)
    if (questionsAnswered >= MAX_QUESTIONS) {
        const finalResult: QuizResult = {
            date: new Date().toISOString(),
            score: currentScore,
            spiritOrder: 0, 
            totalQuestions: questionsAnswered, // CRUCIAL : Enregistrer le nombre final
        };
        onQuizComplete(finalResult, currentAnswers);
        return;
    }

    setIsLoading(true);

    try {
      const nextQ = await getNextQuestion(currentAnswers, usedQuestionIds); 
      
      if (nextQ) {
        // Nouvelle question trouvée par l'IA
        setCurrentQuestion(nextQ);
        setUsedQuestionIds(prevIds => [...prevIds, nextQ.id]);
        setQuestionsAnswered(prevCount => prevCount + 1);
      } else {
        // L'IA n'a plus rien trouvé (fin du pool ou erreur)
        const finalResult: QuizResult = {
            date: new Date().toISOString(),
            score: currentScore,
            spiritOrder: 0, 
            totalQuestions: questionsAnswered, // CRUCIAL : Enregistrer le nombre final
        };
        onQuizComplete(finalResult, currentAnswers);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de la question suivante:", error);
      // Terminer en cas d'erreur
      const finalResult: QuizResult = { date: new Date().toISOString(), score: currentScore, spiritOrder: 0, totalQuestions: questionsAnswered };
      onQuizComplete(finalResult, currentAnswers);
    } finally {
      setIsLoading(false);
      setSelectedAnswer(null); 
    }
  }, [questionsAnswered, usedQuestionIds, onQuizComplete]);


  // Fonction de gestion de la réponse
  const handleAnswer = (answerScore: number, answerText: string) => {
    if (isLoading) return; 

    setSelectedAnswer(answerScore);
    
    // 1. Mise à jour des réponses et du score (avec le nouveau score dans StoredAnswer)
    const newScore = score + answerScore;
    const currentQuestionText = currentQuestion.text;
    const newStoredAnswers: StoredAnswer[] = [...storedAnswers, { 
        question: currentQuestionText, 
        answer: answerText, 
        score: answerScore // CRUCIAL : Enregistrer le score
    }];
    
    setScore(newScore);
    setStoredAnswers(newStoredAnswers);

    // 2. Appel asynchrone pour la prochaine question
    setTimeout(() => {
        fetchNextQuestion(newStoredAnswers, newScore);
    }, 400); 
  };
  
  const progress = (questionsAnswered / MAX_QUESTIONS) * 100;

  const question = currentQuestion;

  return (
    <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-6 sm:p-10 animate-fade-in">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
           <span className="text-sm font-semibold text-blue-600">Question {questionsAnswered}/{MAX_QUESTIONS}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-48 text-lg text-slate-600">
          <svg className="animate-spin h-5 w-5 mr-3 text-blue-600" viewBox="0 0 24 24">...</svg>
          <p className="mt-4">Analyse en cours... (Récupération de la question la plus pertinente)</p>
        </div>
      ) : (
        <>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-8 text-center">{question.text}</h2>
          
          <div className="space-y-4">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                disabled={selectedAnswer !== null || isLoading} 
                onClick={() => handleAnswer(answer.score, answer.text)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ease-in-out transform 
                  ${selectedAnswer === null && !isLoading ? 'border-slate-300 hover:bg-blue-50 hover:border-blue-400' : ''}
                  ${selectedAnswer === answer.score ? 'bg-blue-500 border-blue-500 text-white scale-105' : ''}
                  ${(selectedAnswer !== null && selectedAnswer !== answer.score) || isLoading ? 'bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed' : 'text-slate-700'}
                `}
              >
                <span className="font-medium">{answer.text}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default QuizScreen;