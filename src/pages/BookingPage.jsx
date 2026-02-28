import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, CheckCircle2 } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { mockApi } from '../api/mockApi'
import { Card } from '../components/ui/Card'
import { Select } from '../components/ui/Select'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/shared/PageTransition'

const timeSlots = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '07:00 PM']

export function BookingPage() {
  const navigate = useNavigate()
  const { mentorId } = useParams()
  const [mentors, setMentors] = useState([])
  const [selectedMentor, setSelectedMentor] = useState(mentorId || '')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[0])
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    mockApi.getMentors().then(setMentors)
  }, [])

  const mentorOptions = useMemo(
    () => [{ value: '', label: 'Choose mentor' }, ...mentors.map((mentor) => ({ value: mentor.id, label: mentor.name }))],
    [mentors],
  )

  const bookSession = () => {
    if (!selectedMentor || !selectedDate || !selectedSlot) {
      toast.error('Please select mentor, date, and time slot')
      return
    }
    setConfirmed(true)
    toast.success('Session booked successfully')
  }

  return (
    <PageTransition>
      <section className="section-shell py-12">
        <h1 className="text-3xl font-bold">Booking System</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Choose mentor, date, and slot to confirm your session.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-xl font-bold">Session Details</h2>
            <div className="mt-4 space-y-4">
              <Select
                label="Mentor"
                options={mentorOptions}
                value={selectedMentor}
                onChange={(event) => setSelectedMentor(event.target.value)}
              />
              <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <span>Select Date</span>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white/85 px-3 py-2.5 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900/70"
                />
              </label>
              <Select
                label="Time Slot"
                options={timeSlots.map((slot) => ({ value: slot, label: slot }))}
                value={selectedSlot}
                onChange={(event) => setSelectedSlot(event.target.value)}
              />
              <Button className="w-full" onClick={bookSession}>
                Confirm Session
              </Button>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">Confirmation</h2>
            {confirmed ? (
              <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200">
                <CheckCircle2 className="mb-2 h-6 w-6" />
                <p className="font-semibold">Your session is confirmed.</p>
                <p className="mt-1 text-sm">
                  Mentor ID: {selectedMentor} | Date: {selectedDate} | Slot: {selectedSlot}
                </p>
                <Button className="mt-4" variant="secondary" onClick={() => navigate('/dashboard/user')}>
                  Go to Dashboard
                </Button>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-slate-500 dark:border-slate-700 dark:text-slate-300">
                <CalendarDays className="mb-2 h-6 w-6" />
                Session summary will appear here after confirmation.
              </div>
            )}
          </Card>
        </div>
      </section>
    </PageTransition>
  )
}
