const express = require("express");
const router = express.Router();

const { voiceSearch } = require("../controllers/voiceController");

router.post("/search", voiceSearch);

module.exports = router;