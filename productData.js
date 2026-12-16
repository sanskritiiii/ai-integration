
require("dotenv").config();

const axios = require("axios");
const getAccessToken = require("./auth");

async function getProductData() {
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
                  onlineStoreUrl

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
      throw new Error(JSON.stringify(response.data.errors));
    }

    const products = response.data.data.products.edges.map(
      ({ node }) => ({
        title: node.title,
        description: node.description,
        handle: node.handle,
        status: node.status,
        productUrl:
          node.onlineStoreUrl ||
          `https://${process.env.SHOPIFY_STORE_DOMAIN}/products/${node.handle}`,
        image: node.featuredMedia?.image?.url || null,

        variants: node.variants.edges.map(({ node: variant }) => ({
          title: variant.title,
          sku: variant.sku,
          price: variant.price,
        })),
      })
    );

    return products;
  } catch (error) {
    console.log(
      "Shopify Product Error:",
      error.response?.data || error.message
    );

    throw error;
  }
}

module.exports = getProductData;
