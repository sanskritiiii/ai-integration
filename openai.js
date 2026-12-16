
require("dotenv").config();

const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function askAI() {
  try {
    const response = await client.responses.create({
     model: "gpt-6-luna",
      input: "Explain Shopify AI integration in simple language with one example.",
    });

    console.log(response.output_text);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

askAI();
