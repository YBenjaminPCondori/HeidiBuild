'use client'

import { useState } from 'react'
import { Calendar, Pill, Milestone, Clock, MapPin, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { mockPatient } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

type FilterType = 'all' | 'upcoming' | 'past'

export default function TimelinePage() {
  const [filter, setFilter] = useState<FilterType>('upcoming')

  const getIconForType = (type: string) => {
    switch (type) {
      case 'appointment':
        return Calendar
      case 'medication':
        return Pill
      default:
        return Milestone
    }
  }

  const filteredTimeline = mockPatient.healthTimeline
    .filter((event) => {
      if (filter === 'all') return true
      const eventDate = new Date(event.date)
      const today = new Date()
      
      if (filter === 'upcoming') {
        return eventDate >= today
      } else {
        return eventDate < today
      }
    })
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime()
      const dateB = new Date(b.date).getTime()
      return filter === 'past' ? dateB - dateA : dateA - dateB
    })

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-balance">Your Health Timeline</h1>
          <p className="mt-2 text-lg text-muted-foreground leading-relaxed">
            A complete view of your appointments and health milestones
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Timeline filters">
          <Button
            variant={filter === 'upcoming' ? 'default' : 'outline'}
            onClick={() => setFilter('upcoming')}
            size="lg"
          >
            Upcoming
          </Button>
          <Button
            variant={filter === 'past' ? 'default' : 'outline'}
            onClick={() => setFilter('past')}
            size="lg"
          >
            Past
          </Button>
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            size="lg"
          >
            All
          </Button>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-0.5 bg-border"
            aria-hidden="true"
          />

          {filteredTimeline.map((event, index) => {
            const Icon = getIconForType(event.type)
            const eventDate = new Date(event.date)
            const isUpcoming = eventDate >= new Date()

            // Find full appointment details if this is an appointment
            const appointment = event.type === 'appointment' 
              ? mockPatient.appointments.find(apt => 
                  new Date(apt.date).toDateString() === eventDate.toDateString() &&
                  apt.type === event.title.split(' with ')[0]
                )
              : null

            return (
              <Card
                key={event.id}
                className={cn(
                  'relative ml-14',
                  isUpcoming && 'border-primary/50 bg-accent/30'
                )}
              >
                {/* Timeline dot and icon */}
                <div
                  className={cn(
                    'absolute -left-[4.25rem] top-6 flex h-12 w-12 items-center justify-center rounded-full border-4 border-background',
                    isUpcoming ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <CardContent className="pt-6">
                  <div className="mb-2 flex items-start justify-between gap-4">
                    <time
                      dateTime={event.date}
                      className="text-sm font-medium text-muted-foreground"
                    >
                      {eventDate.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                    {isUpcoming && (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                        Upcoming
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-balance">{event.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {event.description}
                  </p>

                  {/* Show additional appointment details if available */}
                  {appointment && (
                    <div className="mt-3 space-y-1.5 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{appointment.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{appointment.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{appointment.doctor}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}

          {filteredTimeline.length === 0 && (
            <Card className="ml-14">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  No {filter === 'all' ? '' : filter} events to show
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
