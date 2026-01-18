const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// ✅ FIX: Added getMyResume to the destructuring import
const { uploadResume, getMyResume } = require("../controllers/resumeController");

// ✅ Correct route for fetching the user's resume
router.get("/me", authMiddleware, getMyResume);

// ✅ Correct route for uploading (multer middleware included)
router.post(
  "/upload",
  authMiddleware,
  upload.single("resume"),
  uploadResume
);

module.exports = router;