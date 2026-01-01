# Pollyglot Backend

A Cloudflare Workers API for translating text using OpenAI's GPT-4.1-nano model.

## Features

- Free translation using OpenAI's GPT-4.1-nano-2025-04-14 model
- Supports translation to any language
- Returns romanization for non-Latin scripts
- Deployed on Cloudflare Workers for global, free hosting

## API Usage

### Endpoint

```
POST https://pollyglot.your-subdomain.workers.dev
```

### Request Body

```json
{
	"targetLanguage": "Spanish",
	"userMessage": "Hello, how are you?"
}
```

### Response

```json
{
	"translation": "Hola, ¿cómo estás?"
}
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set your OpenAI API key as a Cloudflare secret:

```bash
wrangler secret put OPENAI_API_KEY
```

3. Deploy to Cloudflare Workers:

```bash
npm run deploy
```

## Development

Run locally:

```bash
npm run dev
```

## Cost

This API uses OpenAI's GPT-4.1-nano model which is free for translation tasks. Cloudflare Workers also provides a generous free tier:

- 100,000 requests per day
- 10ms CPU time per request
- No egress fees

## Notes

- The API only accepts POST requests
- Both `targetLanguage` and `userMessage` fields are required
- The model is optimized for translation tasks
- Responses are kept concise with just the translation
