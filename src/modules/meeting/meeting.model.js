const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A meeting must have a title'],
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    durationMinutes: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['scheduled', 'recording', 'processing', 'completed', 'failed'],
      default: 'processing',
    },
    // The raw data
    audioFileUrl: {
      type: String, // URL to the Google Cloud Storage bucket
    },
    rawTranscript: {
      type: String, // The massive block of text from Speech-to-Text
    },
    // The AI-Generated Insights
    aiSummary: {
      type: String,
    },
    keyDecisions: [
      {
        type: String,
      },
    ],
    actionItems: [
      {
        task: { type: String, required: true },
        assignee: { type: String, default: 'Unassigned' },
        isCompleted: { type: Boolean, default: false },
      },
    ],
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

module.exports = mongoose.model('Meeting', meetingSchema);