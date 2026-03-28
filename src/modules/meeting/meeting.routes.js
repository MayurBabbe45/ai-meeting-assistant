const express = require('express');
const router = express.Router();
const meetingController = require('./meeting.controller');
const upload = require('../../middlewares/uploadMiddleware'); // Import Multer

// POST route: /api/v1/meetings/process
// Notice how `upload.single('audioFile')` sits right in the middle!
router.post(
  '/process', 
  upload.single('audioFile'), 
  meetingController.processLiveMeeting
);

module.exports = router;