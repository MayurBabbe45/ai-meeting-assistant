const Meeting = require('./meeting.model');

// Create and save a new meeting to the database
const createMeeting = async (meetingData) => {
  const meeting = new Meeting(meetingData);
  return await meeting.save();
};

module.exports = {
  createMeeting,
};