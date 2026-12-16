
require("dotenv").config();
const axios = require("axios");

async function getAccessToken() {
  const response = await axios.post(
    `https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/oauth/access_token`,
    {
      client_id: process.env.SHOPIFY_CLIENT_ID,
      client_secret: process.env.SHOPIFY_CLIENT_SECRET,
      grant_type: "client_credentials",
    }
  );

  return response.data.access_token;
}

module.exports = getAccessToken;
