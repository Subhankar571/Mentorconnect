import { useEffect, useState } from 'react'
import { Bell, Clock3, History, Sparkles } from 'lucide-react'
import { mockApi } from '../api/mockApi'
import { Card } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'
import { WeeklyProgressChart, GoalBreakdownChart } from '../components/charts/ProgressChart'
import { PageTransition } from '../components/shared/PageTransition'

export function UserDashboardPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    mockApi.getUserDashboard().then(setData)
  }, [])

  if (!data) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-52" />
        <Skeleton className="h-52" />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">User Dashboard</h2>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <Clock3 className="h-5 w-5 text-brand-500" />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">Upcoming Sessions</p>
            <p className="text-2xl font-bold">{data.upcoming.length}</p>
          </Card>
          <Card>
            <History className="h-5 w-5 text-emerald-500" />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">Session History</p>
            <p className="text-2xl font-bold">{data.history.length}</p>
          </Card>
          <Card>
            <Bell className="h-5 w-5 text-amber-500" />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">Notifications</p>
            <p className="text-2xl font-bold">{data.notifications.length}</p>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <p className="mb-3 font-semibold">Progress Over Time</p>
            <WeeklyProgressChart data={data.weeklyProgress} />
          </Card>
          <Card>
            <p className="mb-3 font-semibold">Goal Breakdown</p>
            <GoalBreakdownChart data={data.goals} />
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <p className="mb-3 flex items-center gap-2 font-semibold">
              <Clock3 className="h-4 w-4" /> Upcoming sessions
            </p>
            <div className="space-y-2">
              {data.upcoming.map((session) => (
                <div key={session.id} className="rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-700">
                  <p className="font-semibold">{session.topic}</p>
                  <p className="text-slate-500 dark:text-slate-300">
                    {session.mentor} • {session.date} • {session.time}
                  </p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <p className="mb-3 flex items-center gap-2 font-semibold">
              <Sparkles className="h-4 w-4" /> Notifications
            </p>
            <div className="space-y-2">
              {data.notifications.map((notice) => (
                <div key={notice.id} className="rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-700">
                  {notice.text}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
