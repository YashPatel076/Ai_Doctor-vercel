// api/check-symptoms.js
import { GoogleGenAI } from '@google/genai';

// API Key ko secure Environment Variable se load karna
const apiKey = process.env.GEMINI_API_KEY; 
const ai = new GoogleGenAI({ apiKey });

// System Instruction for Gemini
const SYSTEM_INSTRUCTION = `
Aap ek advanced AI Health Assistant hain. Aapka jawab Hinglish mein hona chahiye. Jab user symptoms bataye: 
1. *Possible Ailments (Sambhavit Beemariyan):* 3 se 4 sambhavit beemariyan batayein.
2. *Next Steps/Advice:* General advice dein (aaram, paani, etc.).
3. *🚨 DISCLAIMER (Anivaarya Chetawani):* HAMESHA BOLD mein yeh warning dein: "🚨 KRIPYA TURANT DOCTOR SE SALAH LEIN. YEH SIRF JANKARI DENE WALA TOOL HAI."
Gharelu nuskhe ya specific dawaiyan mat batana.
`;

// Serverless function ka main handler
export default async function (req, res) {
    if (req.method !== 'POST') {
        // Sirf POST requests allowed
        return res.status(405).send('Method Not Allowed');
    }

    const { symptoms } = req.body;

    if (!symptoms) {
        return res.status(400).json({ error: "Kripya symptoms daalein." });
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: symptoms,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            },
        });

        // Jawab wapas frontend ko bhej dena
        res.status(200).json({ result: response.text });

    } catch (error) {
        console.error("Gemini API Error:", error);
        res.status(500).json({ error: "Internal Server Error during AI processing." });
    }
}