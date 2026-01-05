
import { GoogleGenAI, Type } from "@google/genai";
import { Offer } from "../types";

// Always use process.env.API_KEY for Gemini AI features
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIPersonalization = async (userName: string, availableOffers: Offer[]) => {
  const prompt = `User ${userName} is looking for the best rewards. Here are available offers: ${JSON.stringify(availableOffers)}. 
  Pick the top 3 and explain why they are great for this user in a friendly, encouraging tone. Return in JSON.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  offerId: { type: Type.STRING },
                  aiReason: { type: Type.STRING }
                },
                required: ["offerId", "aiReason"]
              }
            }
          },
          required: ["recommendations"]
        }
      }
    });
    return JSON.parse(response.text || '{"recommendations": []}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return { recommendations: [] };
  }
};

export const getRewardBotResponse = async (query: string, balance: number) => {
  const prompt = `A user is asking: "${query}". Their current balance is ${balance} Big Bucks. 
  Act as "BucksBot", a helpful, high-energy support agent for the Big Bucks rewards site. 
  Keep it short and motivational.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });
    return response.text;
  } catch (error) {
    return "I'm having a bit of trouble connecting to the bank! Try again in a second!";
  }
};
