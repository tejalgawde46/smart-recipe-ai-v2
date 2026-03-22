const express = require("express");
const router = express.Router();

const { generateRecipe, cookingAssistant } = require("../controllers/aiController");

router.post("/generate-recipe", generateRecipe);
router.post("/ask", cookingAssistant);

module.exports = router;