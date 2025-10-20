import { GoogleGenAI } from "@google/genai";

// Per coding guidelines, initialize GoogleGenAI with API key directly from environment variables.
// The API key MUST be obtained exclusively from `process.env.API_KEY` and is assumed to be available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Renamed variable to avoid using the deprecated name "generationConfig".
const commonModelConfig = {
    temperature: 0.7,
    topP: 0.95,
    topK: 64,
};

export const geminiService = {
  getHint: async (question: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Provide a single, clever hint for the following question, without giving away the answer. The question is: "${question}"`,
            config: {
                ...commonModelConfig,
                // `systemInstruction` must be inside the `config` object per API guidelines.
                systemInstruction: "You are a helpful but cryptic hint-giver for a puzzle game."
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching hint:", error);
        return "I can't seem to think of a hint right now. Sorry!";
    }
  },
};
