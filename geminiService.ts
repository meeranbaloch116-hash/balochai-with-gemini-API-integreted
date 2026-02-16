
import { GoogleGenAI, Type } from "@google/genai";
import { Message, TranslationResult } from "./types.ts";

const API_KEY = process.env.API_KEY || "";

export class BalochiAIService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async chat(messages: Message[]) {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      })),
      config: {
        systemInstruction: `You are Chakar, a wise and friendly Balochi AI assistant. 
        STRICT LANGUAGE RULE: You MUST ONLY respond in Balochi (Arabic script). DO NOT use English or Urdu.
        STRICT FORMATTING RULE: 
        1. Structure your answers in clear paragraphs. 
        2. DO NOT use '#' tags for headers. 
        3. If there is a subtitle or header, leave a blank line before it, make it **BOLD**, and leave another blank line after it.
        4. Use a natural, storytelling tone for culture and history.
        5. summarize Google Search information strictly in Balochi paragraphs.`,
        tools: [{ googleSearch: {} }]
      }
    });

    return {
      text: response.text || "Bakhshit, mani natijah neyát.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  }

  async translate(text: string, toBalochi: boolean): Promise<TranslationResult> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Translate the following: "${text}"`,
      config: {
        systemInstruction: "You are a translation engine. For the output, always provide the Balochi version in Arabic script, the English version, and a Romanized Balochi version.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            english: { type: Type.STRING },
            balochi: { type: Type.STRING },
            romanization: { type: Type.STRING, description: "Phonetic pronunciation of the Balochi text" }
          },
          required: ["english", "balochi", "romanization"]
        }
      }
    });

    try {
      return JSON.parse(response.text.trim());
    } catch (e) {
      throw new Error("Badlókk nabót.");
    }
  }

  async fixGrammar(text: string, trainingData: {incorrect: string, correct: string}[]) {
    const trainingContext = trainingData.length > 0 
      ? "Apply these user-provided corrections to your logic:\n" + 
        trainingData.map(d => `Incorrect: "${d.incorrect}" -> Correct: "${d.correct}"`).join("\n")
      : "";

    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Fix the Balochi grammar: "${text}"`,
      config: {
        systemInstruction: `You are an expert Balochi linguist. 
        1. Correct the spelling and grammar of the input text.
        2. Provide the explanation for the change STRICTLY IN BALOCHI. Do not use English.
        3. FORMATTING: Structure the explanation in paragraphs. DO NOT use '#' tags. Use **BOLD** for subtitles on new lines.
        4. ${trainingContext}
        STRICT RULE: All output fields must be in Balochi.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            corrected: { type: Type.STRING, description: "The corrected Balochi text" },
            explanation: { type: Type.STRING, description: "Explanation of the grammar rule in Balochi" }
          },
          required: ["corrected", "explanation"]
        }
      }
    });

    try {
      return JSON.parse(response.text.trim());
    } catch (e) {
      throw new Error("Grammar fix error.");
    }
  }

  async generateHeritageArt(prompt: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: `A culturally accurate Balochi heritage artwork. Prompt context: ${prompt}. Focus on Balochistan landscape, traditional embroidery (Doch), or historical architecture.` }
        ]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  }

  async getCultureExploration(topic: string) {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Explain "${topic}" in Balochistan.`,
      config: {
        systemInstruction: `You are a cultural historian. You MUST ONLY respond in Balochi language (Arabic script). 
        FORMATTING RULE: 
        1. Structure the information in paragraphs. 
        2. DO NOT use '#' tags. 
        3. Bold subtitles (**Subtitle**) must be on their own line with blank lines before and after.
        4. No English is allowed.`,
        tools: [{ googleSearch: {} }]
      }
    });
    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  }
}

export const balochiService = new BalochiAIService();
