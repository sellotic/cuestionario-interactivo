
export interface QuizQuestion {
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: string;
}

export enum AppState {
  WELCOME,
  LOADING,
  QUIZ,
  RESULTS,
}
