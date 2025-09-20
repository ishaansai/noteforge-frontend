'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Quote, 
  Code, 
  Table,
  MessageSquare,
  Eye,
  EyeOff,
  Settings,
  Tag,
  Clock,
  FileText
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { NoteEditor } from '@/components/editor/note-editor'
import { ContextPanel } from '@/components/editor/context-panel'
import { useStore } from '@/store/useStore'
import type { Project } from '@/types'

interface NotesStudioProps {
  project: Project
}

export function NotesStudio({ project }: NotesStudioProps) {
  const [showContextPanel, setShowContextPanel] = useState(true)
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null)
  const [contextTab, setContextTab] = useState<'explain' | 'citations' | 'properties'>('explain')
  
  const { notes, updateNotes } = useStore()

  const handleFormatAction = (action: string) => {
    // TODO: Implement format actions
    console.log('Format action:', action)
  }

  const handleRegenerate = () => {
    // TODO: Implement regeneration
    console.log('Regenerating notes...')
  }

  const handleRefine = () => {
    // TODO: Implement refinement
    console.log('Refining with prompt...')
  }

  const handleSummarize = () => {
    // TODO: Implement summarization
    console.log('Summarizing...')
  }

  const handleExpand = () => {
    // TODO: Implement expansion
    console.log('Expanding...')
  }

  const handleSimplify = () => {
    // TODO: Implement simplification
    console.log('Simplifying...')
  }

  const handleConvertToFlashcards = () => {
    // TODO: Implement conversion to flashcards
    console.log('Converting to flashcards...')
  }

  const handleUndo = () => {
    // TODO: Implement undo
    console.log('Undo...')
  }

  const handleRedo = () => {
    // TODO: Implement redo
    console.log('Redo...')
  }

  const handleVersionHistory = () => {
    // TODO: Implement version history
    console.log('Opening version history...')
  }

  const formatButtons = [
    { icon: <Bold className="h-4 w-4" />, action: 'bold', label: 'Bold' },
    { icon: <Italic className="h-4 w-4" />, action: 'italic', label: 'Italic' },
    { icon: <Underline className="h-4 w-4" />, action: 'underline', label: 'Underline' },
    { icon: <List className="h-4 w-4" />, action: 'bulletList', label: 'Bullet List' },
    { icon: <ListOrdered className="h-4 w-4" />, action: 'orderedList', label: 'Numbered List' },
    { icon: <Quote className="h-4 w-4" />, action: 'blockquote', label: 'Quote' },
    { icon: <Code className="h-4 w-4" />, action: 'codeBlock', label: 'Code Block' },
    { icon: <Table className="h-4 w-4" />, action: 'table', label: 'Table' },
    { icon: <MessageSquare className="h-4 w-4" />, action: 'callout', label: 'Callout' },
  ]

  return (
    <div className="h-full flex">
      {/* Main Editor Area */}
      <div className={`flex-1 flex flex-col ${showContextPanel ? 'mr-80' : ''} transition-all duration-300`}>
        {/* Editor Toolbar */}
        <div className="border-b border-border bg-background/95 backdrop-blur">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center space-x-2">
              {/* Format Buttons */}
              <div className="flex items-center space-x-1">
                {formatButtons.map((button) => (
                  <Button
                    key={button.action}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleFormatAction(button.action)}
                    title={button.label}
                  >
                    {button.icon}
                  </Button>
                ))}
              </div>
              
              <Separator orientation="vertical" className="h-6" />
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-1">
                <Button variant="outline" size="sm" onClick={handleRegenerate}>
                  <span className="mr-1">🔄</span>
                  Regenerate
                </Button>
                <Button variant="outline" size="sm" onClick={handleRefine}>
                  <span className="mr-1">✨</span>
                  Refine
                </Button>
                <Button variant="outline" size="sm" onClick={handleSummarize}>
                  <span className="mr-1">📝</span>
                  Summarize
                </Button>
                <Button variant="outline" size="sm" onClick={handleExpand}>
                  <span className="mr-1">📈</span>
                  Expand
                </Button>
                <Button variant="outline" size="sm" onClick={handleSimplify}>
                  <span className="mr-1">📉</span>
                  Simplify
                </Button>
              </div>
              
              <Separator orientation="vertical" className="h-6" />
              
              {/* Utility Buttons */}
              <div className="flex items-center space-x-1">
                <Button variant="outline" size="sm" onClick={handleConvertToFlashcards}>
                  <BookOpen className="h-4 w-4 mr-1" />
                  → Flashcards
                </Button>
                <Button variant="outline" size="sm" onClick={handleUndo}>
                  ↶
                </Button>
                <Button variant="outline" size="sm" onClick={handleRedo}>
                  ↷
                </Button>
                <Button variant="outline" size="sm" onClick={handleVersionHistory}>
                  <Clock className="h-4 w-4 mr-1" />
                  History
                </Button>
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowContextPanel(!showContextPanel)}
              >
                {showContextPanel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-hidden">
          <NoteEditor 
            project={project}
            onBlockSelect={setSelectedBlockId}
            selectedBlockId={selectedBlockId}
          />
        </div>
      </div>

      {/* Context Panel */}
      {showContextPanel && (
        <motion.div
          initial={{ x: 320 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.3 }}
          className="w-80 border-l border-border bg-background/95 backdrop-blur"
        >
          <ContextPanel
            project={project}
            selectedBlockId={selectedBlockId}
            activeTab={contextTab}
            onTabChange={setContextTab}
          />
        </motion.div>
      )}
    </div>
  )
}
