import express from 'express';
import multer from 'multer';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// Serve static files from the frontend
app.use(express.static('./'));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Initialize Google Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function fileToGenerativePart(filePath, mimeType) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(filePath)).toString("base64"),
      mimeType
    },
  };
}

app.post('/api/generate', upload.array('media', 5), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const { action } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    let prompt = "";
    switch (action) {
      case 'story':
        prompt = "Write a creative and engaging story based on this media. Imagine the narrative behind the scene.";
        break;
      case 'caption':
        prompt = "Write a catchy social media caption for this media. Include relevant emojis and hashtags.";
        break;
      case 'tags':
        prompt = "Generate a comma-separated list of highly relevant tags and keywords for this media.";
        break;
      case 'analyze':
        prompt = "Perform a deep analysis of this media. Describe the main subjects, colors, lighting, emotions conveyed, and any text present in detail.";
        break;
      default:
        prompt = "Describe this media in detail.";
    }

    const mediaParts = req.files.map(file => fileToGenerativePart(file.path, file.mimetype));
    
    console.log(`Processing ${action} for ${req.files.length} file(s)`);
    const result = await model.generateContent([prompt, ...mediaParts]);
    const response = await result.response;
    const text = response.text();

    // Clean up uploaded files
    req.files.forEach(file => fs.unlinkSync(file.path));

    res.json({ result: text });
  } catch (error) {
    console.error('Error generating content:', error);
    
    // Clean up files on error
    if (req.files) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
      });
    }
    
    res.status(500).json({ error: 'Failed to generate content. Make sure you set a valid GEMINI_API_KEY in the .env file.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log(`Remember to set your GEMINI_API_KEY in the .env file!`);
});
