const Resume = require("../models/Resume");
const { analyzeResume } = require("../services/geminiService");
const professionalPrompt = require("../prompts/professionalPrompt");
const roastPrompt = require("../prompts/roastPrompt");
const recruiterPrompt = require("../prompts/recruiterPrompt");
const atsPrompt = require("../prompts/atsPrompt");
const rewritePrompt = require("../prompts/rewritePrompt");

//for professional
const analyzeProfessional = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.resumeId);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const prompt = professionalPrompt(resume.extractedText);
        const analysis = await analyzeResume(prompt);

        res.status(200).json({
            success: true,
            analysis
        });
    } catch (error) {
        next(error);
    }
};

//for roast funny
const analyzeRoast = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.resumeId);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const prompt = roastPrompt(resume.extractedText);
        const analysis = await analyzeResume(prompt);

        res.status(200).json({
            success: true,
            analysis
        });
    } catch (error) {
        next(error);
    }
};

//for recruiter mode it response like a recruiter
const analyzeRecruiter = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.resumeId);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const prompt = recruiterPrompt(resume.extractedText);
        const analysis = await analyzeResume(prompt);

        res.status(200).json({
            success: true,
            analysis
        });
    } catch (error) {
        next(error);
    }
};

//for ats like in real world
const analyzeATS = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.resumeId);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const prompt = atsPrompt(resume.extractedText);
        const analysis = await analyzeResume(prompt);

        res.status(200).json({
            success: true,
            analysis
        });
    } catch (error) {
        next(error);
    }
};

//for improvement //everything is wrapped in try error if any error happen then error file run and give  proper error explanation
const analyzeRewrite = async (req, res, next) => {
    try {
        const resume = await Resume.findById(req.params.resumeId);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const prompt = rewritePrompt(resume.extractedText);
        const analysis = await analyzeResume(prompt);

        res.status(200).json({
            success: true,
            analysis
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { analyzeProfessional, analyzeRoast, analyzeRecruiter, analyzeATS, analyzeRewrite };