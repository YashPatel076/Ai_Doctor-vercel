// public/script.js

// Serverless function ka URL
const SERVER_ENDPOINT = "/api/check-symptoms"; 

async function checkSymptoms() {
    const symptoms = document.getElementById('symptomInput').value.trim();
    const outputDiv = document.getElementById('output');

    if (symptoms === "") {
        outputDiv.innerHTML = '<p style="color: red;">Kripya koi lakshan daalein.</p>';
        return;
    }

    outputDiv.innerHTML = '<p>AI aapke lakshanon ko analyze kar raha hai... (Vercel Serverless Function se request)</p>';

    try {
        const response = await fetch(SERVER_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ symptoms: symptoms }) 
        });

        const data = await response.json();

        if (response.ok) {
            outputDiv.innerHTML = data.result;
        } else {
            // Agar API Key ya Gemini mein error ho
            outputDiv.innerHTML = <p style="color: red;">Error: ${data.error || 'AI Server se jawab nahi mila. Vercel logs check karein.'}</p>;
        }

    } catch (error) {
        outputDiv.innerHTML = '<p style="color: red;">Network Error: Deploy hone ke baad test karein.</p>';
    }
}