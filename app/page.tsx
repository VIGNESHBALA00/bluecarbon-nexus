import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Activity, Clock, DollarSign } from 'lucide-react'
import DashboardCharts from '@/components/dashboard-charts'
import RecentActivityTable from '@/components/recent-activity'

export default function Dashboard() {
  const kpiCards = [
    {
      title: 'Total Projects',
      value: '24',
      description: 'Active blue carbon projects',
      icon: Activity,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Verified Credits',
      value: '48,500',
      description: 'Registered carbon credits (tCO2e)',
      icon: TrendingUp,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      title: 'Pending Reports',
      value: '12',
      description: 'Awaiting verification',
      icon: Clock,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'Credits Sold',
      value: '15,200',
      description: 'Marketplace transactions (tCO2e)',
      icon: DollarSign,
      color: 'text-chart-2',
      bgColor: 'bg-chart-2/10',
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50">
          <div className="space-y-8">

            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's your blue carbon overview.
              </p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {kpiCards.map((card) => {
                const Icon = card.icon
                return (
                  <Card key={card.title} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-foreground">
                        {card.title}
                      </CardTitle>
                      <div className={`p-2 rounded-lg ${card.bgColor}`}>
                        <Icon className={`w-4 h-4 ${card.color}`} />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-1">
                      <div className="text-2xl font-bold text-foreground">
                        {card.value}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {card.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <DashboardCharts />
            </div>

            {/* Recent Activity */}
            <div>
              <RecentActivityTable />
            </div>

          </div>
        </main>
      </div>
    </div>
  )
}
