
import React, { useState } from 'react';

interface WelcomeScreenProps {
  onStart: (videoUrl: string) => void;
  error: string | null;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, error }) => {
  const [videoUrl, setVideoUrl] = useState('https://youtu.be/Rixp5zr4YJU');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (videoUrl.trim()) {
      onStart(videoUrl);
    }
  };

  return (
    <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl text-center border border-slate-700 animate-fade-in">
      <h1 className="text-4xl font-bold text-cyan-400 mb-4">Generador de Cuestionarios AI</h1>
      <p className="text-slate-300 mb-8 max-w-md mx-auto">
        Pega la URL de un video de YouTube para generar automáticamente un cuestionario interactivo sobre su contenido.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
          className="w-full bg-slate-700 text-white placeholder-slate-400 p-4 rounded-lg border-2 border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
        />
        <button
          type="submit"
          disabled={!videoUrl.trim()}
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none"
        >
          Generar Cuestionario
        </button>
      </form>

      {error && (
        <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-left">
          <p><span className="font-bold">Error:</span> {error}</p>
        </div>
      )}
    </div>
  );
};

export default WelcomeScreen;
