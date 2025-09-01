const express = require('express');
const { upload, handleUploadError } = require('../middleware/upload');
const auth = require('../middleware/auth');
const router = express.Router();

// POST /upload - Upload file
router.post('/', auth, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Construct the file URL
    const fileUrl = `/uploads/${req.file.filename}`;

    res.json({
      message: 'File uploaded successfully',
      file: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype,
        url: fileUrl
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Error handling middleware for upload routes
router.use(handleUploadError);

module.exports = router;