const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Allows large base64 image uploads

// KEEP YOUR KEYS SECURELY ON THE SERVER
const ANTHROPIC_API_KEY = "YOUR_ACTUAL_CLAUDE_API_KEY";
const GOOGLE_API_KEY = "AIzaSyAlACZCO4yJHFGYwWJS6pwbjdpqQCXFVbA";
const GOOGLE_CX = "66e513b5a615b4264";

// 1. Claude Proxy Route
app.post('/api/claude', async (req, res) => {
    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': ANTHROPIC_API_KEY,
                'anthropic-version': '2023-06-01' // Required Anthropic Header
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Google Image Proxy Route
app.get('/api/google-image', async (req, res) => {
    const { q } = req.query;
    const apiUrl = `https://www.googleapis.com/customsearch/v1?key=${GOOGLE_API_KEY}&cx=${GOOGLE_CX}&searchType=image&q=${encodeURIComponent(q)}&num=5&imgType=photo&safe=active`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));