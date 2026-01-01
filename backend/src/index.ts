import OpenAI from 'openai';

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext) {
		// Handle CORS preflight requests
		if (request.method === 'OPTIONS') {
			return new Response(null, {
				headers: {
					'Access-Control-Allow-Origin': '*',
					'Access-Control-Allow-Methods': 'POST, OPTIONS',
					'Access-Control-Allow-Headers': 'Content-Type',
				},
			});
		}

		// Only accept POST requests
		if (request.method !== 'POST') {
			return new Response(JSON.stringify({ error: 'Method not allowed' }), {
				status: 405,
				headers: {
					'Content-Type': 'application/json',
					'Access-Control-Allow-Origin': '*',
				},
			});
		}

		const openai = new OpenAI({
			apiKey: env.OPENAI_API_KEY,
			baseURL: env.AI_GATEWAY_BASE_URL,
			defaultHeaders: {
				'cf-aig-authorization': `Bearer ${env.CF_TOKEN}`,
			},
		});

		try {
			// Parse request body
			const { targetLanguage, userMessage } = (await request.json()) as { targetLanguage: string; userMessage: string };

			if (!targetLanguage || !userMessage) {
				return new Response(JSON.stringify({ error: 'targetLanguage and userMessage are required' }), {
					status: 400,
					headers: {
						'Content-Type': 'application/json',
						'Access-Control-Allow-Origin': '*',
					},
				});
			}

			const chatCompletion = await openai.chat.completions.create({
				model: 'gpt-4.1-nano-2025-04-14',
				messages: [
					{
						role: 'system',
						content: `You are a professional translator. Translate the following English text to ${targetLanguage}. Provide only the translation without any additional text or explanations. For non-Latin scripts, include the romanization in parentheses. Keep the translation natural and accurate.`,
					},
					{
						role: 'user',
						content: userMessage,
					},
				],
				temperature: 0.3,
				presence_penalty: 0,
				frequency_penalty: 0,
				max_tokens: 500,
			});
			const translation = chatCompletion.choices[0].message.content;

			return new Response(JSON.stringify({ translation }), {
				headers: {
					'Content-Type': 'application/json',
					'Access-Control-Allow-Origin': '*',
				},
			});
		} catch (e) {
			const message = e instanceof Error ? e.message : String(e);
			return new Response(JSON.stringify({ error: message }), {
				status: 500,
				headers: {
					'Content-Type': 'application/json',
					'Access-Control-Allow-Origin': '*',
				},
			});
		}
	},
};
