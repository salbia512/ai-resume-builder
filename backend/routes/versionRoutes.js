const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  getVersions,
  restoreVersion
} = require("../controllers/versionController");

const router = express.Router();

router.get("/", authMiddleware, getVersions);
router.post("/restore/:id", authMiddleware, restoreVersion);

module.exports = router;
