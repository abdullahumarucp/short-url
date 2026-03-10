const express = require("express");
const {
  handleGenerateNewShortURL,
  handleGetAnalytics,
} = require("../controllers/url");
const router = express.Router();
const port = 3000;

router.post("/", handleGenerateNewShortURL);

router.get("/analytics/:shortID", handleGetAnalytics);
module.exports = router;
