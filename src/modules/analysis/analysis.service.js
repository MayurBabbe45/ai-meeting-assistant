const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize the Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Sends the transcript to Gemini to extract summary, decisions, and action items.
 * @param {string} transcript - The full text transcript of the meeting.
 * @returns {Promise<Object>} - A structured JSON object with the insights.
 */
const analyzeTranscript = async (transcript) => {
    try {
        console.log('Starting Gemini analysis...');
        
        
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        // This prompt enforces that Gemini returns a strict JSON structure
        const prompt = `
        You are an expert executive assistant. Analyze the following meeting transcript and extract the key information.
        
        You MUST return your response as a valid, parsable JSON object with the exact following structure:
        {
          "aiSummary": "A 2-3 sentence overview of the meeting's main purpose and outcome.",
          "keyDecisions": ["Decision 1", "Decision 2"],
          "actionItems": [
            { "task": "What needs to be done", "assignee": "Who is doing it (or 'Unassigned' if not mentioned)", "isCompleted": false }
          ]
        }

        Do not include markdown formatting like \`\`\`json. Just return the raw JSON string.

        Transcript:
        """
        ${transcript}
        """
        `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        
        // Parse the string into a real JavaScript object
        const structuredData = JSON.parse(responseText.trim());
        console.log('Gemini analysis complete!');
        
        return structuredData;

    } catch (error) {
        console.error('Gemini Analysis Error:', error.message);
        throw new Error('Failed to analyze the transcript');
    }
};

module.exports = {
    analyzeTranscript,
};