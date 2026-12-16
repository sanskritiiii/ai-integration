
require("dotenv").config();

const axios = require("axios");
const getAccessToken = require("./auth");

async function getProducts() {
  try {
    const token = await getAccessToken();

    const response = await axios.post(
      `https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/api/2026-10/graphql.json`,
      {
        query: `
          query {
            products(first: 5) {
              edges {
                node {
                  title
                  description
                  handle
                  status

                  featuredMedia {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }

                  variants(first: 5) {
                    edges {
                      node {
                        title
                        sku
                        price
                      }
                    }
                  }
                }
              }
            }
          }
        `,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": token,
        },
      }
    );

    if (response.data.errors) {
      console.log(response.data.errors);
      return;
    }

    const products = response.data.data.products.edges;

    products.forEach(({ node }) => {
      console.log("\nProduct:", node.title);
      console.log("Description:", node.description);
      console.log("Handle:", node.handle);
      console.log("Status:", node.status);
      console.log("Image:", node.featuredMedia?.image?.url || "No image");

      console.log("Variants:");

      node.variants.edges.forEach(({ node: variant }) => {
        console.log("Variant:", variant.title);
        console.log("SKU:", variant.sku);
        console.log("Price:", variant.price);
      });

      console.log("-------------------------");
    });

  } catch (error) {
    console.log("Error:", error.response?.data || error.message);
  }
}

getProducts();
