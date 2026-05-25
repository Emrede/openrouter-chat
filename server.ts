import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { OpenRouter } from '@openrouter/sdk';

const app = express();
const PORT = 3000;

// Initialize OpenRouter client
const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());

// Chat endpoint - accepts messages array and streams response
app.post('/api/chat', async (req, res) => {
  const { messages, model = 'openrouter/free' } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'messages array is required' });
    return;
  }

  // Set headers for streaming
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Transfer-Encoding', 'chunked');
  res.setHeader('Cache-Control', 'no-cache');

  try {
    const stream = await client.chat.send({
      chatRequest: {
        model,
        messages,
        stream: true,
      },
    });

    // Stream chunks back to client
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) {
        res.write(delta);
      }
    }
    res.end();
  } catch (error) {
    console.error('OpenRouter error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to get response from OpenRouter' });
    } else {
      res.end();
    }
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
