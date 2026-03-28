const fs = require('fs');
const Groq = require('groq-sdk');

// Initialize the Groq client with your API key
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

/**
 * Sends an audio file to Groq's Whisper model for transcription.
 * @param {string} filePath - The local path to the audio file.
 * @returns {Promise<string>} - The transcribed text.
 */
const transcribeAudio = async (filePath) => {
    try {
        console.log(`Starting transcription for: ${filePath}`);
        
        // We use whisper-large-v3, which is the most accurate open-source model currently available
        const transcription = await groq.audio.transcriptions.create({
            file: fs.createReadStream(filePath),
            model: 'whisper-large-v3',
            response_format: 'json',
            language: 'en', // Enforcing English can improve accuracy and speed
            temperature: 0.0, // 0 makes the model more deterministic and accurate for transcribing
        });

        console.log('Transcription successful!');
        return transcription.text;
        
    } catch (error) {
        console.error('Groq Transcription Error:', error.message);
        throw new Error('Failed to transcribe audio file');
    }
};

module.exports = {
    transcribeAudio,
};