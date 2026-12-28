// pages/api/process-prescription.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'No text provided' });
    }

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
    }
    const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;

    // Create a prompt for medication extraction
    const prompt = `
      Extract medication information from the following prescription text. 
      Return a JSON object with this structure:
      {
        "prescriber": "prescriber name",
        "date": "prescription date",
        "medicines": [
          {
            "name": "medicine name",
            "dosage": "dosage information",
            "frequency": "how often to take",
            "quantity": "quantity prescribed",
            "refills": "number of refills"
          }
        ]
      }
      
      If any information is not available, use "Unknown" as the value.
      
      Prescription text: ${text}
    `;

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Extract the response text
    const responseText = data.candidates[0].content.parts[0].text;
    
    // Try to parse the JSON response from Gemini
    try {
      // The response might be wrapped in markdown code blocks
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      const extractedData = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(responseText);
      
      return res.status(200).json(extractedData);
    } catch (parseError) {
      console.error('Error parsing Gemini response:', parseError);
      return res.status(500).json({ error: 'Failed to parse medication information' });
    }
  } catch (error) {
    console.error('Error processing prescription:', error);
    return res.status(500).json({ error: error.message || 'Failed to process prescription' });
  }
}