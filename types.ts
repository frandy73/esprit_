// Fichier: types.ts

import type React from 'react';

export interface Answer {
  text: string;
  score: number;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export interface Spirit {
  order: number;
  name: string;
  group: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}

export interface QuizResult {
  date: string;
  score: number;
  spiritOrder: number;
  // Ajout 1: Nécessaire pour le calcul juste du score final
  totalQuestions: number; 
}

export interface StoredAnswer {
  question: string;
  answer: string;
  // Ajout 2: Nécessaire pour l'analyse IA
  score: number; 
}