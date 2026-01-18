const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { improveResume } = require("../controllers/aiController");

const router = express.Router();

router.post("/improve", authMiddleware, improveResume);

module.exports = router;
