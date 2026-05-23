# OpenRouter Chat

A TypeScript CLI app for chatting with OpenRouter models.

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

```bash
npx tsx chat.ts
```

Type your message and press Enter. The assistant responds with streaming text.

Type `exit` to quit.

## Change Model

Edit `chat.ts` and change the model string:

```typescript
model: 'openrouter/free'
```

Example models:
- `google/gemini-3.1-flash-lite`
- `openai/gpt-chat-latest`
- `~anthropic/claude-sonnet-latest`
- `baidu/cobuddy:free`
