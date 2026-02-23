'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { projectsAPI } from '@/lib/api'

interface FormErrors {
  projectName?: string
  latitude?: string
  longitude?: string
  coastalType?: string
  area?: string
  carbonStorage?: string
}

interface ProjectRegistrationFormProps {
  onSuccess?: () => void
}

export default function ProjectRegistrationForm({ onSuccess }: ProjectRegistrationFormProps) {
  const [formData, setFormData] = useState({
    projectName: '',
    latitude: '',
    longitude: '',
    coastalType: '',
    area: '',
    carbonStorage: '',
    documentation: null as File | null,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.projectName.trim()) {
      newErrors.projectName = 'Project name is required'
    }

    if (!formData.latitude || isNaN(parseFloat(formData.latitude))) {
      newErrors.latitude = 'Valid latitude is required (-90 to 90)'
    } else if (parseFloat(formData.latitude) < -90 || parseFloat(formData.latitude) > 90) {
      newErrors.latitude = 'Latitude must be between -90 and 90'
    }

    if (!formData.longitude || isNaN(parseFloat(formData.longitude))) {
      newErrors.longitude = 'Valid longitude is required (-180 to 180)'
    } else if (parseFloat(formData.longitude) < -180 || parseFloat(formData.longitude) > 180) {
      newErrors.longitude = 'Longitude must be between -180 and 180'
    }

    if (!formData.coastalType) {
      newErrors.coastalType = 'Please select a coastal type'
    }

    if (!formData.area || parseFloat(formData.area) <= 0) {
      newErrors.area = 'Area must be greater than 0 hectares'
    }

    if (!formData.carbonStorage || parseFloat(formData.carbonStorage) <= 0) {
      newErrors.carbonStorage = 'Estimated carbon storage must be greater than 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await projectsAPI.register({
        projectName: formData.projectName,
        latitude: formData.latitude,
        longitude: formData.longitude,
        coastalType: formData.coastalType,
        area: formData.area,
        carbonStorage: formData.carbonStorage,
        documentation: formData.documentation ? formData.documentation.name : null
      })

      setSuccessMessage(response.message || 'Project registered successfully! Your submission is now pending verification.')
      setFormData({
        projectName: '',
        latitude: '',
        longitude: '',
        coastalType: '',
        area: '',
        carbonStorage: '',
        documentation: null,
      })
      setIsSubmitting(false)

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage('')
        onSuccess?.()
      }, 5000)
    } catch (error: any) {
      setErrors({ projectName: error.message || 'Failed to register project' })
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Success Message */}
      {successMessage && (
        <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <p className="text-emerald-800 font-medium">{successMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Project Name */}
        <div className="space-y-2">
          <Label htmlFor="projectName" className="text-foreground font-medium">
            Project Name *
          </Label>
          <Input
            id="projectName"
            value={formData.projectName}
            onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
            placeholder="e.g., Sundarbans Mangrove Restoration"
            className={errors.projectName ? 'border-destructive' : ''}
          />
          {errors.projectName && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.projectName}</p>}
        </div>

        {/* Coastal Type */}
        <div className="space-y-2">
          <Label htmlFor="coastalType" className="text-foreground font-medium">
            Coastal Type *
          </Label>
          <Select value={formData.coastalType} onValueChange={(value) => setFormData({ ...formData, coastalType: value })}>
            <SelectTrigger id="coastalType" className={errors.coastalType ? 'border-destructive' : ''}>
              <SelectValue placeholder="Select coastal type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mangrove">Mangrove</SelectItem>
              <SelectItem value="seagrass">Seagrass</SelectItem>
              <SelectItem value="wetland">Wetland</SelectItem>
            </SelectContent>
          </Select>
          {errors.coastalType && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.coastalType}</p>}
        </div>

        {/* Latitude */}
        <div className="space-y-2">
          <Label htmlFor="latitude" className="text-foreground font-medium">
            Latitude *
          </Label>
          <Input
            id="latitude"
            type="number"
            step="0.0001"
            value={formData.latitude}
            onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
            placeholder="e.g., 21.9497"
            className={errors.latitude ? 'border-destructive' : ''}
          />
          {errors.latitude && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.latitude}</p>}
        </div>

        {/* Longitude */}
        <div className="space-y-2">
          <Label htmlFor="longitude" className="text-foreground font-medium">
            Longitude *
          </Label>
          <Input
            id="longitude"
            type="number"
            step="0.0001"
            value={formData.longitude}
            onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
            placeholder="e.g., 88.7541"
            className={errors.longitude ? 'border-destructive' : ''}
          />
          {errors.longitude && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.longitude}</p>}
        </div>

        {/* Area in Hectares */}
        <div className="space-y-2">
          <Label htmlFor="area" className="text-foreground font-medium">
            Area (hectares) *
          </Label>
          <Input
            id="area"
            type="number"
            step="0.01"
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
            placeholder="e.g., 5000"
            className={errors.area ? 'border-destructive' : ''}
          />
          {errors.area && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.area}</p>}
        </div>

        {/* Estimated Carbon Storage */}
        <div className="space-y-2">
          <Label htmlFor="carbonStorage" className="text-foreground font-medium">
            Estimated Carbon Storage (tCO2e) *
          </Label>
          <Input
            id="carbonStorage"
            type="number"
            step="0.01"
            value={formData.carbonStorage}
            onChange={(e) => setFormData({ ...formData, carbonStorage: e.target.value })}
            placeholder="e.g., 50000"
            className={errors.carbonStorage ? 'border-destructive' : ''}
          />
          {errors.carbonStorage && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.carbonStorage}</p>}
        </div>
      </div>

      {/* Documentation Upload */}
      <div className="space-y-2">
        <Label htmlFor="documentation" className="text-foreground font-medium">
          Upload Documentation
        </Label>
        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
          <input
            id="documentation"
            type="file"
            accept=".pdf,.doc,.docx,.xls,.xlsx"
            onChange={(e) => setFormData({ ...formData, documentation: e.target.files?.[0] || null })}
            className="hidden"
          />
          <label htmlFor="documentation" className="cursor-pointer">
            <p className="text-sm text-muted-foreground">
              {formData.documentation ? formData.documentation.name : 'Click to upload or drag and drop'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">PDF, DOC, XLS or similar documents</p>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90 text-white">
          {isSubmitting ? 'Registering...' : 'Register Project'}
        </Button>
        <Button type="button" variant="outline" disabled={isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
