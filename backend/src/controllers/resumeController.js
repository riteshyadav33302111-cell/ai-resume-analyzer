const { extractTextFromPDF } = require("../services/pdfService");
const Resume = require("../models/Resume");
const { analyzeResume } = require("../services/geminiService");

//this is for file upload
const uploadResume = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No resume uploaded"
            });
        }

        const text = await extractTextFromPDF(req.file.path);

        const resume = await Resume.create({
            filename: req.file.originalname,
            extractedText: text
        });

        res.status(200).json({
            success: true,
            message: "Resume uploaded successfully",
            resumeId: resume._id,
            filename: resume.filename
        });
    } catch (error) {
        next(error);
    }
};

//this is for all resumes extraction
const getResumes = async (req, res, next) => {
    try {
        const resumes = await Resume.find().select("-extractedText");
        res.status(200).json({
            success: true,
            resumes
        });
    } catch (error) {
        next(error);
    }
};

//this is for any specific id's resume
const getResumeById = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.id);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }
        res.status(200).json({
            success: true,
            resume
        });
    } catch (error) {
        next(error);
    }
};

//this is to delete resume
const deleteResume = async (req, res, next) => {
    try {
        const resume = await Resume.findByIdAndDelete(req.params.id);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Resume deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

//this is resume analyzer
const analyzeResumeById = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.id);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const analysis = await analyzeResume(resume.extractedText);

        res.status(200).json({
            success: true,
            analysis
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    uploadResume,
    getResumes,
    getResumeById,
    deleteResume,
    analyzeResumeById
};