'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Lightbulb, 
  Link, 
  Settings, 
  Tag, 
  Clock, 
  FileText,
  Plus,
  Edit,
  Trash2,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/store/useStore'
import { formatDuration } from '@/lib/utils'
import type { Project, Citation } from '@/types'

interface ContextPanelProps {
  project: Project
  selectedBlockId: string | null
  activeTab: 'explain' | 'citations' | 'properties'
  onTabChange: (tab: 'explain' | 'citations' | 'properties') => void
}

export function ContextPanel({ 
  project, 
  selectedBlockId, 
  activeTab, 
  onTabChange 
}: ContextPanelProps) {
  const [newCitation, setNewCitation] = useState('')
  const [newTag, setNewTag] = useState('')
  const { updateNoteBlock } = useStore()

  const selectedBlock = selectedBlockId 
    ? project.notes.find(note => note.id === selectedBlockId)
    : null

  const handleAddCitation = () => {
    if (!selectedBlock || !newCitation.trim()) return

    const citation: Citation = {
      id: Math.random().toString(36).substr(2, 9),
      kind: project.source.kind === 'youtube' ? 'time' : 'page',
      value: parseInt(newCitation) || 0,
      label: newCitation
    }

    const updatedCitations = [...(selectedBlock.citations || []), citation]
    updateNoteBlock(project.id, selectedBlock.id, { citations: updatedCitations })
    setNewCitation('')
  }

  const handleRemoveCitation = (citationId: string) => {
    if (!selectedBlock) return

    const updatedCitations = selectedBlock.citations?.filter(c => c.id !== citationId) || []
    updateNoteBlock(project.id, selectedBlock.id, { citations: updatedCitations })
  }

  const handleAddTag = () => {
    if (!selectedBlock || !newTag.trim()) return

    const updatedTags = [...(selectedBlock.tags || []), newTag.trim()]
    updateNoteBlock(project.id, selectedBlock.id, { tags: updatedTags })
    setNewTag('')
  }

  const handleRemoveTag = (tag: string) => {
    if (!selectedBlock) return

    const updatedTags = selectedBlock.tags?.filter(t => t !== tag) || []
    updateNoteBlock(project.id, selectedBlock.id, { tags: updatedTags })
  }

  const handleSeekToTime = (time: number) => {
    // TODO: Implement video seeking
    console.log('Seek to time:', time)
  }

  const handleGoToPage = (page: number) => {
    // TODO: Implement PDF page navigation
    console.log('Go to page:', page)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Panel Header */}
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold">Context Panel</h3>
        <p className="text-sm text-muted-foreground">
          {selectedBlock ? 'Selected block details' : 'Select a block to view details'}
        </p>
      </div>

      {selectedBlock ? (
        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} onValueChange={onTabChange} className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 mx-4 mt-4">
              <TabsTrigger value="explain" className="flex items-center gap-1">
                <Lightbulb className="h-3 w-3" />
                Explain
              </TabsTrigger>
              <TabsTrigger value="citations" className="flex items-center gap-1">
                <Link className="h-3 w-3" />
                Citations
              </TabsTrigger>
              <TabsTrigger value="properties" className="flex items-center gap-1">
                <Settings className="h-3 w-3" />
                Properties
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto">
              <TabsContent value="explain" className="h-full m-0">
                <div className="p-4 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Lightbulb className="h-4 w-4" />
                        AI Explanation
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        This is a mock AI explanation of the selected content. In a real implementation, 
                        this would provide intelligent insights and explanations based on the source material.
                      </p>
                      <div className="mt-3 p-3 bg-muted rounded-lg">
                        <p className="text-sm">
                          <strong>Key Points:</strong>
                        </p>
                        <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                          <li>• This concept relates to the main topic</li>
                          <li>• Important for understanding the broader context</li>
                          <li>• Connects to other sections in your notes</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Related Content</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {project.notes
                          .filter(note => note.id !== selectedBlock.id)
                          .slice(0, 3)
                          .map((note) => (
                            <div
                              key={note.id}
                              className="p-2 border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                            >
                              <p className="text-sm font-medium truncate">
                                {note.content.text}
                              </p>
                              <p className="text-xs text-muted-foreground capitalize">
                                {note.type}
                              </p>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="citations" className="h-full m-0">
                <div className="p-4 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Link className="h-4 w-4" />
                        Citations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {/* Existing Citations */}
                      {selectedBlock.citations?.map((citation) => (
                        <div
                          key={citation.id}
                          className="flex items-center justify-between p-2 border rounded-lg"
                        >
                          <div className="flex items-center gap-2">
                            {citation.kind === 'time' ? (
                              <Clock className="h-4 w-4 text-blue-500" />
                            ) : (
                              <FileText className="h-4 w-4 text-green-500" />
                            )}
                            <div>
                              <p className="text-sm font-medium">
                                {citation.kind === 'time' 
                                  ? formatDuration(citation.value)
                                  : `Page ${citation.value}`
                                }
                              </p>
                              {citation.label && (
                                <p className="text-xs text-muted-foreground">
                                  {citation.label}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                if (citation.kind === 'time') {
                                  handleSeekToTime(citation.value)
                                } else {
                                  handleGoToPage(citation.value)
                                }
                              }}
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveCitation(citation.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}

                      {/* Add New Citation */}
                      <div className="space-y-2">
                        <Separator />
                        <div className="flex gap-2">
                          <Input
                            placeholder={project.source.kind === 'youtube' ? 'Time (seconds)' : 'Page number'}
                            value={newCitation}
                            onChange={(e) => setNewCitation(e.target.value)}
                            type="number"
                          />
                          <Button size="sm" onClick={handleAddCitation}>
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="properties" className="h-full m-0">
                <div className="p-4 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Settings className="h-4 w-4" />
                        Block Properties
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Block Type */}
                      <div>
                        <label className="text-sm font-medium">Type</label>
                        <p className="text-sm text-muted-foreground capitalize">
                          {selectedBlock.type === 'h1' ? 'Heading 1' :
                           selectedBlock.type === 'h2' ? 'Heading 2' :
                           selectedBlock.type === 'h3' ? 'Heading 3' :
                           selectedBlock.type === 'ul' ? 'Bullet List' :
                           selectedBlock.type === 'ol' ? 'Numbered List' :
                           selectedBlock.type === 'quote' ? 'Quote' :
                           selectedBlock.type === 'code' ? 'Code Block' :
                           selectedBlock.type === 'table' ? 'Table' :
                           selectedBlock.type === 'callout' ? 'Callout' :
                           'Paragraph'}
                        </p>
                      </div>

                      {/* Word Count */}
                      <div>
                        <label className="text-sm font-medium">Word Count</label>
                        <p className="text-sm text-muted-foreground">
                          {selectedBlock.content.text?.split(' ').length || 0} words
                        </p>
                      </div>

                      {/* Last Edited */}
                      <div>
                        <label className="text-sm font-medium">Last Edited</label>
                        <p className="text-sm text-muted-foreground">
                          {new Date().toLocaleString()}
                        </p>
                      </div>

                      {/* Tags */}
                      <div>
                        <label className="text-sm font-medium">Tags</label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedBlock.tags?.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-xs cursor-pointer"
                              onClick={() => handleRemoveTag(tag)}
                            >
                              {tag} ×
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2 mt-2">
                          <Input
                            placeholder="Add tag"
                            value={newTag}
                            onChange={(e) => setNewTag(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleAddTag()
                              }
                            }}
                          />
                          <Button size="sm" onClick={handleAddTag}>
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              Select a block from your notes to view its details and context.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
