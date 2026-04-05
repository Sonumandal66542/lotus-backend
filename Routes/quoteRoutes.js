// routes/quoteRoutes.js
const router = require("express").Router();
const { postQuote } = require("../Controller/quoteController");

router.post("/quote", postQuote);

module.exports = router;