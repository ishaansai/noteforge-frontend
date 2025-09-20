"use client";

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function WorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  
  const [activeTab, setActiveTab] = useState<'notes' | 'flashcards'>('notes');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [generatedNotes, setGeneratedNotes] = useState('');
  const [generatedFlashcards, setGeneratedFlashcards] = useState<any[]>([]);
  const [noteFormat, setNoteFormat] = useState<'cornell' | 'bulleted' | 'outline' | 'qa'>('bulleted');

  // Mock data
  const isYouTube = projectId.startsWith('youtube-');
  const sourceTitle = isYouTube ? 'Introduction to React Hooks' : 'Advanced JavaScript Concepts';
  const sourceType = isYouTube ? 'YouTube Video' : 'PDF Document';

  // Mock AI generation
  const generateContent = async (format: string, generateFlashcards = false) => {
    setIsGenerating(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock notes based on format
    const mockNotes = {
      bulleted: `# Study Notes from ${sourceType}

• **Introduction**: Key concepts and main topics covered
• **Core Concepts**: Important definitions and explanations  
• **Examples**: Practical applications and use cases
• **Key Takeaways**: Main points to remember
• **Additional Notes**: Supplementary information

*Generated with AI prompt: "${aiPrompt || 'Default generation'}"*`,

      cornell: `# Cornell Notes

## Notes
- Main content and key information
- Important details and explanations
- Examples and applications

## Cues  
- What are the main concepts?
- How do they apply?
- What are the key examples?

## Summary
Brief summary of the main points and their significance.`,

      outline: `# Outline

I. Main Topic
   A. Subtopic 1
      1. Key point
      2. Supporting detail
   B. Subtopic 2
      1. Key point
      2. Supporting detail

II. Secondary Topic
   A. Important concept
   B. Related information`,

      qa: `# Q&A Format

**Q: What is the main topic covered?**
A: The main topic covers key concepts and their applications.

**Q: How are these concepts applied?**
A: These concepts are applied through practical examples and real-world scenarios.

**Q: What are the key takeaways?**
A: The key takeaways include important principles and their significance.`
    };

    const mockFlashcards = [
      {
        front: "What is the main topic of this content?",
        back: "The main topic covers key concepts and their practical applications."
      },
      {
        front: "What are the key principles discussed?",
        back: "The key principles include fundamental concepts and their real-world applications."
      },
      {
        front: "How can this knowledge be applied?",
        back: "This knowledge can be applied through practical examples and case studies."
      },
      {
        front: "What are the main benefits?",
        back: "The main benefits include improved understanding and practical skills."
      },
      {
        front: "What should be remembered?",
        back: "Key concepts, practical applications, and important examples should be remembered."
      }
    ];

    setGeneratedNotes(mockNotes[format as keyof typeof mockNotes] || mockNotes.bulleted);
    
    if (generateFlashcards) {
      setGeneratedFlashcards(mockFlashcards);
    }
    
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4 mx-auto">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => router.push('/')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm">
                N
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                NoteForge
              </span>
            </button>
          </div>
          <div className="flex-1 max-w-md mx-8">
            <div className="text-center">
              <h1 className="font-semibold text-gray-900 truncate">{sourceTitle}</h1>
              <p className="text-sm text-gray-500">{sourceType}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </button>
            <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </button>
            <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <div className={`w-80 bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${sidebarCollapsed ? 'w-0 overflow-hidden' : 'w-80'}`}>
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Project Tools</h2>
              <button 
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"></path>
                </svg>
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-4 space-y-4">
            {/* Source Card */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">Source Material</h3>
              <div className="flex items-center gap-2 mb-2">
                {isYouTube ? (
                  <svg className="h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                  </svg>
                ) : (
                  <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                )}
                <span className="text-sm text-gray-600">{sourceType}</span>
              </div>
              <p className="text-sm text-gray-500 truncate">{sourceTitle}</p>
            </div>

            {/* AI Prompt */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AI Prompt
              </label>
              <textarea
                placeholder="Customize how AI generates your notes... (e.g., 'Focus on key concepts', 'Include examples', 'Make it beginner-friendly')"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
              />
              <div className="mt-2 space-y-2">
                <button 
                  onClick={() => generateContent('bulleted', false)}
                  disabled={isGenerating}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                >
                  {isGenerating ? 'Generating...' : 'Generate Notes'}
                </button>
                <button 
                  onClick={() => generateContent('bulleted', true)}
                  disabled={isGenerating}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                >
                  {isGenerating ? 'Generating...' : 'Generate Notes + Flashcards'}
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                Export Project
              </button>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                Save Snapshot
              </button>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Tab Navigation */}
          <div className="bg-white border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'notes'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                📝 Notes Studio
              </button>
              <button
                onClick={() => setActiveTab('flashcards')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'flashcards'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                🃏 Flashcards
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-auto">
            {activeTab === 'notes' ? (
              <NotesStudio 
                noteFormat={noteFormat}
                setNoteFormat={setNoteFormat}
                isGenerating={isGenerating}
                generateContent={generateContent}
                generatedNotes={generatedNotes}
              />
            ) : (
              <FlashcardsStudio 
                generatedFlashcards={generatedFlashcards}
                isGenerating={isGenerating}
                generateContent={generateContent}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Notes Studio Component
interface NotesStudioProps {
  noteFormat: string;
  setNoteFormat: (format: string) => void;
  isGenerating: boolean;
  generateContent: (format: string, generateFlashcards?: boolean) => void;
  generatedNotes: string;
}

function NotesStudio({ noteFormat, setNoteFormat, isGenerating, generateContent, generatedNotes }: NotesStudioProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Notes Toolbar */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <select
              value={noteFormat}
              onChange={(e) => setNoteFormat(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="bulleted">Bulleted Notes</option>
              <option value="cornell">Cornell Notes</option>
              <option value="outline">Outline</option>
              <option value="qa">Q&A Format</option>
            </select>
            <button 
              onClick={() => generateContent(noteFormat, false)}
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {isGenerating ? 'Regenerating...' : 'Regenerate'}
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Refine with Prompt
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path>
              </svg>
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Notes Content */}
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          {generatedNotes ? (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">AI Generated Notes</h2>
                <button 
                  onClick={() => generateContent(noteFormat, false)}
                  disabled={isGenerating}
                  className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-lg transition-colors"
                >
                  {isGenerating ? 'Regenerating...' : 'Regenerate'}
                </button>
              </div>
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
                  {generatedNotes}
                </pre>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">Introduction to React Hooks</h2>
              <div className="text-center py-8">
                <div className="text-gray-400 mb-4">
                  <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                </div>
                <p className="text-gray-500 mb-4">No notes generated yet</p>
                <p className="text-sm text-gray-400">Use the AI prompt in the sidebar to generate notes from your content</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Flashcards Studio Component
interface FlashcardsStudioProps {
  generatedFlashcards: any[];
  isGenerating: boolean;
  generateContent: (format: string, generateFlashcards?: boolean) => void;
}

function FlashcardsStudio({ generatedFlashcards, isGenerating, generateContent }: FlashcardsStudioProps) {
  const [studyMode, setStudyMode] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const mockCards = [
    { id: '1', front: 'What is React?', back: 'A JavaScript library for building user interfaces', difficulty: 'easy' },
    { id: '2', front: 'What is JSX?', back: 'A syntax extension that allows you to write HTML-like code in JavaScript', difficulty: 'medium' },
    { id: '3', front: 'What is a component?', back: 'A reusable piece of UI that can accept props and return JSX', difficulty: 'easy' }
  ];

  const allCards = generatedFlashcards.length > 0 ? generatedFlashcards : mockCards;

  if (studyMode) {
    const currentCardData = allCards[currentCard];
    return (
      <div className="h-full flex flex-col">
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Study Mode</h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                Card {currentCard + 1} of {allCards.length}
              </span>
              <button
                onClick={() => setStudyMode(false)}
                className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg transition-colors"
              >
                Exit Study Mode
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-2xl w-full">
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Front</h3>
                <p className="text-xl text-gray-700">{currentCardData.front}</p>
              </div>
              
              {showAnswer && (
                <div className="mb-6 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Back</h3>
                  <p className="text-xl text-gray-700">{currentCardData.back}</p>
                </div>
              )}
              
              <div className="flex justify-center space-x-4">
                {!showAnswer ? (
                  <button
                    onClick={() => setShowAnswer(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Show Answer
                  </button>
                ) : (
                  <div className="flex space-x-4">
                    <button
                      onClick={() => {
                        setCurrentCard((prev) => (prev + 1) % allCards.length);
                        setShowAnswer(false);
                      }}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Next Card
                    </button>
                    <button
                      onClick={() => {
                        setCurrentCard((prev) => (prev + 1) % allCards.length);
                        setShowAnswer(false);
                      }}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Skip
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Flashcards Toolbar */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Flashcards Deck</h2>
          <div className="flex items-center space-x-2">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              + New Card
            </button>
            <button 
              onClick={() => setStudyMode(true)}
              disabled={allCards.length === 0}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Study Mode
            </button>
          </div>
        </div>
      </div>

      {/* Flashcards Grid */}
      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allCards.map((card, index) => (
            <div key={card.id || index} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">
                  {generatedFlashcards.length > 0 ? `AI Generated Card ${index + 1}` : `Card ${index + 1}`}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  generatedFlashcards.length > 0 
                    ? 'bg-green-100 text-green-700'
                    : card.difficulty === 'easy' 
                      ? 'bg-green-100 text-green-700' 
                      : card.difficulty === 'medium' 
                        ? 'bg-yellow-100 text-yellow-700' 
                        : 'bg-red-100 text-red-700'
                }`}>
                  {generatedFlashcards.length > 0 ? 'AI Generated' : card.difficulty}
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Front:</h4>
                  <p className="text-sm text-gray-700">{card.front}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Back:</h4>
                  <p className="text-sm text-gray-700">{card.back}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
                <button className="text-gray-400 hover:text-red-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
