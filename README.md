# AI SDK In-Class Exercise

## Goal
Complete a simple StudyMate AI chatbot using Next.js, Vercel AI SDK, and Google Gemini.

## Requirements
- Node.js 22+
- VS Code
- Git
- Gemini API key

## Steps
### 1. Clone the project

```bash
git clone https://github.com/prabeshchhetri/ai-sdk-in-class-exercise.git
cd ai-sdk-in-class-exercise
code .


### 2. Install packages
npm install


### 3. Add the API key
Create .env.local beside package.json:
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here


### 4. Complete the exercise

Open:
app/api/chat/route.ts

Change:
const modelName = '';

to:
const modelName = 'gemini-3.5-flash-lite';

Change:
messages: [],

to:
messages: await convertToModelMessages(messages),


### 5. Run the app
npm run dev

Open:
http://localhost:3000


### 6. Test it
Example = Explain JavaScript arrays in simple words.

### 7. Solution
The completed code is available in the solution branch:
git checkout solution


