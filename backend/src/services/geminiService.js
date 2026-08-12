const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });


// now this will take prompt as a parameter for different desire according to user

const analyzeResume = async (prompt) => {
    try {
        const result = await model.generateContent(prompt);
        const response = result.response.text();
        const cleaned = response.replace(/```json|```/g, "").trim();
        return JSON.parse(cleaned);
    } catch (error) {
        throw new Error("Gemini API error: " + error.message);
    }
};

module.exports = { analyzeResume };