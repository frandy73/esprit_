import React, { useState, useEffect, useRef, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import HistoryScreen from './components/HistoryScreen';
import type { QuizResult, StoredAnswer } from './types';
import { Transition } from '@headlessui/react';

type Screen = 'welcome' | 'quiz' | 'results' | 'history';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [lastResult, setLastResult] = useState<QuizResult | null>(null);
  const [lastAnswers, setLastAnswers] = useState<StoredAnswer[]>([]);
  const [history, setHistory] = useState<QuizResult[]>([]);

  const [containerHeight, setContainerHeight] = useState<number | string>('auto');
  const welcomeRef = useRef<HTMLDivElement>(null);
  const quizRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('spiritQuizHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to parse history from localStorage", error);
      localStorage.removeItem('spiritQuizHistory');
    }
  }, []);

  useEffect(() => {
    const refs = {
        welcome: welcomeRef,
        quiz: quizRef,
        results: resultsRef,
        history: historyRef,
    };
    const currentRef = refs[screen];
    
    requestAnimationFrame(() => {
        if (currentRef.current) {
            setContainerHeight(currentRef.current.offsetHeight);
        }
    });
  }, [screen, lastResult, history]);

  const handleSaveResult = useCallback((result: QuizResult, answers: StoredAnswer[]) => {
    setLastResult(result);
    setLastAnswers(answers);
    const newHistory = [...history, result];
    setHistory(newHistory);
    localStorage.setItem('spiritQuizHistory', JSON.stringify(newHistory));
    setScreen('results');
  }, [history]);
  
  const transitionProps = {
    className: "absolute w-full top-0",
    enter: "transition-opacity ease-out duration-300",
    enterFrom: "opacity-0",
    enterTo: "opacity-100",
    leave: "transition-opacity ease-in duration-200",
    leaveFrom: "opacity-100",
    leaveTo: "opacity-0",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 text-slate-700 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <main className="w-full max-w-2xl mx-auto">
        <div 
            className="relative transition-[height] duration-300 ease-in-out"
            style={{ height: containerHeight }}
        >
            <Transition show={screen === 'welcome'} {...transitionProps} >
                <div ref={welcomeRef}>
                    <WelcomeScreen onStart={() => setScreen('quiz')} onViewHistory={() => setScreen('history')} hasHistory={history.length > 0} />
                </div>
            </Transition>
            
            <Transition show={screen === 'quiz'} {...transitionProps} >
                <div ref={quizRef}>
                    <QuizScreen onQuizComplete={handleSaveResult} />
                </div>
            </Transition>
            
            <Transition show={screen === 'results'} {...transitionProps}>
                <div ref={resultsRef}>
                    {lastResult && <ResultsScreen result={lastResult} answers={lastAnswers} onRetake={() => setScreen('quiz')} onHome={() => setScreen('welcome')} />}
                </div>
            </Transition>
            
            <Transition show={screen === 'history'} {...transitionProps}>
                <div ref={historyRef}>
                    <HistoryScreen history={history} onHome={() => setScreen('welcome')} />
                </div>
            </Transition>
        </div>
      </main>
    </div>
  );
};

export default App;