
import React, { useState, useCallback } from 'react';
import type { QuizQuestion } from './types';
import { AppState } from './types';
import { generateQuiz } from './services/geminiService';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleStartQuiz = useCallback(async (videoUrl: string) => {
    setAppState(AppState.LOADING);
    setError(null);
    try {
      const questions = await generateQuiz(videoUrl);
      if (questions && questions.length > 0) {
        setQuiz(questions);
        setAppState(AppState.QUIZ);
      } else {
        throw new Error("No se pudieron generar las preguntas. Inténtalo de nuevo.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Ocurrió un error desconocido.");
      setAppState(AppState.WELCOME);
    }
  }, []);

  const handleQuizComplete = () => {
    setAppState(AppState.RESULTS);
  };

  const handleRestart = () => {
    setQuiz([]);
    setError(null);
    setAppState(AppState.WELCOME);
  };
  
  const renderContent = () => {
    switch (appState) {
      case AppState.WELCOME:
        return <WelcomeScreen onStart={handleStartQuiz} error={error} />;
      case AppState.LOADING:
        return <LoadingScreen />;
      case AppState.QUIZ:
        return <QuizScreen questions={quiz} onComplete={handleQuizComplete} />;
      case AppState.RESULTS:
        const totalQuestions = quiz.length;
        // The score is managed inside QuizScreen and we don't pass it up,
        // so we'll just show a completion message and allow restart.
        return <ResultsScreen onRestart={handleRestart} totalQuestions={totalQuestions} />;
      default:
        return <WelcomeScreen onStart={handleStartQuiz} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
