
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const getProductData = require("./productData");
const generateAIResponse = require("./gemini");

const app = express();

app.use(cors({
  origin: [
    "https://learning-store-ckindi4r.myshopify.com"
  ]
}));

app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
  try {
    const customerQuestion = req.body.question;

    if (!customerQuestion) {
      return res.status(400).json({
        error: "Please enter a question.",
      });
    }

    const products = await getProductData();

    const prompt = `
You are a helpful Shopify shopping assistant.

Recommend relevant products using only the following Shopify data.

Rules:
- Do not invent product details.
- Do not recommend duplicate products.
- Use the exact product title, price, image and product URL.
- Return an empty recommendations array if no relevant products are found.

Customer Question:
${customerQuestion}

Shopify Products:
${JSON.stringify(products, null, 2)}
`;

    console.log("Customer Question:", customerQuestion);

    const aiResponse = await generateAIResponse(prompt);
    const recommendations = JSON.parse(aiResponse);

    res.json(recommendations);

  } catch (error) {
    console.log("Server Error:", error.message);

    res.status(500).json({
      error: "Unable to generate AI response.",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`AI Shopping Assistant running on port ${PORT}`);
});
