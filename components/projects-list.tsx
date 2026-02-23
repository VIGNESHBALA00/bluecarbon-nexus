'use client'

import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Leaf } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

const projects = [
  {
    id: 1,
    name: 'Mangrove Restoration - Sundarbans',
    type: 'Mangrove',
    location: 'Bangladesh',
    area: 5000,
    carbon: 52000,
    status: 'Verified',
  },
  {
    id: 2,
    name: 'Seagrass Conservation - Florida Keys',
    type: 'Seagrass',
    location: 'United States',
    area: 3200,
    carbon: 28000,
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Wetland Protection - Louisiana',
    type: 'Wetland',
    location: 'United States',
    area: 4800,
    carbon: 42000,
    status: 'Verified',
  },
  {
    id: 4,
    name: 'Coastal Mangrove - Indonesia',
    type: 'Mangrove',
    location: 'Indonesia',
    area: 2100,
    carbon: 18500,
    status: 'Pending',
  },
  {
    id: 5,
    name: 'Seagrass Restoration - Mediterranean',
    type: 'Seagrass',
    location: 'Spain',
    area: 1500,
    carbon: 12000,
    status: 'Verified',
  },
]

export default function ProjectsList() {
  const router = useRouter()
  const { toast } = useToast()

  const getStatusColor = (status: string) => {
    return status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
  }

  const getTypeColor = (type: string) => {
    const colors = {
      Mangrove: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      Seagrass: 'text-blue-700 bg-blue-50 border-blue-200',
      Wetland: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    }
    return colors[type as keyof typeof colors] || 'text-gray-700 bg-gray-50'
  }

  const handleViewDetails = (projectId: number, projectName: string) => {
    toast({
      title: 'Project Details',
      description: `Viewing details for ${projectName}`,
      variant: 'default',
    })
    // Navigate or open modal
    router.push(`/projects/${projectId}`)
  }

  const handleViewMRV = (projectId: number, projectName: string) => {
    toast({
      title: 'MRV Reports',
      description: `Loading MRV reports for ${projectName}`,
      variant: 'default',
    })
    router.push('/reports')
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">All Projects</h2>
        <span className="text-sm text-muted-foreground">{projects.length} projects total</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {projects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-base text-foreground">{project.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{project.location}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Project Type */}
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-muted-foreground" />
                <Badge variant="outline" className={getTypeColor(project.type)}>
                  {project.type}
                </Badge>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Area</p>
                  <p className="text-lg font-bold text-foreground">{project.area.toLocaleString()} ha</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Carbon Storage</p>
                  <p className="text-lg font-bold text-primary">{(project.carbon / 1000).toFixed(1)}k tCO2e</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 bg-transparent"
                  onClick={() => handleViewDetails(project.id, project.name)}
                >
                  View Details
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1 bg-primary hover:bg-primary/90 text-white"
                  onClick={() => handleViewMRV(project.id, project.name)}
                >
                  View MRV
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
