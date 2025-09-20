'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  Palette, 
  Type, 
  Download, 
  Smartphone, 
  Monitor,
  Sun,
  Moon,
  Volume2,
  Bell,
  Shield,
  Database,
  HelpCircle,
  Keyboard,
  Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { useStore } from '@/store/useStore'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('appearance')
  const { settings, updateSettings } = useStore()
  const { theme, setTheme } = useTheme()

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
    updateSettings({ theme: newTheme as any })
  }

  const handleDensityChange = (density: string) => {
    updateSettings({ density: density as any })
  }

  const handleFontSizeChange = (fontSize: string) => {
    updateSettings({ fontSize: fontSize as any })
  }

  const handleFontFamilyChange = (fontFamily: string) => {
    updateSettings({ fontFamily: fontFamily as any })
  }

  const handleExportFormatChange = (format: string) => {
    updateSettings({ exportFormat: format as any })
  }

  const handleSettingToggle = (key: keyof typeof settings, value: boolean) => {
    updateSettings({ [key]: value })
  }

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

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-muted-foreground">
              Customize your NoteForge experience with these settings.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="appearance" className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Appearance
              </TabsTrigger>
              <TabsTrigger value="editor" className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Editor
              </TabsTrigger>
              <TabsTrigger value="export" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </TabsTrigger>
              <TabsTrigger value="pwa" className="flex items-center gap-2">
                <Smartphone className="h-4 w-4" />
                PWA
              </TabsTrigger>
              <TabsTrigger value="help" className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" />
                Help
              </TabsTrigger>
            </TabsList>

            <TabsContent value="appearance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Theme & Appearance
                  </CardTitle>
                  <CardDescription>
                    Customize the look and feel of the application
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Theme</Label>
                    <Select value={theme} onValueChange={handleThemeChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">
                          <div className="flex items-center gap-2">
                            <Sun className="h-4 w-4" />
                            Light
                          </div>
                        </SelectItem>
                        <SelectItem value="dark">
                          <div className="flex items-center gap-2">
                            <Moon className="h-4 w-4" />
                            Dark
                          </div>
                        </SelectItem>
                        <SelectItem value="system">
                          <div className="flex items-center gap-2">
                            <Monitor className="h-4 w-4" />
                            System
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Density</Label>
                    <Select value={settings.density} onValueChange={handleDensityChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="comfortable">Comfortable</SelectItem>
                        <SelectItem value="spacious">Spacious</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Font Size</Label>
                    <Select value={settings.fontSize} onValueChange={handleFontSizeChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sm">Small</SelectItem>
                        <SelectItem value="base">Medium</SelectItem>
                        <SelectItem value="lg">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Font Family</Label>
                    <Select value={settings.fontFamily} onValueChange={handleFontFamilyChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="system">System</SelectItem>
                        <SelectItem value="serif">Serif</SelectItem>
                        <SelectItem value="mono">Monospace</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="editor" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Type className="h-5 w-5" />
                    Editor Settings
                  </CardTitle>
                  <CardDescription>
                    Configure the note editor behavior and features
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Auto Save</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically save changes as you type
                      </p>
                    </div>
                    <Switch
                      checked={settings.autoSave}
                      onCheckedChange={(checked) => handleSettingToggle('autoSave', checked)}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Line Numbers</Label>
                      <p className="text-sm text-muted-foreground">
                        Display line numbers in the editor
                      </p>
                    </div>
                    <Switch
                      checked={settings.showLineNumbers}
                      onCheckedChange={(checked) => handleSettingToggle('showLineNumbers', checked)}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Spell Check</Label>
                      <p className="text-sm text-muted-foreground">
                        Check spelling as you type
                      </p>
                    </div>
                    <Switch
                      checked={settings.enableSpellCheck}
                      onCheckedChange={(checked) => handleSettingToggle('enableSpellCheck', checked)}
                    />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>Default Note Format</Label>
                    <Select value={settings.defaultFormat} onValueChange={(value) => updateSettings({ defaultFormat: value as any })}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bulleted">Bulleted</SelectItem>
                        <SelectItem value="outline">Outline</SelectItem>
                        <SelectItem value="cornell">Cornell</SelectItem>
                        <SelectItem value="qa">Q&A</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="export" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Export Settings
                  </CardTitle>
                  <CardDescription>
                    Configure default export formats and options
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Default Export Format</Label>
                    <Select value={settings.exportFormat} onValueChange={handleExportFormatChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="markdown">Markdown (.md)</SelectItem>
                        <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                        <SelectItem value="docx">Word Document (.docx)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Include Citations</Label>
                      <p className="text-sm text-muted-foreground">
                        Include source citations in exports
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Include Metadata</Label>
                      <p className="text-sm text-muted-foreground">
                        Include creation date and tags in exports
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pwa" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5" />
                    Progressive Web App
                  </CardTitle>
                  <CardDescription>
                    Install NoteForge as a native app on your device
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center py-8">
                    <Smartphone className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Install NoteForge</h3>
                    <p className="text-muted-foreground mb-4">
                      Get the full app experience with offline access and native performance.
                    </p>
                    <Button>
                      <Download className="h-4 w-4 mr-2" />
                      Install App
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">PWA Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Database className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="font-medium">Offline Access</p>
                          <p className="text-sm text-muted-foreground">Work without internet</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium">Secure</p>
                          <p className="text-sm text-muted-foreground">Your data stays private</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Bell className="h-5 w-5 text-purple-500" />
                        <div>
                          <p className="font-medium">Notifications</p>
                          <p className="text-sm text-muted-foreground">Study reminders</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Volume2 className="h-5 w-5 text-orange-500" />
                        <div>
                          <p className="font-medium">Native Feel</p>
                          <p className="text-sm text-muted-foreground">App-like experience</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="help" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Keyboard className="h-5 w-5" />
                      Keyboard Shortcuts
                    </CardTitle>
                    <CardDescription>
                      Speed up your workflow with these shortcuts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {keyboardShortcuts.map((shortcut, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm">{shortcut.description}</span>
                          <Badge variant="outline" className="font-mono">
                            {shortcut.key}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="h-5 w-5" />
                      About NoteForge
                    </CardTitle>
                    <CardDescription>
                      Version and system information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Version</span>
                        <span className="text-sm text-muted-foreground">1.0.0</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Build</span>
                        <span className="text-sm text-muted-foreground">2024.01.15</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Platform</span>
                        <span className="text-sm text-muted-foreground">Web</span>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full">
                        Check for Updates
                      </Button>
                      <Button variant="outline" className="w-full">
                        View Documentation
                      </Button>
                      <Button variant="outline" className="w-full">
                        Report Issue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
