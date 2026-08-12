const express = require("express");
const router = express.Router();
const { analyzeProfessional, analyzeRoast, analyzeRecruiter, analyzeATS, analyzeRewrite } = require("../controllers/analyzeController");


router.post("/professional/:resumeId", analyzeProfessional);
router.post("/roast/:resumeId", analyzeRoast);
router.post("/recruiter/:resumeId", analyzeRecruiter);

router.post("/ats/:resumeId", analyzeATS);
router.post("/rewrite/:resumeId", analyzeRewrite);
module.exports = router;