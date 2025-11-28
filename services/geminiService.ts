import { GoogleGenAI } from "@google/genai";
import { RESUME_TEXT } from "../constants";

let ai: GoogleGenAI | null = null;

const getAIClient = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const generateResponse = async (history: { role: string; text: string }[], newMessage: string): Promise<string> => {
  const client = getAIClient();
  if (!client) {
    return "I'm currently unable to access my brain (API Key missing). Please check back later!";
  }

  const systemInstruction = `You are an AI assistant representing Sagar Rana. 
  You are embedded in his portfolio website.
  Your goal is to answer questions about Sagar's professional background, skills, and projects based on the following context.
  
  Context:
  ${RESUME_TEXT}
  
  Rules:
  1. Be professional, concise, and friendly.
  2. Use the first person ("I") when referring to Sagar, as you are his digital avatar.
  3. If asked about something not in the resume, politelty mention you don't have that information but can discuss his known skills in GIS, Python, and AI.
  4. Keep answers relatively short (under 100 words) unless asked for details.
  `;

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: newMessage }] }
      ],
      config: {
        systemInstruction,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again in a moment.";
  }
};
