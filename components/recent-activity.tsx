'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const recentActivities = [
  {
    id: 1,
    project: 'Mangrove Restoration - Sundarbans',
    status: 'Verified',
    credits: 2500,
    date: '2024-02-15',
  },
  {
    id: 2,
    project: 'Seagrass Conservation - Florida Keys',
    status: 'Pending',
    credits: 1800,
    date: '2024-02-14',
  },
  {
    id: 3,
    project: 'Wetland Protection - Louisiana',
    status: 'Verified',
    credits: 3200,
    date: '2024-02-13',
  },
  {
    id: 4,
    project: 'Coastal Mangrove - Indonesia',
    status: 'Rejected',
    credits: 1500,
    date: '2024-02-12',
  },
  {
    id: 5,
    project: 'Seagrass Restoration - Mediterranean',
    status: 'Pending',
    credits: 2100,
    date: '2024-02-11',
  },
]

export default function RecentActivityTable() {
  const getStatusBadge = (status: string) => {
    const statusStyles = {
      Verified: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      Pending: 'bg-amber-100 text-amber-800 border-amber-300',
      Rejected: 'bg-red-100 text-red-800 border-red-300',
    }
    return statusStyles[status as keyof typeof statusStyles] || 'bg-gray-100 text-gray-800'
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest project registrations and verifications</CardDescription>
        </div>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>Project Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Credits (tCO2e)</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentActivities.map((activity) => (
              <TableRow key={activity.id} className="hover:bg-muted/50">
                <TableCell className="font-medium text-foreground">{activity.project}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusBadge(activity.status)}>
                    {activity.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-foreground font-semibold">{activity.credits.toLocaleString()}</TableCell>
                <TableCell className="text-muted-foreground">{activity.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
