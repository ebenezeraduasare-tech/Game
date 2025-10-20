
import { GoogleGenAI, Type } from "@google/genai";
import type { Question, ValidationResult } from "../types";

// Fix: Per coding guidelines, initialize GoogleGenAI with API key directly from environment variables.
// The API key MUST be obtained exclusively from `process.env.API_KEY` and is assumed to be available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Fix: Renamed variable to avoid using the deprecated name "generationConfig".
const commonModelConfig = {
    temperature: 0.7,
    topP: 0.95,
    topK: 64,
};

export const geminiService = {
  getNewQuestion: async (category: string, difficulty: string): Promise<Question> => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a unique and challenging trivia question or riddle with a difficulty of ${difficulty} in the category of ${category}. The question should be engaging. Ensure the answer is a relatively short word or phrase.`,
        config: {
          ...commonModelConfig,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The question text." },
            },
            required: ["question"],
          },
          // Fix: `systemInstruction` must be inside the `config` object per API guidelines.
          systemInstruction: "You are a game master for a trivia and puzzle game called MindSprint. Your task is to generate questions. Respond only with the JSON object."
        },
      });
      const jsonText = response.text.trim();
      return JSON.parse(jsonText) as Question;
    } catch (error) {
      console.error("Error fetching new question:", error);
      return { question: "Whoops! I'm having trouble thinking of a question. Maybe try another category or play again later?" };
    }
  },

  validateAnswer: async (question: string, userAnswer: string): Promise<ValidationResult> => {
     try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `The question was: "${question}". The user answered: "${userAnswer}". Is this answer correct? Be lenient with minor typos, pluralization, or slightly different but semantically identical phrasing.`,
            config: {
                ...commonModelConfig,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        isCorrect: { type: Type.BOOLEAN },
                        explanation: { type: Type.STRING, description: "A one-sentence, friendly explanation for why the answer is correct or incorrect. If incorrect, provide the correct answer." },
                    },
                    required: ["isCorrect", "explanation"],
                },
                // Fix: `systemInstruction` must be inside the `config` object per API guidelines.
                systemInstruction: "You are an answer-judging AI for a trivia game. Be fair but accurate. Respond only with the JSON object."
            },
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as ValidationResult;
    } catch (error) {
        console.error("Error validating answer:", error);
        return { isCorrect: false, explanation: "Sorry, I had a problem checking your answer. Let's just move to the next one." };
    }
  },

  getHint: async (question: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Provide a single, clever hint for the following question, without giving away the answer. The question is: "${question}"`,
            config: {
                ...commonModelConfig,
                // Fix: `systemInstruction` must be inside the `config` object per API guidelines.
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
