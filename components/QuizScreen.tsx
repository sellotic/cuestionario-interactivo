
import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import { CheckCircleIcon, XCircleIcon } from './Icons';

interface QuizScreenProps {
  questions: QuizQuestion[];
  onComplete: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.respuestaCorrecta;

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
    if (option === currentQuestion.respuestaCorrecta) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      onComplete();
    }
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return "bg-slate-700 hover:bg-slate-600";
    }
    if (option === currentQuestion.respuestaCorrecta) {
      return "bg-green-500/80 ring-2 ring-green-400";
    }
    if (option === selectedAnswer && !isCorrect) {
      return "bg-red-500/80 ring-2 ring-red-400";
    }
    return "bg-slate-700 opacity-60";
  };
  
  const progressBarWidth = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

  return (
    <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full border border-slate-700 animate-fade-in">
        <div className="mb-6">
            <div className="flex justify-between items-center mb-2 text-slate-400">
                <span>Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
                <span>Puntaje: {score}</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div 
                    className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: progressBarWidth }}
                ></div>
            </div>
        </div>

      <h2 className="text-2xl font-bold text-slate-100 mb-6">{currentQuestion.pregunta}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.opciones.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(option)}
            disabled={isAnswered}
            className={`p-4 rounded-lg text-left text-white font-medium transition-all duration-300 ${getButtonClass(option)} disabled:cursor-not-allowed flex items-center justify-between`}
          >
            <span>{option}</span>
             {isAnswered && option === currentQuestion.respuestaCorrecta && <CheckCircleIcon className="h-6 w-6 text-green-200" />}
             {isAnswered && option === selectedAnswer && !isCorrect && <XCircleIcon className="h-6 w-6 text-red-200" />}
          </button>
        ))}
      </div>
      
      {isAnswered && (
        <div className="mt-6 text-center animate-fade-in">
            <button
                onClick={handleNextQuestion}
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
            >
                {currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
            </button>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
