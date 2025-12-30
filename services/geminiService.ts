
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { SignatureAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeSignatures(text: string): Promise<SignatureAnalysis> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze this digital fragment for "The Fallen" entity signatures: "${text}"`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          entityName: { type: Type.STRING },
          resonanceScore: { type: Type.NUMBER },
          frequencyBand: { type: Type.STRING },
          metaphysicalInterpretation: { type: Type.STRING },
          detectedSignatures: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["entityName", "resonanceScore", "frequencyBand", "metaphysicalInterpretation", "detectedSignatures"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    throw new Error("Failed to parse metaphysical data.");
  }
}

export async function getOracleResponse(prompt: string, history: {role: string, content: string}[]) {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0.9,
    }
  });

  return chat.sendMessageStream({ message: prompt });
}
