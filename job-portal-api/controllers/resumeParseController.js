const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const extractTextFromPDF = async (filePath) => {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return data.text;
};

const extractTextFromDOCX = async (filePath) => {
  const buffer = fs.readFileSync(filePath);
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
};

// Mock parser logic
const parseTextForDetails = (text) => {
  return {
    name: (text.match(/Name[:\s]+([A-Za-z\s]+)/i) || [])[1] || 'Unknown',
    email: (text.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i) || [])[0] || '',
    skills: (text.match(/Skills[:\s]+([A-Za-z,\s]+)/i) || [])[1]?.split(',').map(s => s.trim()) || [],
    experience: (text.match(/Experience[:\s]+([\s\S]+?)\n/i) || [])[1] || ''
  };
};

const parseResume = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const ext = path.extname(file.originalname).toLowerCase();
    let text = '';

    if (ext === '.pdf') {
      text = await extractTextFromPDF(file.path);
    } else if (ext === '.docx') {
      text = await extractTextFromDOCX(file.path);
    } else {
      return res.status(400).json({ error: 'Unsupported file type' });
    }

    const parsedData = parseTextForDetails(text);
    res.status(200).json({
      message: 'Resume parsed successfully',
      parsedProfile: parsedData,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to parse resume' });
  }
};

module.exports = { parseResume };
