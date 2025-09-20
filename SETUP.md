# NoteForge Setup Instructions

## AI Integration Setup

### 1. Gemini AI API Key

To enable AI-powered note and flashcard generation, you need to set up a Gemini API key:

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Create a `.env.local` file in the project root with:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

### 2. YouTube Transcript API

The app uses the [youtube-transcript-api](https://pypi.org/project/youtube-transcript-api/) Python library for fetching YouTube transcripts. Currently, we're using mock data, but for production you would:

1. Set up a Python service that uses the youtube-transcript-api
2. Call that service from the Next.js API routes
3. Or use a Node.js equivalent library

### 3. PDF Text Extraction

For PDF processing, you would need to install a PDF parsing library:

```bash
npm install pdf-parse
# or
npm install pdfjs-dist
```

## Features

### ✅ Currently Working
- Beautiful UI with glassmorphism design
- Workspace with Notes Studio and Flashcards tabs
- AI prompt customization
- Mock AI generation (works without API keys)
- Responsive design
- Interactive components

### 🔄 With API Keys
- Real AI-powered note generation using Gemini
- Custom AI prompts for personalized content
- Automatic flashcard generation
- YouTube transcript processing
- PDF text extraction

## Usage

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open http://localhost:3000**

3. **Create a project:**
   - Enter a YouTube URL or upload a PDF
   - Click "Create Project"

4. **Generate content:**
   - Use the AI prompt in the sidebar to customize generation
   - Click "Generate Notes" or "Generate Notes + Flashcards"
   - Switch between different note formats (Bulleted, Cornell, Outline, Q&A)

5. **Study with flashcards:**
   - Switch to the Flashcards tab
   - Click "Study Mode" for interactive study sessions

## API Routes

- `/api/youtube/transcript` - Fetch YouTube transcripts
- `/api/ai/generate` - Generate notes and flashcards using Gemini AI
- `/api/pdf/extract` - Extract text from PDF files

## Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **AI:** Google Gemini API
- **YouTube:** youtube-transcript-api (Python)
- **PDF:** pdf-parse or pdfjs-dist
- **UI:** shadcn/ui, Lucide React icons
- **State:** React hooks (useState, useEffect)

## Development

The app is designed to work with or without API keys:
- **Without API keys:** Uses mock data for demonstration
- **With API keys:** Full AI-powered functionality

This makes it easy to develop and test the UI while setting up the AI integration separately.
