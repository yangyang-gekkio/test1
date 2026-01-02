
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIGreeting = async (name: string = "Guest"): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a very short, futuristic, welcoming greeting for a user named ${name} who is logging into a high-tech platform called 'Lumina Nexus'. Keep it under 15 words. Example: 'Welcome back, Commander. The stars await your command.'`,
      config: {
          temperature: 0.8,
          topP: 0.95,
      }
    });
    return response.text || "Welcome to Lumina Nexus. The future is here.";
  } catch (error) {
    console.error("AI Greeting error:", error);
    return "Welcome to Lumina Nexus. Access granted to the grid.";
  }
};
