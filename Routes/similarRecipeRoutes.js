const express = require("express");
const router = express.Router();

const { getSimilarRecipes } = require("../controllers/similarRecipeController");

router.get("/:id", getSimilarRecipes);

module.exports = router;