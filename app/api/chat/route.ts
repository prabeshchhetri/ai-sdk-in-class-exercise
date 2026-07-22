import { google } from '@ai-sdk/google';
import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from 'ai';

export const maxDuration = 30;

export async function POST(request: Request) {
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return Response.json(
      {
        error:
          'Google Gemini API key is missing. Add it to .env.local.',
      },
      {
        status: 500,
      },
    );
  }

  const body = (await request.json()) as {
    messages: UIMessage[];
  };

  const messages = body.messages;

  // TODO 1:
  // Replace the empty value with the Gemini model name.
  const modelName = '';

  const result = streamText({
    model: google(modelName),

    // TODO 2:
    // Replace the empty array with converted chat messages.
    messages: [],
  });

  return result.toUIMessageStreamResponse();
}