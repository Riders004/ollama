import express from 'express';
import ollama from 'ollama';

const app = express();
const PORT = process.env.PORT || 24592; 
const MODEL_NAME = 'qwen2.5-coder:1.5b';

app.use(express.json());

app.post('/api/generate', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ success: false, error: "Prompt is missing." });
    }

    try {
        const response = await ollama.generate({
            model: MODEL_NAME,
            prompt: prompt,
            stream: false
        });

        return res.status(200).json({
            success: true,
            response: response.response
        });

    } catch (error) {
        console.error("API Error:", error);
        return res.status(500).json({
            success: false,
            error: "Execution failed.",
            details: error.message
        });
    }
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: "UP" });
});

app.listen(PORT, () => {
    console.log(`🚀 API Server running on port ${PORT}`);
});
