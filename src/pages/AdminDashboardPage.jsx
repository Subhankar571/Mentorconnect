import { useEffect, useState } from 'react'
import { Filter } from 'lucide-react'
import { mockApi } from '../api/mockApi'
import { Card } from '../components/ui/Card'
import { Select } from '../components/ui/Select'
import { Skeleton } from '../components/ui/Skeleton'
import { AdminBarChart } from '../components/charts/ProgressChart'
import { PageTransition } from '../components/shared/PageTransition'

export function AdminDashboardPage() {
  const [data, setData] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    mockApi.getAdminDashboard().then(setData)
  }, [])

  if (!data) {
    return <Skeleton className="h-96" />
  }

  const visibleRows =
    filter === 'all' ? data.mentorTable : data.mentorTable.filter((mentor) => mentor.skill === filter)

  return (
    <PageTransition>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.stats.map((stat) => (
            <Card key={stat.id}>
              <p className="text-sm text-slate-500 dark:text-slate-300">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>

        <Card>
          <p className="mb-3 font-semibold">Sessions Analytics</p>
          <AdminBarChart data={data.analytics} />
        </Card>

        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold">Mentors Table</p>
            <div className="w-full sm:w-56">
              <Select
                label="Filter by skill"
                options={[
                  { value: 'all', label: 'all' },
                  { value: 'Product Strategy', label: 'Product Strategy' },
                  { value: 'System Design', label: 'System Design' },
                  { value: 'Growth', label: 'Growth' },
                ]}
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="px-2 py-3">Mentor</th>
                  <th className="px-2 py-3">Skill</th>
                  <th className="px-2 py-3">Rating</th>
                  <th className="px-2 py-3">Sessions</th>
                  <th className="px-2 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="px-2 py-3 font-medium">{row.name}</td>
                    <td className="px-2 py-3">{row.skill}</td>
                    <td className="px-2 py-3">⭐ {row.rating}</td>
                    <td className="px-2 py-3">{row.sessions}</td>
                    <td className="px-2 py-3">
                      <button className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold dark:border-slate-700">
                        <Filter className="h-3 w-3" /> Match
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
