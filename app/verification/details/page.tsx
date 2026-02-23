'use client'

import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, CheckCircle, Clock, FileText, Download } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function VerificationDetailsPage() {
  const router = useRouter()
  const { toast } = useToast()

  const verificationDetails = {
    id: 'VER-2024-001',
    project: 'Mangrove Restoration - Sundarbans',
    status: 'Verified',
    date: '2024-02-15',
    verifier: 'Dr. Sarah Mitchell',
    credits: 5250,
    area: 1200,
    methodology: 'Blue Carbon Methodology v3.0',
  }

  const timeline = [
    { step: 1, label: 'Submit Project', status: 'complete', date: '2024-01-15' },
    { step: 2, label: 'Initial Review', status: 'complete', date: '2024-01-22' },
    { step: 3, label: 'Field Audit', status: 'complete', date: '2024-02-05' },
    { step: 4, label: 'Data Validation', status: 'complete', date: '2024-02-12' },
    { step: 5, label: 'Certification', status: 'complete', date: '2024-02-15' },
  ]

  const documents = [
    { name: 'Project Proposal', type: 'PDF', size: '2.4 MB' },
    { name: 'Field Audit Report', type: 'PDF', size: '3.1 MB' },
    { name: 'Carbon Calculation Sheet', type: 'XLSX', size: '1.2 MB' },
    { name: 'Verification Certificate', type: 'PDF', size: '0.8 MB' },
  ]

  const getStatusColor = (status: string) => {
    return status === 'complete'
      ? 'bg-emerald-100 text-emerald-700'
      : status === 'in-progress'
        ? 'bg-primary/20 text-primary border-2 border-primary'
        : 'bg-muted text-muted-foreground'
  }

  const handleDocumentDownload = (docName: string) => {
    // Simulate document download
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(`Document: ${docName}\n\nThis is a sample download for demonstration purposes.`)
    )
    element.setAttribute('download', `${docName.replace(/\s+/g, '-').toLowerCase()}.pdf`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: 'Document Downloaded',
      description: `${docName} has been downloaded`,
      variant: 'default',
    })
  }

  const handleDownloadCertificate = () => {
    const certificateData = {
      title: 'Blue Carbon Verification Certificate',
      projectId: verificationDetails.id,
      project: verificationDetails.project,
      credits: verificationDetails.credits,
      status: verificationDetails.status,
      date: verificationDetails.date,
      verifier: verificationDetails.verifier,
    }

    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(certificateData, null, 2))
    )
    element.setAttribute('download', `verification-certificate-${verificationDetails.id}.pdf`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: 'Certificate Downloaded',
      description: 'Your verification certificate has been downloaded',
      variant: 'default',
    })
  }

  const handlePrintDetails = () => {
    window.print()
    toast({
      title: 'Print Dialog Opened',
      description: 'Please complete the print process',
      variant: 'default',
    })
  }

  const handleExportReport = () => {
    const reportData = {
      verificationId: verificationDetails.id,
      project: verificationDetails.project,
      status: verificationDetails.status,
      date: verificationDetails.date,
      verifier: verificationDetails.verifier,
      credits: verificationDetails.credits,
      area: verificationDetails.area,
      methodology: verificationDetails.methodology,
      exported: new Date().toISOString(),
    }

    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2))
    )
    element.setAttribute('download', `verification-report-${new Date().toISOString().split('T')[0]}.json`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: 'Report Exported',
      description: 'Your verification report has been exported',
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
            {/* Header with Back Button */}
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => router.back()}
                className="rounded-full"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Verification Details</h1>
                <p className="text-muted-foreground mt-1">{verificationDetails.id}</p>
              </div>
            </div>

            {/* Project Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Project Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Project Name</p>
                    <p className="font-medium text-foreground">{verificationDetails.project}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge className="bg-emerald-100 text-emerald-800 mt-2">
                      {verificationDetails.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Verified Date</p>
                    <p className="font-medium text-foreground">{verificationDetails.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Verifier</p>
                    <p className="font-medium text-foreground">{verificationDetails.verifier}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Project Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Carbon Credits</p>
                    <p className="text-2xl font-bold text-emerald-600">{verificationDetails.credits.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Project Area</p>
                    <p className="font-medium text-foreground">{verificationDetails.area} hectares</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Methodology</p>
                    <p className="font-medium text-foreground">{verificationDetails.methodology}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Timeline */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Verification Timeline</CardTitle>
                <CardDescription>Step-by-step verification progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timeline.map((item, idx) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${getStatusColor(
                            item.status
                          )}`}
                        >
                          {item.step}
                        </div>
                        {idx < timeline.length - 1 && (
                          <div className="w-0.5 h-12 bg-emerald-200 mt-2" />
                        )}
                      </div>
                      <div className="pt-1.5">
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Supporting Documents</CardTitle>
                <CardDescription>Download verification-related documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documents.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.type} • {doc.size}
                          </p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-primary hover:bg-primary/10"
                        onClick={() => handleDocumentDownload(doc.name)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 flex-wrap">
              <Button 
                className="bg-primary hover:bg-primary/90 text-white"
                onClick={handleDownloadCertificate}
              >
                Download Certificate
              </Button>
              <Button 
                variant="outline"
                onClick={handlePrintDetails}
              >
                Print Details
              </Button>
              <Button 
                variant="outline"
                onClick={handleExportReport}
              >
                Export Report
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
