
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateAIResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            recommendations: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  title: { type: "STRING" },
                  price: { type: "STRING" },
                  description: { type: "STRING" },
                  image: { type: "STRING" },
                  productUrl: { type: "STRING" }
                },
                required: [
                  "title",
                  "price",
                  "description",
                  "image",
                  "productUrl"
                ]
              }
            }
          },
          required: ["recommendations"]
        }
      }
    });

    return response.text;

  } catch (error) {
    console.log("Gemini Error:", error.message);
    throw error;
  }
}

module.exports = generateAIResponse;
