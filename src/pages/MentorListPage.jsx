import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { mockApi } from '../api/mockApi'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Skeleton } from '../components/ui/Skeleton'
import { Badge } from '../components/ui/Badge'
import { PageTransition } from '../components/shared/PageTransition'

const skills = ['all', 'Product Strategy', 'System Design', 'Growth', 'Leadership', 'Backend']

export function MentorListPage() {
  const [filters, setFilters] = useState({ query: '', skill: 'all', rating: 'all', experience: 'all' })
  const [loading, setLoading] = useState(true)
  const [mentors, setMentors] = useState([])

  useEffect(() => {
    setLoading(true)
    mockApi.getMentors(filters).then((data) => {
      setMentors(data)
      setLoading(false)
    })
  }, [filters])

  const skillOptions = useMemo(() => skills.map((skill) => ({ label: skill, value: skill })), [])

  return (
    <PageTransition>
      <section className="section-shell py-12">
        <h1 className="text-3xl font-bold">Find your mentor</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Search by skill, rating, or years of experience.</p>

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200/70 bg-white/60 p-4 dark:border-slate-800 dark:bg-slate-900/50 md:grid-cols-4">
          <Input
            label="Search"
            placeholder="Mentor name or title..."
            value={filters.query}
            onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
          />
          <Select
            label="Skill"
            options={skillOptions}
            value={filters.skill}
            onChange={(event) => setFilters((current) => ({ ...current, skill: event.target.value }))}
          />
          <Select
            label="Min Rating"
            options={[
              { label: 'all', value: 'all' },
              { label: '4.5+', value: '4.5' },
              { label: '4.8+', value: '4.8' },
            ]}
            value={filters.rating}
            onChange={(event) => setFilters((current) => ({ ...current, rating: event.target.value }))}
          />
          <Select
            label="Experience"
            options={[
              { label: 'all', value: 'all' },
              { label: '5+ years', value: '5' },
              { label: '10+ years', value: '10' },
            ]}
            value={filters.experience}
            onChange={(event) => setFilters((current) => ({ ...current, experience: event.target.value }))}
          />
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {loading
            ? [...Array(6)].map((_, index) => <Skeleton key={index} className="h-72" />)
            : mentors.map((mentor) => (
                <Card key={mentor.id} className="flex flex-col overflow-hidden p-0">
                  <img src={mentor.image} alt={mentor.name} className="h-44 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold">{mentor.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-300">{mentor.title}</p>
                    <p className="mt-2 text-sm">⭐ {mentor.rating} • {mentor.experience} yrs • ${mentor.price}/session</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {mentor.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                      ))}
                    </div>
                    <div className="mt-auto pt-4">
                      <Link
                        to={`/mentors/${mentor.id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-brand-500 dark:hover:bg-brand-600"
                      >
                        <Search className="h-4 w-4" /> View Profile
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
        </div>
      </section>
    </PageTransition>
  )
}
