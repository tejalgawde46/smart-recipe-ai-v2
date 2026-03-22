const express = require("express");
const router = express.Router();

const { generateGroceryList } = require("../controllers/groceryController");

router.post("/", generateGroceryList);

module.exports = router;