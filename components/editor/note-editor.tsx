'use client'

import { useState, useCallback } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  Clock, 
  Tag,
  MessageSquare,
  FileText,
  List,
  ListOrdered,
  Quote,
  Code,
  Table as TableIcon
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/store/useStore'
import { cn } from '@/lib/utils'
import type { Project, NoteBlock } from '@/types'

interface NoteEditorProps {
  project: Project
  onBlockSelect: (blockId: string | null) => void
  selectedBlockId: string | null
}

export function NoteEditor({ project, onBlockSelect, selectedBlockId }: NoteEditorProps) {
  const [isAddingBlock, setIsAddingBlock] = useState(false)
  const { updateNotes, addNoteBlock, updateNoteBlock, deleteNoteBlock } = useStore()

  const editor = useEditor({
    extensions: [
      StarterKit,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: '',
    onUpdate: ({ editor }) => {
      // Handle editor updates
    },
  })

  const handleAddBlock = (type: NoteBlock['type']) => {
    const newBlock: NoteBlock = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: { text: '' },
      citations: [],
      tags: []
    }
    
    addNoteBlock(project.id, newBlock)
    setIsAddingBlock(false)
  }

  const handleBlockClick = (blockId: string) => {
    onBlockSelect(blockId)
  }

  const handleDeleteBlock = (blockId: string) => {
    deleteNoteBlock(project.id, blockId)
    if (selectedBlockId === blockId) {
      onBlockSelect(null)
    }
  }

  const handleAddTimestamp = (blockId: string) => {
    // TODO: Implement timestamp addition for video sources
    console.log('Adding timestamp to block:', blockId)
  }

  const handleAddTag = (blockId: string) => {
    // TODO: Implement tag addition
    console.log('Adding tag to block:', blockId)
  }

  const getBlockIcon = (type: NoteBlock['type']) => {
    switch (type) {
      case 'h1':
      case 'h2':
      case 'h3':
        return <FileText className="h-4 w-4" />
      case 'ul':
        return <List className="h-4 w-4" />
      case 'ol':
        return <ListOrdered className="h-4 w-4" />
      case 'quote':
        return <Quote className="h-4 w-4" />
      case 'code':
        return <Code className="h-4 w-4" />
      case 'table':
        return <TableIcon className="h-4 w-4" />
      case 'callout':
        return <MessageSquare className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const renderBlockContent = (block: NoteBlock) => {
    switch (block.type) {
      case 'h1':
        return <h1 className="text-3xl font-bold">{block.content.text}</h1>
      case 'h2':
        return <h2 className="text-2xl font-semibold">{block.content.text}</h2>
      case 'h3':
        return <h3 className="text-xl font-medium">{block.content.text}</h3>
      case 'p':
        return <p className="text-base">{block.content.text}</p>
      case 'ul':
        return (
          <ul className="list-disc list-inside space-y-1">
            {block.content.items?.map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )
      case 'ol':
        return (
          <ol className="list-decimal list-inside space-y-1">
            {block.content.items?.map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ol>
        )
      case 'quote':
        return (
          <blockquote className="border-l-4 border-primary pl-4 italic">
            {block.content.text}
          </blockquote>
        )
      case 'code':
        return (
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
            <code>{block.content.text}</code>
          </pre>
        )
      case 'callout':
        return (
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-100">
                  {block.content.title || 'Callout'}
                </p>
                <p className="text-blue-800 dark:text-blue-200 mt-1">
                  {block.content.text}
                </p>
              </div>
            </div>
          </div>
        )
      default:
        return <p>{block.content.text}</p>
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Editor Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {project.notes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2">No notes yet</h3>
              <p className="text-muted-foreground mb-6">
                Start by generating notes from your source material or add a new block.
              </p>
              <Button onClick={() => setIsAddingBlock(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add First Block
              </Button>
            </motion.div>
          ) : (
            project.notes.map((block, index) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "group relative",
                  selectedBlockId === block.id && "ring-2 ring-primary ring-offset-2 rounded-lg"
                )}
              >
                <Card 
                  className={cn(
                    "transition-all duration-200 hover:shadow-md",
                    selectedBlockId === block.id && "shadow-lg"
                  )}
                  onClick={() => handleBlockClick(block.id)}
                >
                  <CardContent className="p-6">
                    {/* Block Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                        {getBlockIcon(block.type)}
                        <span className="text-sm font-medium capitalize">
                          {block.type === 'h1' ? 'Heading 1' :
                           block.type === 'h2' ? 'Heading 2' :
                           block.type === 'h3' ? 'Heading 3' :
                           block.type === 'ul' ? 'Bullet List' :
                           block.type === 'ol' ? 'Numbered List' :
                           block.type === 'quote' ? 'Quote' :
                           block.type === 'code' ? 'Code Block' :
                           block.type === 'table' ? 'Table' :
                           block.type === 'callout' ? 'Callout' :
                           'Paragraph'}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.source.kind === 'youtube' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAddTimestamp(block.id)
                            }}
                          >
                            <Clock className="h-3 w-3" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleAddTag(block.id)
                          }}
                        >
                          <Tag className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteBlock(block.id)
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Block Content */}
                    <div className="prose prose-sm max-w-none">
                      {renderBlockContent(block)}
                    </div>

                    {/* Citations and Tags */}
                    {(block.citations?.length || block.tags?.length) && (
                      <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                        {block.citations?.map((citation) => (
                          <Badge key={citation.id} variant="outline" className="text-xs">
                            {citation.kind === 'time' ? '⏱️' : '📄'} {citation.value}
                            {citation.label && ` - ${citation.label}`}
                          </Badge>
                        ))}
                        {block.tags?.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}

          {/* Add Block Button */}
          {isAddingBlock && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-2"
            >
              {[
                { type: 'h1' as const, label: 'Heading 1', icon: <FileText className="h-4 w-4" /> },
                { type: 'h2' as const, label: 'Heading 2', icon: <FileText className="h-4 w-4" /> },
                { type: 'h3' as const, label: 'Heading 3', icon: <FileText className="h-4 w-4" /> },
                { type: 'p' as const, label: 'Paragraph', icon: <FileText className="h-4 w-4" /> },
                { type: 'ul' as const, label: 'Bullet List', icon: <List className="h-4 w-4" /> },
                { type: 'ol' as const, label: 'Numbered List', icon: <ListOrdered className="h-4 w-4" /> },
                { type: 'quote' as const, label: 'Quote', icon: <Quote className="h-4 w-4" /> },
                { type: 'code' as const, label: 'Code Block', icon: <Code className="h-4 w-4" /> },
                { type: 'table' as const, label: 'Table', icon: <TableIcon className="h-4 w-4" /> },
                { type: 'callout' as const, label: 'Callout', icon: <MessageSquare className="h-4 w-4" /> },
              ].map((item) => (
                <Button
                  key={item.type}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center gap-2"
                  onClick={() => handleAddBlock(item.type)}
                >
                  {item.icon}
                  <span className="text-xs">{item.label}</span>
                </Button>
              ))}
            </motion.div>
          )}

          {/* Floating Add Button */}
          {!isAddingBlock && project.notes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="fixed bottom-8 right-8"
            >
              <Button
                size="lg"
                className="rounded-full shadow-lg"
                onClick={() => setIsAddingBlock(true)}
              >
                <Plus className="h-5 w-5" />
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
