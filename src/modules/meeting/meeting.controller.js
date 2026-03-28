const meetingService = require('./meeting.service');
const transcriptionService = require('../transcription/transcription.service');
const analysisService = require('../analysis/analysis.service');
const fs = require('fs'); // To clean up the local file after processing

const processLiveMeeting = async (req, res, next) => {
  let meetingRecord;

  try {
    // 1. Validation: Did Multer actually catch a file?
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Audio file is required.' });
    }

    const meetingTitle = req.body?.title || 'Automated Bot Meeting';
    console.log(`[1/4] Received file: ${req.file.filename}`);

    // 2. State Management: Create the initial database entry
    // We set status to 'processing' so your frontend can show a loading spinner
    meetingRecord = await meetingService.createMeeting({
      title: meetingTitle,
      status: 'processing',
    });
    console.log(`[2/4] Database record created. ID: ${meetingRecord._id}`);

    // 3. The Ears: Send to Groq for Whisper transcription
    const rawTranscript = await transcriptionService.transcribeAudio(req.file.path);
    console.log(`[3/4] Groq transcription complete. Length: ${rawTranscript.length} chars.`);

    // 4. The Brain: Send to Gemini for structured analysis
    const aiInsights = await analysisService.analyzeTranscript(rawTranscript);
    console.log(`[4/4] Gemini analysis complete.`);

    // 5. Finalize: Update the database with the AI results
    meetingRecord.rawTranscript = rawTranscript;
    meetingRecord.aiSummary = aiInsights.aiSummary;
    meetingRecord.keyDecisions = aiInsights.keyDecisions;
    meetingRecord.actionItems = aiInsights.actionItems;
    meetingRecord.status = 'completed'; // Update state to finished
    
    await meetingRecord.save();

    // 6. Cleanup: Delete the local file to save disk space
    fs.unlinkSync(req.file.path);

    // Send the final structured data back to the client
    res.status(200).json({
      success: true,
      message: 'Meeting processed successfully!',
      data: meetingRecord
    });

  } catch (error) {
    console.error('Pipeline Error:', error.message);
    
    // Graceful Failure: If the AI fails, update the DB so the user isn't stuck loading forever
    if (meetingRecord) {
      meetingRecord.status = 'failed';
      await meetingRecord.save();
    }
    
    // Optional: Ensure the file is deleted even if the process fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    next(error);
  }
};

module.exports = {
  processLiveMeeting,
};