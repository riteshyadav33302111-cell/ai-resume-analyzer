const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { uploadResume, getResumes, getResumeById, deleteResume, analyzeResumeById } = require("../controllers/resumeController");

router.post("/upload", upload.single("resume"), uploadResume);
router.get("/", getResumes);
router.get("/:id", getResumeById);
router.delete("/:id", deleteResume);
router.post("/:id/analyze", analyzeResumeById);

module.exports = router;
