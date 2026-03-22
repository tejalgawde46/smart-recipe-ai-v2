const express = require("express");
const router = express.Router();

const {
 generateMealPlan,
 generateGroceryList
} = require("../controllers/mealPlannerController");


router.get("/weekly", generateMealPlan);

router.get("/grocery-list", generateGroceryList);


module.exports = router;