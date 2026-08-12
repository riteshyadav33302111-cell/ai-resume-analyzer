const atsPrompt = (resumeText) => {
    return `You are an ATS (Applicant Tracking System) expert. Analyze this resume for ATS compatibility and return a detailed report.

Resume:
${resumeText}

Return ONLY a JSON object with this exact structure, no extra text:
{
    "ats_score": number between 0-100,
    "keywords_found": ["keyword1", "keyword2"],
    "missing_keywords": ["keyword1", "keyword2"],
    "formatting_issues": ["issue1", "issue2"],
    "sections_detected": ["section1", "section2"],
    "sections_missing": ["section1", "section2"],
    "keyword_relevance": "High / Medium / Low",
    "potential_ats_problems": ["problem1", "problem2"],
    "suggestions": ["suggestion1", "suggestion2"],
    "verdict": "ATS Friendly / Needs Improvement / ATS Unfriendly"
}
    STRICT RULES:
- Keep each string value under 100 characters
- Maximum 4 items in each array
- No long paragraphs, be concise and direct
- Total response must be under 1000 characters`;
};

module.exports = atsPrompt;