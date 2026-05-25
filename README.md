# OpenRouter Chat

A full-stack chat application using OpenRouter API with streaming responses.

## Setup

```bash
npm install
```

Create a `.env` file with your OpenRouter API key:

```
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

Get your API key at: https://openrouter.ai/settings/keys

## Run

### Backend Server (port 3000)

```bash
npm run dev
```

### Frontend (port 5173)

```bash
cd client && npm run dev
```

Then open http://localhost:5173 in your browser.

### CLI Chat

```bash
npm run chat
```

## Architecture

- **Backend**: Express server (`server.ts`) at port 3000
- **Frontend**: Vite + React + Tailwind (`/client`) at port 5173
- Streaming responses via chunked transfer

## Change Model

Edit `server.ts` and change the model string:

```typescript
model: 'openrouter/free'
```

Example models:
- `google/gemini-3.1-flash-lite`
- `openai/gpt-chat-latest`
- `~anthropic/claude-sonnet-latest`
- `baidu/cobuddy:free`