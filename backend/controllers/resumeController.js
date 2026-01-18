const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const Resume = require("../models/Resume");
const normalizeText = require("../utils/textNormalizer");


exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file received" });
    }

    let extractedText = "";

    if (req.file.mimetype === "application/pdf") {
      const data = await pdfParse(req.file.buffer);
      extractedText = data.text;
    } 
    else if (
      req.file.mimetype ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({
        buffer: req.file.buffer
      });
      extractedText = result.value;
      extractedText = normalizeText(extractedText);

    } 
    else {
      return res.status(400).json({ message: "Unsupported file type" });
    }

    const resume = await Resume.findOneAndUpdate(
      { user: req.user },
      { originalText: extractedText },
      { upsert: true, new: true }
    );

    res.json({
      message: "Resume uploaded successfully",
      resumeId: resume._id
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({
      message: "Resume upload failed",
      error: error.message
    });
  }
};

exports.getMyResume = async (req, res) => {
  const resume = await Resume.findOne({ user: req.user });

  if (!resume) {
    return res.status(404).json({ message: "No resume found" });
  }

  res.json(resume);
};

