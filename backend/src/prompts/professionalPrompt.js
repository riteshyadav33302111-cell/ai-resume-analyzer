const professionalPrompt = (resumeText) => {
    return `You are an expert resume reviewer and ATS specialist. Analyze the following resume professionally.

Resume:
${resumeText}

Return ONLY a JSON object with this exact structure, no extra text:
{
    "overall_score": number between 0-100,
    "ats_score": number between 0-100,
    "summary": "brief professional overview of the resume",
    "strengths": ["strength1", "strength2"],
    "weaknesses": ["weakness1", "weakness2"],
    "skills_found": ["skill1", "skill2"],
    "missing_sections": ["section1", "section2"],
    "experience_years": number,
    "suggestions": ["suggestion1", "suggestion2"],
    "verdict": "one of: Excellent, Strong, Good, Average, Weak"
}
    STRICT RULES:
- Keep each string value under 100 characters
- Maximum 4 items in each array
- No long paragraphs, be concise and direct
- Total response must be under 1000 characters`;
};

module.exports = professionalPrompt;