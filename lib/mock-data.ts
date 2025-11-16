export interface Appointment {
  id: string
  date: string
  time: string
  location: string
  doctor: string
  type: string
  description: string
  status: 'upcoming' | 'past'
}

export interface Medication {
  id: string
  name: string
  dose: string
  frequency: string
  purpose: string
  timeOfDay: string
}

export interface HealthEvent {
  id: string
  date: string
  title: string
  description: string
  type: 'appointment' | 'medication' | 'milestone'
}

export interface PatientData {
  name: string
  email: string
  appointments: Appointment[]
  medications: Medication[]
  healthTimeline: HealthEvent[]
}

export const mockPatient: PatientData = {
  name: 'Benjamin',
  email: 'benjamin@example.com',
  appointments: [
    {
      id: '1',
      date: '2025-11-20',
      time: '10:00 AM',
      location: 'City Medical Center, Room 304',
      doctor: 'Dr. Sarah Chen',
      type: 'Cardiology Follow-up',
      description: 'Regular check-up to monitor blood pressure and heart health',
      status: 'upcoming',
    },
    {
      id: '2',
      date: '2025-12-05',
      time: '2:30 PM',
      location: 'Community Health Clinic',
      doctor: 'Dr. James Wilson',
      type: 'General Check-up',
      description: 'Annual physical examination and health assessment',
      status: 'upcoming',
    },
    {
      id: '3',
      date: '2025-10-15',
      time: '9:00 AM',
      location: 'City Medical Center, Room 201',
      doctor: 'Dr. Sarah Chen',
      type: 'Initial Cardiology Consultation',
      description: 'First visit to discuss blood pressure concerns',
      status: 'past',
    },
  ],
  medications: [
    {
      id: '1',
      name: 'Lisinopril',
      dose: '10 mg',
      frequency: 'Once daily',
      purpose: 'Helps manage your blood pressure and reduces strain on your heart',
      timeOfDay: 'Morning',
    },
    {
      id: '2',
      name: 'Aspirin',
      dose: '81 mg',
      frequency: 'Once daily',
      purpose: 'Helps prevent blood clots and supports heart health',
      timeOfDay: 'Morning',
    },
    {
      id: '3',
      name: 'Vitamin D3',
      dose: '2000 IU',
      frequency: 'Once daily',
      purpose: 'Supports bone health and immune system function',
      timeOfDay: 'Afternoon',
    },
  ],
  healthTimeline: [
    {
      id: '1',
      date: '2025-11-20',
      title: 'Cardiology Follow-up with Dr. Sarah Chen',
      description: 'Regular check-up to monitor blood pressure and heart health',
      type: 'appointment',
    },
    {
      id: '2',
      date: '2025-12-05',
      title: 'General Check-up with Dr. James Wilson',
      description: 'Annual physical examination and health assessment',
      type: 'appointment',
    },
    {
      id: '3',
      date: '2025-10-15',
      title: 'Started blood pressure medication',
      description: 'Began taking Lisinopril as prescribed by Dr. Chen',
      type: 'medication',
    },
    {
      id: '4',
      date: '2025-10-15',
      title: 'Initial Cardiology Consultation',
      description: 'First visit with Dr. Chen to discuss blood pressure concerns',
      type: 'appointment',
    },
  ],
}

export function getTodaysMedications(medications: Medication[]) {
  return medications.filter(med => med.timeOfDay === 'Morning' || med.timeOfDay === 'Afternoon')
}

export function getNextAppointment(appointments: Appointment[]) {
  const upcoming = appointments
    .filter(apt => apt.status === 'upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  return upcoming[0] || null
}

export function getUpcomingAppointments(appointments: Appointment[]) {
  return appointments
    .filter(apt => apt.status === 'upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function getPastAppointments(appointments: Appointment[]) {
  return appointments
    .filter(apt => apt.status === 'past')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
