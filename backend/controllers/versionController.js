const ResumeVersion = require("../models/ResumeVersion");
const Resume = require("../models/Resume");

exports.getVersions = async (req, res) => {
  const versions = await ResumeVersion.find({ user: req.user }).sort({
    createdAt: -1
  });

  res.json(versions);
};

exports.restoreVersion = async (req, res) => {
  const version = await ResumeVersion.findById(req.params.id);

  if (!version || version.user.toString() !== req.user) {
    return res.status(404).json({ message: "Version not found" });
  }

  const resume = await Resume.findById(version.resume);
  resume.originalText = version.content;
  await resume.save();

  res.json({ message: "Version restored successfully" });
};
