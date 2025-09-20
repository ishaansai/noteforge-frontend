'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Youtube, 
  FileText, 
  Settings, 
  Download, 
  Share2, 
  Trash2, 
  Save,
  ChevronDown,
  ChevronRight,
  Sparkles,
  RotateCcw,
  BookOpen,
  Map,
  BarChart3,
  Tag,
  Search,
  Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/store/useStore'
import { formatDuration } from '@/lib/utils'
import type { Project, NoteFormat } from '@/types'

interface WorkspaceSidebarProps {
  project: Project
}

const noteFormats: { value: NoteFormat; label: string; icon: React.ReactNode }[] = [
  { value: 'bulleted', label: 'Bulleted', icon: <span className="text-lg">•</span> },
  { value: 'outline', label: 'Outline', icon: <span className="text-lg">1.</span> },
  { value: 'cornell', label: 'Cornell', icon: <span className="text-lg">📝</span> },
  { value: 'qa', label: 'Q&A', icon: <span className="text-lg">❓</span> },
]

export function WorkspaceSidebar({ project }: WorkspaceSidebarProps) {
  const [prompt, setPrompt] = useState(project.prompt || '')
  const [expandedSections, setExpandedSections] = useState({
    source: true,
    format: true,
    prompt: true,
    actions: true,
    outline: false,
    tags: false,
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const { 
    updateProject, 
    setActiveTab, 
    activeTab, 
    createSnapshot,
    updateNotes,
    notes 
  } = useStore()

  const handleFormatChange = (format: NoteFormat) => {
    updateProject(project.id, { format })
  }

  const handleGenerateNotes = () => {
    // Mock AI generation
    const mockNotes = [
      {
        id: '1',
        type: 'h1' as const,
        content: { text: 'Main Topic' },
        citations: [],
        tags: []
      },
      {
        id: '2',
        type: 'p' as const,
        content: { text: 'This is a generated note based on your source material and prompt.' },
        citations: [],
        tags: []
      }
    ]
    
    updateNotes(project.id, mockNotes)
  }

  const handleRegenerate = () => {
    // Mock regeneration
    console.log('Regenerating notes...')
  }

  const handleSaveSnapshot = () => {
    createSnapshot(project.id, 'Manual snapshot')
  }

  const handleExport = () => {
    // Mock export
    console.log('Exporting project...')
  }

  const handleShare = () => {
    // Mock share
    console.log('Sharing project...')
  }

  const handleDelete = () => {
    // Mock delete
    console.log('Deleting project...')
  }

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const allTags = Array.from(new Set(
    project.notes.flatMap(note => note.tags || [])
      .concat(project.cards.flatMap(card => card.tags))
  ))

  const filteredNotes = project.notes.filter(note => {
    const matchesSearch = !searchQuery || 
      note.content.text?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.some(tag => note.tags?.includes(tag))
    return matchesSearch && matchesTags
  })

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-lg truncate">
          {project.title || `${project.source.kind === 'youtube' ? 'YouTube' : 'PDF'} Project`}
        </h2>
        <p className="text-sm text-muted-foreground">
          Created {new Date(project.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Source Card */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2">
                {project.source.kind === 'youtube' ? (
                  <Youtube className="h-4 w-4 text-red-500" />
                ) : (
                  <FileText className="h-4 w-4 text-blue-500" />
                )}
                Source
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleSection('source')}
              >
                {expandedSections.source ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardHeader>
          
          {expandedSections.source && (
            <CardContent className="pt-0">
              {project.source.kind === 'youtube' ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={project.source.thumb}
                      alt="Video thumbnail"
                      className="w-12 h-9 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {project.source.title || 'YouTube Video'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {project.source.duration && formatDuration(project.source.duration)}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Settings className="h-3 w-3 mr-1" />
                    Replace Source
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-8 w-8 text-blue-500" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {project.source.fileName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {project.source.pages} pages
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Settings className="h-3 w-3 mr-1" />
                    Replace Source
                  </Button>
                </div>
              )}
            </CardContent>
          )}
        </Card>

        {/* Note Format */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Note Format</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleSection('format')}
              >
                {expandedSections.format ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardHeader>
          
          {expandedSections.format && (
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-2">
                {noteFormats.map((format) => (
                  <Button
                    key={format.value}
                    variant={project.format === format.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleFormatChange(format.value)}
                    className="flex flex-col items-center gap-1 h-auto py-3"
                  >
                    {format.icon}
                    <span className="text-xs">{format.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          )}
        </Card>

        {/* AI Prompt */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">AI Prompt</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleSection('prompt')}
              >
                {expandedSections.prompt ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardHeader>
          
          {expandedSections.prompt && (
            <CardContent className="pt-0 space-y-3">
              <Textarea
                placeholder="Customize how AI generates your notes..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[80px] text-sm"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleGenerateNotes} className="flex-1">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Generate
                </Button>
                <Button size="sm" variant="outline" onClick={handleRegenerate}>
                  <RotateCcw className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Actions */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Actions</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleSection('actions')}
              >
                {expandedSections.actions ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardHeader>
          
          {expandedSections.actions && (
            <CardContent className="pt-0 space-y-2">
              <Button size="sm" variant="outline" className="w-full justify-start">
                <Download className="h-3 w-3 mr-2" />
                Export
              </Button>
              <Button size="sm" variant="outline" className="w-full justify-start">
                <Share2 className="h-3 w-3 mr-2" />
                Share
              </Button>
              <Button size="sm" variant="outline" className="w-full justify-start">
                <Save className="h-3 w-3 mr-2" />
                Save Snapshot
              </Button>
              <Separator />
              <Button size="sm" variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
                <Trash2 className="h-3 w-3 mr-2" />
                Delete Project
              </Button>
            </CardContent>
          )}
        </Card>

        {/* Outline/Headings */}
        {project.notes.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Outline</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection('outline')}
                >
                  {expandedSections.outline ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardHeader>
            
            {expandedSections.outline && (
              <CardContent className="pt-0">
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {filteredNotes
                    .filter(note => note.type.startsWith('h'))
                    .map((note) => (
                      <Button
                        key={note.id}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-left h-auto py-1"
                        onClick={() => {
                          // TODO: Scroll to note in editor
                          console.log('Scroll to note:', note.id)
                        }}
                      >
                        <span className={`text-xs ${
                          note.type === 'h1' ? 'font-bold' : 
                          note.type === 'h2' ? 'font-semibold' : 'font-normal'
                        }`}>
                          {note.content.text}
                        </span>
                      </Button>
                    ))}
                </div>
              </CardContent>
            )}
          </Card>
        )}

        {/* Tags Filter */}
        {allTags.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Tags</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection('tags')}
                >
                  {expandedSections.tags ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardHeader>
            
            {expandedSections.tags && (
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1">
                  {allTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                      className="cursor-pointer text-xs"
                      onClick={() => {
                        setSelectedTags(prev => 
                          prev.includes(tag) 
                            ? prev.filter(t => t !== tag)
                            : [...prev, tag]
                        )
                      }}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        )}
      </div>
    </div>
  )
}
