'use client'

import { useState, useEffect } from 'react'
import { User, Palette, Globe, Accessibility } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Navigation } from '@/components/navigation'

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState('Benjamin')
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system')
  const [highContrast, setHighContrast] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [simpleExplanations, setSimpleExplanations] = useState(true)
  const [language, setLanguage] = useState('en')

  // Apply theme changes
  useEffect(() => {
    const root = document.documentElement
    
    if (theme === 'dark') {
      root.classList.add('dark')
    } else if (theme === 'light') {
      root.classList.remove('dark')
    } else {
      // System preference
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }
  }, [theme])

  // Apply high contrast mode
  useEffect(() => {
    const root = document.documentElement
    
    if (highContrast) {
      if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        root.setAttribute('data-theme', 'high-contrast-dark')
      } else {
        root.setAttribute('data-theme', 'high-contrast')
      }
    } else {
      root.removeAttribute('data-theme')
    }
  }, [highContrast, theme])

  // Apply reduce motion preference
  useEffect(() => {
    if (reduceMotion) {
      document.documentElement.style.setProperty('--animation-duration', '0.01ms')
    } else {
      document.documentElement.style.removeProperty('--animation-duration')
    }
  }, [reduceMotion])

  const handleSave = () => {
    // In a real app, this would save to backend/localStorage
    console.log('[v0] Settings saved:', {
      displayName,
      theme,
      highContrast,
      reduceMotion,
      simpleExplanations,
      language,
    })
    
    alert('Settings saved successfully!')
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-balance">Settings</h1>
          <p className="mt-2 text-lg text-muted-foreground leading-relaxed">
            Customize your experience and accessibility preferences
          </p>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" aria-hidden="true" />
                Profile
              </CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="displayName" className="text-base">
                  Display name
                </Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="text-base"
                  placeholder="Your name"
                />
                <p className="text-sm text-muted-foreground">
                  This is how we'll greet you in the app
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" aria-hidden="true" />
                Appearance
              </CardTitle>
              <CardDescription>Customize how the app looks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="theme" className="text-base">
                  Color theme
                </Label>
                <Select value={theme} onValueChange={(value: any) => setTheme(value)}>
                  <SelectTrigger id="theme" className="text-base">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System default</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  Choose between light and dark mode, or follow your device settings
                </p>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <Label htmlFor="highContrast" className="text-base font-medium">
                    High contrast mode
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Increases contrast between text and background for better readability
                  </p>
                </div>
                <Switch
                  id="highContrast"
                  checked={highContrast}
                  onCheckedChange={setHighContrast}
                />
              </div>
            </CardContent>
          </Card>

          {/* Accessibility Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Accessibility className="h-5 w-5 text-primary" aria-hidden="true" />
                Accessibility
              </CardTitle>
              <CardDescription>Options to improve usability and comfort</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <Label htmlFor="reduceMotion" className="text-base font-medium">
                    Reduce motion
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Minimizes animations and transitions throughout the app
                  </p>
                </div>
                <Switch
                  id="reduceMotion"
                  checked={reduceMotion}
                  onCheckedChange={setReduceMotion}
                />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <Label htmlFor="simpleExplanations" className="text-base font-medium">
                    Use simpler explanations
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    The Health Guide will use everyday language and avoid medical jargon
                  </p>
                </div>
                <Switch
                  id="simpleExplanations"
                  checked={simpleExplanations}
                  onCheckedChange={setSimpleExplanations}
                />
              </div>
            </CardContent>
          </Card>

          {/* Language Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
                Language & Region
              </CardTitle>
              <CardDescription>Choose your preferred language</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language" className="text-base">
                  Display language
                </Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger id="language" className="text-base">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español (Spanish)</SelectItem>
                    <SelectItem value="fr">Français (French)</SelectItem>
                    <SelectItem value="de">Deutsch (German)</SelectItem>
                    <SelectItem value="zh">中文 (Chinese)</SelectItem>
                    <SelectItem value="ar">العربية (Arabic)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  Heidi supports over 70 languages for health guidance
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button size="lg" onClick={handleSave}>
              Save changes
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
