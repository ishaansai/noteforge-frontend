"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isSourcePickerOpen, setIsSourcePickerOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900">
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Learning with{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                AI-Powered Notes
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Convert YouTube videos and PDFs into comprehensive study materials, flashcards, and concept maps in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={() => setIsSourcePickerOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Get Started Free
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-lg text-lg transition-colors">
                Learn More
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-8 mb-16">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="font-semibold text-gray-900">10x</span>
                <span>Faster Note Taking</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="font-semibold text-gray-900">50K+</span>
                <span>Students Helped</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="font-semibold text-gray-900">95%</span>
                <span>Retention Rate</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Study Smarter</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to enhance your learning experience and boost retention.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon="✨"
              title="AI-Powered Generation"
              description="Transform any content into structured, comprehensive study materials with advanced AI."
            />
            <FeatureCard
              icon="📚"
              title="Multiple Formats"
              description="Choose from Cornell notes, bullet points, outlines, or Q&A formats to match your learning style."
            />
            <FeatureCard
              icon="🧠"
              title="Smart Flashcards"
              description="Automatically generate flashcards with spaced repetition for optimal retention."
            />
            <FeatureCard
              icon="🎯"
              title="Concept Mapping"
              description="Visualize relationships between ideas with interactive concept maps."
            />
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 text-center">
          <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Learning?</h2>
            <p className="text-lg text-gray-600 mb-6">
              Join thousands of students who are already studying smarter with NoteForge.
            </p>
            <button
              onClick={() => setIsSourcePickerOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Start Creating Notes
            </button>
          </div>
        </section>
      </main>

      {/* Source Picker Modal */}
      {isSourcePickerOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New Project</h2>
            <p className="text-gray-600 mb-6">
              Start by pasting a YouTube URL or uploading a PDF.
            </p>
            
            <div className="space-y-6">
              {/* YouTube Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  YouTube URL
                </label>
                <input
                  id="youtube-url"
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button 
                  onClick={() => {
                    const youtubeUrl = (document.getElementById('youtube-url') as HTMLInputElement)?.value
                    if (!youtubeUrl) {
                      alert('Please enter a YouTube URL')
                      return
                    }
                    // Extract video ID from URL
                    const videoId = youtubeUrl.includes('youtube.com') 
                      ? youtubeUrl.split('v=')[1]?.split('&')[0] 
                      : youtubeUrl
                    if (!videoId) {
                      alert('Please enter a valid YouTube URL')
                      return
                    }
                    router.push(`/workspace/youtube-${videoId}`)
                  }}
                  className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  Create Project
                </button>
              </div>

              <div className="relative flex items-center justify-center text-xs text-gray-400 uppercase">
                <span className="absolute bg-white px-2 z-10">Or</span>
                <div className="absolute w-full h-px bg-gray-200"></div>
              </div>

              {/* PDF Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload PDF
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <p className="text-gray-600">Drag and drop a PDF file here or click to browse</p>
                  <p className="text-xs text-gray-500 mt-1">(Max file size: 25MB)</p>
                </div>
                <button 
                  onClick={() => {
                    const projectId = 'pdf-' + Date.now()
                    router.push(`/workspace/${projectId}`)
                  }}
                  className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  Create Project
                </button>
              </div>
            </div>

            <button
              onClick={() => setIsSourcePickerOpen(false)}
              className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 rounded-lg bg-blue-100 text-blue-600 text-2xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
  </div>
);
