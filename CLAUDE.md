# OpenRouter CLI Chat App - AI Assistant Guidelines

## Project Context
A CLI-based multi-turn chat application using Node.js, TypeScript, and the OpenRouter SDK.

## Build and Run Commands
- Run the web server: `npm run dev` (starts at http://localhost:3000)
- Run the CLI chat: `npm run chat`
- Install dependencies: `npm install`
- Execution Rule: Do NOT use `tsc` to compile TypeScript files to JavaScript. Always use `tsx` for direct execution.

## Code Style and Conventions
- Paradigm: Use ESM syntax exclusively.
- SDK Usage: Always use named imports for the OpenRouter SDK (`import { OpenRouter } from '@openrouter/sdk'`).
- Language: Keep the codebase strictly in TypeScript.
- Data Handling: Handle streaming chunks safely, always checking for undefined values (e.g., `chunk.choices[0]?.delta?.content`).

## Environment and Configuration
- Auth: Ensure `OPENROUTER_API_KEY` is present in the environment before executing run commands.
- Env File: Variables are loaded via `.env`. Never commit this file.
- Protection: Under no circumstances should you modify, delete, or override the `.claude/settings.local.json` file.

## Architecture
- **Backend**: Express server (`server.ts`) at port 3000
- **Frontend**: Vite + React + Tailwind (`/client`) at port 5173 with proxy to `/api`
- **Streaming**: Backend pipes OpenRouter chunks to frontend via chunked transfer

## Current Status
- Full-stack chat application complete
- Backend: POST `/api/chat` streams responses
- Frontend: Real-time streaming chat UI at http://localhost:5173
- Both servers must be running for full app to work