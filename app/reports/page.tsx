'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Filter, Upload } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import MrvReportsTable from '@/components/mrv-reports-table'

export default function ReportsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState({
    status: 'all',
    startDate: '',
    endDate: '',
    projectType: 'all',
  })

  const handleApplyFilters = () => {
    setIsFilterOpen(false)
    toast({
      title: 'Filters Applied',
      description: 'Reports are now filtered based on your criteria',
      variant: 'default',
    })
  }

  const handleSubmitReport = () => {
    toast({
      title: 'Submitting Report',
      description: 'Please fill out the report details',
      variant: 'default',
    })
    // You could navigate to a submit form or open a modal
    router.push('/reports/new')
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50">
          <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">MRV Reports</h1>
                <p className="text-muted-foreground mt-1">Manage and verify Monitoring, Reporting & Verification reports</p>
              </div>
              <div className="flex gap-2">
                <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                      <Filter className="w-4 h-4" />
                      Filter
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Filter Reports</DialogTitle>
                      <DialogDescription>Refine your MRV reports view</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      {/* Status Filter */}
                      <div className="space-y-2">
                        <Label className="text-foreground font-medium">Status</Label>
                        <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="verified">Verified</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Date Range */}
                      <div className="space-y-2">
                        <Label className="text-foreground font-medium">Date Range</Label>
                        <div className="flex gap-2 items-center">
                          <Input
                            type="date"
                            value={filters.startDate}
                            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                            className="flex-1"
                          />
                          <span className="text-muted-foreground">to</span>
                          <Input
                            type="date"
                            value={filters.endDate}
                            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      {/* Project Type Filter */}
                      <div className="space-y-2">
                        <Label className="text-foreground font-medium">Project Type</Label>
                        <Select value={filters.projectType} onValueChange={(value) => setFilters({ ...filters, projectType: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="mangrove">Mangrove</SelectItem>
                            <SelectItem value="seagrass">Seagrass</SelectItem>
                            <SelectItem value="wetland">Wetland</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-4 border-t border-border">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => {
                            setFilters({
                              status: 'all',
                              startDate: '',
                              endDate: '',
                              projectType: 'all',
                            })
                            toast({
                              title: 'Filters Reset',
                              description: 'Showing all reports',
                              variant: 'default',
                            })
                          }}
                        >
                          Reset
                        </Button>
                        <Button
                          className="flex-1 bg-primary hover:bg-primary/90 text-white"
                          onClick={handleApplyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button 
                  className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
                  onClick={handleSubmitReport}
                >
                  <Upload className="w-4 h-4" />
                  Submit Report
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Total Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">48</div>
                  <p className="text-xs text-muted-foreground mt-1">All submitted reports</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Verified</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-emerald-600">35</div>
                  <p className="text-xs text-muted-foreground mt-1">Approved & verified</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Pending</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-600">13</div>
                  <p className="text-xs text-muted-foreground mt-1">Awaiting review</p>
                </CardContent>
              </Card>
            </div>

            {/* Reports Table */}
            <MrvReportsTable />
          </div>
        </main>
      </div>
    </div>
  )
}
