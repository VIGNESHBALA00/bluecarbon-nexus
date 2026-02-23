'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const carbonGrowthData = [
  { month: 'Jan', carbon: 2400 },
  { month: 'Feb', carbon: 3210 },
  { month: 'Mar', carbon: 5290 },
  { month: 'Apr', carbon: 7300 },
  { month: 'May', carbon: 12400 },
  { month: 'Jun', carbon: 15200 },
]

const projectStatusData = [
  { name: 'Verified', value: 16, color: '#10B981' },
  { name: 'Pending', value: 8, color: '#F59E0B' },
]

export default function DashboardCharts() {
  return (
    <>
      {/* Line Chart - Carbon Growth Over Time */}
      <Card className="lg:col-span-2 hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle>Carbon Growth Over Time</CardTitle>
          <CardDescription>Total carbon credits registered (tCO2e)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={carbonGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
                cursor={{ stroke: '#10B981', strokeWidth: 2 }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="carbon"
                stroke="#0E7490"
                strokeWidth={3}
                dot={{ fill: '#0E7490', r: 5 }}
                activeDot={{ r: 7 }}
                name="Carbon Credits"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Pie Chart - Project Status Distribution */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle>Project Status</CardTitle>
          <CardDescription>Verified vs Pending projects</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} projects`} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  )
}
