'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Send, Calendar, Pill } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { mockPatient, getNextAppointment } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

function ChatContent() {
  const searchParams = useSearchParams()
  const prefilledQuestion = searchParams.get('question')
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your Health Guide. I'm here to help you understand your appointments, medications, and answer health questions in simple language. What would you like to know?",
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const nextAppointment = getNextAppointment(mockPatient.appointments)

  useEffect(() => {
    if (prefilledQuestion) {
      setInput(prefilledQuestion)
    }
  }, [prefilledQuestion])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Call the API route
    try {
      const response = await fetch('/api/heidi/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          patientContext: {
            name: mockPatient.name,
            appointments: mockPatient.appointments,
            medications: mockPatient.medications,
          },
        }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('[v0] Error calling Heidi API:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickQuestion = (question: string) => {
    setInput(question)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-balance">AI Health Guide</h1>
          <p className="mt-2 text-lg text-muted-foreground leading-relaxed">
            Get answers to your health questions in simple language
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            <Card className="flex h-[600px] flex-col">
              <CardHeader className="border-b">
                <CardTitle className="text-lg">Chat</CardTitle>
                <CardDescription>
                  Ask about your appointments, medications, or health concerns
                </CardDescription>
              </CardHeader>
              
              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex gap-3',
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      <div
                        className={cn(
                          'max-w-[80%] rounded-lg px-4 py-3 leading-relaxed',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        )}
                      >
                        <p className="text-sm sm:text-base">{message.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start gap-3">
                      <div className="max-w-[80%] rounded-lg bg-muted px-4 py-3">
                        <p className="text-sm text-muted-foreground">Thinking...</p>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </CardContent>

              {/* Input Form */}
              <div className="border-t p-4">
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about your appointments, medications or next steps..."
                    className="flex-1 text-base"
                    disabled={isLoading}
                    aria-label="Type your health question"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isLoading || !input.trim()}
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>

          {/* Patient Summary Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Summary</CardTitle>
                <CardDescription>Quick overview of your health journey</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    You have {mockPatient.appointments.filter(a => a.status === 'upcoming').length} upcoming{' '}
                    {mockPatient.appointments.filter(a => a.status === 'upcoming').length === 1 ? 'appointment' : 'appointments'}{' '}
                    and {mockPatient.medications.length} active{' '}
                    {mockPatient.medications.length === 1 ? 'medication' : 'medications'}
                  </p>
                </div>

                {nextAppointment && (
                  <div className="rounded-lg border bg-accent/50 p-3">
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                      <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                      Next Appointment
                    </div>
                    <p className="text-sm font-semibold">{nextAppointment.type}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(nextAppointment.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      at {nextAppointment.time}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{nextAppointment.doctor}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 w-full text-xs"
                      onClick={() => handleQuickQuestion(`What should I expect at my ${nextAppointment.type}?`)}
                    >
                      Ask about this appointment
                    </Button>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Pill className="h-4 w-4 text-primary" aria-hidden="true" />
                    Current Medications
                  </div>
                  {mockPatient.medications.slice(0, 3).map((med) => (
                    <button
                      key={med.id}
                      onClick={() => handleQuickQuestion(`Can you explain what ${med.name} does?`)}
                      className="w-full rounded-lg border bg-card p-2 text-left text-xs transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <p className="font-medium">{med.name}</p>
                      <p className="text-muted-foreground">{med.dose}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent/50">
              <CardHeader>
                <CardTitle className="text-base">Quick Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-xs"
                  onClick={() => handleQuickQuestion('What should I bring to my next appointment?')}
                >
                  What to bring to appointments?
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-xs"
                  onClick={() => handleQuickQuestion('When should I take my medications?')}
                >
                  When to take medications?
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-xs"
                  onClick={() => handleQuickQuestion('What questions should I ask my doctor?')}
                >
                  Questions for my doctor?
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center p-8">
          <p>Loading chat...</p>
        </div>
      </div>
    }>
      <ChatContent />
    </Suspense>
  )
}
