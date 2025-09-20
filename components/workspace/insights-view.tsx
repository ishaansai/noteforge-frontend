'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  BookOpen, 
  Target, 
  Award,
  Calendar,
  FileText,
  Brain,
  Zap,
  CheckCircle,
  AlertCircle,
  Star
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts'
import { useStore } from '@/store/useStore'
import { formatDuration } from '@/lib/utils'
import type { Project } from '@/types'

interface InsightsViewProps {
  project: Project
}

// Mock data for charts
const studyTimeData = [
  { day: 'Mon', time: 45 },
  { day: 'Tue', time: 30 },
  { day: 'Wed', time: 60 },
  { day: 'Thu', time: 25 },
  { day: 'Fri', time: 40 },
  { day: 'Sat', time: 35 },
  { day: 'Sun', time: 20 },
]

const noteTypeData = [
  { name: 'Headings', value: 8, color: '#8884d8' },
  { name: 'Paragraphs', value: 15, color: '#82ca9d' },
  { name: 'Lists', value: 6, color: '#ffc658' },
  { name: 'Quotes', value: 3, color: '#ff7300' },
  { name: 'Code', value: 2, color: '#00ff00' },
]

const flashcardDifficultyData = [
  { name: 'Easy', value: 12, color: '#22c55e' },
  { name: 'Medium', value: 18, color: '#eab308' },
  { name: 'Hard', value: 8, color: '#ef4444' },
]

const retentionData = [
  { week: 'Week 1', retention: 85 },
  { week: 'Week 2', retention: 78 },
  { week: 'Week 3', retention: 82 },
  { week: 'Week 4', retention: 88 },
]

export function InsightsView({ project }: InsightsViewProps) {
  const [activeTab, setActiveTab] = useState('overview')
  const { projects } = useStore()

  // Calculate insights
  const totalNotes = project.notes.length
  const totalCards = project.cards.length
  const totalWords = project.notes.reduce((acc, note) => 
    acc + (note.content.text?.split(' ').length || 0), 0
  )
  const totalTags = Array.from(new Set(
    project.notes.flatMap(note => note.tags || [])
      .concat(project.cards.flatMap(card => card.tags))
  )).length

  const averageCardDifficulty = project.cards.length > 0 
    ? project.cards.reduce((acc, card) => acc + card.difficulty, 0) / project.cards.length
    : 0

  const studyStreak = 7 // Mock data
  const totalStudyTime = 255 // Mock data in minutes
  const retentionRate = 85 // Mock data

  const recentActivity = [
    { action: 'Created note', item: 'Introduction to Biology', time: '2 hours ago', type: 'note' },
    { action: 'Studied flashcards', item: '15 cards reviewed', time: '4 hours ago', type: 'study' },
    { action: 'Added citation', item: 'Page 42 reference', time: '1 day ago', type: 'citation' },
    { action: 'Generated concept map', item: 'Chapter 3 concepts', time: '2 days ago', type: 'map' },
  ]

  const studySuggestions = [
    {
      title: 'Review Difficult Cards',
      description: 'You have 8 hard flashcards that need attention',
      priority: 'high',
      action: 'Start Review'
    },
    {
      title: 'Complete Chapter 3',
      description: 'Add more notes to complete the chapter outline',
      priority: 'medium',
      action: 'Add Notes'
    },
    {
      title: 'Create Concept Map',
      description: 'Visualize relationships between key concepts',
      priority: 'low',
      action: 'Create Map'
    }
  ]

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Insights & Analytics</h2>
            <p className="text-muted-foreground">
              Track your learning progress and get personalized recommendations
            </p>
          </div>
          <Badge variant="outline" className="text-sm">
            <Calendar className="h-3 w-3 mr-1" />
            Last updated: {new Date().toLocaleDateString()}
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Notes</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalNotes}</div>
              <p className="text-xs text-muted-foreground">
                {totalWords} words total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Flashcards</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCards}</div>
              <p className="text-xs text-muted-foreground">
                Avg difficulty: {averageCardDifficulty.toFixed(1)}/3
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatDuration(totalStudyTime * 60)}</div>
              <p className="text-xs text-muted-foreground">
                {studyStreak} day streak
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Retention Rate</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{retentionRate}%</div>
              <p className="text-xs text-muted-foreground">
                +3% from last week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Study Time Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Study Time This Week</CardTitle>
                  <CardDescription>
                    Daily study time in minutes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={studyTimeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="time" 
                        stroke="#8884d8" 
                        fill="#8884d8" 
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Note Types Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Note Types</CardTitle>
                  <CardDescription>
                    Distribution of different note formats
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={noteTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {noteTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Flashcard Difficulty */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Flashcard Difficulty</CardTitle>
                  <CardDescription>
                    Distribution of card difficulty levels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={flashcardDifficultyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Retention Rate */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Retention Rate</CardTitle>
                  <CardDescription>
                    Learning retention over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={retentionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="retention" 
                        stroke="#8884d8" 
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>
                  Your latest learning activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="p-2 rounded-full bg-primary/10">
                        {activity.type === 'note' && <FileText className="h-4 w-4 text-primary" />}
                        {activity.type === 'study' && <BookOpen className="h-4 w-4 text-primary" />}
                        {activity.type === 'citation' && <Target className="h-4 w-4 text-primary" />}
                        {activity.type === 'map' && <Brain className="h-4 w-4 text-primary" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.item}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Study Recommendations</CardTitle>
                <CardDescription>
                  Personalized suggestions to improve your learning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studySuggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 p-4 border rounded-lg"
                    >
                      <div className="p-2 rounded-full bg-primary/10">
                        {suggestion.priority === 'high' && <AlertCircle className="h-4 w-4 text-red-500" />}
                        {suggestion.priority === 'medium' && <Clock className="h-4 w-4 text-yellow-500" />}
                        {suggestion.priority === 'low' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{suggestion.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {suggestion.description}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        {suggestion.action}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievement Badges */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
                <CardDescription>
                  Your learning milestones and badges
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { title: 'First Note', icon: <FileText className="h-6 w-6" />, earned: true },
                    { title: 'Study Streak', icon: <Zap className="h-6 w-6" />, earned: true },
                    { title: 'Flashcard Master', icon: <BookOpen className="h-6 w-6" />, earned: true },
                    { title: 'Concept Mapper', icon: <Brain className="h-6 w-6" />, earned: false },
                  ].map((achievement, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 border rounded-lg",
                        achievement.earned 
                          ? "bg-primary/5 border-primary/20" 
                          : "bg-muted/50 border-muted"
                      )}
                    >
                      <div className={cn(
                        "p-2 rounded-full",
                        achievement.earned ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                      )}>
                        {achievement.icon}
                      </div>
                      <span className={cn(
                        "text-sm font-medium text-center",
                        achievement.earned ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {achievement.title}
                      </span>
                      {achievement.earned && (
                        <Star className="h-3 w-3 text-yellow-500" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
