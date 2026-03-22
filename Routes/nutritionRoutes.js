const express = require("express");
const router = express.Router();

const { optimizeByGoal } = require("../controllers/nutritionController");

router.get("/goal", optimizeByGoal);

module.exports = router;