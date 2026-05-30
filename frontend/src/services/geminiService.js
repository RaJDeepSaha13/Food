import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export const analyzeFoodImage = async (base64Image) => {
  if (!API_KEY) {
    throw new Error("Gemini API Key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Remove the data:image/jpeg;base64, prefix if it exists
    const base64Data = base64Image.split(",")[1] || base64Image;

    const prompt = `
      Analyze this food image and provide the following information in JSON format:
      {
        "foodName": "Name of the food",
        "foodType": "Veg, Non-Veg, or Packed",
        "quantity": "Estimated number of servings/plates",
        "freshnessScore": "Score from 0-100",
        "qualityAssessment": "Brief description of freshness and safety",
        "isEdible": true/false
      }
      Focus on identifying if the food looks fresh and safe for donation.
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response text (handling markdown code blocks)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw error;
  }
};

export const getGeminiChatReply = async (userMessage, history = []) => {
  if (!API_KEY) {
    return "I'm currently in 'offline' mode because the Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file to enable intelligent responses!";
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "You are a Food Waste Reduction Expert for the 'EcoShare' platform. You help donors and NGOs with questions about food safety, donation guidelines, and technical issues. Be helpful, professional, and encouraging." }],
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am the EcoShare AI assistant, dedicated to reducing food waste and helping our community. How can I assist you today?" }],
        },
        ...history.map(m => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        }))
      ],
    });

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please try again in a moment!";
  }
};
