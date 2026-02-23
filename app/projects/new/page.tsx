'use client'

import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'

export default function NewProjectPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    projectType: '',
    area: '',
    description: '',
    contact: '',
    email: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, projectType: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to an API
    console.log('Project registered:', formData)
    // After successful submission, navigate back to projects
    router.push('/projects')
  }

  const projectTypes = [
    'Mangrove Restoration',
    'Seagrass Conservation',
    'Wetland Protection',
    'Salt Marsh Restoration',
    'Coastal Forest',
    'Other',
  ]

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
                <h1 className="text-3xl font-bold text-foreground">Register New Project</h1>
                <p className="text-muted-foreground mt-1">
                  Provide details about your blue carbon project for registration and verification
                </p>
              </div>
            </div>

            {/* Registration Form */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Project Details</CardTitle>
                    <CardDescription>Enter basic information about your blue carbon project</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Project Name */}
                      <div className="space-y-2">
                        <Label htmlFor="projectName" className="text-foreground">
                          Project Name *
                        </Label>
                        <Input
                          id="projectName"
                          name="projectName"
                          placeholder="Enter project name"
                          value={formData.projectName}
                          onChange={handleChange}
                          required
                          className="bg-muted"
                        />
                      </div>

                      {/* Location */}
                      <div className="space-y-2">
                        <Label htmlFor="location" className="text-foreground">
                          Location *
                        </Label>
                        <Input
                          id="location"
                          name="location"
                          placeholder="City, Country"
                          value={formData.location}
                          onChange={handleChange}
                          required
                          className="bg-muted"
                        />
                      </div>

                      {/* Project Type */}
                      <div className="space-y-2">
                        <Label htmlFor="projectType" className="text-foreground">
                          Project Type *
                        </Label>
                        <Select value={formData.projectType} onValueChange={handleSelectChange}>
                          <SelectTrigger className="bg-muted">
                            <SelectValue placeholder="Select project type" />
                          </SelectTrigger>
                          <SelectContent>
                            {projectTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Project Area */}
                      <div className="space-y-2">
                        <Label htmlFor="area" className="text-foreground">
                          Project Area (hectares) *
                        </Label>
                        <Input
                          id="area"
                          name="area"
                          type="number"
                          placeholder="Enter project area"
                          value={formData.area}
                          onChange={handleChange}
                          required
                          className="bg-muted"
                        />
                      </div>

                      {/* Description */}
                      <div className="space-y-2">
                        <Label htmlFor="description" className="text-foreground">
                          Project Description
                        </Label>
                        <Textarea
                          id="description"
                          name="description"
                          placeholder="Describe your project, objectives, and expected outcomes"
                          value={formData.description}
                          onChange={handleChange}
                          className="bg-muted min-h-32"
                        />
                      </div>

                      {/* Contact Information */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="contact" className="text-foreground">
                            Contact Name *
                          </Label>
                          <Input
                            id="contact"
                            name="contact"
                            placeholder="Full name"
                            value={formData.contact}
                            onChange={handleChange}
                            required
                            className="bg-muted"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-foreground">
                            Email Address *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="bg-muted"
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-4 pt-4">
                        <Button
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white flex-1"
                        >
                          Submit Project
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => router.back()}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Info Card */}
              <div>
                <Card className="hover:shadow-lg transition-shadow h-fit sticky top-6">
                  <CardHeader>
                    <CardTitle>Registration Guidelines</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {[
                        {
                          title: 'Essential Information',
                          desc: 'Provide accurate project name and location details',
                        },
                        {
                          title: 'Project Type',
                          desc: 'Select the category that best matches your initiative',
                        },
                        {
                          title: 'Area Measurement',
                          desc: 'Specify the total area in hectares',
                        },
                        {
                          title: 'Contact Details',
                          desc: 'Ensure correct contact information for verification',
                        },
                        {
                          title: 'Documentation',
                          desc: 'Have proof of land ownership/rights ready',
                        },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <p className="font-medium text-sm text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
