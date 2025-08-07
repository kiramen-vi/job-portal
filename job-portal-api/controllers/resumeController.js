const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Set up storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = './uploads/resumes';
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

// File filter for PDF & DOCX
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['.pdf', '.docx'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF and DOCX files are allowed!'), false);
  }
};

const upload = multer({ storage, fileFilter }).single('resume');

// Upload resume handler
const uploadResume = (req, res) => {
  upload(req, res, function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.status(200).json({
      message: 'Resume uploaded successfully',
      filePath: `/uploads/resumes/${req.file.filename}`,
    });
  });
};

module.exports = {
  uploadResume
};



const getResumeByUserId = asyncHandler(async (req, res) => {
  const userId = req.params.userId;
  const uploadsDir = path.join(__dirname, '..', 'uploads', 'resumes');

  const files = fs.readdirSync(uploadsDir);
  const resumeFile = files.find(file => file.startsWith(userId));

  if (!resumeFile) {
    res.status(404);
    throw new Error('Resume not found');
  }

  const resumeUrl = `${req.protocol}://${req.get('host')}/uploads/resumes/${resumeFile}`;
  res.status(200).json({ resumeUrl });
});

module.exports = {
  getResumeByUserId,
};



const deleteResume = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const resume = await Resume.findOne({ user: userId });

  if (!resume) {
    res.status(404);
    throw new Error('Resume not found');
  }

  // Delete file from storage (local filesystem)
  const filePath = path.join(__dirname, '..', 'uploads', resume.filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  await resume.deleteOne();

  res.status(200).json({ message: 'Resume deleted successfully' });
});

module.exports = { deleteResume };



const parseResumeData = (text) => {
  return {
    name: "naveen",
    email: "naveen@example.com",
    phone: "+1234567890",
    skills: ["JavaScript", "Node.js", "React"],
    experience: "3 years at ABC Corp",
    education: "B.Tech in Computer Science"
  };
};

exports.parseResume = async (req, res) => {
  try {
    const userId = req.params.userId;
    const resumePath = path.join(__dirname, `../uploads/resumes/${userId}.pdf`);

    // Read resume file
    if (!fs.existsSync(resumePath)) {
      return res.status(404).json({ message: 'Resume not found for this user' });
    }

    const resumeText = fs.readFileSync(resumePath, 'utf-8'); // Mock read
    const parsedData = parseResumeData(resumeText); // Mock parsing

    res.status(200).json({
      message: 'Resume parsed successfully',
      parsedData
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to parse resume', error: err.message });
  }
};