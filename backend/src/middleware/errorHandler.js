const errorHandler = (err, req, res, next) => {
    console.error(err.message);

    // Multer errors
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
            success: false,
            message: "File too large. Maximum size is 5MB."
        });
    }

    if (err.message === "Only PDF files are allowed") {
        return res.status(400).json({
            success: false,
            message: "Invalid file type. Only PDF files are allowed."
        });
    }

    // PDF errors
    if (err.message.includes("empty or scanned")) {
        return res.status(422).json({
            success: false,
            message: err.message
        });
    }

    // Gemini errors
    if (err.message.includes("Gemini API error")) {
        return res.status(500).json({
            success: false,
            message: "AI analysis failed. Please try again."
        });
    }

    // Database errors
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid ID format."
        });
    }

    // Default error
    res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
};

module.exports = errorHandler;