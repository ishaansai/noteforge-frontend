# NoteForge - Frontend Only

A beautiful, AI-powered study notes application built with Next.js and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✨ Features

- **Beautiful UI** with glassmorphism design
- **YouTube URL input** with validation
- **PDF upload** (drag & drop)
- **AI-powered note generation** (mock data)
- **Multiple note formats**: Bulleted, Cornell, Outline, Q&A
- **Flashcard generation** with study mode
- **Responsive design** for all devices
- **Custom AI prompts** for personalized content

## 🎯 How to Use

1. **Enter YouTube URL** or **Upload PDF**
2. **Click "Create Project"**
3. **Use AI prompt** to customize generation
4. **Generate notes and flashcards**
5. **Study with interactive flashcards**

## 🛠️ Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Mock AI** - Simulated AI responses

## 📁 Project Structure

```
├── app/
│   ├── page.tsx              # Home page
│   ├── workspace/[id]/       # Workspace pages
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # Reusable UI components
│   └── layout/               # Layout components
└── lib/
    └── utils.ts              # Utility functions
```

## 🔧 For Backend Integration

This frontend is ready for backend integration:

- **API Routes**: Ready for `/api/ai/generate`, `/api/youtube/transcript`, `/api/pdf/extract`
- **State Management**: Uses React hooks (easily upgradeable to Zustand/Redux)
- **Mock Data**: All AI responses are mocked and ready to be replaced with real API calls

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` for theme customization
- **Components**: All components are in `/components` folder
- **Styling**: Uses Tailwind CSS classes throughout

## 📱 Responsive Design

- **Mobile-first** approach
- **Tablet optimized** layouts
- **Desktop enhanced** features

## 🚀 Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

Perfect for deployment on Vercel, Netlify, or any static hosting platform.

---

**Ready for your backend team to integrate with real AI APIs!** 🎉
