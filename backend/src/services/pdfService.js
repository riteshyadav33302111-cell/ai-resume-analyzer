const { PDFParse } = require("pdf-parse");
const fs = require("fs");

const cleanText = (text) => {
    return text
        .replace(/--\s*\d+\s*of\s*\d+\s*--/gi, "")
        .replace(/\f/g, "")                          
        .replace(/\r\n/g, "\n")                   
        .replace(/\n{3,}/g, "\n\n")                  
        .replace(/[ \t]{2,}/g, " ")                  
        .trim();   // this function clear text like remove   symbols                               
};


const extractTextFromPDF = async (filePath) => {
    const dataBuffer = fs.readFileSync(filePath);

    const parser = new PDFParse({
        data: dataBuffer
    });

    const result = await parser.getText();

    await parser.destroy();

    const cleanedText = cleanText(result.text);
    fs.unlinkSync(filePath); // this will delete the file .. filepath is path of the file which was uploaded
    return cleanedText;
};

module.exports = { extractTextFromPDF };