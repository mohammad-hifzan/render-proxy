const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// Proxy all requests to your Render static site
app.use(
  "/",
  createProxyMiddleware({
    target: "http://pendora-frontend.onrender.com", // your original Render site
    changeOrigin: true,
    ws: true
  })
);

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
