import { Calendar, MessageCircle, Pill, Clock, MapPin, User } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigation } from '@/components/navigation'
import { mockPatient, getNextAppointment, getTodaysMedications } from '@/lib/mock-data'

export default function DashboardPage() {
  const nextAppointment = getNextAppointment(mockPatient.appointments)
  const todaysMeds = getTodaysMedications(mockPatient.medications)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-balance leading-tight">
            Hi {mockPatient.name}, here&apos;s what&apos;s coming up
          </h1>
          <p className="mt-2 text-lg text-muted-foreground leading-relaxed">
            Your health journey at a glance
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Next Appointment Card */}
          {nextAppointment && (
            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Calendar className="h-5 w-5 text-primary" aria-hidden="true" />
                      Next Appointment
                    </CardTitle>
                    <CardDescription className="mt-1 text-base">
                      Your upcoming visit
                    </CardDescription>
                  </div>
                  <Button asChild variant="outline">
                    <Link href="/timeline">View all</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border bg-accent/50 p-4">
                  <h3 className="text-lg font-semibold text-balance">{nextAppointment.type}</h3>
                  <div className="mt-3 space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {new Date(nextAppointment.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}{' '}
                        at {nextAppointment.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{nextAppointment.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{nextAppointment.doctor}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed">{nextAppointment.description}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Today's Medications Card */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Pill className="h-5 w-5 text-primary" aria-hidden="true" />
                    Today&apos;s Medications
                  </CardTitle>
                  <CardDescription className="mt-1 text-base">
                    {todaysMeds.length} {todaysMeds.length === 1 ? 'medication' : 'medications'} to take
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {todaysMeds.map((med) => (
                <div key={med.id} className="rounded-lg border bg-card p-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="font-semibold">{med.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dose} - {med.timeOfDay}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <Button asChild variant="outline" className="w-full">
                <Link href="/medications">View all medications</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Health Guide Card */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                AI Health Guide
              </CardTitle>
              <CardDescription className="text-primary-foreground/80 text-base">
                Get answers to your health questions in simple language
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm leading-relaxed opacity-90">
                Ask about your appointments, medications, or what to expect from upcoming visits
              </p>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/chat">Open Health Guide</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Quick actions</h2>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" size="lg">
              <Link href="/timeline">
                <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
                View Timeline
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/medications">
                <Pill className="mr-2 h-4 w-4" aria-hidden="true" />
                View Medications
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
