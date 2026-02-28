import { ArrowRight, CalendarCheck2, Goal, SearchCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { mockApi } from '../api/mockApi'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Skeleton } from '../components/ui/Skeleton'
import { SectionHeader } from '../components/shared/SectionHeader'
import { PageTransition } from '../components/shared/PageTransition'

const features = [
  {
    icon: SearchCheck,
    title: 'Smart Mentor Matching',
    description: 'Find mentors aligned with your goals, skills, and preferred coaching style.',
  },
  {
    icon: CalendarCheck2,
    title: 'Effortless Scheduling',
    description: 'Book sessions in seconds with built-in calendar and time slot management.',
  },
  {
    icon: Goal,
    title: 'Track Real Progress',
    description: 'Visual dashboards to monitor goals, session outcomes, and growth trends.',
  },
]

export function LandingPage() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState({ testimonials: [], faqs: [], featuredMentors: [] })

  useEffect(() => {
    mockApi.getLandingData().then((response) => {
      setData(response)
      setLoading(false)
    })
  }, [])

  return (
    <PageTransition>
      <section className="section-shell py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-7">
            <Badge>Online Mentorship & Coaching</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Turn ambition into results with the right mentor.
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              MentorConnect helps professionals discover expert mentors, book coaching sessions, and track progress with
              clarity.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup">
                <Button className="gap-2">
                  Start Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/mentors">
                <Button variant="secondary">Explore Mentors</Button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="glass animate-float rounded-3xl p-6"
          >
            <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-400 p-6 text-white shadow-soft">
              <p className="text-sm font-medium text-white/85">This Month</p>
              <h3 className="mt-1 text-3xl font-bold">1,480 Sessions</h3>
              <p className="mt-4 text-sm text-white/85">92% mentor-mentee match satisfaction score</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-shell py-14">
        <SectionHeader
          eyebrow="Features"
          title="Everything you need for high-impact mentorship"
          subtitle="Designed for mentees, mentors, and teams who value structure, velocity, and measurable growth."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <feature.icon className="h-6 w-6 text-brand-500" />
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-shell py-14">
        <SectionHeader eyebrow="Mentors" title="Featured mentors" />
        <div className="grid gap-5 md:grid-cols-3">
          {loading
            ? [...Array(3)].map((_, index) => <Skeleton key={index} className="h-64" />)
            : data.featuredMentors.map((mentor) => (
                <Card key={mentor.id} className="overflow-hidden p-0">
                  <img src={mentor.image} alt={mentor.name} className="h-44 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{mentor.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-300">{mentor.title}</p>
                    <p className="mt-2 text-sm">⭐ {mentor.rating} • {mentor.experience} yrs experience</p>
                  </div>
                </Card>
              ))}
        </div>
      </section>

      <section className="section-shell py-14">
        <SectionHeader eyebrow="How It Works" title="Three steps to structured growth" />
        <div className="grid gap-4 md:grid-cols-3">
          {['Discover mentor', 'Book sessions', 'Track outcomes'].map((step, index) => (
            <Card key={step}>
              <p className="text-3xl font-bold text-brand-500">0{index + 1}</p>
              <p className="mt-2 font-semibold">{step}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-shell py-14">
        <SectionHeader eyebrow="Testimonials" title="Loved by professionals and teams" />
        <div className="grid gap-5 md:grid-cols-2">
          {loading
            ? [...Array(2)].map((_, index) => <Skeleton key={index} className="h-36" />)
            : data.testimonials.map((item) => (
                <Card key={item.id}>
                  <p className="text-slate-700 dark:text-slate-200">"{item.quote}"</p>
                  <p className="mt-4 text-sm font-semibold">
                    {item.author} • {item.role}
                  </p>
                </Card>
              ))}
        </div>
      </section>

      <section className="section-shell pb-10 pt-14">
        <SectionHeader eyebrow="FAQ" title="Frequently asked questions" />
        <div className="space-y-3">
          {loading
            ? [...Array(3)].map((_, index) => <Skeleton key={index} className="h-20" />)
            : data.faqs.map((item) => (
                <Card key={item.q}>
                  <p className="font-semibold">{item.q}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.a}</p>
                </Card>
              ))}
        </div>
      </section>
    </PageTransition>
  )
}
