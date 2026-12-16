
const getProductData = require("./productData");
const generateAIResponse = require("./gemini");

async function prepareProducts() {
  try {
    const products = await getProductData();

    const customerQuestion = "Suggest me a T-shirt.";

    const prompt = `
You are a helpful Shopify shopping assistant.

Recommend products based only on the Shopify product data below.

Instructions:
- Recommend only relevant products.
- Do not invent product names, prices, images or URLs.
- Include the product name, price, description and product URL.
- Include the image URL when available.
- Do not recommend duplicate products.
- Keep the response simple and helpful.

Customer Question:
${customerQuestion}

Shopify Products:
${JSON.stringify(products, null, 2)}
`;

    console.log("Sending product data to Gemini...");

    const aiResponse = await generateAIResponse(prompt);

    console.log("\nAI Product Recommendation:");
    console.log(aiResponse);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

prepareProducts();
