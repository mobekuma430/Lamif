import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateProjectDescription = async (title: string, location: string): Promise<string> => {
  if (!apiKey) return "API Key not configured. Please add your Gemini API Key to use AI features.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a professional, 2-sentence project description for an electrical line distribution company named "LAMMIIF ELECTRIC LINE DISTRUBUTOR PLC". 
      The project title is "${title}" and it is located in "${location}". 
      Focus on technical excellence, safety, and community impact.`,
    });
    return response.text || "Description generation failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate description at this time.";
  }
};

export const polishTestimonial = async (rawText: string): Promise<string> => {
  if (!apiKey) return rawText;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Rewrite the following client testimonial to be more professional and grammatically correct, while keeping the original meaning and enthusiasm. 
      Keep it concise (under 50 words).
      Original text: "${rawText}"`,
    });
    return response.text || rawText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return rawText;
  }
};