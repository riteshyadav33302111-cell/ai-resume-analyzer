const rewritePrompt = (resumeText) => {
    return `You are an expert resume writer. Your job is to improve the resume content without inventing any new achievements, technologies, companies, or experience. Only rewrite and enhance what already exists.

Resume:
${resumeText}

Strict Rules:
- Do NOT add fake metrics or numbers that don't exist
- Do NOT invent new technologies or skills
- Do NOT add companies or roles that don't exist
- ONLY improve the language, clarity, and impact of existing content

Return ONLY a JSON object with this exact structure, no extra text:
{
    "improved_summary": "rewritten professional summary",
    "improved_projects": [
        {
            "original": "original project description",
            "improved": "improved project description"
        }
    ],
    "improved_experience": [
        {
            "original": "original experience bullet",
            "improved": "improved experience bullet"
        }
    ],
    "improved_bullets": [
        {
            "original": "original bullet point",
            "improved": "improved bullet point"
        }
    ],
    "action_verbs_used": ["verb1", "verb2"],
    "suggestions": ["suggestion1", "suggestion2"]
}
    STRICT RULES:
- Keep each string value under 100 characters
- Maximum 4 items in each array
- No long paragraphs, be concise and direct
- Total response must be under 1000 characters`;
};

module.exports = rewritePrompt;