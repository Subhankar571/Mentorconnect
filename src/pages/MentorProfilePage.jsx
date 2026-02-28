import { useEffect, useState } from 'react'
import { CalendarClock } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { mockApi } from '../api/mockApi'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Skeleton } from '../components/ui/Skeleton'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/shared/PageTransition'

export function MentorProfilePage() {
  const { mentorId } = useParams()
  const [mentor, setMentor] = useState(null)

  useEffect(() => {
    mockApi.getMentorById(mentorId).then(setMentor)
  }, [mentorId])

  if (!mentor) {
    return (
      <section className="section-shell py-12">
        <Skeleton className="h-80" />
      </section>
    )
  }

  return (
    <PageTransition>
      <section className="section-shell py-12">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Card>
            <div className="flex flex-col gap-5 sm:flex-row">
              <img src={mentor.image} alt={mentor.name} className="h-32 w-32 rounded-2xl object-cover" />
              <div>
                <h1 className="text-3xl font-bold">{mentor.name}</h1>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{mentor.title}</p>
                <p className="mt-2 text-sm">⭐ {mentor.rating} • {mentor.sessions} sessions • ${mentor.price}/session</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mentor.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-6 text-slate-700 dark:text-slate-200">{mentor.bio}</p>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">Availability Calendar</h2>
            <div className="mt-4 grid gap-2">
              {mentor.availability.map((slot) => (
                <div
                  key={slot}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                >
                  <CalendarClock className="mr-2 inline h-4 w-4 text-brand-500" />
                  {slot}
                </div>
              ))}
            </div>
            <Link to={`/booking/${mentor.id}`} className="mt-5 block">
              <Button className="w-full">Book Session</Button>
            </Link>
          </Card>
        </div>

        <Card className="mt-6">
          <h2 className="text-xl font-bold">Reviews & Ratings</h2>
          <div className="mt-4 space-y-3">
            {mentor.reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="font-semibold">
                  {review.name} • {'⭐'.repeat(review.stars)}
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{review.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PageTransition>
  )
}
