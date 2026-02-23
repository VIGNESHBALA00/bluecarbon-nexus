'use client'

import { useRef } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Send, Download } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import CarbonCreditsGrid from '@/components/carbon-credits-grid'
import CreditTransferForm from '@/components/credit-transfer-form'

export default function CreditsPage() {
  const { toast } = useToast()
  const transferFormRef = useRef<HTMLDivElement>(null)

  const handleExportReport = () => {
    // Simulate download
    const reportData = {
      title: 'Carbon Credits Report',
      date: new Date().toLocaleDateString(),
      totalMinted: 48500,
      available: 33300,
      transferred: 15200,
      generated: new Date().toISOString(),
    }

    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2))
    )
    element.setAttribute('download', `carbon-credits-report-${new Date().toISOString().split('T')[0]}.json`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: 'Report Exported',
      description: 'Your carbon credits report has been downloaded',
      variant: 'default',
    })
  }

  const handleTransferClick = () => {
    transferFormRef.current?.scrollIntoView({ behavior: 'smooth' })
    toast({
      title: 'Transfer Form Ready',
      description: 'Scroll down to enter the transfer details',
      variant: 'default',
    })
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
                <h1 className="text-3xl font-bold text-foreground">Carbon Credits</h1>
                <p className="text-muted-foreground mt-1">Manage your registered carbon credits and transfers</p>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 bg-transparent"
                  onClick={handleExportReport}
                >
                  <Download className="w-4 h-4" />
                  Export Report
                </Button>
                <Button 
                  className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
                  onClick={handleTransferClick}
                >
                  <Send className="w-4 h-4" />
                  Transfer Credits
                </Button>
              </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Total Minted</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">48,500</div>
                  <p className="text-xs text-muted-foreground mt-1">Carbon credits (tCO2e)</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Available</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-secondary">33,300</div>
                  <p className="text-xs text-muted-foreground mt-1">Ready to transfer</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Transferred</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">15,200</div>
                  <p className="text-xs text-muted-foreground mt-1">Total transactions</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Credits List */}
              <div className="lg:col-span-2">
                <CarbonCreditsGrid />
              </div>

              {/* Transfer Form */}
              <div ref={transferFormRef}>
                <CreditTransferForm />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
