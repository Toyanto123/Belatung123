const express = require('express');
const app = express();
app.use(express.json());

app.post('/webhook', async (req, res) => {
    const userMessage = req.body.message || '';
    
    try {
        const apiResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer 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'
            },
            body: JSON.stringify({
                model: 'openai/gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'Kamu adalah asisten WhatsApp yang ramah dan singkat.' },
                    { role: 'user', content: userMessage }
                ],
                max_tokens: 150
            })
        });
        
        const apiData = await apiResponse.json();
        const replyText = apiData.choices[0].message.content;
        res.json({ reply: replyText });
        
    } catch (error) {
        res.json({ reply: 'Error: ' + error.message });
    }
});

app.get('/', (req, res) => {
    res.send('Bot aktif!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server jalan di port ${port}`);
});
