
import React, { useState, useEffect } from 'react';

const loadingMessages = [
    "Analizando el contenido del video...",
    "Identificando conceptos clave...",
    "Generando preguntas desafiantes...",
    "Creando opciones de respuesta...",
    "Casi listo para empezar..."
];

const LoadingSpinner: React.FC = () => (
    <div className="w-16 h-16 border-4 border-t-4 border-slate-600 border-t-cyan-400 rounded-full animate-spin"></div>
);

const LoadingScreen: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center gap-6 p-8">
            <LoadingSpinner />
            <h2 className="text-2xl font-semibold text-slate-200">Creando tu cuestionario...</h2>
            <p className="text-slate-400 transition-opacity duration-500">{loadingMessages[messageIndex]}</p>
        </div>
    );
};

export default LoadingScreen;
