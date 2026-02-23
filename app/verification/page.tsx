'use client'

import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Clock, XCircle } from 'lucide-react'

export default function VerificationPage() {
  const router = useRouter()
  const verificationStats = [
    { label: 'Total Verified', value: 35, icon: CheckCircle, color: 'text-emerald-600' },
    { label: 'Pending Review', value: 8, icon: Clock, color: 'text-amber-600' },
    { label: 'Rejected', value: 2, icon: XCircle, color: 'text-red-600' },
  ]

  const recentVerifications = [
    {
      id: 1,
      project: 'Mangrove Restoration - Sundarbans',
      status: 'Verified',
      date: '2024-02-15',
      verifier: 'Dr. Sarah Mitchell',
    },
    {
      id: 2,
      project: 'Seagrass Conservation - Florida Keys',
      status: 'Pending',
      date: '2024-02-14',
      verifier: 'Awaiting Review',
    },
    {
      id: 3,
      project: 'Wetland Protection - Louisiana',
      status: 'Verified',
      date: '2024-02-13',
      verifier: 'Dr. James Chen',
    },
  ]

  const getStatusColor = (status: string) => {
    return status === 'Verified'
      ? 'bg-emerald-100 text-emerald-800'
      : status === 'Pending'
        ? 'bg-amber-100 text-amber-800'
        : 'bg-red-100 text-red-800'
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50">
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Verification</h1>
              <p className="text-muted-foreground mt-1">Manage and track project verification status</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {verificationStats.map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.label} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                        {stat.label}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Verification Info */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Verification Standards</CardTitle>
                    <CardDescription>Our rigorous verification criteria for blue carbon projects</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {[
                        { title: 'Baseline Assessment', desc: 'Establishing baseline carbon sequestration rates' },
                        { title: 'Additionality Test', desc: 'Confirming project would not occur without credits' },
                        { title: 'Permanence Verification', desc: 'Ensuring long-term carbon storage' },
                        { title: 'Monitoring Protocol', desc: 'Validating data collection and reporting methods' },
                        { title: 'Third-Party Audit', desc: 'Independent verification by accredited auditors' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                          <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-foreground">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Verifications */}
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Recent Verifications</CardTitle>
                    <CardDescription>Latest verification decisions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentVerifications.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{item.project}</p>
                            <p className="text-xs text-muted-foreground mt-1">Verifier: {item.verifier}</p>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline" className={getStatusColor(item.status)}>
                              {item.status}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Verification Process */}
              <Card className="hover:shadow-lg transition-shadow h-fit sticky top-6">
                <CardHeader>
                  <CardTitle>Verification Process</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { step: 1, label: 'Submit Project', status: 'complete' },
                      { step: 2, label: 'Initial Review', status: 'complete' },
                      { step: 3, label: 'Field Audit', status: 'in-progress' },
                      { step: 4, label: 'Data Validation', status: 'pending' },
                      { step: 5, label: 'Certification', status: 'pending' },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                            item.status === 'complete'
                              ? 'bg-emerald-100 text-emerald-700'
                              : item.status === 'in-progress'
                                ? 'bg-primary/20 text-primary border-2 border-primary'
                                : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {item.step}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${item.status !== 'pending' ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {item.label}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button onClick={() => router.push('/verification/details')} className="w-full mt-4 bg-primary hover:bg-primary/90 text-white">View Verification Details</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
