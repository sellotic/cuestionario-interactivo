
import { GoogleGenAI, Type } from "@google/genai";
import type { QuizQuestion } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const QUIZ_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    cuestionario: {
      type: Type.ARRAY,
      description: "Una lista de preguntas para el cuestionario.",
      items: {
        type: Type.OBJECT,
        properties: {
          pregunta: {
            type: Type.STRING,
            description: "El texto de la pregunta.",
          },
          opciones: {
            type: Type.ARRAY,
            description: "Un arreglo de 4 posibles respuestas en formato de texto.",
            items: {
              type: Type.STRING,
            },
          },
          respuestaCorrecta: {
            type: Type.STRING,
            description: "El texto exacto de la respuesta correcta de la lista de opciones.",
          },
        },
        required: ["pregunta", "opciones", "respuestaCorrecta"],
      },
    },
  },
  required: ["cuestionario"],
};


export const generateQuiz = async (videoUrl: string): Promise<QuizQuestion[]> => {
  try {
    const prompt = `
      Basado en el contenido del video de YouTube en la URL "${videoUrl}" sobre el tema de 'qué es un algoritmo', genera un cuestionario interactivo.
      
      Por favor, crea 5 preguntas de selección múltiple que evalúen la comprensión de los conceptos clave presentados. Cada pregunta debe tener 4 opciones, con solo una respuesta correcta.
      
      Los temas a cubrir deben incluir:
      - La definición fundamental de un algoritmo.
      - Las características esenciales de un algoritmo (preciso, finito, definido).
      - Ejemplos de algoritmos en la vida cotidiana.
      - La diferencia entre un algoritmo y un programa de computadora.
      
      Devuelve el resultado estrictamente en formato JSON que se ajuste al esquema proporcionado. Asegúrate de que el texto de 'respuestaCorrecta' coincida exactamente con uno de los textos en el arreglo de 'opciones'.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: QUIZ_SCHEMA,
      },
    });

    const jsonString = response.text;
    const parsedJson = JSON.parse(jsonString);

    if (parsedJson && parsedJson.cuestionario) {
      return parsedJson.cuestionario as QuizQuestion[];
    } else {
      console.error("Respuesta JSON inesperada:", parsedJson);
      throw new Error("El formato de la respuesta de la API no es válido.");
    }
  } catch (error) {
    console.error("Error al generar el cuestionario:", error);
    throw new Error("No se pudo conectar con el servicio de IA. Revisa tu clave de API y vuelve a intentarlo.");
  }
};
