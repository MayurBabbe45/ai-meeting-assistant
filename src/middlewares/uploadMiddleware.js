const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 1. Ensure the uploads directory exists for local development
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 2. Configure Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Save files to the uploads directory
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Create a unique filename: timestamp-originalName
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});

// 3. File Filter: Smarter MIME type checking
const fileFilter = (req, file, cb) => {
  // Added common alternative MIME types that Postman/browsers sometimes send
  const allowedMimeTypes = [
    'audio/wav', 
    'audio/x-wav', 
    'audio/wave',
    'audio/mpeg', 
    'audio/mp3', 
    'audio/webm', 
    'audio/ogg',
    'application/octet-stream' // Postman often defaults to this for unknown files
  ];

  // We also check the file extension as a fallback
  const extension = path.extname(file.originalname).toLowerCase();
  const allowedExtensions = ['.wav', '.mp3', '.webm', '.ogg'];

  if (allowedMimeTypes.includes(file.mimetype) || allowedExtensions.includes(extension)) {
    cb(null, true); // Accept the file
  } else {
    // Log what Postman actually sent so we can debug if it fails again
    console.error(`[Multer Error] Rejected file: ${file.originalname} | MIME type sent: ${file.mimetype}`);
    cb(new Error(`Invalid file type. Received: ${file.mimetype}`), false);
  }
};

// 4. Initialize Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB max file size (adjust as needed for 3-hour meetings)
  },
});

module.exports = upload;