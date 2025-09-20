
import React from 'react';

interface ResultsScreenProps {
  onRestart: () => void;
  totalQuestions: number;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ onRestart, totalQuestions }) => {
  return (
    <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl text-center border border-slate-700 animate-fade-in">
      <h1 className="text-4xl font-bold text-cyan-400 mb-4">¡Cuestionario Completado!</h1>
      <p className="text-slate-300 mb-8 text-lg">
        ¡Excelente trabajo! Has respondido a las {totalQuestions} preguntas.
      </p>
      
      <div className="w-24 h-24 mx-auto mb-8 bg-slate-700 rounded-full flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <button
        onClick={onRestart}
        className="w-full max-w-sm mx-auto bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
      >
        Crear Otro Cuestionario
      </button>
    </div>
  );
};

export default ResultsScreen;
