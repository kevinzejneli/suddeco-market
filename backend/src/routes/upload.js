const { Router } = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const router = Router();

const uploadsDir = path.join(__dirname, '..', '..', 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer 2.x configuration
const upload = multer({
  dest: uploadsDir,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Allowed file types
const allowedTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
  'image/vnd.dwg'
];

// Helper to validate and rename file
const processFile = (file) => {
  if (!allowedTypes.includes(file.mimetype) && !file.originalname.endsWith('.dwg')) {
    // Delete the temp file
    fs.unlinkSync(file.path);
    return null;
  }

  // Rename file with proper extension
  const ext = path.extname(file.originalname);
  const newFilename = `${uuidv4()}${ext}`;
  const newPath = path.join(uploadsDir, newFilename);

  fs.renameSync(file.path, newPath);

  return {
    filename: newFilename,
    originalname: file.originalname,
    mimetype: file.mimetype,
    size: file.size
  };
};

// Upload single file
router.post('/', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const processedFile = processFile(req.file);

    if (!processedFile) {
      return res.status(400).json({ error: 'Invalid file type' });
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrl = `${baseUrl}/uploads/${processedFile.filename}`;

    res.json({ file_url: fileUrl });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

// Upload multiple files
router.post('/multiple', upload.array('files', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrls = [];
    const errors = [];

    for (const file of req.files) {
      const processedFile = processFile(file);

      if (processedFile) {
        fileUrls.push({
          file_url: `${baseUrl}/uploads/${processedFile.filename}`,
          original_name: processedFile.originalname
        });
      } else {
        errors.push(file.originalname);
      }
    }

    if (fileUrls.length === 0) {
      return res.status(400).json({ error: 'No valid files uploaded', invalid_files: errors });
    }

    const response = { files: fileUrls };
    if (errors.length > 0) {
      response.invalid_files = errors;
    }

    res.json(response);
  } catch (error) {
    console.error('Upload multiple error:', error);
    res.status(500).json({ error: 'Failed to upload files' });
  }
});

module.exports = router;
