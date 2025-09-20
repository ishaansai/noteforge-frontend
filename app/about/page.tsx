'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Zap, 
  Brain, 
  Target, 
  Users, 
  Award,
  Keyboard,
  Command,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { useRouter } from 'next/navigation'

export default function AboutPage() {
  const router = useRouter()

  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Generation",
      description: "Transform any content into structured, comprehensive study materials with advanced AI."
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Multiple Formats",
      description: "Choose from Cornell notes, bullet points, outlines, or Q&A formats to match your learning style."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Smart Flashcards",
      description: "Automatically generate flashcards with spaced repetition for optimal retention."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Concept Mapping",
      description: "Visualize relationships between ideas with interactive concept maps."
    }
  ]

  const keyboardShortcuts = [
    { key: '⌘K', description: 'Open command palette' },
    { key: '⌘N', description: 'New project' },
    { key: '⌘S', description: 'Save project' },
    { key: '⌘E', description: 'Export project' },
    { key: '⌘/', description: 'Toggle sidebar' },
    { key: '⌘T', description: 'Toggle theme' },
    { key: '⌘+', description: 'Zoom in' },
    { key: '⌘-', description: 'Zoom out' },
    { key: '⌘0', description: 'Reset zoom' },
    { key: '⌘⇧P', description: 'Generate notes' },
    { key: '⌘⇧F', description: 'Create flashcards' },
    { key: '⌘⇧M', description: 'Create concept map' },
  ]

  const stats = [
    { icon: <Users className="h-5 w-5" />, value: "50K+", label: "Students Helped" },
    { icon: <BookOpen className="h-5 w-5" />, value: "1M+", label: "Notes Created" },
    { icon: <Zap className="h-5 w-5" />, value: "95%", label: "Retention Rate" },
    { icon: <Award className="h-5 w-5" />, value: "4.9/5", label: "User Rating" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center py-16 md:py-24"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <Badge variant="outline" className="mb-4">
              <Star className="h-3 w-3 mr-1" />
              AI-Powered Study Platform
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About{' '}
              <span className="gradient-text">NoteForge</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              We're revolutionizing how students learn by combining the power of AI 
              with intuitive design to create the ultimate study companion.
            </p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button 
                size="lg" 
                onClick={() => router.push('/')}
                className="text-lg px-8 py-6 h-auto"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => router.push('/settings')}
                className="text-lg px-8 py-6 h-auto"
              >
                View Settings
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="flex flex-wrap justify-center gap-8 mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                  {stat.icon}
                  <span className="font-semibold text-foreground">{stat.value}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Features Section */}
        <motion.section 
          className="py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose NoteForge?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built with students in mind, NoteForge combines cutting-edge AI technology 
              with intuitive design to supercharge your learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full glass-card hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* How It Works */}
        <motion.section 
          className="py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform any content into comprehensive study materials in just three simple steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Import Your Content",
                description: "Upload a PDF or paste a YouTube URL. Our AI will extract and analyze the content automatically.",
                icon: <BookOpen className="h-8 w-8" />
              },
              {
                step: "2",
                title: "AI Generates Notes",
                description: "Choose your preferred format and let our AI create structured, comprehensive study materials.",
                icon: <Brain className="h-8 w-8" />
              },
              {
                step: "3",
                title: "Study & Master",
                description: "Use flashcards, concept maps, and insights to reinforce your learning and track progress.",
                icon: <Target className="h-8 w-8" />
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="text-2xl font-bold text-primary mb-2">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Keyboard Shortcuts */}
        <motion.section 
          className="py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Keyboard Shortcuts
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Speed up your workflow with these essential keyboard shortcuts.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Keyboard className="h-5 w-5" />
                Essential Shortcuts
              </CardTitle>
              <CardDescription>
                Master these shortcuts to become a NoteForge power user
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {keyboardShortcuts.map((shortcut, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-sm">{shortcut.description}</span>
                    <Badge variant="outline" className="font-mono">
                      {shortcut.key}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* CTA Section */}
        <motion.section 
          className="py-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="max-w-2xl mx-auto glass-card">
            <CardHeader>
              <CardTitle className="text-3xl mb-4">
                Ready to Transform Your Learning?
              </CardTitle>
              <CardDescription className="text-lg">
                Join thousands of students who are already studying smarter with NoteForge.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  onClick={() => router.push('/')}
                  className="text-lg px-8 py-6 h-auto"
                >
                  Start Creating Notes
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => router.push('/settings')}
                  className="text-lg px-8 py-6 h-auto"
                >
                  Explore Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </main>
    </div>
  )
}
