'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Eye, Check, X } from 'lucide-react'

interface Report {
  id: number
  projectName: string
  reportPeriod: string
  submittedDate: string
  status: 'Verified' | 'Pending' | 'Rejected'
  measuredCarbon: number
  verificationScore: number
}

const reports: Report[] = [
  {
    id: 1,
    projectName: 'Mangrove Restoration - Sundarbans',
    reportPeriod: 'Q4 2024',
    submittedDate: '2024-02-10',
    status: 'Verified',
    measuredCarbon: 12500,
    verificationScore: 98,
  },
  {
    id: 2,
    projectName: 'Seagrass Conservation - Florida Keys',
    reportPeriod: 'Q4 2024',
    submittedDate: '2024-02-12',
    status: 'Pending',
    measuredCarbon: 8300,
    verificationScore: 0,
  },
  {
    id: 3,
    projectName: 'Wetland Protection - Louisiana',
    reportPeriod: 'Q3 2024',
    submittedDate: '2024-02-05',
    status: 'Verified',
    measuredCarbon: 14200,
    verificationScore: 96,
  },
  {
    id: 4,
    projectName: 'Coastal Mangrove - Indonesia',
    reportPeriod: 'Q4 2024',
    submittedDate: '2024-02-14',
    status: 'Pending',
    measuredCarbon: 9100,
    verificationScore: 0,
  },
  {
    id: 5,
    projectName: 'Seagrass Restoration - Mediterranean',
    reportPeriod: 'Q3 2024',
    submittedDate: '2024-02-01',
    status: 'Verified',
    measuredCarbon: 10800,
    verificationScore: 94,
  },
  {
    id: 6,
    projectName: 'Mangrove Expansion - Sundarbans',
    reportPeriod: 'Q2 2024',
    submittedDate: '2024-01-28',
    status: 'Rejected',
    measuredCarbon: 6500,
    verificationScore: 62,
  },
]

export default function MrvReportsTable() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [verificationAction, setVerificationAction] = useState('')

  const getStatusBadge = (status: string) => {
    const styles = {
      Verified: 'bg-emerald-100 text-emerald-800',
      Pending: 'bg-amber-100 text-amber-800',
      Rejected: 'bg-red-100 text-red-800',
    }
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800'
  }

  const getVerificationScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600'
    if (score >= 70) return 'text-amber-600'
    return 'text-red-600'
  }

  const handleVerification = (action: 'approve' | 'reject') => {
    setVerificationAction(action)
    // Simulate verification
    setTimeout(() => {
      setSelectedReport(null)
      setVerificationAction('')
    }, 1000)
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle>All Reports</CardTitle>
        <CardDescription>View and manage MRV reports from all projects</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Project Name</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Submitted Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Measured Carbon</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{report.projectName}</TableCell>
                  <TableCell className="text-muted-foreground">{report.reportPeriod}</TableCell>
                  <TableCell className="text-muted-foreground">{report.submittedDate}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusBadge(report.status)}>
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-foreground font-semibold">{report.measuredCarbon.toLocaleString()} tCO2e</TableCell>
                  <TableCell>
                    {report.verificationScore > 0 ? (
                      <span className={`font-semibold ${getVerificationScoreColor(report.verificationScore)}`}>
                        {report.verificationScore}%
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedReport(report)}
                          className="flex items-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                      </DialogTrigger>
                      {selectedReport && selectedReport.id === report.id && (
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>{selectedReport.projectName}</DialogTitle>
                            <DialogDescription>Report: {selectedReport.reportPeriod}</DialogDescription>
                          </DialogHeader>

                          {/* Report Details */}
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 py-4">
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">Submitted Date</p>
                                <p className="text-sm font-semibold text-foreground">{selectedReport.submittedDate}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">Current Status</p>
                                <Badge variant="outline" className={getStatusBadge(selectedReport.status)}>
                                  {selectedReport.status}
                                </Badge>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">Measured Carbon</p>
                                <p className="text-sm font-semibold text-foreground">{selectedReport.measuredCarbon.toLocaleString()} tCO2e</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">Verification Score</p>
                                <p className={`text-sm font-semibold ${getVerificationScoreColor(selectedReport.verificationScore)}`}>
                                  {selectedReport.verificationScore > 0 ? `${selectedReport.verificationScore}%` : 'Pending'}
                                </p>
                              </div>
                            </div>

                            {/* Verification Section */}
                            {selectedReport.status === 'Pending' && (
                              <div className="border-t border-border pt-4">
                                <p className="text-sm font-medium text-foreground mb-3">Verification Actions</p>
                                <div className="flex gap-2">
                                  <Button
                                    onClick={() => handleVerification('approve')}
                                    disabled={verificationAction !== ''}
                                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2"
                                  >
                                    <Check className="w-4 h-4" />
                                    Approve
                                  </Button>
                                  <Button
                                    onClick={() => handleVerification('reject')}
                                    disabled={verificationAction !== ''}
                                    variant="outline"
                                    className="flex-1 text-destructive hover:text-destructive flex items-center justify-center gap-2"
                                  >
                                    <X className="w-4 h-4" />
                                    Reject
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      )}
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
