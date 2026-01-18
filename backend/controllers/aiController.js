// exports.improveResume = async (req, res) => {
 
// }
const Resume = require("../models/Resume");
const { improveResumeText } = require("../services/aiService");
const ResumeVersion = require("../models/ResumeVersion");

exports.improveResume = async (req, res) => {
  try {
     console.log("AI IMPROVE ROUTE HIT");
    const { tone } = req.body;

    // 1. First, find the resume
    const resume = await Resume.findOne({ user: req.user }).sort({
      createdAt: -1
    });

    if (!resume) {
      return res.status(404).json({ message: "No resume found" });
    }

    // --- START OF MANAGER'S ADJUSTMENT ---
    
    // 2. Save the PREVIOUS version before we change it (History/Backup)
    await ResumeVersion.create({
      user: req.user,
      resume: resume._id,
      content: resume.originalText, // This saves the text BEFORE AI changes it
      tone
    });

    // 3. Now, get the improved text from AI
    const improvedText = await improveResumeText(
      resume.originalText,
      tone
    );

    // 4. Update the main resume with the new text
    resume.originalText = improvedText;
    await resume.save();

    // --- END OF MANAGER'S ADJUSTMENT ---

    // 5. Send the response
    res.json({
      message: "Resume improved successfully",
      improvedText
    });

  } catch (error) {
    console.error("AI ERROR:", error.message);
    res.status(500).json({ message: "AI processing failed" });
  }
};