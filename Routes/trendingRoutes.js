const express = require("express");
const router = express.Router();

const { getTrendingRecipes } = require("../controllers/trendingController");

router.get("/", getTrendingRecipes);

module.exports = router;