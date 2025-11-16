'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Pill, Clock, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Navigation } from '@/components/navigation'
import { mockPatient, type Medication } from '@/lib/mock-data'

export default function MedicationsPage() {
  const router = useRouter()
  const [selectedMed, setSelectedMed] = useState<Medication | null>(null)

  const handleExplainClick = (med: Medication) => {
    // Navigate to chat with prefilled question
    const question = `Can you explain what ${med.name} does in simple terms?`
    router.push(`/chat?question=${encodeURIComponent(question)}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-balance">Your Medications</h1>
          <p className="mt-2 text-lg text-muted-foreground leading-relaxed">
            Current medications and what they&apos;re for
          </p>
        </div>

        <div className="grid gap-4">
          {mockPatient.medications.map((med) => (
            <Card key={med.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Pill className="h-5 w-5 text-primary" aria-hidden="true" />
                      {med.name}
                    </CardTitle>
                    <CardDescription className="mt-1 text-base">
                      {med.dose} • {med.frequency}
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedMed(med)}
                  >
                    <Info className="mr-2 h-4 w-4" aria-hidden="true" />
                    Details
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-lg bg-accent/50 p-4">
                  <p className="text-sm font-medium text-muted-foreground">Purpose</p>
                  <p className="mt-1 leading-relaxed">{med.purpose}</p>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Take in the {med.timeOfDay.toLowerCase()}</span>
                </div>

                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => handleExplainClick(med)}
                >
                  Ask Health Guide about this medication
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Medication Detail Dialog */}
        <Dialog open={!!selectedMed} onOpenChange={(open) => !open && setSelectedMed(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <Pill className="h-5 w-5 text-primary" aria-hidden="true" />
                {selectedMed?.name}
              </DialogTitle>
              <DialogDescription className="text-base">
                Full medication details
              </DialogDescription>
            </DialogHeader>
            {selectedMed && (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Dosage</p>
                  <p className="mt-1 text-base">{selectedMed.dose}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Frequency</p>
                  <p className="mt-1 text-base">{selectedMed.frequency}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">When to take</p>
                  <p className="mt-1 text-base">{selectedMed.timeOfDay}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Purpose</p>
                  <p className="mt-1 leading-relaxed">{selectedMed.purpose}</p>
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    handleExplainClick(selectedMed)
                    setSelectedMed(null)
                  }}
                >
                  Ask Health Guide for more information
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
