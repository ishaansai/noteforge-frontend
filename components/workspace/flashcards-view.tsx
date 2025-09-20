'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  BookOpen, 
  Play, 
  Download, 
  Upload, 
  Edit, 
  Trash2, 
  Tag,
  Star,
  RotateCcw,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useStore } from '@/store/useStore'
import { cn } from '@/lib/utils'
import type { Project, Flashcard } from '@/types'

interface FlashcardsViewProps {
  project: Project
}

export function FlashcardsView({ project }: FlashcardsViewProps) {
  const [showStudyModal, setShowStudyModal] = useState(false)
  const [editingCard, setEditingCard] = useState<Flashcard | null>(null)
  const [showAddCard, setShowAddCard] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [newCard, setNewCard] = useState({ front: '', back: '', tags: [] as string[] })

  const { addFlashcard, updateFlashcard, deleteFlashcard } = useStore()

  const allTags = Array.from(new Set(
    project.cards.flatMap(card => card.tags)
  ))

  const filteredCards = project.cards.filter(card => {
    const matchesSearch = !searchQuery || 
      card.front.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.back.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.some(tag => card.tags.includes(tag))
    return matchesSearch && matchesTags
  })

  const handleAddCard = () => {
    if (!newCard.front.trim() || !newCard.back.trim()) return

    const card: Flashcard = {
      id: Math.random().toString(36).substr(2, 9),
      front: newCard.front,
      back: newCard.back,
      tags: newCard.tags,
      difficulty: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    addFlashcard(project.id, card)
    setNewCard({ front: '', back: '', tags: [] })
    setShowAddCard(false)
  }

  const handleUpdateCard = (cardId: string, updates: Partial<Flashcard>) => {
    updateFlashcard(project.id, cardId, updates)
    setEditingCard(null)
  }

  const handleDeleteCard = (cardId: string) => {
    deleteFlashcard(project.id, cardId)
  }

  const handleGenerateFromNotes = () => {
    // TODO: Implement AI generation from notes
    console.log('Generating flashcards from notes...')
  }

  const handleImportCSV = () => {
    // TODO: Implement CSV import
    console.log('Importing CSV...')
  }

  const handleExportCSV = () => {
    // TODO: Implement CSV export
    console.log('Exporting CSV...')
  }

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'text-green-600 bg-green-100 dark:bg-green-900'
      case 2: return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900'
      case 3: return 'text-red-600 bg-red-100 dark:bg-red-900'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900'
    }
  }

  const getDifficultyLabel = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Easy'
      case 2: return 'Medium'
      case 3: return 'Hard'
      default: return 'Unknown'
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Flashcards</h2>
            <p className="text-muted-foreground">
              {project.cards.length} cards • {allTags.length} tags
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleGenerateFromNotes}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Generate from Notes
            </Button>
            <Button variant="outline" onClick={handleImportCSV}>
              <Upload className="h-4 w-4 mr-2" />
              Import CSV
            </Button>
            <Button variant="outline" onClick={handleExportCSV}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            <Button onClick={() => setShowAddCard(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Card
            </Button>
            <Button onClick={() => setShowStudyModal(true)}>
              <Play className="h-4 w-4 mr-2" />
              Study
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search flashcards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            {allTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                className="cursor-pointer"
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
        </div>
      </div>

      {/* Cards Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredCards.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              {project.cards.length === 0 ? 'No flashcards yet' : 'No cards match your search'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {project.cards.length === 0 
                ? 'Create your first flashcard or generate them from your notes.'
                : 'Try adjusting your search terms or filters.'
              }
            </p>
            {project.cards.length === 0 && (
              <div className="flex gap-2 justify-center">
                <Button onClick={() => setShowAddCard(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Card
                </Button>
                <Button variant="outline" onClick={handleGenerateFromNotes}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Generate from Notes
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-sm line-clamp-2">
                          {card.front}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge 
                            variant="outline" 
                            className={cn("text-xs", getDifficultyColor(card.difficulty))}
                          >
                            {getDifficultyLabel(card.difficulty)}
                          </Badge>
                          {card.dueAt && (
                            <Badge variant="outline" className="text-xs">
                              <Clock className="h-3 w-3 mr-1" />
                              Due
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingCard(card)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCard(card.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="line-clamp-3">
                      {card.back}
                    </CardDescription>
                    {card.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {card.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add Card Dialog */}
      <Dialog open={showAddCard} onOpenChange={setShowAddCard}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Flashcard</DialogTitle>
            <DialogDescription>
              Add a new flashcard to your deck. The front will be the question or prompt, 
              and the back will be the answer.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Front (Question/Prompt)</label>
              <Textarea
                placeholder="Enter the question or prompt..."
                value={newCard.front}
                onChange={(e) => setNewCard(prev => ({ ...prev, front: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Back (Answer)</label>
              <Textarea
                placeholder="Enter the answer..."
                value={newCard.back}
                onChange={(e) => setNewCard(prev => ({ ...prev, back: e.target.value }))}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Tags (comma-separated)</label>
              <Input
                placeholder="e.g., biology, chapter-1, important"
                value={newCard.tags.join(', ')}
                onChange={(e) => setNewCard(prev => ({ 
                  ...prev, 
                  tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                }))}
                className="mt-1"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddCard(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddCard}>
                Create Card
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Card Dialog */}
      <Dialog open={!!editingCard} onOpenChange={() => setEditingCard(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Flashcard</DialogTitle>
            <DialogDescription>
              Update the flashcard content and properties.
            </DialogDescription>
          </DialogHeader>
          {editingCard && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Front (Question/Prompt)</label>
                <Textarea
                  placeholder="Enter the question or prompt..."
                  value={editingCard.front}
                  onChange={(e) => setEditingCard(prev => prev ? { ...prev, front: e.target.value } : null)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Back (Answer)</label>
                <Textarea
                  placeholder="Enter the answer..."
                  value={editingCard.back}
                  onChange={(e) => setEditingCard(prev => prev ? { ...prev, back: e.target.value } : null)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Difficulty</label>
                <div className="flex gap-2 mt-1">
                  {[1, 2, 3].map((level) => (
                    <Button
                      key={level}
                      variant={editingCard.difficulty === level ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setEditingCard(prev => prev ? { ...prev, difficulty: level } : null)}
                    >
                      {getDifficultyLabel(level)}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Tags (comma-separated)</label>
                <Input
                  placeholder="e.g., biology, chapter-1, important"
                  value={editingCard.tags.join(', ')}
                  onChange={(e) => setEditingCard(prev => prev ? { 
                    ...prev, 
                    tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                  } : null)}
                  className="mt-1"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditingCard(null)}>
                  Cancel
                </Button>
                <Button onClick={() => editingCard && handleUpdateCard(editingCard.id, editingCard)}>
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Study Modal */}
      <StudyModal 
        open={showStudyModal} 
        onOpenChange={setShowStudyModal}
        cards={filteredCards}
      />
    </div>
  )
}

// Study Modal Component
function StudyModal({ 
  open, 
  onOpenChange, 
  cards 
}: { 
  open: boolean
  onOpenChange: (open: boolean) => void
  cards: Flashcard[]
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [studyStats, setStudyStats] = useState({
    correct: 0,
    incorrect: 0,
    skipped: 0
  })

  const currentCard = cards[currentIndex]

  const handleAnswer = (quality: 'again' | 'good' | 'easy') => {
    if (quality === 'good' || quality === 'easy') {
      setStudyStats(prev => ({ ...prev, correct: prev.correct + 1 }))
    } else {
      setStudyStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }))
    }

    if (currentIndex < cards.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setShowAnswer(false)
    } else {
      // Study session complete
      onOpenChange(false)
    }
  }

  const handleSkip = () => {
    setStudyStats(prev => ({ ...prev, skipped: prev.skipped + 1 }))
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setShowAnswer(false)
    } else {
      onOpenChange(false)
    }
  }

  if (!currentCard) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Study Session</DialogTitle>
          <DialogDescription>
            Card {currentIndex + 1} of {cards.length}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress */}
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
            />
          </div>

          {/* Card */}
          <Card className="min-h-[300px]">
            <CardContent className="p-8">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-semibold">
                  {currentCard.front}
                </h3>
                
                {showAnswer && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-t pt-4"
                  >
                    <p className="text-lg text-muted-foreground">
                      {currentCard.back}
                    </p>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center gap-4">
            {!showAnswer ? (
              <Button onClick={() => setShowAnswer(true)}>
                Show Answer
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button 
                  variant="destructive" 
                  onClick={() => handleAnswer('again')}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Again
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleAnswer('good')}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Good
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleAnswer('easy')}
                >
                  <Star className="h-4 w-4 mr-2" />
                  Easy
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={handleSkip}
                >
                  Skip
                </Button>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <span>Correct: {studyStats.correct}</span>
            <span>Incorrect: {studyStats.incorrect}</span>
            <span>Skipped: {studyStats.skipped}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
