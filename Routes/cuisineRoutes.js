const express = require("express");
const router = express.Router();

const {
    getAllCuisines,
    getRecipesByCuisine
} = require("../controllers/cuisineController");

router.get("/", getAllCuisines);
router.get("/:cuisine", getRecipesByCuisine);

module.exports = router;