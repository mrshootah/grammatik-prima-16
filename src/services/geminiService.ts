import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateGrammarExplanation = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Erkläre kurz und prägnant das lateinische Grammatikthema: ${topic}. Nutze Beispiele aus dem Buch 'prima. Band 2'.`,
  });
  return response.text;
};
